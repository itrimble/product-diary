---
project: Voice by Default
title: Voice by Default's Windows Vanished in the Sandbox
summary: My dictation app's windows vanished when I sandboxed it, its privacy grants reset and the optional transcript polish had to go. The notarized build ran on 12 December, with two permissions still to grant.
format: longform
category: apps
stats: Core tests (12 Dec) = 149 | App tests (12 Dec) = 4 | Notary result = Accepted | Models on disk = 1.58 GB
---

Voice by Default had been running on my Mac for a day, though I hadn't yet dictated a real sentence through it, when I turned on Apple's app sandbox. The menu bar icon stayed put, but every window disappeared: Settings, the model list, even the small recording pill that floats above the Dock. Nothing had crashed. macOS was still running the app, and the app still believed its windows were visible. The system just didn't draw them.

That was the first of four things I ran into on the way to a sandboxed, notarized build, and the sandbox turned out not to be its only cause. The second was a permission reset that made the app look broken after I signed it for distribution. The third was a feature I had to switch off. The fourth, notarization, was the part everyone warns you about and the only one that went roughly as planned.

## Why I turned it on

Voice by Default is a menu bar dictation app. It listens for a held key, records the microphone, transcribes on the Neural Engine, and pastes the text at the cursor. It also downloads speech models from Hugging Face, keeps a history, and can hand a transcript to a shell command for polishing. Until this week it ran with the same access I have: my files, my network, my clipboard.

That's normal for a local utility, and it's a lot of access for something that also parses model files from the internet. The app already checks every model path, size and checksum, but those checks protect the model folder, not the rest of the account. Apple's [App Sandbox](https://developer.apple.com/documentation/xcode/configuring-the-macos-app-sandbox) is the smaller box: three entitlements, one container, no reading outside it without a user grant. For a build I want to hand to someone else, that's the right default.

The cost is that a sandboxed app isn't the same app with a flag set. It starts differently, its files move, and some APIs stop being legal.

## The icon stayed, the windows didn't

The first signed sandboxed build opened with its menu bar icon, loaded the model, and answered the hotkey. The overlay never appeared. Neither did Settings when I chose it from the menu. I could see the app in the process list and read its log lines, but there was nothing to look at.

The app's own logs said the overlay window existed and was visible. The screenshot said otherwise. That combination sent me looking at the window server and then at the app's activation state. A menu bar app has no Dock icon and often no key window, so AppKit can treat it as hidden even while its status item is live. The sandbox build started that way. Every `orderFrontRegardless()` was ordering a window in an app macOS had hidden.

One part of the fix is two calls I'd never needed in the unsandboxed build: `NSApp.unhide(nil)` before showing Settings or Models, and `NSApp.unhideWithoutActivation()` before showing the recording pill. The second one matters because unhiding an app can pull focus. A dictation overlay that steals the cursor is worse than one that doesn't appear.

The other part was the menu bar icon. The project's README records a second cause: a `TimelineView` inside the SwiftUI status-item label stopped the app's floating windows from being composited at all. So the icon moved to a native `NSStatusItem`, and its pulse now runs on the button itself. The README doesn't say how much of the disappearance each fault caused, so I can't pin all of it on the sandbox.

This is the part I'd have missed if I'd only run the test suite. The tests I had on 12 December exercised the controller, the model store and the speech engine, but not the microphone, the keyboard or the paste. None of them could see that the installed, signed, sandboxed app was invisible.

## A permission isn't a property of the app

The next surprise came from the signing identity. macOS ties Microphone, Input Monitoring and the permission to post keyboard events to the code signature, not to the bundle name. I'd been testing with an Apple Development certificate. For distribution I re-signed the same code with a Developer ID certificate. On the next launch the app reported the microphone, the hotkey listener and event posting as unavailable. Nothing in the code had changed.

The sandbox also forced a correction in how the app asks for the paste permission. The old build checked whether the process was trusted for Accessibility. A sandboxed app can't use most of the Accessibility API, so that check is the wrong question. Posting a synthetic Command-V is a narrower privilege, exposed through `CGPreflightPostEventAccess()` and `CGRequestPostEventAccess()`. The global hotkey is a listen-only event tap under Input Monitoring, which the sandbox does allow. Both changes are small; both are the difference between an app that types and one that quietly puts the text on the clipboard and apologizes.

![The sandboxed app's Settings window showing Microphone on, and Input Monitoring and Accessibility (event posting) both off with Open Settings buttons](sandboxed-settings-permissions-2026-12-12.png)
*The sandboxed Developer ID build on 12 Dec 2026 at 17:18. The microphone grant was back on; Input Monitoring and event posting still needed the one-time re-grant that a new signing identity forces.*

This isn't a bug in the app, and it isn't really a bug in macOS. It's the price of changing the signature. The next person who installs the notarized build will see the same three rows and grant them once. I still had to prove the app could ask for them correctly, which is why the screenshot is in this post rather than a line saying permissions are fine.

## The feature the sandbox deleted

The optional polish step ran a shell command, fed the cleaned transcript to its input and used whatever it printed. That design fit an unsandboxed utility: the command could be `ollama run`, a Python script or `tr`, and the app never needed to know which. It also meant the app could start an arbitrary executable with my privileges.

A sandboxed app can't spawn `/bin/sh`. There's no entitlement that turns that back on, and I didn't want to build a privileged helper whose only job is to undo the sandbox. So the sandboxed build keeps the saved command but doesn't run it. The Settings section now says post-processing is off and explains why. The transcript is still cleaned by the app's own filler removal, dictionary and punctuation rules; the second-stage model polish is the part that goes away.

I don't like losing a feature, but I like a distribution build that can honestly say what it can and can't do. When I want the polish back, it needs a different design, not a wider entitlement.

## Notarization was the easy part

Apple's [notarization service](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution) is the part people describe as painful. In practice, once the certificate and the App Store Connect key were in place, the sequence was mechanical: sign every nested resource bundle, sign the app with the Developer ID identity, enable the hardened runtime, include a secure timestamp, zip the bundle, submit, wait, staple the ticket and check Gatekeeper.

The submission was accepted on the first try. The installed app reports a Developer ID signature, hardened runtime 14.0.0 and a timestamp of 12 December 2026 at 16:19:57. `stapler validate` finds the ticket, and `spctl` reports `source=Notarized Developer ID`. The part that took real work was making the sandboxed app behave well enough that there was something worth notarizing.

The build script does this in one pass now: `NOTARIZE=1` with the key path, key ID and issuer, then `codesign`, `notarytool`, `stapler` and `spctl` run in order. The API key stays outside the repo, in the same App Store Connect folder I already use for other apps.

## What I tested, and what I didn't

Under the sandboxed Apple Development build, the app loaded the Parakeet model from its container, the synthetic Right Option hold reached the recording state, the overlay and the menu bar pulse appeared, and both Settings and Models opened. The 1.58 GB of models had been copied into the container by the installer, and the Models window found them on first launch.

![The sandboxed app's Models window showing three Parakeet models, 1.58 GB on disk, 62.74 GB free, and the custom-repo warning](sandboxed-models-container-2026-12-12.png)
*The same container at 17:21 on 12 Dec 2026. The app now reads its copy of the model files from inside the sandbox; the installer leaves the originals in the old Application Support folder as a backup. The note under the search field is the custom-model trust boundary I added during the security pass.*

After the Developer ID re-sign, the installed app launched, the status item worked, and the window fix still held. The three privacy grants reset, and I hadn't dictated a sentence through the notarized build. When I stopped on 12 December, the microphone row was on and Input Monitoring and event posting still needed granting. Two days later, on 14 December, a later build, version 0.2.5, was signed, notarized and stapled as well.

On 12 December the tests were green: 149 in VoiceCore and 4 in VoiceApp. Version 0.2.5 passed 167 and 25 on 14 December. The 12 December tests didn't cover the installed, sandboxed, notarized artifact. I checked that by launching it, opening its windows, loading its model and reading its signature. What I couldn't claim that evening was an end-to-end dictation through the Developer ID build, or a live Hugging Face download inside the sandbox.

## What the sandbox actually changed

The sandbox isn't a checkbox that makes an app safer while everything else stays the same. It changes where the app's files live, which permission API is legal, whether the process starts hidden, and what the app is allowed to launch. Notarization is a separate, mostly mechanical step on top.

The lesson I keep coming back to is about evidence. The unit tests said the app worked. The signed build said the app was running. Only a screenshot of the installed build showed that the windows were missing. A build you haven't looked at isn't verified, especially when the thing that changed is the environment around it.

On 12 December, three things were still open: the last two permissions, a real dictation through the notarized app, and a model update inside the sandbox, which needs the network entitlement and the container to work together. Two days later, version 0.2.5 was signed, notarized and stapled, and that evening version 0.3.0 went out as a [free download](https://apps.remnantsecurity.com/voice-by-default/). The 0.2.5 notes still listed a spoken sentence reaching another app as unchecked, and I can't find a record of that check being done since.

## Sources

- [Configuring the macOS App Sandbox](https://developer.apple.com/documentation/xcode/configuring-the-macos-app-sandbox), read 12 December 2026. Used for the network, audio-input and app-sandbox entitlements and the container behavior.
- [Notarizing macOS software before distribution](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution), read 12 December 2026. Used for the hardened-runtime, secure-timestamp, staple and Gatekeeper checks.
- [Hardened Runtime](https://developer.apple.com/documentation/security/hardened-runtime), read 12 December 2026. Used to confirm the runtime option and the restricted capabilities.
- [SMAppService](https://developer.apple.com/documentation/servicemanagement/smappservice), read 12 December 2026. The app still uses the main-app login item, which Apple documents as available to sandboxed apps; I have not tested a fresh login on this Mac.
- Earlier Voice by Default posts: [the local voice for coding agents](/coding-agents-local-voice/2026-12-06/) and [the first-sentence stall fix](/coding-voiceby-default/2026-11-30/).

I didn't rely on the Apple forum threads I found about sandboxed event taps and paste; the pages sat behind a browser check when I tried to read them, so the permission design above is based on Apple's documentation and on what the signed build actually did. The forum search excerpts agreed, but I'm not citing a page I couldn't open.
