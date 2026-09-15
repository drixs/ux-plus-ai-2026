---
name: Jason Chan
role: Former Head of Design · Ex-PlayStation, Twitch
company: Quora
order: 8
talkTitle: "Embrace the Imposter: 5 Lessons That'll Make You a Better Designer in the Age of AI"
summary: >-
  Twenty years in, from visual designer at eBay with no UX training to building
  Poe at Quora, Jason still feels like an imposter, and his argument is that the
  feeling is a growth mindset showing up on schedule. What AI changes is the gap
  between the idea in your head and your ability to execute it. His five lessons
  cover why judgment matters more as output gets cheap, why a design system
  stopped being a luxury once AI started building from it, how business context
  in a prompt changes what comes back, and how to stop waiting on engineering
  resources. He closed the day with the plainest possible homework: pick the
  idea you have been sitting on and go build it.
photo: ./_assets/jason-chan/headshot.png
transcript: |
  [00:00:00] **Jason Chan:** Thank you for going through seven talks already and the last one. But I know that you guys are waiting for the raffle at the end of it. That's why you're all here.

  [00:00:11] **Jason Chan:** But I guess the great thing about being the last speakers, A lot of the ideas or things that I'm going to share have been actually shared by all of the students, so it's a good way to sum up the entire day.

  [00:00:26] **Jason Chan:** So, let's start by just show of hands. Who has felt like an imposter? Being in a room where everyone's like, wow, you're so great. I shouldn't even be here. Lots of you. Okay. Who feels like an imposter right now?

  [00:00:48] **Jason Chan:** Me too. With all the great speakers today, co-founders, CEOs, right, I feel like I'm on the stage, like, why am I here?

  [00:01:00] **Jason Chan:** And to be honest, I felt this way my whole career. And after 20 years, I still feel this way. From my time being a visual designer at eBay with no UX training at all, jumping into a leadership role at EA, then at PlayStation, managing a global team of 30-plus people,

  [00:01:23] **Jason Chan:** and then most recently at Quora where I built Poe, essentially building chat GPT before there was chat GPT. So all of that was me trying to figure it out every step of the way as I go. And I think that's true for most of us, for most designers. We're all trying to find a way. And we don't really talk about this enough, so let's talk about it.

  [00:01:51] **Jason Chan:** Imposter syndrome. It's this feeling that you're not enough and you're grasping for that thing that would make you whole. It's not really a character's fault. It's actually a part of a growth mindset. And you're always pushing yourself to be somewhere you're a little bit uncomfortable, but you're learning because things are slightly out of your depth and you're trying to problem solve.

  [00:02:20] **Jason Chan:** And it's a way to make yourselves better. And the thing is, once you reach that point, it moves. That feeling moves away and you're constantly behind and you're trying to fight. And so I think one of the things that you can do is really embrace that feeling. And what you can focus on is that gap between the idea that you have in your head and your ability to execute.

  [00:02:50] **Jason Chan:** has changed in the past few years and that thing is AI. AI doesn't really kill that feeling but I think what it does is it's actually going to help you bridge that gap when you need a full team to prototype something for now you don't really need that or you were waiting for an engineer to clear up the backlog so so they can work on your feature that no longer exists,

  [00:03:19] **Jason Chan:** that roadblock no longer exists. And so what I'm hoping is that these five lessons that I'll share is really about leveraging AI as a way to help you bridge that gap. And it's one of the most powerful tools that we'll have in a long time.

  [00:03:39] **Jason Chan:** So the first couple lessons, it's really about

  [00:03:42] **Jason Chan:** how AI is gonna change your day to day, should you approach your day-to-day?

  [00:03:48] **Jason Chan:** And one of the things, and this has been talked about multiple times today, is, well, now that AI can generate

  [00:03:57] **Jason Chan:** designs and interfaces and write copy and even synthesize research and data, what is there left for us to do? And as most speakers have talked about today, the output has become so, so cheap. The thing that differentiates you is that your instincts as a designer, all the volume

  [00:04:20] **Jason Chan:** of prototypes or interfaces that get produced, the AI has no idea which one is good. And the AI has no empathy for the person that's going to be on the other side of the screen. it's not going to have a sense of this idea of what UX feels like for this user in this part of a user journey. So AI is not going to have any of that.

  [00:04:48] **Jason Chan:** And that's all on you as a designer because the taste that you've built over the years in school and the things that you've been looking at, what works and what doesn't work, and the empathy that you've built by looking at users that are using the product and struggling through the interfaces, it's that intuition that you've built over time that is going to tell you, okay, there's something off about this design. And it's on you as a designer to be able to point that out.

  [00:05:19] **Jason Chan:** So as the output is becoming more cheap, that question changes from, oh, can we make this thing do we have the resources to make this thing too is it really good should we ship it and that judgment is really important and that's what matters with ai another thing that i see that's

  [00:05:41] **Jason Chan:** changing is this design system it always feels like as a designer design system is someone else's territory. Even though there might be designers that are working in the design system all their career, there are parts of it like maybe it's the token or the architecture of the components or how it's implemented in React and what the handoff is to engineering. There might be a part of it that

  [00:06:09] **Jason Chan:** you're less familiar with or less comfortable with and most designers would defer and wait. maybe we'll have more resources to focus on it or maybe we'll hire someone who has more expertise in this and we can tackle this later.

  [00:06:26] **Jason Chan:** But a design system is no longer a luxury because AI is really depending on the design system for those outputs. It's the foundation of every single piece of UI that it will build. So the challenge becomes for smaller teams when you don't have dedicated resources to build. And for Poe, we started out with a contractor and we just invested something in the design system part-time.

  [00:06:57] **Jason Chan:** And the cracks really start to show when you underinvest in an area. There are code that is being duplicated across the codebase. there are things that are starting to be inconsistent across different pages and so that really starts to show and what ended up it could be a very small investment to start being ended up being a really big investment to fix all the

  [00:07:23] **Jason Chan:** problems that we accumulated over time as we started building and building that really solid foundation so as a designer you can be the solution because in the The edge of AI that step into doing something with the design system is no longer out of reach to collaborate with the design system. We collaborated with AI to start building the design system. On Poe, eventually, we built out this whole design language

  [00:07:52] **Jason Chan:** that had a full component library with AI-generated

  [00:07:58] **Jason Chan:** documentation. documentation and the system is able to query itself to know what type of components to use and what time and it becomes a system that is sort of the foundation of everything that we've started to build whether it's from the designer or product manager or engineer that basically is the guard rail for the entire product and so for you as a designer maybe on a team of limited resources

  [00:08:26] **Jason Chan:** You don't have to build a full-scale design system. You can start with something simple. You can just start documentation or create the scaffolding for some of the components that you're using so that you can be more consistent with the product that you're building. So some things you can maybe still defer, but I consider design systems something that you can and it's more important than ever because AI is combined so much with design systems.

  [00:08:58] **Jason Chan:** So the next few lessons, I want to take a step back and talk about that growth mindset. Because AI also changes how you think about growth and what your trajectory is as a designer. Most designers actually draw a boundary around product strategy and business thinking. because that's the DM's job, that's the leadership's job,

  [00:09:25] **Jason Chan:** and so as a designer, your job is to take the design brief and make something good out of it. And if there are conversations in the room that we shift to business metrics, or conversion funnels, or trade-offs, some designers tend to tune out, but I think that's where you actually lean in,

  [00:09:50] **Jason Chan:** The more you start to understand the business, the more you can have AI help you create a more design that is actually going to start tailoring to the use cases of your business. And so if you think about a prompt that is, redesign the onboarding flow to redesign the

  [00:10:15] **Jason Chan:** onboarding flow on step three where the users are dropping off by 75% because they don't see the core value proposition. The outcome of what the AI is going to come back to is going to be very different because it's going to have a lot more context into what you're trying to solve for. So the stretch for you into product or business thinking is not that you need to become a

  [00:10:45] **Jason Chan:** will help you prompt the LOM or the AI in a way that it's going to have more of a decent outcome. As designers, we tend to think about the why for the user, but now if you add in the layer of the why is this important for business, that's just going to make your prompt a lot more better for the LOM.

  [00:11:11] **Jason Chan:** So, when we make a design, part of that also makes the design decision very clear going back to your intuition, that first lesson, is that this idea of having so many outputs, if you have a clear idea of what your trade-off is and what you're optimizing for, it's going to make your decision process a lot easier to picking the right outputs that the model comes back with.

  [00:11:39] **Jason Chan:** think about a prompt that you would normally write, and you add in the business context, add in the product context, what is the user goal, what is the business goal, what does success look like, and that one paragraph of context can really change the output from the model.

  [00:11:56] **Jason Chan:** And I think one of the things that, the most important part of that is

  [00:12:02] **Jason Chan:** not only does that increase your ability to think as a designer,

  [00:12:09] **Jason Chan:** what the product managers are thinking and help you anticipate for some of the challenges that a new product or new business might be interfacing with.

  [00:12:20] **Jason Chan:** On the flip side, a lot of designers also feel similar ways around code. Like code is also imposter territory. It's where you know you want this thing built and you can't make it yourself. and a lot of times you hand off a stigma document and you just wait patiently. Sometimes it comes back as you expected, sometimes it doesn't and it's slightly off. There's nothing you can do about it.

  [00:12:50] **Jason Chan:** So with AI, you can now harness that engineering superpower. You can now have an engineering collaborator, whatever you need. And it's not just someone who is prioritizing a bunch of tickets in the backlog.

  [00:13:05] **Jason Chan:** at your service at any time. So you end up with prototypes that feel real because it's based on the design system.

  [00:13:14] **Jason Chan:** You can now hand code or engineer that stimulates what you're kind of expecting the output to be. So you can show them, this is what I need. Here's a sigma. So you can use it to look like .

  [00:13:29] **Jason Chan:** So thinking about the last effect that you handed off to the engineer and waiting on that implementation that came back slightly off. The component that shipped that wasn't quite what you intended. This week, why don't you just try to maybe pick one and then try that implementation with AI. I think you'll find that it's actually a lot closer or a lot easier than what you expected from me.

  [00:13:57] **Jason Chan:** So the last lesson is just kind of wrapping up coming back successful that I talked about the idea of what you want to build and how to make it a reality and sort of the monster inside that each question you face do I have the right time

  [00:14:16] **Jason Chan:** I think that gap is closing really quickly well not perfectly you're gonna still hit a lot of different walls and challenges challenges technically, you might run out of tokens at some point, but I think the judgment now that you have is more critical, the product thinking that you're now starting to do is going to be a really important part of your skillset. You can now eliminate that barrier for engineering resources.

  [00:14:47] **Jason Chan:** And in all those lessons, I'm going to do one thing, that you shouldn't be waiting anymore, going out and building something.

  [00:14:58] **Jason Chan:** Over the last couple months, I left for June, but over the last couple months, I've been building my own product. It's a collaborative traveling application. And I collaborated with Cloud Code and integrated through different multiple passes, trying to understand what backend to use or to deploy it. And it's really eye-opening to be able to go into code and and even a lot of product ideas,

  [00:15:26] **Jason Chan:** there's a lot of co-creation with the product.

  [00:15:30] **Jason Chan:** But two years ago, I think I would probably need a technical co-founder to do something like that. But today, that's all possible. Why you need an AI that's willing to stay up with you at 11 o'clock at night and be able to iterate an idea with you. So the designers that are thriving today aren't the most technically savvy or the most experienced. They're the ones that are willing to pick up the tool,

  [00:15:58] **Jason Chan:** go build something, build something that doesn't work, and then try again and build something that ultimately works. That's actually available to everyone here. So I think if you can just pick up the idea that you've had and you've been sitting on for a long time and go build it and charge ahead, I think you'll learn so much more.

  [00:16:20] **Jason Chan:** I think the designers that shaped the products that you love and they don't have a full complete picture of when they started. They figure it out as they go and they push into areas that discomfort and they ship things that didn't work and then ultimately ship things that work. That's all a part of being a designer and I don't think that job has changed. you're still doing the same thing.

  [00:16:49] **Jason Chan:** The difference now is that you have that AI collaborator, so you can go farther, you can go faster, you can test and iterate in cycles that you have not been able to do before because of all the constraints. So I would encourage everyone to embrace the imposter inside you, go somewhere uncomfortable, and the best design work is still ahead of you.

  [00:17:51] **Moderator:** I am on the verge of burning out. How can I draw from the imposter syndrome to be a fashion tool for you guys?

  [00:18:04] **Moderator:** I don't know if that's really making you hate me very much.

  [00:18:09] **Jason Chan:** Yeah, so burning out is a real big problem, especially in corporate. I think a lot of designers have passions outside and a lot of times they focus on those. Personally, I like photography so I try to go outside of my world and do photography. I think that's going to bring in new perspectives, it's going to make you passionate. Another thing is if you have a really acute problem, so if you have travel planning,

  [00:18:36] **Jason Chan:** the problem that I've been experiencing. I think going out and building something that you're experiencing personally feel is gonna help with burnout because you're gonna be solving something for yourself and it's gonna help yourself.

  [00:18:53] **Jason Chan:** But it's also gonna introduce a lot of those apps that are slightly in the connection with the other show. I mean, no users, you're building an app. But I don't think that's an issue.

  [00:19:07] **Jason Chan:** But I'm trying

  [00:19:16] **Moderator:** This is from next one why the link or

  [00:19:27] **Jason Chan:** Yeah, I all the time I think in every role that I go into there's something that makes me and a lot of it is being really inclusive, learning from people around you. Quora is a big, massive community, and it's daunting to think about, okay, what if I design something that would ruin the experience for everyone? So a lot of times, we actually have to be

  [00:19:55] **Jason Chan:** talking to people around the organization that's been found, looking at research that is gonna help frame a lot of the things that we're trying to do for the free students.

  [00:20:06] **Jason Chan:** It has to do with the Iranian world, like, the Chinese world, world-wide, it's a real problem.

  [00:20:15] **Moderator:** If, as it is from Andrew, if design systems are the foundation, why are data first to fall in AI driven layout? I don't know if you have data to prove that, Andrew. How can we explain as design system maintainers that our role

  [00:20:39] **Jason Chan:** Yeah, that's a tough question.

  [00:20:42] **Jason Chan:** I think design systems, and maybe there are separate problems. Design systems, I think, is still really critical to building any product. But maybe it's the design system or folks that have been working on design systems and the skills don't match what's expected of the people that will be building design systems for AI. And I think that a lot of the roles that I'm seeing are the design engineers that are now

  [00:21:10] *[Recording ends mid-response.]*
---

Jason had the last slot of the day, which he noted meant most of his ideas had already been raised by the speakers before him, so it worked as a summary. He also knew the room was waiting for the raffle.

He opened with a show of hands: who has felt like an imposter, and who feels like one right now. Plenty of hands, his own included, surrounded by co-founders and CEOs.

He has felt this way for his entire career, and after twenty years he still does. Visual designer at eBay with no UX training at all. A jump into a leadership role at EA. Then PlayStation, managing a global team of more than thirty. Most recently Quora, where he built **Poe**, which he describes as building ChatGPT before there was ChatGPT. All of it was figuring it out as he went, which he thinks is true for most designers, and we do not talk about it enough.

### The gap

Imposter syndrome is the feeling that you are not enough, grasping for the thing that would make you whole. It is not a character flaw. It is part of a growth mindset: you keep putting yourself somewhere slightly uncomfortable, slightly out of your depth, and you learn by problem-solving your way through. The catch is that when you reach the thing, the feeling relocates, so you always feel behind.

His reframe is to embrace it and focus on the specific thing it points at: **the gap between the idea in your head and your ability to execute it.**

AI does not kill the feeling. It does close that gap. Prototyping something used to take a full team. Shipping a feature used to mean waiting for an engineer to clear the backlog. Those roadblocks are gone. The five lessons are all about using AI to bridge the gap.

### Lesson one: judgment is the differentiator

AI generates designs, interfaces, copy, even synthesized research and data, so the question of the day has been what is left for us to do.

Output became cheap. What differentiates you is your instincts. Given a pile of generated prototypes, **AI has no idea which one is good.** It has no empathy for the person on the other side of the screen, and no feel for what this moment in a user journey is like for this particular user.

That is on you. The taste you accumulated in school and by paying attention to what works. The empathy you built watching real users struggle through interfaces. That intuition is what tells you something is off about a design, and it is your job to say so.

So the question changes. It used to be "can we make this, do we have the resources." Now it is **"is it good, should we ship it."**

### Lesson two: the design system stopped being a luxury

Design systems tend to feel like someone else's territory. Even designers who work in them often have a part they are less comfortable with: the tokens, the component architecture, how it is implemented in React, what the handoff looks like. The instinct is to defer, and wait for more resources or a hire with real expertise.

That deferral does not work anymore, because **AI depends on the design system.** It is the foundation of every piece of UI it produces.

On Poe they started with a contractor and funded the design system part-time, and the cracks showed the way underinvestment always does: duplicated code across the codebase, inconsistencies creeping in page to page. A small investment deferred became a large one to fix everything that had accumulated.

Eventually they built a full design language: a complete component library with AI-generated documentation, and a system that can query itself to know which component to use when. That became the guardrail for everyone touching the product, designer, product manager, or engineer.

If you are on a team without dedicated resources, you do not need a full-scale system. Start with documentation, or scaffold the components you already use so the product stays consistent. Some things can still be deferred. This one is more important than ever, precisely because AI is now so tied to it.

### Lesson three: business thinking makes your prompts better

Most designers draw a boundary around product strategy and business thinking, on the grounds that it belongs to the PM or to leadership, and their own job is to take the brief and make something good. When the conversation turns to business metrics, conversion funnels, and trade-offs, it is tempting to tune out. Lean in instead.

The mechanism is concrete. Compare "redesign the onboarding flow" with "redesign step three of the onboarding flow, where 75% of users drop off because they do not see the core value proposition." The second prompt has the context, so what comes back is materially different.

The stretch into product and business thinking is not about becoming a PM. Designers already reason about the **why for the user.** Adding the **why for the business** makes your prompts far more useful, and one paragraph of context (user goal, business goal, what success looks like) changes the model's output.

It also feeds back into lesson one: when you are clear on the trade-off and what you are optimizing for, choosing between many generated options gets much easier. And it helps you anticipate what your product managers are worried about.

### Lesson four: code is imposter territory too, and now you have a collaborator

The familiar version of this: you know what you want built, you cannot build it yourself, so you hand off a Figma file and wait patiently. Sometimes it comes back as expected. Sometimes it is slightly off and there is nothing you can do.

With AI you have an engineering collaborator available whenever you need it, not someone working down a backlog. Prototypes feel real because they are built on the design system, and you can hand an engineer something that demonstrates exactly what you meant instead of describing it.

His homework: think of the last handoff that came back not quite right, pick one component, and try implementing it with AI this week. It will be closer and easier than you expect.

### Lesson five: stop waiting

The gap is closing fast. Not perfectly, and you will hit walls, including running out of tokens. But your judgment matters more now, your product thinking is becoming a core part of the skill set, and the engineering-resource barrier is gone. So do not wait.

He left his role in June and has spent the last couple of months building his own product, a collaborative travel planning app, working with Claude Code through multiple passes and figuring out what backend to use and how to deploy it. Going into the code has been eye-opening, and a lot of the product ideas emerged through co-creation. Two years ago this would have required a technical co-founder. Now it requires an AI that will stay up with you at eleven at night iterating on an idea.

**The designers thriving right now are not the most technically savvy or the most experienced.** They are the ones willing to pick up the tool, build something, have it not work, and build again until it does. That is available to everyone in the room.

The designers who shaped the products you love did not have a complete picture when they started. They figured it out as they went, pushed into discomfort, shipped things that did not work, and eventually shipped things that did. That part of the job has not changed. What changed is that you have a collaborator, so you can go farther and faster and iterate in cycles that were not possible under the old constraints.

His closing line: embrace the imposter inside you, go somewhere uncomfortable, and remember the best design work is still ahead of you.

### Q&A

**I am on the verge of burning out. How do you use imposter syndrome without it consuming you?** Burnout is a real problem, especially in corporate settings. A lot of designers have passions outside work and should protect them: his is photography, which he uses to get out of his own world and come back with new perspectives. The other move is to build something for a problem you personally have, which is where his travel planning app came from. Solving your own acute problem helps, because you are helping yourself.

**How do you stay open and keep learning in a role?** Every role he joins has something that humbles him, and the answer has been to be inclusive and learn from the people around him. Quora is a massive community, and it is daunting to think about designing something that could degrade the experience for all of them, so it means talking to people across the organization and leaning on existing research to frame the work.

**If design systems are the foundation, why are they often the first thing to fall in AI-driven layout, and how do design system maintainers explain their value?** He called it a tough question and split it in two. Design systems remain critical to building any product. The harder issue may be that the skills of people who have spent their careers maintaining design systems do not match what is expected of the people building design systems for AI. The roles he sees now are design engineers. The recording ends mid-answer.
