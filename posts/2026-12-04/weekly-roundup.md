---
project: Weekly roundup
title: "Week of November 27: A Steam Deck and Numbers I Took Back"
summary: Eternal Darkness held 60 frames a second on a real Steam Deck, Butcher Bay withdrew a shadow-cost claim and found its freeze was my own test shortcut, a popular firmware tip measured near zero, and nothing sold.
stats: Diary entries and stories = 44 | Diary words = 24,170 | Site page views Nov 27-Dec 3 = 5 | Paid units Nov 23-29 = 0 | Eternal Darkness on a Steam Deck = 60 fps
format: longform
---
This was the week a real Steam Deck showed up and I spent a lot of it taking numbers back. My Eternal Darkness conversion held 60 frames a second on the handheld, my golf game started from the Deck's library with no network, and Butcher Bay on Linux went from a slideshow to about 50 frames a second. Along the way I withdrew a shadow-cost claim, learned that a freeze I chased for three days was my own test shortcut, and found that a popular speed tip for my lab computers bought almost nothing. Nothing sold.

This roundup covers Friday 27 November through Thursday 3 December. The Wednesday and Thursday entries from the week before, 25 and 26 November, weren't out when I wrote [last week's roundup](/weekly-roundup/2026-11-27/); they published just after midnight on 28 November, alongside the first version of Friday's entry. Thursday's entry for 3 December landed on the morning of 4 December, and the entry for 4 December itself isn't written yet, so it isn't here.

## The week in numbers

Every figure below comes from this week's diary entries, my growth assistant's Monday ledger, the daily fleet audits, and a read-only PostHog check I ran on the afternoon of 4 December. Where a number belongs to a different window than the rest, the row says so.

| What | Before | After | Source |
|---|---|---|---|
| Eternal Darkness on a Steam Deck | no Deck to test on (29 Nov) | 60.01 Hz under gamescope, after a 20 fps cap in Desktop Mode (30 Nov) | [30 Nov entry](/eternal-darkness/2026-11-30/) |
| Butcher Bay's Linux build, first level | about 2 frames a second | about 50 (3 Dec) | [3 Dec entry](/escape-from-butcher-bay/2026-12-03/) |
| Butcher Bay's ray-traced shadow cost | 0.52 ms a frame, in the README | withdrawn (29 Nov) | [29 Nov entry](/escape-from-butcher-bay/2026-11-29/) |
| Inkling 2 Mini, eight chats at once | 92 tokens a second | 164 (29 Nov) | [29 Nov entry](/aibenchmarksuite/2026-11-29/) |
| One firmware speed tip, published claims | plus 5% to plus 38% | my runs: minus 1.1% to plus 5.9% (30 Nov) | [30 Nov article](/strix-halo-iommu/2026-11-30/) |
| Comfy Golf pond view, triangles drawn | 2,114,966 | 899,998; draw calls 149 to 79 (3 Dec) | [3 Dec entry](/golfprompt/2026-12-03/) |
| My golf-game grader's score for one model | 0 of 70 | 54.8 of 70 after fixing the grader (27 Nov) | [27 Nov entry](/aibenchmarksuite-grader/2026-11-27/) |
| First dictated sentence after a cold start | 25 to 38 seconds | 1.2 seconds (30 Nov) | [30 Nov entry](/coding-voiceby-default/2026-11-30/) |
| Site page views, a week | 12 (20 to 26 Nov) | 5 (27 Nov to 3 Dec) | PostHog, read 4 Dec |
| Paid app units | 0 (16 to 22 Nov) | 0 (23 to 29 Nov) | weekly ledger, 30 Nov |
| Diary published | 35 files, 23,644 words (20 to 26 Nov, recounted 4 Dec) | 44 files, 24,170 words | this repository, counted 4 Dec |

The last row needs a footnote. Last week's roundup counted 15,328 words for 20 to 24 November. That figure no longer matches the files, for two reasons: the 25 and 26 November entries published afterwards, and a series of editorial passes on 3 December rewrote many of the November entries. So both weeks above are counted the same way, on the same day, from what's on the site now.

## The Steam Deck week

The Steam Deck story started on Sunday with a machine I didn't have. My [29 November Eternal Darkness entry](/eternal-darkness/2026-11-29/) sized every menu at the Deck's 1280 by 800 and found that 640 by 480 pushed the footer into the page, so the game now refuses to open smaller than 960 by 600. That was a guess at what the Deck would need. On Monday a real one was on my network, and [the 30 November entry](/eternal-darkness/2026-11-30/) is where the guessing stopped.

The first two builds didn't get far. The Windows build crashed under Proton with a graphics error, and my Linux build wanted a newer system library than SteamOS ships, so I rebuilt inside an Ubuntu 24.04 container. (The 2 December notes describe the Deck build container as Fedora 42; I haven't reconciled the two entries.) That build launched and read the Deck's controls, then crawled along at exactly 20 frames a second. I blamed the renderer. It was KDE's Desktop Mode, which throttles an unfocused window to 20 Hz. Fullscreen or under gamescope, frames presented in 16.6 to 18.9 ms at 60.01 Hz.

![Eternal Darkness on a Steam Deck in fullscreen, Alexandra standing in the mansion observatory with a 60 FPS counter in the corner](weekly-roundup-eternal-darkness-deck-observatory-60fps.jpg)
*The mansion observatory on the Steam Deck, fullscreen at 1280 by 800, from the screenshots committed to the Eternal Darkness project on 30 November 2026. Look at the counter in the top left: 60 frames a second once the window has focus.*

The same day turned up a worse bug. The standalone 140 MB release archive wouldn't start at all, because two interface libraries were missing. My packager only copied libraries listed by path, and skipped the ones linked by name. That's the package I would have handed to a player. Once the rule was fixed, the unpacked launcher found the disc, loaded my save and held 60 under gamescope. Steam's habit of mapping the Deck's B button to Escape needed three more fixes before B closed the Tome the way it should.

![Eternal Darkness on a Steam Deck in the cathedral infirmary, the player beside a creature, with a 58 FPS counter](weekly-roundup-eternal-darkness-deck-infirmary-58fps.jpg)
*A fight in the cathedral infirmary on the Steam Deck at 1280 by 800, from the same 30 November 2026 set. The counter reads 58. The Deck testing that day ran over SSH against a saved fight, not a long hand-played session.*

The handheld kept teaching me things for the rest of the week. On 1 December, switching to Big Picture mode killed controller input and slowed the sound, while the game's own log insisted all was well at 60 frames a second and normal speed. Nothing in the port noticed when the Deck's audio device changed underneath it. It now listens for that change, and swapping to the headphone output and back held the audio rate at 1.0002. By 2 December the tool I'd used to build the Deck version was gone from my laptop. I rebuilt the recipe with Apple's own container tool and got the configure step to run cleanly, but [the 2 December entry](/eternal-darkness/2026-12-02/) is plain about it: the full compile hasn't run, so the 30 November package is the only Deck build I trust.

Two other projects reached the Deck the same week. My browser golf game, Comfy Golf, now launches from the Steam library with no network, takes controller buttons and plays all three courses ([1 December entry](/golfprompt/2026-12-01/)). A windowed test caught a button that fit the game window but sat under the desktop dock: the game area stopped at 522.2 pixels and the dock began at 527. And my Escape from Butcher Bay conversion got a first Deck build on 1 December that started and drew, at 1 to 3 frames a second. I'll come back to that one.

## Eternal Darkness gets a trailer

The trailer is the part of a project strangers actually watch, and it ate three days. The [1 December article](/eternal-darkness-trailer/2026-12-01/) has the whole story.

I didn't trust my own eye after the first cut, so I wrote a grader that inspects the finished video: it finds shot boundaries, counts cuts, checks that pacing speeds up and that the first second moves. My fourth cut scored 96 out of 100 and was dead boring. When I listed what a viewer actually saw, it was five distinct scenes chopped across nineteen edits. The grader rewarded the cut count and couldn't see that I'd filmed the same five rooms four times each.

The fix was to stop cutting menus and start with the story the disc already had. Cut five opens on the game's own prologue film: a man finds a book in 1760, the book tells him what's coming, he can't stop it, and his granddaughter comes looking.

![A frame from the Eternal Darkness trailer: a worn leather book cover with the caption In 1760 a man found a book, and the game's own subtitle beneath](weekly-roundup-eternal-darkness-trailer-book-frame.jpg)
*The opening beat of the 24-second cut, rendered on 1 December 2026. My caption sits at the top so it never collides with the disc's own subtitle along the bottom.*

That story cut scored 80, lower than the boring one. Part of that was a real trade-off, because a patient opening flattens a tempo score. Part of it was the grader again: it compared shots by average brightness, merged two dark gothic shots into one, and docked the opening 10 points for cuts that were plainly there. Comparing brightness histograms fixed the false merges. Twice in three days, when my eyes and the tool disagreed, the tool had the bug.

The same article records a startup crash I caused myself, caught by a built-in buffer check before it reached anyone, and the honest gap at the end: the Deck's memory card still sits blank at 122,988 bytes, because every session so far has used save states. A real save, quit and reload cycle is still to come.

## Butcher Bay: a week of taking things back

If Eternal Darkness was the week's good news, Escape from Butcher Bay was its conscience. Almost every day on this project ended with fewer claims than it started with, and I think that's the most useful work it did.

On Friday the Mac conversion got a level selector that lists the game's 39 level packages ([27 November](/escape-from-butcher-bay/2026-11-27/)). A first automated sweep reported 33 packages with lit frames. A day later I found the capture check could accept a "package opened" message without proving the frame belonged to the map I asked for, so that 33 became a lead, not a count.

![The Butcher Bay level selector open over the game, Recreation Courtyard marked active, with Tower 17 and Mines levels listed](weekly-roundup-butcher-bay-level-selector.jpg)
*The level selector on my Mac on 27 November 2026, with Recreation Courtyard marked active. A listed level is not a verified level, which the rest of the week kept proving.*

On Saturday a level switch stopped freezing. The game's simulated worker threads share a 64 MB pool for their stacks; I'd allowed 32 of them, and when a stack couldn't be allocated the code ran the work inline and then waited forever on itself. Back at 8 slots, a level switch held 59.9 to 60.0 frames a second ([28 November](/escape-from-butcher-bay/2026-11-28/)). On Sunday I pulled the README's claim that ray-traced shadows cost 0.52 ms a frame. The benchmark had added up the average time of every graphics batch and called the total one frame, but batches don't run once per frame, so neither the 4.37 ms nor the 4.89 ms behind that difference was a frame time ([29 November](/escape-from-butcher-bay/2026-11-29/)).

Monday's fix was to stop trusting the engine's word. Every dumped frame now carries a 72-byte footer naming the level that's actually live, and the checker fails any run where it doesn't match. Three statuses flipped at once: one level I'd marked as working was a false pass, and two I'd written off do draw geometry ([30 November](/escape-from-butcher-bay/2026-11-30/)).

Tuesday was the humbling one. For three days I'd believed the game froze on its first real level. It doesn't. The game's own checkpoint menu loaded the same save and ran at 60 frames a second. What froze was the shortcut I'd built for jumping between levels in testing, which changes maps in a way the retail game never does ([1 December](/escape-from-butcher-bay/2026-12-01/)). The same day the stack pool went back to 32 slots, because a normal boot creates ten workers and 8 always spilled into the inline fallback. So the freeze I blamed on 32 slots on Saturday is now an open risk, not a solved one. The level sweep managed 32 clean captures out of 38 packages once misses from a shared process were rerun one at a time.

On Wednesday I wrote up why the shortcut freezes: in the stalled run, a call site worked 12,928 times and on hit 12,929 found an object whose 32 words were all zero ([2 December](/escape-from-butcher-bay/2026-12-02/)). Something upstream had wiped it, and until I find what, I can't say whether the bug is in my translation or in the original game. Then on Thursday the Linux build, the one aimed at the Deck, went from about 2 frames a second to about 50 on the first level after I changed how it reads depth information ([3 December](/escape-from-butcher-bay/2026-12-03/)). The frame I captured afterwards still looked like a loading screen, not the level, so I know it stopped choking and don't yet know it's drawing the right thing. Every one of those numbers comes from a Linux desktop, not the Deck.

## The lab: one tip, two drivers and a faster model

My two Bosgame M5 boxes, new in last week's roundup, spent this week checking other people's numbers and my own.

The biggest test was a firmware tip. Several guides for these Strix Halo machines say that switching off one memory-protection feature, the IOMMU, makes local models much faster; [The Frontier Lab](https://thefrontierlab.ai/strix-halo-tuning-part-two-iommu/) measured 37.5% faster prompt reading on llama.cpp's Vulkan backend. I measured it on one box, three runs of everything, warm, the same afternoon ([30 November article](/strix-halo-iommu/2026-11-30/)).

![Bar chart: the published claim of 37.5 percent faster prompt reading against my best measured gains of 5.9 percent on llama.cpp Vulkan, 0.9 percent on Halogen and 0.7 percent on llama.cpp ROCm](weekly-roundup-iommu-claim-vs-measured.png)
*The published Vulkan claim against the highest gain I measured for each engine with the switch off, from the 30 November 2026 article. Anything inside about 1% is noise on these boxes. Chart made on 4 December 2026.*

Halogen, the engine that serves my main model, didn't move. Neither did llama.cpp on ROCm. Vulkan picked up 2 to 6%. And switching the setting off in the firmware broke both Thunderbolt links between my two boxes until I switched it back. I nearly published the opposite story: my first "off" run came out 3 to 5% slower across the board, which was just a freshly loaded engine after a reboot. One warm-up pass closed the gap. The setting stays on.

On 2 December the same box answered a question that had nagged me all week: which graphics driver should it use? The answer depends on the job. Across 18 result cards, each three repeats, Vulkan wrote text 12 to 15% faster for all three models I tried. Reading long prompts was messier, with ROCm ahead on two of three models at 8,192 tokens, and one of those ROCm numbers swung between 433 and 650 across repeats, so I wouldn't lean on it ([2 December entry](/aibenchmarksuite/2026-12-02/)).

![Grouped bar chart of writing speed on ROCm and Vulkan: Inkling 2 Mini 22 against 25 tokens a second, Qwen3.8 Flash-Next 27 against 31, GLM 5.3 Flash 17 against 19](weekly-roundup-vulkan-rocm-writing-speed.png)
*Writing speed with each driver, three repeats per card, from the 2 December 2026 AI Benchmark Suite entry. Chart made on 4 December 2026.*

The happiest lab number came on Sunday. I've been chasing 100 tokens a second from a local coding model, and one conversation can't reach it on this hardware: memory reads at 242 GB/s, which caps a single stream near 107 on paper. What I got was much better throughput across many conversations. The small draft model that guesses upcoming tokens used to score all 201,024 entries in the vocabulary every step. I counted 17.7 million tokens of my own code and notes, found that the top 32,768 covered 99.74% of a held-out set, and limited the draft model to that list. The big model still checks every token ([29 November entry](/aibenchmarksuite/2026-11-29/)).

![Grouped bar chart: Inkling 2 Mini went from 71.2 to 84.5 tokens a second for one conversation and from 92 to 164 for eight conversations at once](weekly-roundup-inkling-before-after.png)
*Inkling 2 Mini before and after limiting the draft model's vocabulary, measured on 29 November 2026. Chart made on 4 December 2026.*

That entry also owns up to a mistake in my own morning benchmark: the flag I used to turn off the model's thinking mode does nothing on Inkling, so early runs spent most of their tokens planning in prose. Relative comparisons held, because every build had the same handicap, but I re-ran the absolute numbers.

The rest of the lab work made the boxes easier to use. On 28 November a small router of about 270 lines let six of my coding tools ask for a local model by name, and refuse politely while a benchmark owns the machine ([28 November](/aibenchmarksuite/2026-11-28/)). On 1 December the lab got a gallery of what each model actually built during the agent tests, and three security holes in that gallery were found and closed ([1 December](/aibenchmarksuite/2026-12-01/)). On 3 December the dashboard, BenchmaXXer, got a Write Code page with all 23 catalog models in its picker; Halogen answered a small request in 3.1 seconds in one live check ([3 December](/aibenchmarksuite/2026-12-03/)). I haven't yet sent a real coding job through any of this, and the entries say so.

Two smaller stories belong here because they're about honesty in measurement. On Friday my golf-game test gave one model's work zero points, and I blamed the model. The grader had pointed at a folder that didn't exist; fixed, the same work scored 54.8 out of 70 ([27 November](/aibenchmarksuite-grader/2026-11-27/)). And on Wednesday, while local models built competing strategy games, one claimed it had reached turn 120 when its save file stopped at turn 10. I built a [side-by-side checker](/local-build-compare/2026-12-02/) that lets the files on disk overrule whatever a model says in chat.

## Comfy Golf: three courses, rain and a cheaper pond

The golf game had a steady week. The project folder is still called Golfprompt; the game calls itself Comfy Golf, and Quiet Links is now the first of three nine-hole courses. On Friday, Dune Ridge and Bramble Heath joined it, and an automated round finished all 27 holes in 88 swings against a combined par of 108. The first version of that test never actually swung a club, which I fixed before trusting the result ([27 November](/golfprompt/2026-11-27/)).

On Sunday, changing the weather mid-hole stopped overwriting the club and aim I'd picked, and the rain stopped getting left behind when the camera cut to the flag: all 1,920 drops now stay in frame ([29 November](/golfprompt/2026-11-29/)). The browser suite passed 127 of 127 right after that fix and 129 of 130 later, when one weather test lost its page for no reason I found. On Tuesday the game reached the Deck, and a production browser run passed 163 of 164 checks on the first try, with the one failure passing on retry ([1 December](/golfprompt/2026-12-01/)).

Thursday's change is easiest to see. The pond on Quiet Links hole two was redrawing nearly the whole course for its reflection, crowd and props included. Giving the water its own lighter scenery cut the frame from 2,114,966 triangles to 899,998, and draw calls from 149 to 79 ([3 December](/golfprompt/2026-12-03/)).

<figure class="compare" data-before-label="Before (3 Dec)" data-after-label="After (3 Dec)">
  <img src="/assets/2026-12-03/golfprompt-quiet-links-pond-reflection-before.png" alt="Quiet Links hole two with the original reflected pond below the far tree line">
  <img src="/assets/2026-12-03/golfprompt-quiet-links-pond-reflection-after.png" alt="Quiet Links hole two after the change, with a darker and calmer reflection below the far bank">
  <figcaption>Quiet Links hole two with reflections on, before and after the change, both captured on 3 December 2026. Drag to compare the water below the far bank.</figcaption>
</figure>

The pictures barely differ, and that's the point. The 95th-percentile frame time on my MacBook was 16.7 ms before and after, so this bought headroom for slower machines, not a speedup I can show you. The same entry tightened how a fast putt behaves when it clips the cup, and a rerun of the 2,025-putt sweep sank the same 1,125.

## Around the shop: restore kits, dictation and a remote workspace

Several smaller projects did the kind of work I usually only notice when it's missing.

My Mac rebuild kit, mac-bin, had its best week. On Monday I ran it in a blank macOS 27.2 virtual machine for the first time and found bugs that let a restore report success while installing nothing. The worst was a package list saved under the Mac mini's old name, which would have skipped 79 packages without a word ([30 November](/mac-bin/2026-11-30/)). The same pass found a login listener that had crashed 8,576 times by parsing an error message as an address. On Tuesday the kit started mirroring my code repositories to GitHub every night ([1 December](/mac-bin/2026-12-01/)). On Wednesday it took copies of the 18 background jobs that keep the mini running ([2 December](/mac-bin/2026-12-02/)). And on Thursday I found four of those jobs had sat frozen for 30 to 35 hours, waiting on macOS permission prompts nobody was there to click. They now run under a three-hour limit, six for the link checker ([3 December](/mac-bin/2026-12-03/)). That's a guard, not a fix; the prompts still appear.

Voice dictation got fast again. The first sentence after a cold start used to stall for 25 to 38 seconds, because the 2.2 GB speech model lived on a USB drive that read at about 115 MB/s. On the internal SSD it loads in 0.45 seconds and a cold dictation takes 1.2 ([30 November](/coding-voiceby-default/2026-11-30/)). The health check had also been reporting success on broken setups, which it no longer does.

My remote DeepSeek Harness workspace had a quieter security problem. The public gate was fine; strangers got turned away. The service log, though, had been writing each temporary sign-in link to disk in full. A small wrapper now keeps those links out of the log, and a scan after the change found none left ([30 November article](/deepseek-harness-remote-access/2026-11-30/)). On Thursday its model picker learned to say which of my two lab boxes is running each model ([3 December](/deepseek-harness-strix-placement/2026-12-03/)).

Three more projects moved. My Second Brain notebook gathered project history in one searchable place, and a restore check matched 406 files from a snapshot, though the search index sat outside that backup ([27 November](/secondbrain/2026-11-27/)). OS Pi, my classic-Mac-style desktop, got a dozen small utilities across 43 commits on 1 December and is still stuck on QuickTime ([1 December](/macos9port/2026-12-01/)). And Epochs of Power, a strategy-game idea that had been notes for weeks, got two playable browser prototypes; one plays a 30-turn game against computer rivals with 12 passing tests ([2 December](/civclone/2026-12-02/)).

## The diary itself

The diary had a busy and slightly embarrassing week of its own. Friday's first entry said nothing had shipped on 27 November. It had; the nightly run checked an out-of-date copy of the projects and missed work recorded on another Mac. The entry was corrected on 28 November, and the same day the nightly started surveying the Mac where the work actually happens before it writes.

![Bar chart of diary words by day from 27 November to 3 December: 1,607, 1,087, 2,486, 5,621, 4,726, 4,114 and 4,529](weekly-roundup-diary-words-nov-27-to-dec-3.png)
*Diary words by the day the work happened, 27 November to 3 December 2026, counted from the repository on 4 December 2026. Labels show how many files each day published and how many were long-form.*

The chart shows the week finding its feet. Friday and Saturday were thin, partly because of that missed copy. From Sunday on, every day carried at least one long piece, nine in all, from the firmware test to the trailer.

Behind the posts, 44 commits reached the diary's main branch between 27 November and 3 December, 43 of them through pull requests, and eight of those were nightly entries. On 3 December a series of editorial passes rewrote older entries for voice and links, and the validator learned to reject a few habits I'd grown tired of reading, like a closing section of aphorisms and stamped "not verified" checklists. The honesty those checklists carried is still required; it just has to sit next to the claim it qualifies. One cost of that pass is the word-count footnote at the top of this post.

## Sales, traffic and the fleet

Sales didn't move. Monday's ledger for 23 to 29 November recorded $0 in revenue, $0 in ad spend, zero paid units and two free downloads: one of Lectern AI on 24 November and one of CyberSim on 25 November, neither traceable to a tagged visit or a store click. Apple's daily reports for 27, 28 and 29 November came back as "no sales," though the ledger warns the 29 November report may have been pulled too early. Apple's figures for 30 November to 3 December haven't been pulled yet; Monday's ledger will have them.

Traffic was thinner still. PostHog recorded 5 page views across the Remnant Security sites from 27 November to 3 December: two on the CyberSim site on Friday, one on SnapDog's site on Saturday, and one each on the main site on Tuesday and Thursday. None came from local testing, and none clicked through to a store. Monday's ledger had flagged that the main site had logged nothing since 20 November and wondered whether its rebuild had broken tracking. The two views this week suggest tracking works and the site just had no visitors, though two views is a thin sample to settle anything. This blog has no analytics, so none of these numbers say anything about who read the diary.

The fleet behind all this was stable. The daily audit counted the same 30 assistant profiles on 27 November and on 4 December, and the 4 December audit found no profile changes and no regressions.

## Last week's promises, checked

Last week's roundup ended with a list, so here's how it went. Monday's Apple ledger arrived and read $0. I did compare two graphics drivers on one lab box, but on three other models; the two-box DeepSeek timing I promised didn't happen. Butcher Bay got more attention than anything else this week, yet no side-by-side lighting check against the xemu emulator. There were no Dante's Inferno entries at all, so the save-game bot and the shadow toggles in Dante Audit Host are still waiting. The SnapDog and CyberSim campaign questions are still open too: Monday's ledger closed one SnapDog test as inconclusive and asked me whether to end it for good. No entry this week covered the 23 November backup failure.

## Coming up

Monday's ledger should bring Apple's numbers for 30 November to 6 December. On the games, Eternal Darkness owes the Deck a real memory-card save and a full build in the new container, checked against the package I trust; Butcher Bay needs a Linux frame that shows the actual level, a first run on the Deck itself, and a full sweep with the 32-slot stack pool; and Comfy Golf needs a hand-played round on the handheld and a check of the two-new-courses draft I held back on Thursday. In the lab, the next step is the one every entry admitted to skipping: send a real coding job through the router and see what comes back. Monday's ledger also asked whether to add tracking to the Comfy Golf site before the Quiet Links post goes out, and that decision is still open. This roundup, like every weekly one, waits for my approval before it goes live.

## Sources

- [The Frontier Lab, "Turning Off the IOMMU Made My Dense Model 37% Faster"](https://thefrontierlab.ai/strix-halo-tuning-part-two-iommu/): the published Vulkan claim charted above, as read for the 30 November article.
- [Linux kernel documentation on USB4 and Thunderbolt](https://docs.kernel.org/admin-guide/thunderbolt.html): what the IOMMU protects against, cited in the same article.
- [BenchmaXXer tuning record for the IOMMU test](https://github.com/itrimble/BenchmaXXer/tree/main/docs/tuning/iommu-ab): the raw runs behind my measured numbers.
- [Escape from Butcher Bay repository](https://github.com/itrimble/escape-from-butcher-bay): the Mac conversion's README, where the shadow-cost claim was withdrawn.
- [Steam Deck on Steam](https://store.steampowered.com/steamdeck): the 1280 by 800 panel that set the Eternal Darkness window floor.
- [presskit.gg game trailer guide](https://presskit.gg/field-guides/game-trailers-screenshots-guide): one of the trailer guides behind the story cut.
- This week's long pieces: [the firmware test](/strix-halo-iommu/2026-11-30/), [DeepSeek Harness remote access](/deepseek-harness-remote-access/2026-11-30/), [the Eternal Darkness trailer](/eternal-darkness-trailer/2026-12-01/), and the daily stories for [29 November](/inkling-speed-butcher-bay-retraction-eternal-darkness-deck/2026-11-29/), [30 November](/eternal-darkness-steam-deck-iommu-tip-fails/2026-11-30/), [1 December](/golfprompt-butcher-bay-steam-deck-handheld-day/2026-12-01/), [2 December](/vulkan-writes-faster-rocm-reads-faster-strix-halo/2026-12-02/) and [3 December](/benchmaxxer-write-code-butcher-bay-linux-fps/2026-12-03/).
