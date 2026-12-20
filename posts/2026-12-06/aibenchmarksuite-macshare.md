---
project: AI Benchmark Suite
title: My Linux AI Box Can Finally Open Screenshots From My Mac
summary: My local AI couldn't open a screenshot on my Mac, so I gave it a narrow way in. Then I watched it wander through my folders, and the log missed it.
format: longform
stats: Failed session = 8 commands | Fetch tool only = 17 and 21 s | All four tools = 22 and 28 folder listings
---

I asked the AI on my Linux computer to look at a screenshot on my Mac, and it spent two minutes trying before telling me it couldn't see the picture. Now it can. It gets a read-only way into six folders and nothing else on the Mac. That part works, but when I tested it with the AI in charge, it also wandered through folders I'd never mentioned.

## Two minutes of trying the doors

My local coding sessions run on [a pair of Bosgame M5 mini PCs](/butcher-bay-linux-crash-ai-lab-two-boxes/2026-12-04/), strix1 and strix2, while I sit at a Mac. I'd had Qwen4 35B build a TI-85 calculator in a web page, complete with a Dope Wars game, and I couldn't get the game to start. So I took a screenshot with SnapDog and pasted its path into OpenCode.

The path meant nothing on Linux, of course. Qwen worked that out right away, then ran eight commands looking for another route. It tried to log in to my Macs over SSH and got refused. It searched the NAS. Then it gave up, asked me to drag the image in, and offered two guesses about what I was probably looking at.

![OpenCode session in which the model tries SSH and the NAS, then says it cannot open the Mac screenshot](opencode-session-cannot-open-mac-screenshot.png)
*The failed session on strix2, captured December 6, 2026 and cropped to the conversation. The path I pasted is at the top; the apology is about two thirds of the way down.*

Its first guess, that I had a stale copy open, was close. I had the wrong calculator open. I'd built a separate TI-85 page the night before, and that's the one in my screenshot. Anyone who could see the picture would've spotted it.

![Dark TI-85 web calculator with a grey ENTER key and GRAPH, Y=, ZOOM, TABLE and WINDOW labels](ti85-calculator-i-had-open.png)
*The screenshot the model couldn't open, taken on my Mac on December 6, 2026. F3 is labeled ZOOM, and there's no game.*

![TI-85 web calculator with pale keys, a gold ENTER key and a menu ending in DOPE on its display](ti85-calculator-the-session-built.png)
*The calculator that session had actually built, rendered from its file in headless Chrome on December 6, 2026. DOPE is the third item on the display, and ENTER is gold.*

## One key that opens one thing

The easy fix was to give the Linux boxes a login to my Mac. I didn't want that. A local model is easy to steer with text planted in a web page or a file, and a full login is a lot to hand over for the sake of a PNG.

Each box got its own SSH key instead, and the Mac ties that key to a single program. OpenSSH has done this for years: with a forced command in the `authorized_keys` file, [the manual says](https://man.openbsd.org/sshd.8) whatever command the caller supplies is ignored, and `restrict` turns off forwarding and terminals as well. I checked by asking for `whoami` over that connection from both boxes. I got my helper's version number back.

The helper can list a folder, describe a file or read one. It has no code for writing or deleting. It only answers for Pictures, Desktop, Downloads, Documents, Movies and `/tmp`, skips hidden files and names that look like keys or credentials, and refuses anything over 32 MiB. When I asked for my SSH config, my shell settings and a sneaky path that climbed out of Pictures, all three came back "outside the shared folders."

On the Linux side there's a small MCP server that gives OpenCode four tools, the main one being `mac_fetch`. It copies the file over and hands back the picture itself, because [MCP tool results can carry images](https://modelcontextprotocol.io/specification/2024-11-05/server/tools). Other coding agents get a plain command, `macshare-get`. I fetched the original screenshot that way on both boxes, and the checksums matched the Mac's copy.

## Then I let the model use it

Matching checksums only prove the file arrived, so I wrote a short script that gave the same Qwen model the same path, described the calculator it was supposed to be, and let it call the tools.

| Tools offered | Box | Folder listings | Outcome |
|---|---|---|---|
| `mac_fetch` only | strix2 | 0 | Right answer in 21 s |
| `mac_fetch` only | strix1 | 0 | Right answer in 17 s |
| All four | strix1 | 28 | Right answer in 93 s |
| All four | strix2 | 22 | Cut off at my 14-turn limit |

With only the fetch tool, Qwen opened the picture, noticed the grey ENTER key and the ZOOM label over F3, and told me I was looking at a build without the game. That's the answer I'd wanted in the first place.

With all four tools it still fetched the picture first. Then it went looking for the calculator's source, folder by folder, through Documents, Desktop and Downloads. The strix2 run also opened two unrelated text files on my Desktop and was still going when it hit my script's 14-turn limit. The strix1 run answered on turn 13, so one more turn might have done it. Everything it touched was inside the folders I'd shared, so the fence held. I'd just fenced off a much bigger yard than the job needed.

My script deserves some of the blame. I'd told Qwen it built a calculator, then gave it no way to see the code except the Mac tools, so of course it went hunting. In a real session that file would be sitting in its own workspace, and it might browse less or not at all.

It's one run per row, and an earlier pair I threw out (my script delivered the image in the wrong order) wandered the same way. These runs also went through my script, not OpenCode. OpenCode on strix2 has connected to the bridge and sees all four tools, but I haven't managed to replay the conversation there. One attempt hung with no output. The next was stopped by my own lab launcher, which won't start while a Steam account tool is switched on, and I wasn't going to defeat one safety check to test another.

## The log that missed the interesting part

I went to the Mac's log to count those listings and found none. My own documentation said every request was recorded. The code recorded file reads and refusals, but a successful folder listing left no trace, so the one behavior I most wanted to review was the one I couldn't. The MCP spec advises logging tool usage for audit purposes, and a week ago I was fussing over [what DeepSeek Harness put in its log](/deepseek-harness-remote-access/2026-11-30/). This time the problem is what got left out.

## Where that leaves the bridge

It's installed on both boxes, and the pull request passed its automated checks and was merged on the afternoon of December 6, a few minutes before I ran these model tests. So the missing log entries were a bug in the version I was running that day. The helper on my Mac was updated on December 9. I checked again on December 19 before publishing this, and a folder listing now leaves a line in the log with the number of entries it returned. The listings from the test are still gone.

The browsing is more of a design question. When I paste a path, I've already told the model which file I mean, so a default of `mac_fetch` alone looks like the better fit, with the folder tools there for the odd time I can't remember a filename. Four runs aren't enough to call that settled. They're enough to make me look again at a list of six shared folders when the file I needed was in Pictures.

## Sources

- [sshd(8), OpenBSD manual](https://man.openbsd.org/sshd.8): the `command=` and `restrict` key options, read December 6, 2026.
- [Model Context Protocol, Tools, 2024-11-05 revision](https://modelcontextprotocol.io/specification/2024-11-05/server/tools): image results and the security advice on logging, read December 6, 2026.
- The session times, test runs and log counts are from my own machines on December 6, 2026. I rechecked the log and the installed helper on December 19. The repository is private, so there's no public link for the code.
