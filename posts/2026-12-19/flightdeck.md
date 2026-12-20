---
project: Flightdeck
title: Flightdeck Stops One Dead Terminal From Hiding the Rest
summary: My dashboard for coding sessions could stop updating a whole computer over one finished terminal, or show the wrong assistant's conversation. I fixed both.
format: longform
lifecycle: development
stats: Tmux panes on my Mac = 22 | Exited panes = 1 | Phone cards without WebGL 2 = 0 before, 8 after | Mac installer checks = 0 of 11 before, 11 of 11 after
---
Flightdeck shows me every coding assistant running on my computers, so I can spot the one waiting for an answer. On Friday night I found that a single finished terminal could stop it updating the list for a whole Mac. The fix is written, along with repairs for a blank phone page, a conversation that could belong to the wrong assistant, and an update that deleted the working app too early. It's still in development, though by late evening its website was offering a first preview download.

I covered the new website, the terminal picker and the offline retry button in [Friday's entry](/flightdeck/2026-12-18/). These are the bugs underneath, and they're harder to spot, because Flightdeck didn't tell me anything was wrong. On Saturday afternoon I ran the 11 December build and Friday's build side by side to see the failures for myself.

## One blank process number out of 22

My Mac had 22 tmux panes open, and one of them had exited. tmux can keep a finished pane on screen so you can read its last output. The [tmux manual](https://man.openbsd.org/tmux.1) calls the option `remain-on-exit`. A pane like that no longer has a running process, so tmux leaves its process ID blank.

Flightdeck asked tmux for the list, then turned every process ID into a number. A blank isn't a number. Python raised an error on that row, and the error threw away the whole survey, live panes included. Worse, the only complaint went to a log file. The screen kept showing the last good list, so it looked current when it wasn't.

![Terminal output showing the old build failing on a blank process ID and the new build listing two live panes](flightdeck-dead-pane-survey.png)

*My rerun on 19 December 2026 with a private tmux server: three panes, one exited. The old build reports an error, and the new one lists the two that are alive. The Terminal window is cropped, and I added the heading.*

Friday's build checks each row separately and skips any it can't read. It also forgets a pane's cached details once the pane has gone, which the old code never did.

## A full disk stopped the updates for good

The second failure needed worse luck. Flightdeck saves a small summary file for the list in the menu bar. My disk filled up, that save failed, and the error ended the loop that also sends updates to the desktop window and the phone. Freeing some space didn't bring it back, because the loop had already stopped.

That file is a convenience, and it had no business taking the live view with it. A failed save now gets one line in the log and another try later, while connected screens keep getting updates. I checked this one with a simulated disk-full error, so the real thing hasn't had a second go at it.

## The phone page that drew nothing

The [phone page](/flightdeck/2026-12-09/) draws its terminal with WebGL 2, a browser feature for fast graphics. Some browsers don't have it, or have it turned off, and [MDN's page on canvas contexts](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext) says the request then returns nothing. My code treated that as fatal before the page had even connected, so you lost the project list too, and the list doesn't use WebGL at all.

![Two phone pages side by side with WebGL 2 off, the older one blank and the newer one listing sample projects](flightdeck-phone-without-webgl.png)

*The phone page in Chrome at phone size on 19 December 2026, with WebGL 2 turned off and the same eight sample projects behind both. I placed the two captures side by side and added the labels.*

With WebGL 2 off, the old page showed zero cards and the new one showed all eight. The terminal falls back to ordinary 2D drawing, and it opened normally when I tapped a card. This was desktop Chrome pretending to be a phone, though. I haven't tried the new page on a real one.

## Typing into the session you meant

The input bugs matter most, because Flightdeck can type into a live coding session. On the old phone page I sent a message and started writing a second one. When the sample service acknowledged the first, the page cleared the box and took my second draft with it. The new page keeps a separate draft for each session and leaves it alone when a late reply arrives.

Then I turned on live typing in one session and switched to another. The old page left it on.

![Two phone pages after a tab switch, the older one still in live typing mode and the newer one back to watching](flightdeck-live-typing-tab-switch.png)

*After turning on Type live for Claude and switching to the Codex tab, sample data, 19 December 2026. The orange button on the left means keystrokes still go straight to a session. This is another labelled pair.*

My test script pressed one key after the switch, and it didn't reach either session, so I can't say the old page ever typed into the wrong agent. It did claim to be live on a session I'd only just opened, which is bad enough. Switching sessions now turns live typing off, and I watched that work. The code does the same when the connection drops or the page goes into the background, though I didn't rerun those two on Saturday. The service also refuses input for a session that's read-only or no longer connected, so a confused screen can't talk it into anything.

![A Flightdeck terminal window in live typing mode with the machine and pane named in its header](flightdeck-type-live-window.png)

*The desktop version with live typing on, captured on Linux with sample data on 19 December 2026 UTC. The header names the project, machine and exact pane, and the button changes to Stop typing.*

## Asking for one pane and getting its neighbor

tmux numbers its panes, so a busy machine can have a `%1` and a `%12`. Flightdeck's search looked for the text you typed anywhere in a pane's details, and `%1` is also the start of `%12`. I gave the phone's search code both panes, with `%12` as the project's main one, and asked for the full ID ending in `%1`. The version from earlier on Saturday picked `%12`. The current one picks `%1`, and a full ID now matches only that pane on the desktop, the phone and the text version.

The text version had its own trouble. Searching it for `atlas codex` found nothing, even with a Codex pane open in the Atlas project. And when I closed a sample pane in the middle of typing, the viewer moved to the Claude pane next door. Typing switched off and my next key went nowhere, but I don't want a window changing subject while I'm looking at it. It now stays put and says it's waiting for that pane.

![A Flightdeck window on a Mac watching a sample Codex session that runs on a Linux machine](flightdeck-mac-watching-linux-session.png)

*Saturday evening's Mac build watching one sample Linux session, drawn off screen on 19 December 2026. The second line of the header carries the full pane ID, and the Type live button means I'm only watching.*

## Reading the wrong agent's conversation

OpenCode saves its conversations in a database, so Flightdeck can show a read-only copy even when the session isn't in tmux. On a Mac it only ever looked in the default place. If you'd moved OpenCode's data folder, Flightdeck didn't notice, and it picked the newest conversation it could find for the same project folder. That could be another agent's.

I set this up on my MacBook Pro with throwaway databases and a stand-in process. One saved conversation said "I am the agent you picked", and the one in the default place said "I am the other agent". The build from just after five on Saturday showed me the other agent. It did the same when the process had two databases open, and again when it had none.

The current build asks macOS which database the process has open. With one, I got the right conversation. With two or none, I got the session's status and no conversation at all. So Flightdeck will sometimes show you less than it did, and I'll take that over reading the wrong agent's work. I haven't tried it with a real OpenCode session in a moved folder.

## The update that deleted the app first

The Mac installer did things in a risky order. It stopped Flightdeck's three background jobs, deleted the old app, moved the new one in and then started the jobs again. If one of them wouldn't start, the installer quit on the spot, with the old version already gone.

![Terminal output comparing a failed update: the old installer leaves two jobs off, the new one restores the previous version](flightdeck-failed-update-rollback.png)

*Both installers hitting the same planned failure on 19 December 2026, in a throwaway folder with a stand-in for the Mac's login service. The Terminal window is cropped, and I added the heading. Look at the last three rows of each half.*

The new installer copies the update next to the old app and checks the copy before it stops anything. The old version stays on disk until all the jobs have started, and it goes back if one doesn't. If you'd turned the phone page off, an update leaves it off.

I also removed a line that told macOS to quit anything called Flightdeck, because a window I'd opened myself could have a half-written message in it. Now the installer asks you to quit, puts the old jobs back and stops there.

All eleven installer checks pass on the new script and fail on the old one. None of them touch a real login session, though, so the first proper update on my own Mac is still to come.

## A Mac app that said 14 and needed 26

The Flightdeck on my MacBook Pro says it runs on macOS 14. I checked the 194 program files inside it, and 164 of them need macOS 26. Most of those belong to Qt, the toolkit that draws the windows, which I'd installed through Homebrew. That copy was built for macOS 26, and my build script never looked. I hadn't released the Mac app at that point, so nobody had downloaded one that wouldn't open.

The script now reads the requirement from every file and puts the highest one on the label. With Qt's own download in place of Homebrew's, the new build says 14.4, and all 99 program files inside agree. I opened it off screen on macOS 26.6.2, and that went fine. I don't have a 14.4 machine here, so that end of the range is still only what the files claim.

The installer reads the same label. If an update needs a newer macOS than yours, it says so and leaves the running app alone. That's the eleventh check.

## The Linux package that knew my home folder

On Saturday I looked inside the Linux package. Arch's packaging tool, `makepkg`, adds a small build record to every package, and the [BUILDINFO format](https://man.archlinux.org/man/BUILDINFO.5) includes the folder it was built in and the folder it was started from. Mine held my home folder path and a build job ID. There was no password in there, but a stranger doesn't need to know how my computer is laid out.

Packages now get built in a temporary folder with a neutral name. The build script then unpacks the finished file and stops if my home or project folder turns up anywhere inside.

![Terminal output showing the real Arch package passing the path check and a copy with a planted path failing it](flightdeck-package-path-check.png)

*The check's own lines, rerun on my Mac on 19 December 2026 and cropped to the output. I added the labels. The check was looking for a made-up home folder, which I'd planted in the second copy only, so that's the one it refuses.*

The real package needed a wider search than that, so I also looked through it for any Mac or Linux home folder path at all, and nothing came up. I repeated that on the latest package, built early Saturday evening, and it's clean too.

My first go at the planted copy passed when it should've failed. I'd pointed the check at a shortcut to the folder, and the Mac's `grep` skipped it without a word. The build script always searches a real folder, so it was never affected, but I'd have trusted a broken test if I hadn't planted something for it to find.

I wrote the setup guide for that package on Saturday too, from checking the download through to removing it. The latest package has been installed as an upgrade, removed and reinstalled with `pacman` in a disposable folder on my Omarchy machine, and `pacman` found all 52 files it expected. I haven't installed it on a desktop I'm logged in to, so the guide is still a little ahead of my own testing.

## The evening turned it into a preview

The bug hunt was the afternoon; the evening was packaging. At 6:47 pm the Mac app and its disk image were signed and notarized, with a Read Me for the download and the notarisation step carrying its own test file so it can't quietly rot. The tour site picked the work up through the evening: a quick start and phone walkthrough went up around four, the offline guide and terminal-search instructions followed, the Mac terminal joined the public guide, the notarized Apple-silicon preview was documented at 6:46, and by 11 pm the site explained how to install Flightdeck 0.2.0. The site still calls the app in development — a preview is what's on offer, not a launch.

## What the tests say, and what's holding it up

Friday's work added 17 recovery tests. All 17 pass on the new build and all 17 fail on the old one, which sounds like 17 bugs and isn't: several call functions the old build never had.

By Saturday evening the Python suite had grown to 124 tests, and all of them pass on my Mac, along with 13 for the phone page. I didn't rerun the 24 desktop tests for this post, so those rest on the pull request's notes, which have them passing on Linux and twice on my Mac mini.

It wasn't that tidy earlier in the evening. One Python test failed on the Mac, because the code it checks read a process's settings from `/proc`, a folder Linux has and macOS doesn't. I could easily have blamed the test for being too Linux-minded. It was pointing straight at the wrong-conversation bug.

None of this is on the Mac I use every day. I checked the installed copy, and it's still the build from 10 December, dead pane bug included. The pull request has two red marks on it as well, but GitHub stopped both jobs before they started because of a problem with my account, so they say nothing about the code. The [tour with sample sessions](https://flightdeck.remnantsecurity.com/) is ahead of the copy I'm using, and putting the new one through a real update is what I'll do next.

## Sources

- [Flightdeck tour and user guide](https://flightdeck.remnantsecurity.com/), opened again after midnight on 20 December 2026. It still lists the app as in development, and now offers a notarized preview of 0.2.0. The app's code is private.
- [tmux manual page](https://man.openbsd.org/tmux.1): opened 19 December 2026 for `remain-on-exit` and the pane process fields. The blank process ID comes from my own run on tmux 3.8a.
- [BUILDINFO manual page](https://man.archlinux.org/man/BUILDINFO.5): opened 19 December 2026 for the build folder and start folder fields in an Arch package.
- [MDN: HTMLCanvasElement.getContext()](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext): opened 19 December 2026 for what a browser returns when a drawing context isn't supported.
