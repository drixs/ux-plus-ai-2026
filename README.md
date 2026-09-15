# UX+AI 2026: Speaker Notes

A simple, fast site that compiles notes, slide photos, and transcripts from each
speaker at the UX+AI 2026 conference, for designers who couldn't attend.

Built with **Astro** + **Tailwind CSS**. Static output, deploys to **Vercel**.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output → dist/
npm run preview  # preview the production build
npm run tts      # regenerate speaker "read out loud" audio (Edge neural)
```

## Add a speaker

Each speaker is one markdown file in `src/content/speakers/`.

1. **Copy the example:** duplicate `src/content/speakers/1-example-speaker.md`
   and rename it, e.g. `2-kevin-ong.md`. The filename (minus `.md`) becomes the
   URL: `/speakers/2-kevin-ong`.
2. **Add images:** create a folder under
   `src/content/speakers/_assets/<slug>/` and drop in the headshot and a
   `slides/` subfolder of slide photos. Astro optimizes them automatically.
3. **Fill the frontmatter:**

   | Field        | Required | Notes                                             |
   | ------------ | -------- | ------------------------------------------------- |
   | `name`       | yes      | Speaker's name                                    |
   | `role`       | yes      | Job title                                         |
   | `company`    | no       | Shown after the role                              |
   | `order`      | yes      | Controls position on the homepage (1, 2, 3, …)    |
   | `talkTitle`  | yes      | Title of the talk                                 |
   | `summary`    | yes      | One or two sentence blurb (card + top of page)    |
   | `photo`      | yes      | Relative path to the headshot                     |
   | `socials`    | no       | List of `{ label, url }`                          |
   | `slides`     | no       | List of `{ src, caption? }` slide photos          |
   | `transcript` | no       | Full transcript text. Omit → "coming soon" state  |

4. **Write the notes** in the markdown body (below the `---`). This renders as
   the "Notes" section: use headings, lists, quotes, links freely.
5. **Generate audio:** after the summary or notes change, run `npm run tts` and
   commit the updated files in `public/audio/`. The speaker page reads the
   summary and notes out loud (not the transcript). Use `npm run tts -- --force`
   to rebuild every file, or `npm run tts -- 1-albert-padin` for one speaker.

### Transcripts come later

Talks are recorded live and transcribed afterward. Leave `transcript` out at
first; the page shows a "Transcript coming soon" message. Paste the text in
once it's ready. Separate paragraphs with a blank line.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel, **Add New → Project** and import the repo.
3. Vercel auto-detects Astro (build `astro build`, output `dist`). Deploy.

No environment variables or adapter needed; it's a static site.
