---
name: Xinni Chng
role: UX Lead, AI UX Workflows
company: Google
order: 6
talkTitle: What is an AI native designer?
summary: >-
  Nobody is truly AI-native (vibe coding is barely a year old), but designers
  can become AI fluent. Xinni walks through her own agent-first workflow at
  Google, then takes apart three industry myths: Figma is dead, AI will replace
  designers, and the design process is dead. She closes with a five-minute AI
  101 and a practical brief: build your own tools, stay close to engineering,
  and stay in the room where human risk is high.
photo: ./_assets/xinni-chng/headshot.png
transcript: |
  [00:00:00] **Xinni Chng:** Hi Manila!

  [00:00:03] **Xinni Chng:** Okay, hi, my name is Xinni. I work as a designer in Google. Sometimes I PM and sometimes I code. I actually don't know what I am anymore. I'm based in Tokyo, and my talk is, what is an AI native designer?

  [00:00:23] **Xinni Chng:** So I want to share more about myself. I was born in Singapore. I have a background in computer science. So I've been at YouTube and Google for about 10 years now. And when I joined Google as an intern, I was actually a Windows developer. I had a portfolio where I tried to pass off my software engineering projects as design

  [00:00:51] **Xinni Chng:** projects and somehow I got an internship but I had no idea how to use a Mac or Sketch or Figma and my intern manager joked like, did I make a mistake? So you know I had to learn the whole design process on the job and I'm a code first designer. So it's quite ironic that when AI came in, I actually feel more in my natural elements.

  [00:01:21] **Xinni Chng:** And I know that's not the case for many designers because now my role is about tracking the UX and AI space. And it involves finding a lot of data about the industry, about roles, about tooling, and speaking to folks across Google and Entropic and Cursor about how our processes are evolving and I take all of that data and try to help Google

  [00:01:50] **Xinni Chng:** designers transform their workflows and I try to do it from a place of empathy and honesty about the state of things. I also run a vibe coding community in Tokyo and Singapore. It's safe to say I'm very AI-filled. I've experimented with, for example, I used a Chinese AI to make Sailor Moon slides. This was like one shot. It's kind of amazing.

  [00:02:19] **Xinni Chng:** I've created apps and design systems. I also have 20 agents planning my life. So I am very very AI-filled.

  [00:02:30] **Xinni Chng:** But you know, back to the question, do I consider myself AI-native? I wasn't born a vibe coder, right? Because the term was only coined in February last year.

  [00:02:45] **Xinni Chng:** So I can share the story though of how I got started, that I drew. So this is me. I remember I made my first ad in Loveable and it took like 80% done. I was like, AI was like, you know, every time I asked AI, is this a good idea? And AI is going to be like, wow, you're such a genius. I mean, no one has ever thought of this before.

  [00:03:14] **Xinni Chng:** I think you're going to be the next owner of a $5 billion startup. You know, do you want to have a JavaScript snippet to get started? You know, but I'm still here. So yeah, I just have lots of apps in my graveyard. My prompting was pretty bad. Yeah, I'm just so many abandoned projects now.

  [00:03:41] **Xinni Chng:** So obviously all my startup ideas did not work. If you remember Albert's graph of how many apps are in the Apple Store now, I didn't even get there.

  [00:03:55] **Xinni Chng:** I think no one can truly be AI native, but we can be AI fluent. So I want to make today's talk practical for you so that you can take home something useful. And I would like to share how AI personally transformed my own workflows. I want to dive deep into myths like Figma is dead, and I want to end with a short AI 101 class to get you all started.

  [00:04:25] **Xinni Chng:** So we're gonna get started first with what is my workflow.

  [00:04:32] **Xinni Chng:** Okay, I want you all to guess my main design tool. Okay, hands up if you think it's Figma.

  [00:04:41] **Xinni Chng:** Okay, one or two people. Hands up if you think it's Visual Studio Code. Oh, there's a lot more people. About 10 or 20 of you.

  [00:04:52] **Xinni Chng:** Hands up if you think it's Google Chat.

  [00:04:56] **Xinni Chng:** Oh, yeah, a bit more than... It's getting more, it's getting more than VS Code. Hands up if you think it's Cloud.

  [00:05:04] **Xinni Chng:** Guys, I work for Google.

  [00:05:09] **Xinni Chng:** I'm using Google chat. And I'll show you how. Okay, so I don't really open tools anymore. I actually built my own custom agent that connects to my Google computer in the cloud. and I can ask my agent to do anything with most tools and most apps. For example, if I'm starting

  [00:05:35] **Xinni Chng:** a new problem, okay, I'm going to be like, can you run a Gemini model to do a research on something and then put the research report straight into documents, okay? And then I want to know what's the latest design system, so can you read that from Figma? And then I want to update my manager

  [00:05:57] **Xinni Chng:** So send her an email and edit my sheets or your edit. And since it's connected to my computer, I can pretty much build and ship mostly HTML prototypes.

  [00:06:13] **Xinni Chng:** So yeah, it kind of looks like this. The first thing when I found out I could do this actually was to name my agent and give it a face. So yeah, my main design tool is a body MacBook face. And so I'll direct Moti to summarize my meeting notes I just had and update the prototype based on feedback.

  [00:06:38] **Xinni Chng:** And of course, sometimes when I need a very visual and creative process, I still jump into many design tools, except for Cloth. That's for my side projects.

  [00:06:51] **Xinni Chng:** So for example, Google Stitch is really good for visual ideation. So if you're feeling like you have to use a lot more tools lately, you're not alone. Because I'm the person at Google now who has to use over 20 tools and test all of them.

  [00:07:09] **Xinni Chng:** And I shared this because I wanted to give you a practical example of how an AI fluent designer can direct any tool with a custom setup. up and I think this is quite the advanced end of the spectrum and you don't have to start here. If you want to start any tool like Kia and I, we started with Loveable. I really recommend that or AI Studio because it's a Google product. AI Studio is great.

  [00:07:41] **Xinni Chng:** So that's the practical part and now I want to cover some myths that you may have seen around the internet and social media about the industry.

  [00:07:53] **Xinni Chng:** Who here has... actually no, I just realized my slide saves. Raise your hand if you think. Raise your hand if you think Figma is dead. Oh, there's like one or two people. Okay, AI will replace designers.

  [00:08:13] **Xinni Chng:** Oh, there's a few people too. And the design process is dead.

  [00:08:20] **Xinni Chng:** So my short answer is most companies actually still use Figma and AI does replace some part of designers and the design process is definitely changing. So parts of the process and parts of our thinking and judgment is more important than ever. And so I will dive deep into the first one, which is Figma is dead.

  [00:08:46] **Xinni Chng:** So what has been happening with our tools? There's this site that I really like to reference called stateofaidesign.com. They ran this research this year that showed that, you know, of course, AI usage has been increasing in designers. designers, the average number of tools now is seven, up from three in the previous year.

  [00:09:08] **Xinni Chng:** And recently, Claude surpassed ChatGPT as the number one tool that designers use. Okay, and then what about Figma? When you look at the stock, right, you look at the Figma stock on the Google Finance, finance, it's actually gone down by 80% since the peak. We see a lot of influencers on LinkedIn saying like, oh, I'm ditching Figma for cloud design.

  [00:09:40] **Xinni Chng:** I didn't really mention Figma much during my workflow either.

  [00:09:46] **Xinni Chng:** But actually, 95% of Fortune 500 companies are still on Figma. Figma, companies like Google, Microsoft and Netflix find it really important for cross-team collaboration and maintaining our very precise design systems. So despite the recent buzz about all designers are going to become builders first, Figma remains very embedded in enterprise especially.

  [00:10:17] **Xinni Chng:** Okay, and so why is Figma still so important in our process? So the first thing is we think about where we have shifted to, which is vibe coding. Right, and vibe coding is like single player, but design is a team sport. So real-time collaboration has become much harder with today's agentics tools. tools. We have Git for sure, but not everyone can get Git and revision control straight

  [00:10:46] **Xinni Chng:** away and it's still not real time. And also, Figma is just really fun and therapeutic. I miss the times when I could see my teammates' cursor over their canvas. I loved it when when I could paste memes over their artboards and annoy them. And I can't do it in my solo box today, right?

  [00:11:13] **Xinni Chng:** Because now my design intent is being compressed into this terminal box of text, but my brain is full of rich and spatial aesthetic information. And now I somehow have to convert it into text. And also you can look this up, art students, architecture students, the people who think in 3D and spatial knowledge, they have a higher rate of dyslexia than the general population.

  [00:11:44] **Xinni Chng:** So we have hired, you know, for decades, we have hired an industry of visual thinkers. And now we are just constraining them into a text box. So, you know, no wonder like what Pia mentioned, right? Designers are tired, they're overwhelmed. well because so much is being compressed and changed about how we think.

  [00:12:10] **Xinni Chng:** So Figma isn't dead. I don't know if it will continue. I think there isn't a one unifying tool now for designers, especially if you need agentic, non-deterministic design. But whatever tool that we're going to be using in the future requires two things. One is the collaborative feature because we work in teams. Like what Albert said, you can only go far when you have a team.

  [00:12:38] **Xinni Chng:** The canvas is our natural space for thinking spatially. It lets us be precise and uphold the quality.

  [00:12:51] **Xinni Chng:** On the topic of tools, what I actually find very empowering about AI is the increasing number of designers who are making their own Figma plugins or customizing their own workflows. So one really cool study of UX tools in this year showed that 59% of designers have built their own tools.

  [00:13:14] **Xinni Chng:** So instead of waiting for one tool to unify us all, I encourage you to be open to multiple tools and just building your own. English is now a programming language.

  [00:13:31] **Xinni Chng:** Okay, and now I want to talk about the role, which is, and we hear this term all across the internet, which is AI will replace designers.

  [00:13:46] **Xinni Chng:** So because I'm a very data-driven person, I want us to look at job listings data. So this data is from Hindi. We can see that since the peak in 2022, the design listings have fallen by about 70%. And they are actually below where they were in 2018. And they've been kind of flat since 2023.

  [00:14:14] **Xinni Chng:** The listings are also skewing more towards senior. So 56% of hiring managers say that there's increasing demand for senior hires compared to just 25% who are hiring for junior roles. And there are a couple of reasons for this. Some hypothesis could be because there's less hiring going on, the companies want to be certain that the people they're hiring will have the skills, the judgment, and the experience.

  [00:14:44] **Xinni Chng:** I've got this, I don't need to be coached. And also because AI has automated a lot of the production layer, so junior designers used to focus on that. So there's many reasons for how our job ladder has been changing as well.

  [00:15:02] **Xinni Chng:** When we also look at a job listing analysis, it was done by Iona from AI Goodies. we looked at how the job listing description has changed over the past couple of years. Wireframing is now not really mentioned a lot as a deliverable. Instead, the term that's been used more is prototyping and prototyping in code.

  [00:15:29] **Xinni Chng:** So just like what Albert and Dan said, right, people are now just being asked to do three roles in one, like many roles in one.

  [00:15:39] **Xinni Chng:** One role that I want to be highlighting today is called the design engineer. So it's kind of like a hybrid of a UX designer and a front-end developer.

  [00:15:51] **Xinni Chng:** Because you can see how AI has been blurring our roles and bringing us closer to code. So companies like Entropic, Linear, Cursor, they will emphasize taste and AI fluency. So it's always really interesting to look at frontier companies because that's where the market is going in the next one year or two. And I think another role I didn't mention here, which is quite interesting.

  [00:16:17] **Xinni Chng:** So Dan is part of OpenAI deployment. There's this role called the forward deployed designer, where you go into teams and help them AI transform their workflows. So essentially I've been observing that two roles have been becoming more popular in the industry. So as for what people have been doing in this job, one

  [00:16:43] **Xinni Chng:** really interesting fact that I saw in the State of AI Design report is that half of designers have shipped code this year. So 68% of designers in startups are our shipping code compared to like 33% in larger companies. So of course, you know, with more mature products, it's much harder to ship code. But what we know at least is that 43% of designers

  [00:17:13] **Xinni Chng:** say that their companies expect working prototypes now.

  [00:17:19] **Xinni Chng:** So one thing that we hear is that, you know, oh, AI cannot replace humans because what differentiates us as designers is taste. That's a really common thing that we hear. But there's horrific things being made on the internet. There's dark patterns, there's infinite scroll, there's pop-up

  [00:17:43] **Xinni Chng:** ads. Like this existed before AI came about. I personally think this is a masterpiece though, so I think this has like top tier taste. But actually what, to be really honest what I think about AI is that it has elevated the median design in terms of aesthetics, right? But then you, of course you're really familiar

  [00:18:09] **Xinni Chng:** with the purple-pink gradients that your white-coded apps have and now yeah, we have cloud design that tried to move the other way so you have your beige and your italics for no reason.

  [00:18:26] **Xinni Chng:** So it's kind of like much easier to go into trends now. And now we know AI is good at remixing existing material. But transformation, creativity has to come from humans. That's where I think we are unique.

  [00:18:44] **Xinni Chng:** So with all these roles changing and everything, you might be thinking like, do I have to be a multi-agent orchestrating researcher, PM, engineer, marketer, legal person now? No, it's very scary to think about it.

  [00:19:03] **Xinni Chng:** So I think there's like two things to keep in mind to keep us job ready in this market. The first thing is being visionary. So being able to be very clear about the goals, scoping problems,

  [00:19:17] **Xinni Chng:** to execute on it. That would be really useful for a designer today. And the next thing is like being able to just ship it, like direct execution and ship. And note that depending on the company, you don't always have to code the whole thing. But it's true that we have to be closer to code these days. The last myth that I want to share that maybe you have have heard is that the design process is dead.

  [00:19:48] **Xinni Chng:** So this is the double diamond design process that many design students were taught. You discover the problem, you define it, you prototype solution, you user test, and then you deliver. And you have artifacts like your Post-it notes, your flows, your personas.

  [00:20:10] **Xinni Chng:** And AI disrupted their process.

  [00:20:13] **Xinni Chng:** development is going away. So actually one thing that hasn't really changed is that the design process has always been messy. I have never been able to fit my workflow even in the previous diagram, even before AI. So I want to share perspectives from two design leaders from Entropic and OpenAI, Jenny Wen and Ian Silver. So how many of you have watched Jenny Wen's podcast, Don't Trust

  [00:20:43] **Xinni Chng:** process. It got really viral when she made this talk. Jenny Wen was the design lead for Claude's co-work and her claim is that the process that we thought is basically dead because a few years ago most of her time was spent on mocking and prototyping and now it's been reduced to

  [00:21:08] **Xinni Chng:** like 30%. Her time now actually goes into polishing implementation in the pool next to engineers and that's because today with non deterministic products you simply cannot mock up all the states. You have to use the actual models and you have to test it with engineering. So natural language is the

  [00:21:34] **Xinni Chng:** the main unlock of AI. And now from a single prompt, you can generate any code. So there's another interview with OpenAI's head of design, who says that engineers got 10 to 100 times faster. But he honestly said that design could not, because design is inherently messy, right? You try something and it sucks. And you try again and you gather feedback, and you have

  [00:22:01] **Xinni Chng:** to realign your whole organization. So AI can help with the process part of that, but a lot of that process is very messy and human. So personally what I take from all of this is that AI cannot see or feel and it doesn't personally witness and empathize with my very human problems. You know and Ian said in his

  [00:22:25] **Xinni Chng:** interview that designers still need to be there to watch real people and invent new interactions. So we own the user understanding and you know the people developing these models they're inherently not great at design. So you know like what PR said, designers need to be in the room to steer and evaluate the model. Like we need to stay in the room alongside the engineers. My personal

  [00:22:56] **Xinni Chng:** taste is not what makes us special. I think design has always been about understanding the cultural context behind the user that you are designing for. Like when you use a Filipino product made by a Filipino designer instead of someone from the US who cooked something up in cloth, you feel pride and belonging and connection. You feel like they know what you care about.

  [00:23:25] **Xinni Chng:** and on the screen. If the person behind it made it with true understanding of you, you'll feel better engaged with the app. That's what I truly believe. So practical takeaways on what we can do. We all have to build. You can build your own workflows to start. And also we always have to stay close to engineering. I think engineering has always had the most power in tech

  [00:23:55] **Xinni Chng:** because they are at the forefront of technology. So it's more important than ever, because the role is evolving to be closer to code. And you might want to solve something manually, but the next model release may already do it better than you. So you really have to stay close to the models. And the last thing that we are responsible for is advocating for human needs.

  [00:24:22] **Xinni Chng:** I want to give you a secret tip when I think about applying to jobs. I will go for jobs where empathy and human intervention matter. So industries like healthcare, finance, social media, the risk of getting something wrong in any of this, for example, end of life care. You don't want an AI designing that for you.

  [00:24:51] **Xinni Chng:** So you are less replaceable when you design for these things where the human risks are high. So when you apply to jobs, think strategically about can an AI do this for me one day or am I very crucial in this process? That's my secret tip that I didn't put on my slide.

  [00:25:14] **Xinni Chng:** Alright and now I want to make this super practical for you all. It might get a little technical. I don't know which of you expected to attend the class today but it's only five minutes so please pay attention. I'm going to give you a cheat sheet at the end that you can download so you don't need to take notes. Okay so I'm gonna go to the most basic

  [00:25:43] **Xinni Chng:** thing. What is AI? Because AI actually has been around for many years since the era of machine learning. So AI today, how I would define it, is a software that generates and synthesizes complex content. That's it. The unlock of AI and why it's so transformational is that now it can kind of do many basic tasks and complete more complex tasks.

  [00:26:13] **Xinni Chng:** What's an LLM? Okay, so LLM stands for Large Language Model. Basically, I call it a very good autocomplete trained on most of the internet. So when I think about it that way, I don't feel that scared of AI. So how you can think about it is that it's slicing your sentence into tokens and like trying to predict the next one. So it can also read images

  [00:26:41] **Xinni Chng:** and other modalities into tokens which is the fundamental unit. So it doesn't work on just words even though natural language is one of the biggest unlocks.

  [00:26:54] **Xinni Chng:** Okay, what is model? It's very simply, it's just a specific brand of the AI. So it could be Claude, Gemini, LGBT, Astra, Fable, that's model.

  [00:27:07] **Xinni Chng:** And what is an agent? I'm quite embarrassed but I heard the word agent, agent tech, infrastructure, all of that being thrown around since last year. And it was only when I was making this tutorial that I actually looked up what an agent is. So you can learn with me. An agent is an AI that takes actions. It's

  [00:27:33] **Xinni Chng:** not just an AI that replies. So for example, you could ask Gemini to add a calendar invite for your yoga class and is putting an action in your calendar. That's an agent. So hallucination is when the AI sounds very confident. Remember when it said that I could be the leader of a five billion dollar startup. It's

  [00:28:01] **Xinni Chng:** making up fake answers because the autocomplete is predicting wrongly. So So we're done with the first part, we're going to get slightly more technical, so just stay with me. So why are they hallucinations, right? It all goes down to the context window. So a context window is how much a model can hold at once. So the bigger the context window, like your Obus or your Gemini Pros,

  [00:28:28] **Xinni Chng:** it can do more complex tasks because it has more memory. And so if you see your chat getting dumb after a couple of turns, of context. So one practical thing I do is I always keep starting new chats and I don't try to overwhelm one chat. So because of that really bad memory, this

  [00:28:53] **Xinni Chng:** term called RAG started coming about and RAG is short for Retrieval Augmented Generation. AI is such a bad memory, people started writing some some documents in a folder. And then you'll ask the AI, please go read my instructions. Please look at my documents before answering. So it's a way of making the context and, in turn, the outcome of the response better quality.

  [00:29:22] **Xinni Chng:** That's all REG is. Even though it sounds very fancy, but just remember that engineering likes to make things fancy. and it's actually quite approachable.

  [00:29:37] **Xinni Chng:** Alright, MCP. Maybe many of you have heard about it. MCP is basically a bridge connecting your agent to your app. So let's say I have my agent in Claude Code, right? And one primary example and one important thing for designers to know is probably Figma MCP, right? So you could try connecting Figma to Claude Code your design system. That's actually how a lot of people in enterprise start

  [00:30:06] **Xinni Chng:** migrating to five coding tools. Alright, now we're on to the last part. It's a very quick class. It's gonna be technical but I don't think it's that scary. I'm gonna do my best. What is multi-agent orchestration? We keep hearing that, right? Oh, like parallel agents work faster. Or it's simply this. Your single agent

  [00:30:32] **Xinni Chng:** doing task one and then task two and task three, and that can be kind of slow. So multi-agent orchestration just means you have one agent spinning up more sub-agents. So for example, I want to make a design. So I'm going to have an agent do my research, and then after that, I'm going to ask it to build, and then I'm going to ask it to evaluate.

  [00:30:56] **Xinni Chng:** So you can do this a lot of time in parallel or like autonomously and that's why the term multi-agent orchestration becomes so popular because people just want to be faster.

  [00:31:10] **Xinni Chng:** This is a really new term coined only in January this year. It's called the harness. It's basically just a software wrapper that's giving your AI memory and instructions. An agent is a combination of a harness and your AI model. It's like the context you're giving it, the agentic skills, even your prompt can be part of the harness.

  [00:31:35] **Xinni Chng:** One example is Claude Code. You have your Claude model inside Claude Code, but all the UI you use around it, the workflows, the skills, that's the harness around it. So these terms are already new. I don't think there's a university degree teaching us all of this yet.

  [00:31:59] **Xinni Chng:** Because in 2022 we had prompt engineering, in 2024 context engineering, now it's harness, and the latest is actually loop engineering. It can be really exhausting to keep up with these terms, but I think if we try to understand the reason why these new techniques are being developed, it can be a little less intimidating.

  [00:32:25] **Xinni Chng:** So I actually had this slide before Tia shared it, so I just want to reiterate it. My personal favorite term is provenance, which is the origination behind something. You know, the craft and soul behind the human who made it. So I handmade these slides. I, you know, the messy process squiggle, I was drawing it on the slide scribble tool by myself.

  [00:32:53] **Xinni Chng:** I did all of the drawings myself on iPad. So I care a lot when I'm representing myself here on stage. You know that it comes like truly from me.

  [00:33:07] **Xinni Chng:** So yeah, I know there was a lot of information. I hope some of it was helpful.

  [00:33:13] **Xinni Chng:** Because I know it can be a lot. Yesterday I worked on creating a cheat sheet that I uploaded to a website,

  [00:33:23] **Xinni Chng:** which you can access here. Yeah, because you don't have to take notes. And now I'm open for Q&A. Thank you so much.

  [00:33:34] **Moderator:** Yes, Thank you so much, Xinni. Our next question is from our attendees. Alexis, take it away. I just want to thank Xinni because she was actually sick. I don't know if you're still... Okay. Can we have another round of applause for her? What a trooper.

  [00:33:55] **Moderator:** The first question is something a bit more related to your role as a forward deploy designer. How do we start shifting legacy products to more AI-native products?

  [00:34:10] **Xinni Chng:** Could I, as a forward-deployed designer?

  [00:34:15] **Moderator:** How do we, that's just context for me, but how do you shift from legacy products to more AI-native products?

  [00:34:26] **Xinni Chng:** So I think legacy, what I'm taking from it is that you have an existing product that has a complicated and messy code base for the last maybe 10 years. So maybe for example, Google Maps might be one.

  [00:34:45] **Xinni Chng:** So I think the first thing that changes in the product is the features itself. So we'll need designers who know how to design for non-deterministic experiences for agents in this product. Because we're going to see agents in more products, right? You get an agent, you get an agent.

  [00:35:05] **Xinni Chng:** And then the second thing is about the teams and your skills as an individual. It's much harder than startup because when it comes to a larger team, you need to start having like shared engineering and design skills you have to try to onboard onto the code base and just work more closely with engineers

  [00:35:27] *[Recording ends mid-response.]*
---

Born in Singapore, based in Tokyo. Computer science background; about ten years at YouTube and Google. She joined as a Windows developer intern who had never used a Mac, Sketch, or Figma, and learned the design process on the job. A code-first designer, she says AI finally feels like her natural element, which she knows is not true for a lot of the room.

Her current work is tracking the UX and AI space: industry data, roles, tooling, and conversations across Google, Anthropic, and Cursor. She uses that to help Google designers change their workflows, with empathy and honesty about where things actually stand. She also runs a vibe coding community in Tokyo and Singapore.

The honest answer to "am I AI-native?" is no. She was not born a vibe coder; the term is barely a year old. The useful goal is AI fluency.

### Her workflow

She asked the room to guess her main design tool. A couple of hands for Figma, more for VS Code, more still for Google Chat, then Claude. The answer is Google Chat.

She built a custom agent (Moti, "a body, MacBook, face") connected to her Google computer in the cloud. From chat she can run Gemini research into Docs, read the latest design system from Figma, email her manager, edit Sheets, and ship HTML prototypes. When she needs a visual, creative pass she still jumps into design tools; Google Stitch is her pick for visual ideation. Testing tools is now part of the job: she currently has to use more than twenty of them.

This is the advanced end of the spectrum. You do not have to start here. She started with Lovable. She also recommends Google AI Studio.

### Myth: Figma is dead

Short answers first: most companies still use Figma. AI does replace *some* parts of a designer's work. The process is changing, and judgment matters more than ever.

[State of AI Design](https://www.stateofaidesign.com) this year: AI usage among designers is up; the average number of tools is **seven, up from three**. Claude recently surpassed ChatGPT as the number-one designer tool. Figma's stock is down about 80% from its peak, and LinkedIn is full of "I ditched Figma for Claude" posts. She barely mentioned Figma in her own workflow either.

And still: **95% of Fortune 500 companies are on Figma**, including Google, Microsoft, and Netflix. Cross-team collaboration and precise design systems are the reason. Despite the "everyone becomes a builder" buzz, Figma is still deeply embedded in enterprise.

Why it still matters:

- **Vibe coding is single-player; design is a team sport.** Today's agentic tools make real-time collaboration harder. Git exists, but it is not real-time, and not everyone lives in it.
- The canvas is still fun. She misses watching teammates' cursors and pasting memes on their artboards. That social, spatial workspace is missing from a solo terminal.
- Design intent is rich and spatial. Compressing it into a text box is exhausting, and it is a mismatch for an industry that spent decades hiring visual thinkers. Art and architecture students have a higher rate of dyslexia than the general population; no wonder designers feel overwhelmed when so much of their thinking is forced through a prompt.
- Whatever comes next needs two things: **collaboration** (you only go far with a team) and a **canvas** (the natural space for spatial thinking, precision, and quality).

There is no one unifying tool yet, especially for agentic, non-deterministic work. The encouraging number: **59% of designers have built their own tools**. Do not wait for one app to save you. Be open to several, and build your own. English is now a programming language.

### Myth: AI will replace designers

Design job listings have fallen about **70% from the 2022 peak**, below 2018 levels, and have been roughly flat since 2023. Hiring skews senior: 56% of hiring managers report rising demand for seniors, versus 25% hiring juniors. Two hypotheses: with less hiring, companies want people who already have judgment; and AI has automated a lot of the production layer that junior designers used to own.

Job descriptions have shifted too. Wireframing barely shows up as a deliverable. **Prototyping (in code)** does. People are being asked to do several roles at once.

Two roles getting louder:

1. **Design engineer:** a hybrid of UX designer and front-end developer. Frontier companies (Anthropic, Linear, Cursor) emphasize taste and AI fluency. Watch those postings; that is where the market goes in the next year or two.
2. **Forward-deployed designer:** go into teams and help them AI-transform their workflows. Related to OpenAI's deploy work, and to what Xinni does internally.

From the State of AI Design report: **half of designers shipped code this year:** 68% in startups versus 33% in larger companies (mature products make that harder). 43% say their companies now expect working prototypes.

On taste: dark patterns, infinite scroll, and pop-up ads existed before AI. AI has raised the *median* aesthetic, and also made it easier to fall into trends: the purple-pink gradient wave, then beige and italics for no reason. AI is good at remixing existing material. **Transformation still has to come from humans.**

You do not have to become a multi-agent orchestrating researcher, PM, engineer, marketer, and legal person. Two things keep you job-ready:

1. **Be visionary.** Clear goals, scoped problems, then execute.
2. **Ship.** Direct execution. Depending on the company you do not always have to code the whole thing, but you do have to get closer to code.

### Myth: the design process is dead

The double diamond (discover, define, prototype, test, deliver, plus Post-its, flows, and personas) was always a poor fit for messy work. AI made that obvious.

**Jenny Wen** (design lead for Claude Cowork at Anthropic), from *Don't Trust the Process*: a few years ago most of her time went to mocking and prototyping; now it is about 30%. The rest is polishing implementation in PRs next to engineers. With non-deterministic products you cannot mock every state. You have to use the actual models. Natural language is the unlock: from a single prompt you can generate the code.

**Ian Silber** (OpenAI head of design): engineers got 10 to 100 times faster. Design could not, because design is inherently messy: try something, it sucks, gather feedback, realign the organization. AI can help with the process parts of that. A lot of it stays human. Designers still need to watch real people and invent new interactions. We own user understanding. The people building the models are not inherently great at design. Stay in the room.

AI cannot see, feel, or personally witness human problems. What actually differentiates designers is not "taste" as a slogan. It is **cultural context:** the pride and belonging of using a Filipino product made by a Filipino designer, versus something cooked up elsewhere. Her favorite term is **provenance**: the origin, craft, and soul of the person who made it. She drew her own slides on an iPad for that reason.

### Practical takeaways

1. **Build.** Start by building your own workflows.
2. **Stay close to engineering.** That is where power has always sat in tech, and the role is moving closer to code. You might want to solve something by hand; the next model release may already do it better.
3. **Advocate for human needs.** Secret job-hunting tip she did not put on a slide: go where empathy and human intervention matter: healthcare, finance, social, end-of-life care. You are less replaceable where the cost of being wrong is high. Ask: can an AI do this one day, or am I crucial in this process?

### AI 101

A five-minute class, plus a cheat sheet she posted for the room.

- **AI:** software that generates and synthesizes complex content. The unlock is that it can now do many basic tasks and complete more complex ones.
- **LLM:** a very good autocomplete trained on most of the internet. It slices input into tokens and predicts the next one. It can also read images and other modalities as tokens. Thinking of it this way makes it less scary.
- **Model:** a specific brand of the AI (Claude, Gemini, GPT, and so on).
- **Agent:** an AI that takes actions, not just replies. "Add a yoga class to my calendar" is an agent.
- **Hallucination:** confident, made-up answers. Autocomplete predicting wrongly. See also: the $5 billion startup pep talk.
- **Context window:** how much a model can hold at once. Bigger window, more complex tasks. If a chat gets dumb after a few turns, start a new one. Do not overwhelm a single thread.
- **RAG** (retrieval-augmented generation): "please go read my documents before answering." A fancy name for giving the model the right files so bad memory is not the bottleneck.
- **MCP:** a bridge from an agent to an app. Figma MCP into Claude Code is how a lot of enterprise teams start moving toward vibe-coding tools.
- **Multi-agent orchestration:** one agent spinning up sub-agents (research, then build, then evaluate), often in parallel, because people want to go faster.
- **Harness:** the software wrapper that gives an AI memory and instructions (UI, workflows, skills, even the prompt). An agent is a harness plus a model. Claude Code is a harness around the Claude model.

The term treadmill: prompt engineering (2022), context engineering (2024), harness, now loop engineering. It is exhausting to keep up. Less intimidating if you understand *why* each technique showed up.

### Q&A

She gave the talk while sick. Round of applause for that.

On shifting legacy products toward AI-native: two layers. First the product: you need designers who can design non-deterministic, agentic experiences, because agents are showing up in everything. Second the team: harder than a startup. Shared engineering and design skills, onboard onto the codebase, work more closely with engineers. The recording ended mid-answer.
