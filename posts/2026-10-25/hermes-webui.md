---
project: Hermes WebUI
title: Hermes WebUI Gives My House Assistant a Screen of Its Own
summary: The house assistant installed a browser front-end for itself tonight and had it answering on my phone within eight minutes.
category: ai-local-models
---
My house assistant moved off bare terminal tabs tonight onto an open-source browser dashboard running privately inside my home network, putting chat threads, workspace file browsing and toggles behind one password on my phone in eight minutes — staying alive past midnight despite failing to voice-narrate [over in Hermes Fleet](/hermes-fleet/2026-10-25/).

None of that code is ours: a clean snapshot of upstream v0.52.544 (`2,341` plain Python/JavaScript files) dropped at 22:07 needing zero build steps or new packages.

Careful port hygiene avoided breaking my code server on 443 by placing WebUI on 8445 over HTTPS (and coexisting on distinct bind addresses beside 8787) restricted strictly to LAN devices. Live midnight process and health checks pass, though phone sign-in itself wasn't exercised end to end and it won't survive Mac restarts without a LaunchAgent yet.

![The Hermes WebUI login view with its wordmark and Chat heading](hermes-webui.png)
*The first screen the new Hermes WebUI server presents to a visitor, captured on 25 October 2026 a few hours after deployment.*
