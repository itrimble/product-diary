---
project: SnapDog
title: SnapDog Studio Learns to Wait for the Simulator to Boot
summary: SnapDog's reel-making studio can now wait for a phone simulator to start and open web links in it, and warns about badly sized app previews.
---

SnapDog's demo-video studio picked up two practical safeguards on Wednesday to stop recordings from grabbing half-booted blank simulator frames or exporting mismatched App Store clips. None of this sits live in a shipped build yet, and since I didn't execute the Mac test suite overnight, both commits stay written and unverified for now alongside untouched 0.2.59 Linux bundles from [Tuesday's rebuild](/snapdog/2026-11-03/). It isn't in anyone's hands yet.

First, `StudioSimulatorController.swift` and the studio server learned explicit `wait-for-boot` and `open-URL` actions alongside `149` lines of Loom and Simulator tests, plus case-insensitive Mac Loom URL parsing matching Linux. Second, `StudioValidator.swift` gained `52` lines of validation rules and `69` test lines warning (without blocking export) whenever app preview clips miss format specs or fall outside Apple's `15–30` second window.
