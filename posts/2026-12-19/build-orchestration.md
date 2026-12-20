---
project: Build Fleet
title: Build Fleet Buried My Mac mini in Xcode Installers
summary: My Mac mini stopped answering on Friday night and I blamed the network. It was full of stuck Xcode installers, and my own software had been starting them.
format: longform
lifecycle: development
stats: Copies of xcodebuild = 2,302 | Everything running on the Mac = 2,675 | Left behind by Build Fleet's app = 38 an hour | Left behind after the fix = 0 of 10
---
My Mac mini stopped taking new work on Friday evening. It was switched on and connected, but it couldn't start another program, because more than 2,000 copies of the same Xcode installer were already sitting there doing nothing. My own software put many of them there. Build Fleet, the system that shares my work out among the computers at home, checks on the mini every few minutes, and each check was leaving two installers behind. That's fixed as of tonight. Build Fleet is still in development, so nobody else could have caught this from me.

I also owe a correction. [Friday's entry about my assistant fleet](/grokbot/2026-12-18/) called this "a nagging network hiccup". The mini started refusing connections around 9:18 pm, the notes said network, and so did I. I now think the network was fine.

## I'd already cleaned this up once

The annoying part is that I'd seen it the night before. On Thursday at 7:45 pm the mini refused a job with 2,662 programs running under my account. The limit is 2,666. Nearly all of them were Xcode installers with no parent program and nothing to do, so I stopped 2,071 of them. The count dropped to 601 and Build Fleet could use the mini again.

Nineteen minutes later it was 692. I wrote down that the cause was unresolved, and moved on.

![Line chart of programs running on the Mac mini: 2,662 on Thursday evening, 601 after a cleanup, then 2,424 and 2,668 on Friday evening, against a limit of 2,666](mac-mini-process-count-refills-in-a-day.svg)

*Five readings from 17 and 18 December 2026. The cleanup bought almost exactly one day. The last reading is two over the limit, and I can't account for those two.*

You can work out the fuse from that. I'd freed about 2,065 places, and installers were arriving at 76 to 80 an hour for most of the next day, which fills the mini in roughly 27 hours. It took a little over 24, with some help from everything else I had connecting to it.

## The shutdown report kept the evidence

The mini was restarted on Saturday afternoon, and that could have wiped out the clues. Luckily macOS was slow to shut down, and when that happens it saves a report listing every program that was still running.

There were 2,675 programs in it. 2,302 were `xcodebuild`, nearly all of them stuck in the same step, called first launch. (The note I saved with the fix dates that count to the 18th. It's from the report on the 19th.)

My first suspect had been a macOS helper with about 40 copies running. It was harmless. I should've sorted the list by name before forming an opinion.

## Apple's simulator tool can start an installer

Xcode has some setup to finish after it's updated. Apple's [manual page for xcodebuild](https://keith.github.io/xcode-man-pages/xcodebuild.1.html) describes the option for it, `-runFirstLaunch`, as installing additional system components. Xcode 27.3 arrived on the mini on 15 December, and that setup was still unfinished four days later.

What I didn't know is that `simctl`, the tool for listing and controlling iPhone simulators, is a short script wrapped around the real program. Before doing anything you asked for, it compares two version numbers. If the simulator software is older than Xcode expects, it runs the installer first and waits for it.

![A terminal window showing the last lines of Apple's simctl script, which runs xcodebuild with the runFirstLaunch option when the installed version is too old](apple-simctl-script-starts-installer.png)

*The end of the script, captured on my MacBook on 19 December 2026. "FLE" is Apple's shorthand. Even a request for a list goes through this check.*

That's reasonable if one person types the command once. Build Fleet asks for two lists on every check, and it only waits 10 seconds for the first and 8 for the second. When time ran out, it stopped the script it had started. The installer that script had started carried on without it.

The [Python documentation](https://docs.python.org/3/library/subprocess.html) is clear on this if you read it slowly: when the time limit expires, "the child process will be killed". The child. It doesn't promise anything about the child's children, and [people have been tripping over related cases for years](https://bugs.python.org/issue31935).

## Ten seconds was the fingerprint

I had a theory at this point and wanted something better, so I worked out when each of the stuck installers had started.

![Stacked columns of stuck installers per hour from Thursday 8 pm to Friday 9 pm, with Build Fleet's app at exactly 38 in every hour until 8 pm on Friday](build-fleet-installers-left-per-hour.svg)

*Worked out from the shutdown report of 19 December 2026, so it only counts installers that were still there at the end. Look at how level the blue part is.*

macOS had recorded Build Fleet's app as responsible for 1,003 of them. It left exactly 38 an hour for 25 hours in a row. Nothing a person does looks like that. Only a timer does.

Then I looked at the spacing. They came in pairs, 10 seconds apart, followed by a gap of about three minutes. Ten seconds is how long Build Fleet waits for the first list before giving up and asking for the second.

![Two rows of marks over 20 minutes: Build Fleet's app and a remote login each left six pairs of installers, 10 seconds apart](stuck-installers-ten-second-pairs.svg)

*Twenty minutes from early on 18 December 2026, taken from the same report. Both rows have the same rhythm.*

The second row is the one that surprised me. Another 608 installers came in through a remote login, and I couldn't trace who was on the other end. They have the same 10-second pairs and nearly the same gap. Build Fleet does check the mini from my other computers that way, so I strongly suspect that's me as well, but a matching rhythm isn't proof. The last 691 have no owner recorded at all.

## The fix is to stop the whole family

Build Fleet now starts each of these commands in its own group, and when time runs out it stops everyone in the group. I ran the old and new versions against a stand-in for Apple's tool, one whose setup step never ends.

![A terminal window showing 10 installers still running after 10 checks with the old code, 0 still running with the new code, and 9 tests passing](build-fleet-pileup-before-after-terminal.png)

*Run on my MacBook on 19 December 2026, with a 1-second limit to keep it short. The stand-in starts a program that just sleeps, so no real installers were involved.*

Stopping them cleanly still means starting an installer every time, so there's a second change. Build Fleet now compares the same two version numbers Apple's script does, and while setup is unfinished it doesn't call the simulator tool at all. The machine's status says "setup unfinished", and a job that needs a simulator is told that's why it's waiting. Before, it only said the simulator was missing.

There was one more trap in there. Build Fleet keeps a few simulators ready to lend out, and if the list of simulators had come back empty, it would have read that as all of them having been deleted. It now leaves them alone until it can get a real answer.

The app starts a fresh copy of the checking code every time, so new checks already use the fix. Two longer Build Fleet jobs that began before it, one on each Mac, keep the old code until they end.

The three tests for leftover programs failed on the old code and pass on the new. All 481 tests pass on the mini. On my MacBook 15 fail, and the same 15 fail without the fix, because that Mac's disk is nearly full and Build Fleet wants more room than it has.

## Two more fleet threads

The installer hunt wasn't the day's only fleet work. I also took the dashboard's numbers to the machines themselves, and the comparison was ugly: the map had both Strix boxes at 3% graphics load while the driver on each box reported 93% and 99%, and all sixteen link figures (speeds, loss, delay, streams) are sample values typed into the code since the 9 December redesign. I wrote that up in full; it wants an entry of its own, and the short version is that a dash would have been more honest than a guess.

The other thread added instead of subtracting. Five commits tonight rebuilt how jobs get admitted: scratch space is prepared ahead of queued work, new source stages stay off machines marked for maintenance, admitted workers are ranked by measured runtimes, and approved cold builds land on verified scratch with their own disk reserves. About 1,280 lines went in, 450 of them tests, all between ten and midnight.

## What I still can't explain

I don't know why the installer got stuck in the first place. The oldest one in the report started on the evening of 16 December, a day and a half after the Xcode update, and I can't say whether earlier ones were among those I cleared. Setup completed at 4:38 pm on Saturday, a few minutes after the restart. I don't know what was different that time, but I found no stuck installers tonight. That's good for the mini and bad for testing. I only checked the new behaviour by pretending setup was unfinished, and the real exam is the next Xcode update.

I'm less bothered by the bug than by Thursday. I had 2,000 identical programs in front of me, cleared them, watched the count climb by 91 in 19 minutes, and still treated it as housekeeping. The count coming back was the most useful thing I saw all week, and I wrote it down and went to do something else.

## Sources

- [Python documentation, subprocess](https://docs.python.org/3/library/subprocess.html), read 19 December 2026 for what happens when a time limit expires and for starting a command in its own session.
- [Python documentation, os.killpg](https://docs.python.org/3/library/os.html#os.killpg), read 19 December 2026 for stopping a whole group.
- [Python issue 31935](https://bugs.python.org/issue31935), read 19 December 2026. It's about time limits and grandchildren, though not the same failure as mine.
- [xcodebuild manual page](https://keith.github.io/xcode-man-pages/xcodebuild.1.html), a public copy of Apple's text, read 19 December 2026 for the first-launch options.
- Earlier on this blog: [Grok Bot Logs a Clean Friday Audit Before a Mini SSH Snag](/grokbot/2026-12-18/), which this post corrects, and [Build Fleet Gets a Fleet Dashboard and Strix Workers](/build-orchestration/2026-12-09/).
