---
project: Daily Story
title: SnapDog Gets a First Demo Film as Hermes Fleet Fails
summary: SnapDog, my Mac screenshot app, now has a two-minute silent demo film for its website, while my house assistant failed its morning check again.
format: longform
stats: SnapDog film length = 129.4 s | SnapDog trailer = 20 s | Hermes Fleet failed mornings in a row = 4
---
SnapDog, my Mac app for screenshots and screen recordings, now has its first complete demo film ready for the website. It runs just over two minutes with zero audio, telling one clean workplace story about three coworkers bugging the same teammate for help. The app itself didn't change on Tuesday; shipping the cut is the milestone, while at home Hermes Fleet and Grok Bot logged quieter housekeeping numbers.

## SnapDog gets a silent film for its website

Having a real video file you can scrub end to end felt bigger than it sounds after weeks of flat storyboards. The full cut clocks 129.367 seconds alongside an exact 20-second trailer, both built by one script rendering 15 separate 1920-by-1080 scenes at 30 frames per second before concatenating them without re-encoding ([SnapDog entry](/snapdog/2026-10-27/)).

Keeping it silent wasn't laziness — muted autoplay hero videos on web pages only work when every frame carries its own explanation. That constraint actually sharpened the writing: any caption competing with voice-over stays long and wordy, whereas text carrying the whole scene gets crisp fast.

The narrative follows Friday afternoon at a fictional company called Fieldnote. One teammate can't track down a setting, another wants to verify whether a button matches spec, and a third keeps hitting a click-triggered error. One responder handles all three inside SnapDog: grabbing a region, pointing to a numbered step, recording the bug in motion, and pulling an old capture back out of History search.

![Contact sheet of the SnapDog demo film showing the Fieldnote story, the captioned scenes and the closing card](snapdog-demo-film-contact-sheet.png)

*A contact sheet of the demo film, from a render I inspected on 24 October 2026, three days before the cut was written up. It shows the storyline in order and the closing card with the product's web address.*

The 20-second cut compresses the exact arc — opening on "Everyone asks one person", snapping through all three requests, and closing on "Answer once. Show it again."

![Contact sheet of the 20-second SnapDog trailer with its captions](snapdog-demo-trailer-contact-sheet.png)

*A contact sheet of the 20-second trailer, captured from a render on 24 October 2026. Each frame carries its own caption, which is the point of a film built to play with the sound off.*

### The mistake the inspection caught

Duration and codec probes came back green, yet opening the contact sheet and inspecting single frames at 30 and 106 seconds caught an ugly layout mistake. On the first render, a lower caption bar covered the exact preview error the third scene existed to demonstrate. Recropping the frame and re-checking the 106-second still put both the error banner and caption clearly in frame. Because these stills are inspection frames from October 24 rather than a fresh Tuesday re-render, I haven't confirmed byte-for-byte against today's disk copy, though production notes record the recrop as final.

![A frame from the demo film showing a release notes preview failing with an error code and a caption beside it](snapdog-demo-film-preview-error-frame.png)

*A single frame from the demo film's recording scene, from the render I checked on 24 October 2026. The failed preview and its error code sit in the picture with the caption below, which was the fix.*

### What the film doesn't prove

The notes draw strict limits around what this cut actually demonstrates: region capture, arrow annotation, screen recording and History search. Window capture, delayed capture, scrolling stitches, OCR, camera overlays, audio capture, sharing and watched folders have no accepted takes yet, so none appear in the video. Two extra caveats stick too: editor sequences use footage predating [Sunday's recording fix](/snapdog/2026-10-25/) even though the embedded bug clip comes from the rebuilt app, and because the selection crosshairs don't appear in screen recordings, region selection jumps straight to its saved crop.

I also held back one earlier still because its sample page displayed a fake email and localhost address that don't belong in public assets. While [SnapDog](https://snapdog.remnantsecurity.com/) sits live on the App Store, the new demo cut stays local and hasn't shipped to the marketing page yet. Meanwhile repo commit counts differ slightly between Tuesday's log (one commit at 23:09) and Grok Bot's scan (two doc commits across the broader window), a harmless window mismatch I didn't stop to untangle.

## Hermes Fleet fails its morning check for a fourth day

My house assistant's 08:00 check flagged `FAIL: ollama unreachable` for a fourth morning in a row, echoing [Monday's report](/hermes-fleet/2026-10-26/). Three of five machines answered the head-count while the laptop stayed unreachable on name lookup with every capability offline ([Hermes Fleet entry](/hermes-fleet/2026-10-27/)). Nothing blocks ordinary small tasks, yet any heavy job meant for a machine nobody can reach simply won't route there. Meanwhile NAS free memory kept sliding down in uncommitted inventory files I inspected without logging into any host:

| Date | Free space | Total |
|---|---|---|
| 23 October | 3,855 MB | 7,685 MB |
| 26 October | 3,441 MB | 7,685 MB |
| 27 October | 3,285 MB | 7,685 MB |

Losing roughly 570 MB across four days leaves 3,285 MB free — a weeks-scale trend worth catching early, though the browser worker stays unbuilt, nobody's tested Telegram playback in person, and two previously scanned network ranges vanished from Tuesday's output for reasons still unclear.

## Grok Bot records eleven renamed assistants

Monday afternoon around 2:47 PM Central, eleven assistants picked up uniform sidebar labels pairing a name, a dot and a job title, leaving roles and pipeline lanes intact ([Grok Bot entry](/grokbot/2026-10-27/)). Tuesday's 06:20 refresh caught the rename cleanly across all 27 profiles (26 active, one retired) without rebuilding the fleet diagram built back on the [26th](/hermes-fleet-laptop-grok-bot-snapdog-proof/2026-10-26/), added one private security-audit item kept off public logs, and noted from the 05:36 workspace scan that all 213 top-level folders (88 git repos) stayed untouched — even though `tailnet` health queries didn't answer from the mini and I didn't crack open individual bot files.

## What a silent demo film forces you to cut

Drafting a muted two-minute story strips away every unproved bullet point in a hurry: four real SnapDog workflows carry the film, inspecting the actual 106-second frame caught what automated video probes missed, and four straight mornings of `FAIL: ollama unreachable` alongside a 140 MB/day NAS slide leave clear red flags waiting before anything actually breaks.

## Sources

- [SnapDog: Capture, Record and Annotate from your Mac's menu bar](https://snapdog.remnantsecurity.com/), the public product site and marketing overview.
- [SnapDog: Capture & Annotate on the App Store](https://apps.apple.com/us/app/snapdog-capture-annotate/id6783121166), the Mac App Store product listing.
- Tuesday logs and inspection assets cited inline: [SnapDog](/snapdog/2026-10-27/), [Hermes Fleet](/hermes-fleet/2026-10-27/), [Grok Bot](/grokbot/2026-10-27/) and saved demo-film frames.
