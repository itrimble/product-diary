---
project: Hermes Fleet
title: Hermes Fleet Takes Stock of the House and Reads Answers Aloud
summary: My house assistant can now survey which computers are awake, and read long answers aloud as recordings that refuse to say anything the written answer did not.
category: ai-local-models
stats: Machines answering = 4 | Spoken summary = 6 min 40 s | Fidelity tests = 9
---
My house assistant spent Friday learning two practical habits detailed further in [the full fleet story](/hermes-fleet-voice-and-inventory/2026-10-23/). First it checks household computers to log hardware strengths and active headroom before routing jobs. Second, long answers now render to speech — starting with a 6-minute-40-second recording vetted word for word so audio never invents claims absent from text.

![A waveform of the spoken summary showing pauses between sentences](hermes-fleet-podcast-waveform.png)
*The waveform of the finished six-minute-forty spoken summary, rendered from the recording made on 23 October 2026; the gaps are pauses between sentences, not silence in the speech.*

That narration path runs Kokoro 0.7.16 locally beside a small drafting model (after swapping out an earlier model that burned tokens internally and output nothing). When fidelity checks caught an invented statistic in testing, a rewritten verifier gained nine unit tests after squashing four checker bugs along the way.

Four hosts answered the inventory survey while one candidate didn't, logged plainly instead of silently dropped. Scheduled inventory refreshes, broken-pipe health fixes and chunked-delivery stitching landed beside the 6.4 MB audio file and paired transcript so it's easy to audit later.
