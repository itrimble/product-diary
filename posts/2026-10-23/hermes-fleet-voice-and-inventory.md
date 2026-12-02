---
project: Hermes Fleet
title: Teaching My Assistant to Survey the House and Read Aloud
summary: My assistant can now check which of my computers are awake, route jobs to the right machine, and turn long replies into playable audio summaries.
format: longform
category: ai-local-models
stats: Computers reachable = 4 | Spoken summary length = 6 minutes 40 seconds | Verification checks per recording = 3
---
My assistant can finally check which machines around the house are awake before starting work, pick the right computer for the job, and read long answers aloud as a real audio file in Telegram. Instead of forcing me to skim walls of text on a phone, a six-and-a-half-minute summary arrives with a proper progress bar and covers what was asked, what succeeded, and what broke.

![A waveform of the spoken summary, showing the natural pauses between sentences](hermes-fleet-podcast-waveform.png)
*The waveform of the delivered spoken summary, rendered from the finished recording on 23 October 2026. The gaps are the pauses the renderer puts between sentences, not silence in the speech itself.*

## The problem with a house full of machines

I have four computers on the home network, and they're not interchangeable. The Intel server in the closet runs my network gear and eighteen containers, the Linux desktop (see [how I set up Omarchy](/omarchy-ai-node/2026-10-17/)) carries the spare RAM for local models, and two Apple laptops handle Xcode and iOS builds.

Until now, Hermes treated everything as one box and tried to run every task locally on the closet server, bogging down chat responses whenever a job got heavy. The first piece I built is a live inventory check that connects over SSH to each machine it's authorized to reach and confirms identity, OS, and running services. An open port alone doesn't prove a session will actually work, so anything unreachable gets logged with an explicit reason instead of vanishing from the list.

## Reading the room before choosing a machine

Once Hermes knows what's awake, routing becomes straightforward. The closet server stays the coordinator because it already holds my Telegram session and chat history, and moving that state isn't worth the risk. Heavy model work goes to the Linux desktop, Apple builds go to the laptops, and the NAS stays off-limits for compute so shared backups aren't disturbed.

Every routing decision writes down why alternatives were rejected — for instance, keeping speech synthesis off the eighteen-container closet host as a primary choice and leaving it only as a last-resort fallback for tiny models. (You can see the companion diary log in [the October 23 Hermes Fleet entry](/hermes-fleet/2026-10-23/).)

## Making the recording, and checking it

The spoken summary runs as a two-stage pipeline: `qwen3:4b` in Ollama condenses the finished answer into spoken prose, and Kokoro-82M turns that script into an MP3 encoded so Telegram displays a full scrub bar and duration rather than a raw voice-note bubble.

Getting the audio was the easy part; stopping the summarizer from hallucinating took most of the day. A recording that claims everything passed when half the suite timed out is worse than silence, so a gate compares the narration against the source reply before Kokoro ever speaks a word. It flags invented numbers, dropped limitations, and false pass claims — which immediately caught an early test where Qwen padded a short reply with a made-up metric and forced a rewrite.

My first two versions of that fact-checker were brittle. Version one demanded exact wording, rejecting accurate paraphrases, and version two forced identical limitation keywords so "timed out" looked different from "failed." Grouping limitations into equivalent families solved both, and all nine unit tests around the checker now pass. Three FFmpeg checks then inspect every finished MP3: verifying the container codec, decoding the entire stream without errors, and checking mean loudness so a silent file never ships.

## Where the pipeline still stops short

The automatic trigger hasn't fired unprompted in a live Telegram chat yet. Every piece passes standalone and the full chain works end-to-end when invoked manually, so wiring it into live conversations just waits on restarting the chat daemon — and once that happens, I still need to eyeball the audio player on an actual phone rather than trusting raw Telegram API payloads. Browser automation on the Linux desktop is also intentionally parked until the text-and-audio path has a few live runs under its belt.

An independent audit also caught me out on one placement call. I'd initially assigned `qwen3:4b` to the closet box, until checking memory pressure and noticing its Ollama instance binds to localhost only, making it unreachable from other hosts anyway. Moving the narration model to the Linux desktop (with over 50 GB free) while keeping Kokoro next to the finished answer fixed both issues. That same review cleared six smaller bugs — including a filename separator mismatch that kept a check from ever failing, a summary printing a file path instead of its report, and a voice setting that was read from config and never passed to Kokoro.

## Sources

- [Kokoro-82M model card](https://huggingface.co/hexgrad/Kokoro-82M), the speech model used for the recording and voice packs.
- [Kokoro implementation](https://github.com/hexgrad/kokoro), the upstream project the local setup follows.
- [Telegram Bot API, sending audio](https://core.telegram.org/bots/api#sendaudio), the delivery contract required for playable audio files with duration and scrub bars.
- [FFmpeg documentation](https://ffmpeg.org/documentation.html), used for stream inspection, full-file decode validation, and loudness checks.
- [Ollama `qwen3:4b`](https://ollama.com/library/qwen3:4b), the local model writing the spoken script from finished answers.
