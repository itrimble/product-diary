---
project: Flightdeck
title: Flightdeck Now Opens the Coding Terminal You Clicked
summary: Clicking a coding session could open the wrong terminal, one slow save could freeze every screen, and the settings ignored my keyboard. All three are fixed.
format: longform
lifecycle: development
stats: Third update, old service = 6.81 s | Third update, new service = 0.80 s | Tab presses that went nowhere = 40 of 40 before | New checks the old code fails = 3
---
Flightdeck shows me every coding assistant running on my computers, and clicking a project should take me straight to the one at work. Just after midnight on Sunday I fixed a case where it opened the plain terminal next door. I also stopped one slow save from holding up every screen, and made the settings work without a mouse. It's still in development, and there's no public download yet.

These are smaller than [Saturday's repairs](/flightdeck/2026-12-19/), which included a dead terminal hiding a whole Mac. They bothered me more, though, because each one sits right where I'd touch the app.

## The card said Codex and opened something else

When I split a tmux window in two, Flightdeck shows both halves as one card. The card has a badge for the coding agent inside and opens on whichever half it thinks matters most. A question for me comes first, then an error, and anything sitting idle goes near the back.

With both halves idle, there was no rule for which one should win, so the first one did. On the test desktop that was an ordinary command. The card said Codex, and clicking it got me a terminal with no Codex in it.

![Two cropped Flightdeck windows, the first opening an ordinary terminal and the second opening the Codex pane](flightdeck-card-opens-codex.png)

*The same two-pane test card before and after the fix, captured on an Arch Linux test desktop on 20 December 2026. I cropped both windows and added the labels. The highlighted tab is the one the card opened.*

A tie now goes to the coding agent. I ran the old and new code on a made-up card with an idle command and an idle Codex session. The old code picked the command and its folder, and the new code picked Codex. If the plain command hits an error, it still comes first, which is what I want.

## One slow save held up every screen

Flightdeck keeps a small summary file for the menu bar. On Friday I stopped a failed save from ending all the live updates. I hadn't thought about a save that works and takes its time.

The service does its work in a single Python event loop, and the save ran inside it. While the disk was busy, nothing else got a turn, including what you type into a session. Python's own documentation [warns about exactly this](https://docs.python.org/3/library/asyncio-dev.html#running-blocking-code), so I can't claim it was obscure.

To see how bad it got, I held two saves for three seconds each and timed how long a connected screen waited for news.

![Bar chart of update delays: the old service took 3.40 and 6.81 seconds, the new one 0.40 and 0.80 seconds](flightdeck-slow-save-wait.svg)

*My timings on a MacBook Pro on 20 December 2026, three runs of each version. The three-second saves are artificial. Look at the third update, which arrived after 6.81 seconds on the old service and 0.80 on the new one.*

The old service froze solid for three seconds at a time. The new one never paused for more than about a hundredth of a second, and the 0.40 seconds between updates is a gap I put there on purpose. I haven't caught a real disk being this slow, so treat it as a worst case I made up.

Saves now happen in the background, one at a time. If several updates land while the disk is busy, only the newest waits its turn, because nobody needs an old menu. When Flightdeck quits, it finishes the save it's on before cleaning up.

## The theme button that deleted itself

The Arrange dialog is where you pick a theme, turn off animation and choose what appears on the cards. Flightdeck is meant to be driven from the keyboard, and this dialog wasn't. I loaded the old version in a small test window and pressed Tab 40 times. The focus never left the dialog's frame.

The second problem was stranger. I put the focus on the Dusk button myself and pressed Space. The theme changed, and the button I was on ceased to exist.

Each theme button has a little color swatch, and the System one uses the current accent color. I'd put that color in the list the buttons are built from. Change the theme, the accent changes, the list changes, and Qt's [Repeater](https://doc.qt.io/qt-6/qml-qtquick-repeater.html) throws the buttons away and makes new ones. They look identical, so with a mouse you'd never know.

The swatch now gets its color separately and the buttons stay put. Tab reaches the controls, the arrow keys move between themes, and a ring marks where you are. That last part is also [an accessibility rule](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), and it should've been there from the start.

![The Arrange dialog in a small window at the top of its list and scrolled down with a ring around Less motion](flightdeck-arrange-keyboard-small-tile.png)

*The fixed dialog in a 560 by 420 window on the Arch test desktop, 20 December 2026. I enlarged both captures, placed them side by side and added the labels. The white ring on the right marks the focused control.*

The dialog scrolls along with you too. In a small tiled window the last row sits below the edge, and focus you can't see isn't much help. In my test window, 31 presses got me from the Midnight button to Less motion. That's a long walk, and I'd like to shorten it.

## Where the fixes are, and where they aren't

I ran nine checks around the first two fixes against both versions. Three fail on the old code, and all nine pass on the new. For the full suites I'm relying on the overnight build log from one of my Linux boxes, which shows 27 desktop, 160 Python and 15 phone page tests passing.

I'd planned to rebuild the old and new desktop apps for this post as well. The Mac mini that hands out my builds, which [had a rough Saturday](/build-fleet-installers-tintchord-loose-ends/2026-12-19/) of its own, was refusing connections, so my keyboard numbers come from the real dialog files in a stand-in window. The screenshots are from the full app.

The new Linux package has all three fixes. The signed Mac version doesn't, because I built it about an hour before the first one landed. And the copy on my own MacBook Pro is still the one from 10 December, so tonight I could click a Codex card and land next door all over again. The Mac build is next, and then I'm finally updating my own machine.

## Sources

- [Flightdeck tour and user guide](https://flightdeck.remnantsecurity.com/): opened 20 December 2026. It lists preview 0.2.0 as in private testing with no public download. The app's code is private.
- [Python: Developing with asyncio](https://docs.python.org/3/library/asyncio-dev.html#running-blocking-code): opened 20 December 2026 for the advice on blocking code in an event loop.
- [Qt: Repeater](https://doc.qt.io/qt-6/qml-qtquick-repeater.html): opened 20 December 2026. It says items can be destroyed when the model changes. That mine were is from my own test on Qt 6.12.
- [W3C: Understanding Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html): opened 20 December 2026 for the rule itself. I haven't audited Flightdeck against the rest of the guidelines.
