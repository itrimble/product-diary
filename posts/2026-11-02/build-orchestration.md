---
project: Build Fleet
title: Build Fleet Stops Crying Wolf About Builds Marked Local
summary: The build fleet's alarm for builds that skipped it no longer fires on builds I declared local, and it now names wrapped builds correctly.
---
Build Fleet stopped throwing noisy false bypass alerts Monday when Mac-only toolchains stay home intentionally after [Sunday's session tracking](/build-orchestration/2026-11-01/). Whenever Android builds declare an explicit local override, alarms stay silent while keeping accurate audit rows — and wrapped shell builds report their real build command so leading folder changes don't fool the tracker.

Sessions building Hisense Android apps followed fleet rules closely yet still set off alerts until `BUILDFLEET_LOCAL=1` flags exempted intentional local work cleanly from alert counts while leaving telemetry visible.

Meanwhile wrapped `bash -lc` commands containing redirections fooled the head parser into tagging leading `cd` commands; stripping redirections solely for labels lets classifiers parse requoted sub-commands cleanly, backed by observability and bypass unit tests though Sunday's 319-test suite wasn't rerun afterward and no live run watched them yet.
