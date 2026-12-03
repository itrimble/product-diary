---
project: StatBar
title: StatBar's Release Build Stops Hanging on Apple's Check
summary: Building a release of the app no longer hangs forever waiting on Apple's security check.
---
A release build of StatBar can't sit silently wedged for days anymore. The last run did just that — two full days with zero progress or error logs because the Mac slept mid-upload to Apple. Now the release script fails cleanly after thirty minutes if notarization stalls, turning a multi-day mystery into an immediate flag.

Two lines inside the shipping script cured it. Sending a release to Apple runs notarization twice: once for the app archive, once for the disk image. Both waits lacked any ceiling, so a stalled disk-image upload could hang forever until killed manually. Adding explicit 30-minute timeouts puts hard bounds on both steps.

StatBar's app code itself didn't change on Monday. This fix protects the Gumroad distribution pipeline shipped on September 24 — the first snag surfaced by running an actual release early, which beats discovering timeouts right before launch day.
