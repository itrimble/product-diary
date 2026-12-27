---
project: Remnant Security
title: My Consulting Site Is Live, After Its Calculator Said $0
summary: My new consulting site shows where your data goes when you use AI. A review before launch caught a pay calculator that refused ordinary wages.
format: longform
category: web
stats: Page weight = 109 KB | Files loaded = 7 | Outside requests = 0 | Cookies = 0
---
I opened a consulting business page on Sunday. It's for offices, plants and public agencies around Gonzales, Louisiana that want help from AI but can't send their records to somebody else's computers. The page answers that worry with a road sign: pick a job, pick a kind of AI, and an arrow shows where your information ends up. The first draft also had a calculator that could tell people their busywork cost nothing.

The site is at [consulting.remnantsecurity.com](https://consulting.remnantsecurity.com/). I asked Claude Code for it at 11:21 in the morning, and it was live before 1 p.m. The most useful part of that stretch was the review in the middle.

## The sign does the explaining

"Private AI" is a phrase that makes people nod and change the subject. What an office manager needs to know is simpler: if I paste a patient's notes in here, where do they go?

So the first screen is an interstate guide sign. The big arrow goes straight ahead to "Your office", and an exit ramp peels off to "Someone else's servers". With private AI selected, the ramp is closed.

![Green highway sign page with a bright arrow to Your office and a closed exit ramp](remnant-consulting-private-route.png)
*The live site on December 27, 2026, with "Summarize patient notes" and Private AI selected. The exit to someone else's servers is dimmed and marked Closed.*

Switch to a public service and the traffic takes the exit. The sentence underneath changes with the job, so a contractor reads about bids and margins instead of patient notes.

![The same sign with the arrow curving to Someone else's servers and Your office faded](remnant-consulting-public-route.png)
*The same page on December 27, 2026, with "Draft a bid from old bids" and Public AI service selected. Now the road to your office is the faded one.*

I can't take credit for choosing the look. Claude put up a page with three directions, I didn't answer it, and it built the first one. The lettering is [Overpass](https://github.com/RedHatOfficial/Overpass), a free typeface inspired by Highway Gothic, the lettering on real American road signs.

## The first version pointed the wrong way

Before anything went public, a second AI agent reviewed the page without having built it. It came back with eight fixes, and the first was a big one: the sign was contradicting itself.

In the private setting, the ramp dimmed but the bright yellow "Someone else's servers" plate didn't, so the loudest label on the screen was the place your data *wasn't* going. The public setting had the opposite problem, with a huge white arrow still pointing at your office. All the parts worked. The picture just said the wrong thing, and a click test would have passed it.

## Type $27.50, get $0

Further down there's a calculator for pricing a repetitive task: how many people do it, for how many hours a week, at what hourly cost. It's there so you can find out that a task *isn't* worth automating.

The reviewer read the code and noticed that the hourly cost box would refuse $27.50. Enter a perfectly ordinary wage and the page would announce that the task costs you $0 a year, next to a hint about half-hour steps that had nothing to do with it.

The cause is a browser default. A number box on a web page [accepts only whole numbers](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/number) unless you set its `step`. The page started at $30, so it looked fine until somebody typed cents. I put the original calculator code back into a private copy of the page in Chrome to be sure. Typing 27.50 gave me $0.

The fix was `step="any"`. A bad entry doesn't produce a confident zero any more, either. The page shows a dash and names the box that needs another look.

![Yellow calculator showing 2 people, 4 hours, 27.50 an hour and a total of $11,440 a year](busywork-calculator-2750.png)
*The live calculator on December 27, 2026: two people, four hours a week each, $27.50 an hour. That's $11,440 a year, and the small print says it isn't a promise of savings.*

## Promises I hadn't made

The third catch was in the writing. The draft said one backup copy is kept where ransomware "can't" change it. It also said "we plan for" an off-site copy. I hadn't told Claude either of those things, and "can't" is a word you shouldn't use about ransomware.

Both are recommendations now, because that's what they are. The "we" went too. It's just me.

![Backup section with a road stripe above three steps and a note about flooded buildings](backup-road.png)
*The backup section on December 27, 2026, after the rewrite. "I recommend" now sits where the firmer promises were.*

## Small on purpose

A page selling privacy shouldn't phone anybody else. I loaded the live site in Chrome and scrolled to the bottom: seven files, about 109 KB before compression, all from its own address, with no cookies. The [code is public](https://github.com/itrimble/consulting-site) if you'd like to check that yourself.

Five automatic tests run on every change, and one of them fails if a script or image from another site sneaks in. None of them types a wage into the calculator, though. If that bug came back, all five would still pass.

The contact form has a gap as well. It opens your own email app with the message filled in, and that handoff wasn't tried with a real mail program before launch. The plain email link is right beside it in case yours doesn't cooperate.

The line I'd point people to is beside the calculator: "I'd rather tell you AI is the wrong tool than sell you a machine that sits there." A calculator that can come back with a small number is how the page backs that up. It just has to accept your numbers first.

## Sources

- [The live consulting site](https://consulting.remnantsecurity.com/), loaded and measured in Chrome on December 27, 2026.
- [The site's public code](https://github.com/itrimble/consulting-site), including the five tests.
- [MDN's page on number inputs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/number), read December 27, 2026, for the whole-number default.
- [The Overpass project page](https://github.com/RedHatOfficial/Overpass), for the typeface and its Highway Gothic roots.
