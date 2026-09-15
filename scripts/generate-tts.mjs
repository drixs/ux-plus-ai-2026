/**
 * Pre-generate Edge neural MP3s for published speaker pages.
 *
 * Reads summary + notes (never the transcript), synthesizes with
 * en-US-AvaNeural, and writes public/audio/{id}.mp3 plus a hash sidecar
 * so unchanged speakers are skipped on reruns.
 *
 * Usage:
 *   npm run tts
 *   npm run tts -- --force
 *   npm run tts -- 1-albert-padin
 */
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SPEAKERS_DIR = path.join(ROOT, "src/content/speakers");
const AUDIO_DIR = path.join(ROOT, "public/audio");

const VOICE = "en-US-AvaNeural";
const FORMAT = OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3;
const CHUNK_CHARS = 2200;
const CHUNK_PAUSE_MS = 400;
const CHUNK_TIMEOUT_MS = 90_000;

const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.filter((a) => !a.startsWith("--"));

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function hashSpoken(voice, text) {
  return createHash("sha256").update(voice).update("\0").update(text).digest("hex");
}

function escapeXml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Turn speaker-notes markdown into something a narrator can read. */
function markdownToSpeech(md) {
  let text = md.replace(/\r\n/g, "\n");
  text = text.replace(/```[\s\S]*?```/g, "");
  text = text.replace(/!\[[^\]]*]\([^)]+\)/g, "");
  text = text.replace(/\[([^\]]+)]\([^)]+\)/g, "$1");
  text = text.replace(/https?:\/\/\S+/g, "");
  text = text.replace(/^#{1,6}\s+/gm, "");
  text = text.replace(/^\s*>\s?/gm, "");
  text = text.replace(/^\s*[-*+]\s+/gm, "");
  text = text.replace(/^\s*\d+\.\s+/gm, "");
  text = text.replace(/`([^`]+)`/g, "$1");
  text = text.replace(/\*\*([^*]+)\*\*/g, "$1");
  text = text.replace(/\*([^*]+)\*/g, "$1");
  text = text.replace(/__([^_]+)__/g, "$1");
  text = text.replace(/_([^_]+)_/g, "$1");
  text = text.replace(/[ \t]+\n/g, "\n");
  text = text.replace(/\n{3,}/g, "\n\n");
  return text.trim();
}

function spokenScript({ name, talkTitle, summary, notes }) {
  const title = String(talkTitle ?? "").replace(/\s+/g, " ").trim();
  const parts = [`${name}. ${title}.`, "Quick summary.", summary.trim()];
  if (notes) {
    parts.push("In-depth notes.", notes);
  }
  return parts.join("\n\n");
}

function splitOversized(text, max) {
  if (text.length <= max) return [text];
  const sentences = text.split(/(?<=[.!?])\s+/);
  const out = [];
  let buf = "";
  for (const sentence of sentences) {
    if (sentence.length > max) {
      if (buf) {
        out.push(buf);
        buf = "";
      }
      for (let i = 0; i < sentence.length; i += max) {
        out.push(sentence.slice(i, i + max));
      }
      continue;
    }
    const next = buf ? `${buf} ${sentence}` : sentence;
    if (next.length > max) {
      out.push(buf);
      buf = sentence;
    } else {
      buf = next;
    }
  }
  if (buf) out.push(buf);
  return out;
}

function chunkText(text, max = CHUNK_CHARS) {
  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const chunks = [];
  let current = "";
  for (const para of paragraphs) {
    const pieces = splitOversized(para, max);
    for (const piece of pieces) {
      const next = current ? `${current}\n\n${piece}` : piece;
      if (next.length > max && current) {
        chunks.push(current);
        current = piece;
      } else {
        current = next;
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function withTimeout(promise, ms, label) {
  let timer;
  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(
          () => reject(new Error(`${label} timed out after ${ms}ms`)),
          ms,
        );
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function collectStream(stream) {
  const chunks = [];
  for await (const chunk of stream) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

async function synthesizeChunk(tts, text) {
  const { audioStream } = tts.toStream(escapeXml(text));
  const buffer = await withTimeout(
    collectStream(audioStream),
    CHUNK_TIMEOUT_MS,
    "Edge TTS stream",
  );
  if (!buffer.length) {
    throw new Error("Edge TTS returned empty audio");
  }
  return buffer;
}

async function synthesize(text) {
  const chunks = chunkText(text);
  const tts = new MsEdgeTTS();
  await tts.setMetadata(VOICE, FORMAT);
  const parts = [];
  try {
    for (let i = 0; i < chunks.length; i++) {
      const label = `${i + 1}/${chunks.length}`;
      let lastError;
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          parts.push(await synthesizeChunk(tts, chunks[i]));
          lastError = null;
          break;
        } catch (err) {
          lastError = err;
          tts.close();
          await tts.setMetadata(VOICE, FORMAT);
          await sleep(1000 * attempt);
        }
      }
      if (lastError) {
        throw new Error(`chunk ${label}: ${lastError.message ?? lastError}`);
      }
      if (i < chunks.length - 1) await sleep(CHUNK_PAUSE_MS);
    }
  } finally {
    tts.close();
  }
  return Buffer.concat(parts);
}

async function readMeta(id) {
  try {
    const raw = await readFile(path.join(AUDIO_DIR, `${id}.meta.json`), "utf8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function processSpeaker(filename) {
  const id = filename.replace(/\.md$/, "");
  const raw = await readFile(path.join(SPEAKERS_DIR, filename), "utf8");
  const { data, content } = matter(raw);
  const notes = markdownToSpeech(content);
  const spoken = spokenScript({
    name: data.name,
    talkTitle: data.talkTitle,
    summary: String(data.summary ?? ""),
    notes,
  });
  const digest = hashSpoken(VOICE, spoken);
  const meta = await readMeta(id);

  if (!force && meta?.hash === digest) {
    console.log(`skip  ${id} (unchanged)`);
    return "skipped";
  }

  console.log(`tts   ${id} (${spoken.length} chars, ${chunkText(spoken).length} chunks)`);
  const audio = await synthesize(spoken);
  await writeFile(path.join(AUDIO_DIR, `${id}.mp3`), audio);
  await writeFile(
    path.join(AUDIO_DIR, `${id}.meta.json`),
    JSON.stringify(
      {
        voice: VOICE,
        hash: digest,
        chars: spoken.length,
        bytes: audio.length,
        updatedAt: new Date().toISOString(),
      },
      null,
      2,
    ) + "\n",
  );
  console.log(`wrote public/audio/${id}.mp3 (${(audio.length / 1024 / 1024).toFixed(1)} MB)`);
  return "wrote";
}

async function main() {
  await mkdir(AUDIO_DIR, { recursive: true });
  const files = (await readdir(SPEAKERS_DIR))
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .sort();
  const selected = only.length
    ? files.filter((f) => only.includes(f.replace(/\.md$/, "")))
    : files;
  if (only.length && selected.length !== only.length) {
    const missing = only.filter((id) => !files.includes(`${id}.md`));
    throw new Error(`Unknown speaker id(s): ${missing.join(", ")}`);
  }

  let wrote = 0;
  let skipped = 0;
  for (const file of selected) {
    const result = await processSpeaker(file);
    if (result === "wrote") wrote += 1;
    else skipped += 1;
  }
  console.log(`done  ${wrote} generated, ${skipped} skipped`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
