---
name: Beato Bongco
role: CEO & Co-Founder
company: anycase.ai
order: 3
talkTitle: "Public on Paper: Trust Starts Before the Answer"
summary: >-
  Beato builds legal AI in a country where the law is public but access depends
  on who you know. Before anycase could be a smarter search engine it had to be
  a data lake, which is why some of its pipelines start on a motorcycle: a data
  runner visits around twenty government agencies a week for documents that cost
  500 pesos a page, arrive as rotated scans, or take nine months to release. He
  walks through why models hallucinate, how grounding fixes it, why evaluations
  outlive the models they test, and why a lawyer, not an engineer, has the final
  say on every correction. His closing point: the work that makes an answer
  trustworthy all happens before the first word appears.
photo: ./_assets/beato-bongco/headshot.png
transcript: |
  [00:00:00] **Beato Bongco:** Hey everyone! Okay, this thing is on. Kumusta? Has everyone stayed awake?

  [00:00:08] **Beato Bongco:** Hey! Great crowd response. I hope I don't put you to sleep with my talk. Because I guess I was a bit worried when Alexis invited me here because I said, Wait na, I'm not a designer. So I thought, hmm, how would I add value kaya to a room of designers? and I thought, why don't I just share my experience of what experience is like building an AI startup in the Philippines and what are the problems we see here in the Philippines.

  [00:00:36] **Beato Bongco:** So if I see you guys getting sleepy later when I'm talking about data, I don't know, I'll just mix some stuff up, right? So I guess a bit of a background, a bit about my background. Not a lot of people know this but before I got into tech, the first college course or my course in college was actually information design.

  [00:00:57] **Beato Bongco:** Because I really respected designers. I found it so cool that as a designer you could use your mind and your taste to see things that are not there, that people don't see, right? That other normal people don't see. But I shifted even before my first year into MIS, the same course as Alexis,

  [00:01:17] **Beato Bongco:** to make games. And I actually spent a lot of my college life cutting glass to build games. So, that's the kind of person I am. I always kind of followed my passion. And eventually, it kind of led me to where I am. My career is mostly, my background is mostly engineering. I've been a front-end engineer, back-end engineer, data engineer. I got into data science consultancy, and I started doing AI product engineering. And I ended up

  [00:01:48] **Beato Bongco:** working for companies in Singapore and Tokyo, working on chatbots, RAG, NLP. And this is kind of like how Anycase started, right? So, what is Anycase? We're a legal AI startup in the Philippines. And there are 14,000 legal professionals and students on the platform right now who use us to accelerate their legal research, analysis, and drafting workflows.

  [00:02:19] **Beato Bongco:** Just last month, we've had 831,000 legal questions answered, and on aggregate, we saved around 14 hours of work for Filipino lawyers and legal professionals.

  [00:02:36] **Beato Bongco:** Okay, so this is something I want you guys to understand about the domain we're operating in. The law is public. Whether you believe in the law or not. If you kill someone, you're gonna go to jail, right? So whether you believe it or not, as a Filipino, you're bound by Philippine law. But access to the law is actually very dependent on who you know and where you are. Let me talk about that a little bit.

  [00:03:06] **Beato Bongco:** This is the average experience for a Philippine lawyer when they need to get documents that they require for their work. So the first experience of Philippine lawyers or even a layman who find the law is you go on Google. We interviewed hundreds of lawyers before anycase became the product of this today. And we found out that a lot of lawyers when they're missing a document, they go to Google and they type it in.

  [00:03:33] **Beato Bongco:** If they're lucky, they actually get a gift and they go to the agency website, right? So if it's up, they actually can get the document, download it. But if it's not, and that's actually pretty frequent, you know, they have to try somewhere else. Go fish, right? So what do you do when you can't find the legal document from an agency that's supposed to come from the agency? This is actually what happens.

  [00:04:01] **Beato Bongco:** They look for an unofficial copy from their law school network, fraternity network, or if they're lucky and they work in a firm, they actually have someone like a librarian or a legal researcher or a paralegal who can send it to them via Fiverr. And if you don't have that kind of network, what we've seen lawyers do is they actually go to this platform called Scribe or Scrib. This is like a platform where you can upload PDFs and other people can download them.

  [00:04:31] **Beato Bongco:** So it's kind of like you're rolling the dice, right? You can pick up a PDF from a open source place called Scribe and just hope that it's the actual canonical legal document. But it's a lot to ask because as a lawyer, if that document is wrong or tampered, you could be risking your career. So, just try to put it on a layman level. If you want to understand the law, you have to go through a lot of these rules.

  [00:04:57] **Beato Bongco:** So, what if you can't find the document on scribe, right? What's the next step? You actually have to go through a formal process of writing a letter and then emailing an agency, say PIR. You want the latest tax issuances. And then you have to wait. So I'll share some more stories later about how this process actually goes in practice.

  [00:05:23] **Beato Bongco:** But if you find a period of them actually responding to your request for information too long, They actually have to go through Manila traffic and go to the actual office for a physical follow-up.

  [00:05:40] **Beato Bongco:** So now, I'm going to share some more stories. So we've been building a data lake of Philippine data for the past three years. And some of the experiences that me and my team have had were pretty shocking. There's this one instance where an agency, and they won't be named, actually charged us 500 pesos per page. We only needed 22 pages. We paid 11k for documents.

  [00:06:08] **Beato Bongco:** Can you imagine what the experience is like for a regular human being, not a company? What if I need those docs? Do I have to shell out 11k just to get docs for my case? And they didn't even allow us to get digital copies.

  [00:06:22] **Beato Bongco:** We've had various experiences like, okay, you can get the docs, but you need to go through our photo-plugging machine and it's 100 pesos per page. Like, how come? Like, why? Right? It doesn't make any sense. We were also slapped with like really weird rules like, okay, you need to bring a flash drive, but actually, no, we don't allow flash drives. You need to bring a portable hard drive, and then we'll bring it, we'll give it back to you with the files, right?

  [00:06:48] **Beato Bongco:** So these files can be in various formats. Sometimes they're nice text-based PDFs, but other times they're actually scans and sometimes they're like, you know, rotated to the side or there's one page that's missing and we have to deal with all that stuff.

  [00:07:06] **Beato Bongco:** Another more story I have, me and my team have when collecting the data is we had to actually wait 9 months for one agency to give us their documents. 9 months and we would actually go there 2 to 3 times a week and say, hello can we have our documents? So that's real experience from the field right? And this is the worst part. They wouldn't even tell us why the request was taking so long.

  [00:07:35] **Beato Bongco:** They just say, sir, it's under review. Or, sir, the person that's handling this is on vacation. Why? So this is the frustration from which anycase was born. And this is the problem we're solving. Philippine law is fragmented, under-digitized, and under-tooled.

  [00:08:00] **Beato Bongco:** They're real photos from the field. And that handsome person over there is Puyarayak. He's our data runner. More on him later.

  [00:08:09] **Beato Bongco:** So, when we first started Anycase,

  [00:08:12] **Beato Bongco:** I'm a big search nerd and an engineer. And I thought, ha, I can solve anything with coding. But the truth is, that's not true at all. The coding part was just the tip of the iceberg. I thought I was building a smarter search engine.

  [00:08:30] **Beato Bongco:** What would you search for if there's no data? We actually had to build the data lake first. And what was surprising for me is actually that our data pipelines, some of them, they start on a motorcycle. So this is Kuya Ryan, I pointed him out a while ago. His day-to-day job is everyday he has to actually go to 4 or 5 government agencies.

  [00:09:00] **Beato Bongco:** with traffic, with the smog and pollution, he has to go out there and physically follow up or ask for books, and he hits around 20 agencies every week. So what he does is he gets the physical copies and he brings it to us, and then we scan it, OCR it, and then we have a process where we kind of bet that the data is complete. So what we ended up building was not a smarter search engine,

  [00:09:27] **Beato Bongco:** but rather what we call the legal intelligence layer of the Philippines. This is a process that's not just AI-driven. It's a lawyer-in-the-loop process, meaning at every step that requires human judgment and checking, we actually have real lawyers doing the work. The data engineers are part of the process also and help clean up the data, process it, cut it up properly, and our software and AI systems integrate them with the regular basis.

  [00:09:57] **Beato Bongco:** intelligence player, powers AI-powered workflows like legal research, analysis, and first-class traffic.

  [00:10:05] **Beato Bongco:** So our NPS data pipeline handles around 170,000 documents and every day we check if there are new documents. So again, software is just one part of the equation, right? Part of this data pipeline is the motorcycle that you just saw. So we scan OCR and store the documents, our lawyers then check if they

  [00:10:27] **Beato Bongco:** documents that we were given for public there are data engineers clean and processing and this runs at every 24 hours so now that we have the data you think is that it okay you just need to get the data feed it into ai and that's it right you have a good legal ai for utilities but this is not really true i'm sure a lot of you have used chachi dd god gemini copilot um what have you right

  [00:10:57] **Beato Bongco:** How many here have experienced a incorrect answer?

  [00:11:03] **Beato Bongco:** A lot? A lot? Is it like almost 100%? Yeah, a lot of people have experienced it. And I have to explain this a lot to law students when I give talks in law schools. Why do LLMs do this, right? It's called hallucination. I'm sure some of you have heard about it. But what is actually happening, right? So the answer is, you know the models aren't doing anything nefarious. They're not trying to mislead you.

  [00:11:31] **Beato Bongco:** They're not even trying to lead you astray. They're essentially just doing what they were trained to do. And they're trying to finish the sentence. Without going into too much technical detail, think about models as these machines that are fed the entirety of human text. And their first training objective is complete the sentence, right? So what we're trying to do is just produce fluency. If you have a legal problem, it's going to try to give you sensible legalese.

  [00:12:01] **Beato Bongco:** If you put a rap, it's going to try to rap. It's going to give you mid-rap. If you put a story, it will try to finish a story. It's just trying to finish the sentence. But nothing in the training objective of a model actually does fact-checking. It's just not part of the process.

  [00:12:22] **Beato Bongco:** stage so this is where we come in how do you stop a model from hallucinating you need to ground the model so this means you take off your shoes and you know you step around and start meditating i'm just kidding grounding is different in the aedrill what you do is you essentially give the ai AI, updated information of the world. AI models are trained in such a way that there's a knowledge cutoff.

  [00:12:52] **Beato Bongco:** They do it usually every few months, they release an update, and now the model knows a bit more about the world. But what happens when the world changes? And the model's last training cutoff was a couple of months ago. We actually need to update it with information. And the best analogy I can give for non-technical people is imagine if you were called in class by your teacher and you were supposed to read something last night. And when they ask you a question, you're like, oh, no, what do I do?

  [00:13:22] **Beato Bongco:** So imagine grounding or grad, the technique of grounding, as your classmate taking out a piece of paper, writing down part of the answer or the facts that would lead to the answer, giving it to you, and you reading it here, and giving the answer. That's how grounding works. That's essentially how big part of anycase works. We ground the model so that the information you get is accurate.

  [00:13:48] **Beato Bongco:** So now that you've grounded the model, how do you know that it's not spitting out misinformation? And the answer is evaluate, evaluate, evaluate.

  [00:14:03] **Beato Bongco:** We go through a... Actually I just wanna show this image right here.

  [00:14:09] **Beato Bongco:** life if you're working inside an NDAs. So at each stage of the process, we have lawyers validating the information that's coming in and then running tests regularly of the model to check is it hallucinating? Are we feeding people false information? And this really matters right? Because if you think about certain domains like medicine and law, if you make a mistake, someone might actually have their life ruined right? You could go to jail, lose your property or lose a large sum of money.

  [00:14:39] **Beato Bongco:** So, there are domains where accuracy matters a lot. And I think this is something I can share. If you ever think about creating your own AI product or working in AI, this is super, super, super important. I would say it's even more important sometimes than the actual kind of creating or holding a product. The evaluations are going to be forever in a way. The software you create to evaluate the model, the process you create to evaluate the model,

  [00:15:07] **Beato Bongco:** it's going to last longer than the actual model you're using because models change over time. Your evaluation can stay the same or the software you build to evaluate the model stays the same.

  [00:15:20] **Beato Bongco:** So this is how it kind of looks in practice. Every month, we run the 2025 Philippine Bar. Any days on the 2025 Philippine Bar. And this has resulted in progressive increases in its intelligence We go through a process of improving our search algorithms and prompts, right?

  [00:15:43] **Beato Bongco:** So, another thing we do that I find interesting is that for every source we add, we also create custom evaluations. And why is this needed, right? So, if you think about the barring, it just really tests if you have general legal knowledge. But how about taxation, right? BIR releases issuances, new revenue regulations a couple of times a year. And if your model is not aware of those, it can give you misinformation.

  [00:16:14] **Beato Bongco:** So every time we have this worse, we have our lawyers actually create our own bar type exam on taxation. And then we test anycase on it. So this is an example, right? Like for a certain organization, we create a real question and we have our lawyers check that anycase is giving the right answer. And we also compare it against other general purpose AI.

  [00:16:39] **Beato Bongco:** So what we found actually is when you look at the bar, the performance gap isn't super large. But when you check this at the agency level, which are faster moving, the regulations change faster than the law. And that's because a lot of the data is not even on the internet. So one thing you guys should know about models, it's garbage in, garbage out.

  [00:17:06] **Beato Bongco:** A model is only really good as the data it was trained on. So no matter how smart the model is, no matter if it's Astra or Fable or what have you, if it's not seen the model, it can only really make stuff up. That's how hallucination works.

  [00:17:23] **Beato Bongco:** So, evaluations expose failures, right? Now that we have evaluations, we can say objectively, okay, anycase is getting worse. anycase is getting better month to month. anycase gap is widening or shrinking with general purpose AI. The next step of our process after knowing how good our model is,

  [00:17:50] **Beato Bongco:** infinity legal questions is actually correction. And we found it very hard at the start of our startup journey, flashing into targeted spaces when the model would give just one specific wrong answer. It was easier for us to improve how good the model or how good our system was in aggregate, right? We would add data, we would tune search, we would change the prompt, and we would hope that that our accuracy score will go up.

  [00:18:20] **Beato Bongco:** But that's not really sustainable. Or that's not really effective when you have a user who reaches out to us and says, hey, how come this answer that anycase gave me was wrong? So enter, dot, dot. This is a governed correction that we created. The acronym stands for Lawyer-Cadentated and Governed Data Architecture. So essentially, it's a process that puts the domain expert in the middle.

  [00:18:48] **Beato Bongco:** So I guess kind of relating it to the top of my level, there's a lot of fear, right? There's a lot of fear, uncertainty, there's a lot of thought about AI. But I think our perspective at anycase at least is you should put domain experts in the center, right? And maybe trying to relate this to design, sure, a lot can spit out a ton of design, but if you really look at it hard enough,

  [00:19:15] **Beato Bongco:** middle of the curve, right? It's kind of like a very pale curve. You won't have wild, outrageous ideas like using plot or even catchy ideas. You kind of have mid-software design and things like that, right? So you do need to put the human at the center and that's like our firm belief, right? So, PLDR, how that works is when someone tells us we have a wrong answer. The first part of the process is we have our lawyer's data that diagnoses the problem.

  [00:19:45] **Beato Bongco:** Are we missing data? Did it misinterpret the facts of the case? Was this law superseded? Then they'll work on correction. And we build a system that empowers them to actually edit it themselves, not just have to rely on engineers to gatekeep the fixes. They fix it themselves and then they can

  [00:20:06] **Beato Bongco:** the same query that anycase was wrong, and check whether their fix actually corrected it. So this is all auditable. There's an audit trail, and you can see, oh, attorney so-and-so edited this, right? And it can only pass into production when the head of our legal intelligence team, who is a lawyer, gives a thumbs up. So I think this is how AI systems should be built. We should never forget that there should be a human in the loop.

  [00:20:34] **Beato Bongco:** I think especially for fields like law, medicine, and other fields where the cost of getting things wrong is really high, you should never allow systems to be fully automated. I don't know if anyone here has watched Minority Report. Like, any sci-fi fans here watch that classic? Yay! We have a few hands here. I think that's essentially a really, really bad outcome for us.

  [00:21:00] **Beato Bongco:** Imagine a predictive justice system that actually says, hmm, your profile looks really sketchy. In the next two years, you're gonna commit the crime, right? We don't want that. So we need to build, as we're used now, we need to think about including the humans in the loop.

  [00:21:19] **Beato Bongco:** So yeah, the doubt puts lawyers in control. Our lawyers don't need to wait for engineers to help them out. They can upload docs when users say, Hey, we're missing this Supreme Court case or the title is slightly off, the date is wrong, this law has been superseded. And again, it's fully governed by our lawyers and actually the other people in the company can't even edit the metadata, only our lawyers can.

  [00:21:48] **Beato Bongco:** So this kind of all flows into our mission vision. Our mission at NEA is that every lawyer can help 10x more Filipinos. We want to augment lawyers, not replace them. In the Philippines, we have 117 million people and only 100,000 lawyers. And when I talk to other lawyers who've been in the practice for a long time, they say, You know that number, 100,000 lawyers? It's not even accurate.

  [00:22:17] **Beato Bongco:** In practice, there are actually less lawyers practicing. Maybe around 50. So if you think about that, a lot of Filipinos don't have access to a lawyer. Before I started anycase, I didn't even know any lawyers I could ask to help even stuff. The other concern is that a lawyer is super expensive. One hour of a lawyer's time in NCR on the low end, it's around 5,000 pesos.

  [00:22:45] **Beato Bongco:** And if you think about minimum wage, that's 750-ish pesos a day. How long does someone have to save up to consult a lawyer? It's around a week of wages.

  [00:22:58] **Beato Bongco:** So it's our mission to empower lawyers with AI so they can multiply their effect. We don't want to replace them. Why would you replace a quantity that's already small in the Philippines, right? We want to multiply their efforts so every Filipino can afford legal services.

  [00:23:16] **Beato Bongco:** So now that I've shown you a bit about how the burger is made so to speak, you've seen all of what happens at the back before the answer is even generated. I still don't want you to take my word for it. Even if I showed you sexy graphs on high accuracy, we don't make citations of and things like that, I don't think you should ever accept anyone telling you that at face value.

  [00:23:45] **Beato Bongco:** responsible use of AI always means that you can trust that we've done the work but you need to verify it. At the end of the day, you're liable for whatever slob you put out there. If you're using AI for work and it's working for you, that's great. But if you use AI and you actually do something wrong, it's not AI's fault. It's yours. So you should be able to really verify everything you do with AI. And it's your responsibility possibility to double check. So how we

  [00:24:15] **Beato Bongco:** bake it into the design of anycase is every claim that it makes so say I ask over here, is ignorance of the law an excuse? And any case says, no, because check out Article 3 of the Civil Code of the Philippines. So if you click that pink button over there, you'll actually get a canonical copy of the actual Republic Act of the Civil Code and

  [00:24:41] **Beato Bongco:** and to point you to the article 3 of the law that actually applies to the claim that Ben Nguyen was making. So I encourage you, if you ever use AI, try to use the tools that allow you to verify.

  [00:24:56] **Beato Bongco:** So with that, I'll close my talk. And I just want you to take away, what I want you to take away from this talk is a lot of work goes into the creation of these models, and you should never take answers at face value. A lot of the work that makes these models trustworthy happens before the first word comes out. Invisible work is a product. Thank you.

  [00:25:27] **Moderator:** Thank you so much, Beato. That was so interesting. And now we know we can't excuse our ignorance against anything. Alexis, we have some questions for the audience. Yeah? Yes. See, I told you. You do well. Even if you're not on the stage. Thank you, thank you. So, one interesting question that you guys sent in

  [00:25:56] **Moderator:** That's very funny.

  [00:25:58] **Moderator:** was, did you ever let anycase take the bar exam? And if yes, how did it go? It was on the slide.

  [00:26:08] **Beato Bongco:** I think it bears repeating. anycase takes the bar exam every month, the 2025 bar exam. So when 2026 comes out with the answer key, we'll take it every month as well.

  [00:26:20] **Moderator:** Okay. Next question, I think for the more business-oriented people. Being selfless and and like using or deciding to take one or building a law as a software is interesting, but how do you really start on really doing a sustainable business model? It's like a founder question. How do you find a sustainable business model?

  [00:26:48] **Beato Bongco:** That's a really interesting question and maybe the best piece of advice I can give is when you start something, Don't be afraid to launch it before it's perfect. It will never be perfect. I think a lot of designers can relate to this, right? Because I think designers are professionals. You should launch even before you're ready so you can get feedback. And in terms of sustainability, one thing we did right was we started charging early. Even before the product was complete, it was super junky.

  [00:27:17] **Beato Bongco:** I mean, I wish I had a slide to show you what the anycase looked like at the beginning. It was pretty bad and even my co-founders were like, should we rebound? I was like, yeah we should, we need to get feedback. So don't be afraid to find your true fans at the start because one of the best signals of the market, that the market can give you, that your idea is worth pursuing, is if people are actually willing to open their wallets and throw down even a small amount of money.

  [00:27:44] **Moderator:** Okay, next question. What kind of games do you play? What kind of games did you play?

  [00:27:51] **Beato Bongco:** Oh, I actually vibe-coded my own games. So, I spent a while ago with it. I got into tech because I wanted to make games. But honestly, I don't think I was ever craft enough to make 3D games and stuff like that. So when F.L.O.D. and OpenAI got really good, I started vibe-coding my own dream game. And I kind of play it when I'm waiting for my agents to finish running.

  [00:28:15] **Moderator:** Tell us more about Sanctuary. What are the games that you play? Usually a battle, a YouTube, or a puzzle base?

  [00:28:25] **Beato Bongco:** Are you sure? You guys might get cringed out here. I'm a big Final Fantasy Tactics fan. So the game I created is like a cross between Final Fantasy and chess. What? Did you guys play that? Final Fantasy and chess? Okay, maybe you're a little off. Sorry, I was just cringing right now. You outed me.

  [00:28:48] **Moderator:** Okay, this is an interesting question. My sibling is still in law school.

  [00:28:55] **Moderator:** How can they use any of these? You know, being independent.

  [00:29:00] **Beato Bongco:** That's a really good question. So one big problem with AI is I kind of liken it to the advent of like Waze and Google Maps. It can atrophy your brain. For example, for me, because I use Waze a lot, I'm not very good at directions. So my best answer to that is you can use LLMs for AI systems in such a way that it actually fuels your curiosity.

  [00:29:27] **Beato Bongco:** So what I like to do in my off time is I actually talk to ChatGPT and I try to learn some stuff. I'm not a lawyer by trade, so I try to learn about Finiteam more. ChatGPT and then when anycase became good enough, I started asking anycase, what happens if my Tito dies and then he has adopted children, will they get what part of the essay? So you can just kind of be curious about AI.

  [00:29:50] **Beato Bongco:** My best advice is try to go deeper. Don't accept the basic value answer. I try to ask it, why is the answer like that? Can you give me the first principles behind it? And then just keep on asking questions and you'll find that it's an infinitely patient mentor. In fact, I think Steve Jobs once said, wow, it would be a dream for you to be able to talk to someone like Cato and Aristotle.

  [00:30:20] **Beato Bongco:** can because these LLMs have ingested the great works. So you can actually say, why don't you act like Seneca or someone and advise me on my problems and tell me how my thinking is wrong. You can use LLMs to kind of sharpen your thinking. But if you are a passive future market, it's kind of like TV, your brain's going to run.

  [00:30:41] **Moderator:** Yeah, that's I think right the judgment of Seneca. Even trying to or deciding to take on that persona of Seneca and his perspective.

  [00:30:57] **Moderator:** Here's a good question. Law firms handle highly confidential data. How do you address client concerns around legal privacy? I guess I'm privileged and sure, right? Our case info isn't used to create underlying models.

  [00:31:14] **Beato Bongco:** Ah, I love that question. I get that a lot. So we're fully compliant with the Data Privacy Act. We have our own media and everything. And we have internal policies in place that no one in the company can actually view your data unless we get your consent. Why do we need to view your data with consent? It's when you complain about an answer being wrong. We need to check the case, so we need your consent. So we try to model this how you interact with a real lawyer. We try to have a pseudo-form of a very client privilege.

  [00:31:43] **Beato Bongco:** And we make sure that no one else can view your data. Like, per customer, it's logically separated.

  [00:31:50] **Moderator:** Cool. Okay. Maybe this is the last question. Is there anycase, or which LLM does the client use?

  [00:32:00] **Beato Bongco:** Oh, proprietary secrets. Actually, we're not very faithful to providers, right? For us, it's whatever LLM talks or evals, that's what we use. And we make sure that every provider we use, contractually they're obligated or they're not allowed to train on any of the inputs you give it. So we have a leaderboard of like 100 plus LLMs and we all have their bar accuracy scores, so we pick the highest up.

  [00:32:30] **Moderator:** I think we kind of saw this earlier, right? A few days ago there was an outage in a garage. What happened then?

  [00:32:41] **Moderator:** Because you were using frontier models.

  [00:32:44] **Beato Bongco:** Yes, yes. Yeah, going back to us, I think when you design AI products, you have to kind of plan for how they just happen. There's no provider that has 100% of time. You have to have fallback models that should perform well enough on your desk.
---

Beato was worried about being invited, because he is not a designer and had to work out how to add value to a room full of them. His answer was to talk about what building an AI startup in the Philippines is actually like, and the problems he sees from here.

His first course in college was information design, because he respected designers: the idea that you could use your mind and your taste to see things that are not there and that other people do not see. He switched to MIS before the end of first year to make games, and spent much of college doing that. His career since has been engineering: front end, back end, data engineering, data science consultancy, then AI product engineering, working for companies in Singapore and Tokyo on chatbots, RAG, and NLP. That is how anycase started.

**anycase** is a legal AI startup with 14,000 legal professionals and students on the platform, used to speed up legal research, analysis, and drafting. Last month it answered 831,000 legal questions and, in aggregate, saved Filipino lawyers and legal professionals around 14 hours of work.

### The law is public. Access to it is not.

Whether or not you believe in the law, as a Filipino you are bound by it. But getting to it depends on who you know and where you are.

They interviewed hundreds of lawyers before the product existed, and this is the path a lawyer takes to find a document:

1. **Google it.** If lucky, land on the agency website and download it, assuming the site is up. Frequently it is not.
2. **Ask the network.** An unofficial copy from a law school or fraternity network, or, in a firm, from a librarian, legal researcher, or paralegal.
3. **Roll the dice on Scribd.** Download a PDF somebody uploaded and hope it is the canonical document. That is a lot to ask of a lawyer whose career is on the line if the file is wrong or tampered with.
4. **Write a formal letter** and email the agency, then wait.
5. **Go there in person** through Manila traffic to follow up.

### What three years of collecting data actually looked like

He and his team have been building a data lake of Philippine legal data for three years, and some of it was shocking:

- One agency (unnamed) charged them **500 pesos per page.** They needed 22 pages, so they paid 11,000 pesos, and were not allowed digital copies. For a regular person with a case, that is the price of entry.
- Elsewhere: you can have the documents, but only through our photocopying machine, at 100 pesos a page.
- Rules that changed mid-process: bring a flash drive, actually no flash drives, bring a portable hard drive and we will hand it back with the files on it.
- Formats ranging from clean text PDFs to scans rotated sideways with a page missing.
- **Nine months** of waiting on one agency, visiting two or three times a week to ask, and never being told why. Just "it's under review" or "the person handling this is on vacation."

That frustration is where anycase came from. **Philippine law is fragmented, under-digitized, and under-tooled.**

### Some pipelines start on a motorcycle

He is a search nerd and an engineer, and he assumed he could solve this with code. The coding turned out to be the tip of the iceberg. He thought he was building a smarter search engine, but there was nothing to search, so they had to build the data lake first.

Which is why one of their data pipelines begins with Kuya Ryan, their data runner, who visits four or five government agencies a day, around twenty a week, through traffic and smog, to physically follow up and collect copies. Those come back to be scanned and OCR'd, then checked for completeness.

What they built is not a smarter search engine but what he calls the **legal intelligence layer** of the Philippines. It is not purely AI-driven, it is **lawyer-in-the-loop:** at every step requiring human judgment, real lawyers do the work, data engineers clean and process alongside them, and the software integrates the result. The pipeline handles around 170,000 documents and checks for new ones every 24 hours.

### Why models hallucinate

Having the data is not enough, and he asked how many people had gotten a wrong answer from an AI. Nearly every hand.

He explains this a lot in law schools. The models are not being nefarious or trying to mislead you. They are doing exactly what they were trained to do: **finish the sentence.** Fed the entirety of human text, the training objective is fluency. Give it a legal problem and it produces sensible legalese. Give it a rap and it raps, mid rap, but it raps. Nothing in the objective involves fact-checking. That is simply not part of the process.

**Grounding** is the fix: give the model current information about the world, because training has a knowledge cutoff and the world moves. His analogy for non-technical people: you were supposed to read something last night, the teacher calls on you, and a classmate slides you a piece of paper with the facts on it. You read it out and answer correctly. That is grounding, and it is a big part of how anycase works.

### Evaluate, evaluate, evaluate

Once you have grounded a model, how do you know it is not producing misinformation? Lawyers validate the information coming in at each stage, and they run tests on the model regularly to check for hallucination.

This matters more in some domains than others. In medicine and law a mistake can ruin a life: jail, property, large sums of money.

His strongest piece of advice for anyone building an AI product: **evaluations are sometimes more important than the product work itself, because they outlive the model.** Models change. The software and the process you build to evaluate them stay.

In practice:

- Every month, anycase takes the **2025 Philippine Bar**, which has produced steady increases in measured performance as they improve search algorithms and prompts.
- For every new source they add, their lawyers write **custom evaluations.** The bar exam only tests general legal knowledge. Taxation moves separately: the BIR issues new revenue regulations several times a year, and a model unaware of them will confidently mislead you. So their lawyers write a bar-style exam on taxation and test anycase against it, then compare against general purpose AI.

What they found: on the bar exam the performance gap is not large. **At the agency level the gap is wide**, because those regulations move faster than statutes and a lot of that data is not on the internet at all. Garbage in, garbage out. A model is only as good as the data it has seen, and if it has not seen the material, all it can do is make things up.

### Correction, with a lawyer holding the pen

Evaluations expose failures, so they can say objectively whether anycase is getting better month over month and whether its gap with general purpose AI is widening or shrinking.

Fixing a specific wrong answer turned out to be much harder than improving the system in aggregate. Early on they could add data, tune search, change the prompt, and hope the accuracy score rose. That does not help the user who writes in asking why the answer they got was wrong.

So they built a governed correction process, which he describes as a lawyer-curated and governed data architecture (the acronym is hard to make out in the recording). It puts the domain expert in the middle:

1. A lawyer diagnoses: is data missing, did it misread the facts of the case, has this law been superseded?
2. The lawyer applies the fix **themselves**, with tooling built so engineers are not gatekeeping edits.
3. They re-run the same query to confirm the fix worked.
4. Everything is auditable, with a trail showing which attorney edited what.
5. It only reaches production when the head of their legal intelligence team, a lawyer, approves it.

Lawyers can upload documents when a user reports a missing Supreme Court case or a wrong title, date, or superseded law, and metadata is locked to lawyers. Nobody else in the company can edit it.

He thinks this is how AI systems should be built. In law, medicine, and anywhere the cost of being wrong is high, **never allow full automation.** His reference point for the bad outcome is Minority Report: a predictive justice system deciding your profile looks sketchy and you will commit a crime in two years.

He also connected it back to the room: a model can produce a mountain of design, but look closely and it sits in the middle of the curve. No wild or outrageous ideas. Put the human at the center.

### Why augment rather than replace

anycase's mission is that **every lawyer can help ten times more Filipinos.**

The arithmetic: 117 million people and about 100,000 lawyers, and experienced practitioners tell him the real number in active practice is far lower. Before starting anycase he did not personally know a lawyer he could ask for help. And an hour of a lawyer's time in NCR starts around 5,000 pesos, against a minimum wage of roughly 750 pesos a day. That is about a week of wages for one consultation.

So the goal is multiplication, not replacement. Why would you replace a supply that is already this scarce?

### Verify everything, including him

Having shown how the burger gets made, he said he still does not want anyone taking his word for it. Even with accuracy graphs on screen, you should not accept that at face value from anyone.

Responsible use of AI means you can trust that the work was done and you still verify it. **You are liable for whatever slop you put out.** If you use AI and get something wrong, that is on you, not the AI.

They designed for that: every claim anycase makes is attached to its source. Ask whether ignorance of the law is an excuse, and the answer points to Article 3 of the Civil Code with a button that opens a canonical copy of the actual Republic Act at the relevant article. His encouragement: use tools that let you verify.

His closing line: a great deal of work goes into making these models trustworthy, and almost all of it happens before the first word comes out. **Invisible work is the product.**

### Q&A

**Has anycase taken the bar exam?** Yes, every month, using the 2025 bar. When the 2026 answer key is released they will run that monthly too.

**How do you find a sustainable business model?** Do not be afraid to launch before it is perfect, because it never will be, and he thinks designers in particular will relate to that. Launch early to get feedback. On sustainability, the thing they got right was **charging early**, while the product was still junky enough that his co-founders asked whether they should hold off. One of the best signals a market can give you is somebody willing to open their wallet, even for a small amount.

**What games do you play?** He got into tech to make games and never felt his craft was good enough for 3D, so now he vibe codes his own: a cross between Final Fantasy Tactics and chess, which he plays while waiting for his agents to finish running.

**How should a law student use this?** Carefully, because AI can atrophy your brain the way Waze ruined his sense of direction. Use it to fuel curiosity instead. He talks to models to learn things outside his own field, and once anycase was good enough he started asking it real questions about inheritance and adoption. Push past the first answer: ask why, ask for the first principles behind it, keep going. It is an infinitely patient mentor, and these models have ingested the great works, so you can ask one to argue as Seneca and tell you where your thinking is wrong. Consume it passively, like television, and your brain goes soft.

**Law firms handle privileged data. How do you address confidentiality?** They are fully compliant with the Data Privacy Act, with internal policies so nobody at the company can view your data without consent. The one case where they ask for consent is when you report a wrong answer and they need to inspect the case. They model it on how you would work with a real lawyer, a pseudo form of attorney-client privilege, with each customer's data logically separated.

**Which model do you use?** They are not loyal to providers. They maintain a leaderboard of more than a hundred LLMs with bar accuracy scores and use whichever performs best on their evaluations, and every provider is contractually barred from training on customer inputs.

**There was a provider outage recently. What happened?** Plan for it. No provider is up 100% of the time, so you need fallback models that perform well enough on your own evaluations.
