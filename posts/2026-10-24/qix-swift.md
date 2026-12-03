---
project: QixForge
title: Lightfence Stops Crashing When the Sound Fails to Start
summary: Lightfence could quit on its own if the phone's audio was busy when a sound played, and that crash is now fixed.
---
Lightfence used to crash outright if iPhone audio happened to be busy (mid-call or with Siri listening) and couldn't start its sound engine on cue. Next time a sound played, the app aborted without warning. Following [Friday's 1.3 artwork update](/qix-swift/2026-10-23/), it handles interrupted audio cleanly and resumes sound automatically on the very next chime.

Both `EffectDeck.swift` and `SongDeck.swift` caused the bug by throwing away failed engine instances while clinging onto orphaned audio nodes; spinning up fresh engines without reattaching players threw fatal framework exceptions eleven times on busy Mac mini gates.

Retaining initialized engine objects lets retries restart smoothly without losing nodes, backed by 46 lines of new checks in `AudioEngineRetryTests.swift` that haven't executed overnight yet.

![The Lightfence title menu on a phone simulator with Continue, New Campaign, Endless and Light Core](lightfence-title-screen-phone.png)
*The Lightfence title menu on a phone simulator, captured on 25 October 2026 just after midnight.*
