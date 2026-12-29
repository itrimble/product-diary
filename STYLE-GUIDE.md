# Product Diary — Editorial Style Guide

This is the house style manual for **blog.remnantsecurity.com**. `bin/ENTRY-CONTRACT.md` defines what passes validation; this guide defines what makes a post worth reading from start to finish.

The benchmark is **MacStories** and **Thurrott.com**: candid, first-person technical journalism by Ian Trimble. A reader who doesn't write code should understand the opening paragraph and care why it matters. A builder who reads to the end should get the real numbers, the failure modes, and the links to check.

---

## 1. Who Is Talking (read this first)

A second audit on 28 December 2026 read December's long posts after the habits below had been fixed. They still sounded
machine-written, and the sentences weren't the main reason. The narrator was. A model that sees commits and logs but not Ian fills
the gap with a character: it does the AI's work in his name, then gives him feelings about it.

**"I" means Ian, and only what Ian did.** Before each first-person sentence, name the evidence that Ian did it, said it,
decided it or owns it. A commit under his name is not evidence of who did the work.

- **An AI did the work:** say so, once and early, by name. *"Claude counted the files."* Not *"I counted the files."*
- **Ian asked, chose, played, tested or complained,** and the brief or the project's notes record it: first person.
- **Nobody recorded who did it:** write it without a person. *"The count came to 55 of 67."*
- **Feelings, motives, jokes about himself and admissions of fault** need Ian's own words. No words, no feeling. Never have him
  take blame, claim credit or be "embarrassed" to make a paragraph land.
- **On Ian's Mac, his own words are the evidence.** `bin/ian-words.mjs` collects what he typed in the project's folder that day,
  from each coding tool. It's sorted by folder, not by subject, so use only the lines that are clearly about this project. Use what he asked for, noticed or complained about. Quote a few words at most, only about the product, and
  never mention the record. Text he accepted from an AI's suggestion shows a decision, not his wording. The
  same goes for what he sent while an AI was busy: use what he asked for or noticed, but don't quote it.
- **Don't invent a scene** ("I went back to the logs", "from my chair") to carry a fact.

A post with little of Ian in it is a short, plain report of what changed. That's fine. A fake Ian is not.

**Is it a post at all?** Finish this sentence before drafting: *"Someone who doesn't use this would still care because ..."* If the
honest ending is "the work was hard" or "a check caught it", write a short entry or nothing. "Nothing changed" is not a story.

**Leave most of it out.** Fifteen MacStories articles measured the same day used about 11 numbers per thousand words; December's long
posts used about 52. Keep the number that changes what the reader thinks and drop the rest. One caveat, where it matters, beats six.

- Name a version or build once, then call it something plain: *"the morning build"*, not *"the 10:03 build"* six times.
- Clock times, version numbers and capture dates go in captions, or nowhere, unless the time is the story.
- A comparison with several figures goes in a table or a chart, not in a sentence.
- About 11 per thousand words is a guide, not a quota. A benchmark needs its results. Never hide or round away a figure the
  story depends on, and never drop the one that makes the work look worse.

**Vary the shape.** These were fixes once and are now the template. Don't reach for any of them by default:

- the plot where a tool said everything was fine, something caught it, and the lesson is to check your instruments
- tools described as people: polite, lying, confident, honest, easy graders
- a short dry line to close every section, or a last line that calls back to the opening
- `Where this leaves tomorrow` as a closing heading (23 of December's 25 Daily Stories had a version of it)
- titles built as "X Did Y Until/While/and Z"

Stop when the story is over. A post doesn't need a closing thought.

---

## 2. The Five Habits That Make Posts Sound Robotic (and How to Fix Them)

An audit of 249 entries surfaced five recurring model habits that make technically accurate posts read like automated logs. Fix all five on every draft.

### Habit 1: Zero contractions
Models default to stiff, uncontracted English (*"it would not start"*, *"I did not verify"*, *"that does not exist"*). Real columnists write how people speak.

- **Before:** *"The Windows build died under Proton. My Linux build refused to load. It would not start. I do not own a Deck, and I will keep saying so until I do."*
- **After:** *"The Windows build died under Proton, and my Linux build wouldn't load at all. I still don't own a Steam Deck, and until one's sitting on my desk I won't pretend I've tested on real hardware."*

Use contractions naturally (`didn't`, `won't`, `don't`, `can't`, `isn't`, `it's`, `I'm`, `I've`, `that's`, `there's`). Keep formal uncontracted forms only for deliberate emphasis.

### Habit 2: Staccato "Hemingway-bot" choppiness
"Short punchy sentence next to one precise detail" does not mean turning an entire article into five-word fragments separated by periods. Constant staccato reads like a telegraph.

- **Before:** *"I suspected the renderer. It was the desktop. It failed. The script copies them now. The setting stays on."*
- **After:** *"I blamed the renderer first, which turned out to be the wrong suspect entirely. KDE's Desktop Mode throttles unfocused windows to 20 Hz, so the moment I switched to fullscreen the frame times settled at 16.6 to 18.9 ms."*

Vary sentence length deliberately. Let a three-second punch land after a longer explanation that earned it.

### Habit 3: Stamped `"Not verified:"` QA checklists
Honesty about limits is non-negotiable, but pasting `"What I did not verify: ..."` or `"Other Macs and microphones are untested."` at the bottom of every section turns prose into a compliance sheet.

- **Before:** *"Verified on the Deck: moving the playing stream onto the 48 kHz headphone sink. Not verified: playing it by hand for a long stretch, any in-game save (the memory card is untouched), the first-launch path where the Deck translates the player's disc, and Windows 11 on real hardware."*
- **After:** *"Switching audio to the 48 kHz headphone sink held steady at 1.0002x on the Deck. That test ran over SSH against a saved fight rather than a long hand-played session, though, so memory-card saves, first-launch disc translation, and Windows 11 hardware are still on the to-do list."*

Weave caveats into the narrative where the reader actually needs them: right next to the claim they qualify.

### Habit 4: Fortune-cookie `"What I would tell you"` closers
Ending every Daily Story with three aphorisms (*"A green light is a claim, not a result."*, *"Check what your number is a number of."*) feels templated.

- **Before:** *"## What I would tell you\nA green light is a claim, not a result. Check the frame, the present times or the exit code yourself. Measure a tuning tip on your own box, warm, on the same day."*
- **After:** nothing. The last fact was the ending.

End on the last thing the reader needs. Add what's next only when Ian has said what's next.

### Habit 5: Riddles instead of real names
Don't obscure ordinary tools behind generic circumlocutions to dodge technical jargon in body sections. Name the actual product (`Telegram`, `Ollama`, `Kokoro`, `SteamOS`, `MacBook`, `macOS 27.2`) everywhere after paragraph 1 — and in paragraph 1, plain-English proper nouns like `MacBook`, `iPhone`, `iPad`, `PlayStation`, `YouTube`, `GitHub`, `Steam Deck`, and `ComfyUI` are fine.

- **Before:** *"One is a small box in the closet... A speech model turns that text into audio, delivered in the format the chat app plays."*
- **After:** *"My Mac mini stays in the closet running Telegram and home services, while Kokoro-82M turns Qwen's narration into an MP3 that Telegram renders with a real scrub bar."*

---

## 3. Structure & Craft Rules

1. **Opening paragraph (the non-coder hook):**
   - Tell someone who doesn't write software what changed, why someone using the thing would care, and what's still rough.
   - Zero backticks, zero filenames (`foo.swift`), zero raw code camelCase (`handleTouchEvent`), and zero dev acronyms (`API`, `CLI`, `SDK`, `JSON`, `HTTP`, `SQL`, `SHA`). Everyday consumer/brand names (`MacBook`, `iPhone`, `GitHub`, `SteamOS`) are fine.
2. **Evidence & cross-links:**
   - Every major claim gets one piece of evidence: a number, command, screenshot, or source link. One is enough.
   - **The file on disk wins when it disagrees with an agent's chat summary:** state the disagreement plainly in one line instead of averaging or softening it, and treat an unrun turn or export function in source as unrun until a save file or log proves it ran.
   - Link earlier entries naturally inline (`/<slug>/<date>/`) when a post continues, fixes, or retracts earlier work. Do not repeat background an earlier post already explained — link it and move forward.
   - **Never copy project-entry paragraphs verbatim into the Daily Story.** The Daily Story synthesizes the day's arc, connects themes across projects, and points readers to the individual entries for raw diffs.
3. **Visuals & motion:**
   - Stills prove numbers, UI states, and before/after deltas; every image needs real alt text and an italic caption with what it shows and when it was captured.
   - Video clips and animations (including `lab-remotion-clips`) are for real motion or clear visual comparisons — never decorative loops.
   - For multi-agent game and engine comparisons (see `/local-build-compare`): keep fixture art, terrain textures, and kit previews strictly separate from live game screenshots; stamp frame captions with source path, mtime, seed, and turn so a zoomed camera isn't mislabeled as a full world; run comparison generators from `/tmp` so they never drop bytecode into an active agent checkout; and verify `naturalWidth > 0` plus non-zero canvas bitmaps in a browser before treating any comparison page as ready.
   - **Visual Story Playbook:** log raw captures mid-session into the central moment ledger (`bin/capture-moment.mjs`) so repo worktrees stay clean. Pair benchmarks with a `stats:` strip + static `.svg` chart (`bin/chart-svg.mjs`) + `GroupedCompare` Remotion clip (plus opt-in `bin/benchmaxxer-harvest.mjs` for AI/lab runs); pair multi-day iterations with `bin/build-evolution.mjs` (`.evolution-strip`, interactive `<figure class="compare">` slider, `1600x900` X grid PNG, and `IterationReel` MP4); and package blog + off-repo X deliverables with `bin/visual-pack.mjs`. Always inspect every rendered `.svg` preview PNG, still, and Remotion poster for clipped labels or privacy leaks before committing.
4. **The 3-Second Stranger Test (X.com & social hooks):**
   - Lead with a problem any builder recognizes plus the concrete surprise or number—never open Post 1 with internal slash commands (`/foo-bar`), private machine names (`strix2`), or raw level IDs (`Pa2_PrisonExit`) without plain-English context.
   - Stick to one clear idea per post, and move the blog link into the automated reply so the hook reads cleanly on its own.
5. **The Stealable Takeaway (required on every X draft):**
   - A hook earns a stop; a takeaway earns the bookmark. Every draft needs **Problem → Proof → Takeaway**: the trap the reader is probably in, the measurement that proves it, and one rule they can apply today.
   - The takeaway is a rule, not a boast. `"I built a comparison tool"` is builder-centered and says nothing; `"Never grade agents from chat—verify saves, timestamps and real frames from disk"` is stealable.
   - Write it as `takeaway` in the draft JSON (12–200 characters, no URL) **and state it inside the thread**, because `bin/x-publish.mjs` Gate 7 rejects a draft whose takeaway appears nowhere in its posts. Put it in the last post, or in Post 1 when the hook leaves room.
   - If you cannot name the rule the reader gets, the story is not ready to post yet.

---

## 4. Mandatory Anti-AI Final Pass (Humanizer Checklist)

Before saving any draft or publishing any rewrite, run this two-step check (adapted from the `humanizer` skill):

1. **Strip AI tells and filler:**
   - Cut banned words (`delve`, `leverage`, `robust`, `seamless`, `elevate`, `unlock`, `empower`, `game-changing`, `cutting-edge`, `best-in-class`, `journey`, `landscape`, `testament`, `tapestry`, `realm`, `underscore`, `pivotal`, `crucial`, `vital`, `notably`, `moreover`, `furthermore`).
   - Cut sneaky filler phrases that dodge the word ban: `rather than X, Y`, `quietly` (when overused as a tic), `that said`, `worth noting`, `in practice`, `the result is`, `this means`, `not a matter of`, `it's not just X, it's Y`, `serves as` / `stands as` (use `is` / `are`).
   - Limit em dashes (`—`): max 1 per paragraph in diary entries, aim for 0–1 in longform; use commas, parentheses, or periods instead.
   - Avoid mechanical rule-of-three lists and superficial `-ing` tail clauses (*"...highlighting the importance of..."*).
2. **Two-step self-critique:**
   - Ask: *"What makes this draft still sound AI-generated or robotic?"* (Look for an "I" with no evidence behind it, borrowed feelings, a joke closing every section, missing contractions, identical sentence lengths, stamped `"Not verified:"` blocks, or aphorism endings.)
   - Fix every tell you spot, read the opening aloud, and only then run `blog-check.sh` / `validate-entries.mjs`.
