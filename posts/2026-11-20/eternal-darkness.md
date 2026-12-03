---
project: Eternal Darkness
title: "Porting Eternal Darkness to Mac, Apple TV, Deck and PC"
summary: Bringing Eternal Darkness from a European GameCube disc to 4K Mac builds, 1080p Apple TV, 60 fps Steam Deck Linux, and a Mac cross-compiled Windows build.
format: longform
stats: Render = 3840 by 2160 | Apple TV = 1080p, 59.94 Hz | Deck = x86-64, 60 fps under gamescope | Windows = x86-64, 62 MB | Windows on Mac = D3DMetal, 38 to 60 fps | TV app = 5.2 GiB
---

Eternal Darkness is running natively on this MacBook Pro from the European GameCube disc sitting on my desk, and across two major pushes it stopped feeling like a fragile lab harness. The first push locked down frame pacing, 4K internal rendering, DualShock 4 prompts, and a clean 9.1 GB Mac application bundle; the second pushed that exact codebase onto a 1080p Apple TV, a Steam Deck running at 60 fps, and a Windows Direct3D 12 build compiled right on my Mac.

*(Later chapters in this series continue in [the 30 November Steam Deck breakthrough](/eternal-darkness-steam-deck-iommu-tip-fails/2026-11-30/) and [the 1 December trailer & Deck audio post](/eternal-darkness-trailer/2026-12-01/).)*

## Windowed launch and throwaway saves

The Mac build opens cleanly in a 1454-by-777-point window (`2908x1554` Retina pixels), fitting a `2763x1554` 16:9 image inside a frame labeled "Window" in Options. Whenever I boot for captures instead of casual play, I route memory-card calls onto a cloned throwaway card with audio muted—leaving my real 122,988-byte card, mid-game save, and settings untouched afterward.

![Eternal Darkness launcher in a Mac window before the game starts](eternal-darkness-launcher-window.png)

*The launcher, in one window, at 19:42 on 20 November 2026. Continue points at a save from 18 November, and the game has not started.*

## Finding real 60 fps once video decoding clears

Booting the game proved how easily overlay numbers lie if you look at a single noisy instant instead of waiting for transitions to clear:

![Grouped bar chart comparing minimum dips and steady frame rates across Mac 720p combat, Mac 1440p zombie room, Steam Deck gamescope, and Windows D3DMetal](eternal-darkness-platform-fps-2026-11-20.svg)

*Measured minimum dips vs. steady or median frame rates across all four platforms, compiled 20 November 2026 (updating through 30 November Deck builds).*

| Moment | When | Title bar | Corner |
| --- | --- | --- | --- |
| Nintendo logo | 19:43 | 58 | 58 |
| Opening movie, one blurred frame | 19:44 | 48 | 51 |
| Title screen | 19:45 | 60 | 60 |

![Nintendo logo on a black Eternal Darkness window reading 58](eternal-darkness-nintendo-logo-58fps.png)

*The Nintendo logo at 19:43 on 20 November 2026. Both the title bar and corner counter read 58 during logo decode.*

![Eternal Darkness title screen in a window with both counters at 60](eternal-darkness-title-screen-60fps.png)

*The title screen at 19:45 on 20 November 2026, with both counters locked at 60 fps.*

Logo and intro dips come straight from disc video decode (`30–40` fps in intro cinematics), not 3D geometry. Once seated on the title or Options book, frame intervals settled at `16.663 ms` (`60.01` Hz on a fixed 60 Hz panel). Real combat loads push harder as resolution rises: at native 1440p on 28 November inside a zombie room, attacking every six seconds sampled between 31 and 60 fps (`median 54`). Dropping to 720p calmed things down sharply—using `ED_PERF_LOG` two-second buckets held 58–60 fps standing still (`19/20` at 60), 54–60 attacking (`33/35`), and `111/120` samples at 60 across four minutes of play.

On a quieter Mac mini (visually confirmed via 640-wide frame dumps because headless SSH skips live screen grabs), walking the mansion hall for twenty seconds hit 60 fps across all 10 samples (`22/22` standing). Using `ED_UNLOCK_JUMP_TO_GAME=1` to poke `0x0E000000` into `0x80308A88` and `0x3FFF3FFF` into `0x80308A8C` exposed all twelve chapters directly from the title menu, letting me benchmark combat inside Peter's cathedral infirmary at `1280x720`: attacking a spawned horror for twenty seconds held `min 49, median 60` (`10/11` at 60; `45/54` across full chapter load). Keep in mind those are the only rooms measured so far—not the entire 12-chapter campaign.

## Variable refresh rates and fixed-step hardware

Even with the renderer updated to inspect macOS display granularities, the Options menu kept Frame Rate locked on `60`—printing honestly underneath that smoother output needs a faster panel because every connected display reported fixed intervals:

| Screen | Points | Shortest interval | Longest interval | Step |
| --- | --- | --- | --- | --- |
| LF32TU87 | 2304 by 1296 | 0.016668 s | 0.016668 s | 0.016668 s |
| IIIP 44522 | 2496 by 1404 | 0.016668 s | 0.016668 s | 0.016668 s |
| 100027813 | 1920 by 1080 | 0.006061 s | 0.006061 s | 0.006061 s |
| Elgato Prom. | 1024 by 600 | 0.016667 s | 0.016667 s | 0.016667 s |

![Options page with frame rate selected and stuck at 60](eternal-darkness-options-frame-rate.png)

*Options at 19:48 on 20 November 2026 before the two-page book redesign, pinned at 60 because no fixed-step monitor reported variable granularity.*

The game simulation itself stays fixed at 60 ticks per second; `Variable` simply asks variable-refresh displays (`step == 0`) to present interpolated frames cleanly, whereas a fixed 165 Hz monitor offers `165` only when the game window actually sits on that display. When I later moved the window directly onto the 1080p 165 Hz monitor with Variable enabled, the log saw `screen 165-165 Hz`, timed presents at `13.019 ms` (`76.81 Hz`), and kept the counter steady at `60` after an initial boot dip to `13`.

## Internal 4K, MetalFX, FSR 1, and HDR on an SDR desk

Internal resolution now climbs to 4K (`3840x2160`, or `5040x2160` at 21:9) without resizing the OS window—meaning my laptop downscales 4K into `2763x1554` cleanly (`24/26` samples at `60` fps, `55–62%` CPU, `1.4 GB` RAM with ambient occlusion and the HD texture pack enabled). Downscaling buys sharper Tome typography and stonework, though it isn't real 4K output until it touches a 4K display.

Going the opposite way—upscaling sub-native buffers like 720p—Mac stays on MetalFX while Windows and Linux drop plain bilinear blits for AMD's MIT-licensed **FSR 1** (`EASU` + `RCAS`, togglable via `ED_FSR=0`, costing `0.2 ms` per 16.7 ms frame). Byte-for-byte frame dumps at 720p-to-1440p matched average brightness (`19.52` intro, `28.31` vs `28.38` Poe text) with crisp `0.65` edge tightening.

HDR sits ahead of my desk right now: `[hdr] present format RGBA16Float (HDR on)` genuinely allocates a 16-bit scRGB surface (`SDR white = 1.0`), and FSR keeps intermediate passes in 8-bit so HDR tones stay intact. Still, macOS reports `1.0` headroom across all three monitors here—even though the HDMI port advertises 1,000 nits—pointing either to monitor OSD settings, cables, or the DisplayLink dock in between.

## Making brightness zero mean black

The Picture tab now opens directly inside a dark mansion room so sliders show real lighting instead of synthetic test cards, storing `brightness = 50` in `settings.ini` only on quit. My first pass got zero percent wrong: it halved brightness values so dark stone only dropped from mean RGB `(25.1, 17.9, 9.0)` to `(16.4, 11.3, 5.5)`—murky, never black. Shifting the math to scale downward proportionally made `0` truly dark (zero pixels above `2` in the upper room while warnings stay legible), kept `50` bit-identical, and boosted the lamp from `(87.4, 64.1, 30.7)` to `(121.3, 90.3, 45.6)` at `100`.

![Alex standing in a dark bedroom at 60 fps](eternal-darkness-bedroom-720p-60fps.png)

*Alex standing in the mansion bedroom at 18:55 on 28 November 2026 (`1280x720`, 60 fps across both counters).*

## Turning Options back into a book with DualShock 4 prompts

Options moved out of stacked lists into a two-page book driven dynamically by row height so right-side pages stopped collapsing into narrow strips, with ‹ › arrows shown only where left/right inputs actually mutate values. Plugging in a DualShock 4 (`054c:09cc`) live-swaps footer hints cleanly to Cross and Circle—verified against disk icon sheets with SDL light-bar color updates—and touching any keyboard key flips prompts right back.

![Eternal Darkness options spread with Window selected and Brightness at 50%](eternal-darkness-options-book.png)

*The redesigned Options spread at 14:41 on 21 November 2026 (`Window 2763x1554`, Brightness `50%`, DualShock Cross/Circle hints active).*

## Fixing the R1 intro-skip guard and checking audio

Holding R1 to skip opening logos used to fail silently because a guard latched "held from play" at startup to keep you from accidentally fast-forwarding the next scene after gameplay input. Now R1 acts as a movie skip up through the opening cinematic by pulsing `A` (6 frames per 16), shrinking 14 seconds of logos down to half a second while still blocking held buttons once real play starts (`1970–2792` plays unskipped). Scripted pad checks verified every boundary and confirmed the bottom-right `RB >>` pill on frame, though physical controller hands haven't confirmed the feel yet and letterbox in-engine scenes still throttle near 1.5x depending on audio decode speed.

When faint crackles showed up while another recompilation port ran concurrently, I dumped `1,618,352` stereo frames (`50.5 s` at 32 kHz) straight from `ED_PCM_OUT` and re-decoded the GameCube ADPCM music tracks (`0x08508000` and `0x03A90000`) independently in Python. Peak amplitude hit `18816/32767` with zero clipped samples and zero dropped buffers—proving our mixer wasn't at fault and saving us from rewriting working audio code.

## Shipping a 9.1 GB Mac app and 1080p Apple TV build

Packaging `dist/Eternal Darkness.app` bundles 49 dynamic libraries, the HD texture pack, APFS-cloned saves/disc (`--no-launcher` straight to logos), ad-hoc code signing, and `7,738` preloaded textures into one 9.1 GB double-clickable bundle. Alongside it, tvOS cross-compiling now puts a full 1080p build (`59.94 Hz`) under the living room TV inside a `5.2 GiB` dev-signed package—though fitting inside a 32 GB Apple TV required trimming the texture pack from 7.6 GB down to 3.8 GB, and the in-game menu still emits one brief burst of click static on every option cursor move. On loaded gameplay, frames take `16.7 ms` (`2.4 ms` frontend, `3.5 ms` planning, `1.5 ms` submit, `12 ms` vsync wait) using roughly 1 to 2.8 CPU cores.

![The layered Eternal Darkness icon for the Apple TV home screen](tvos-app-icon.png)

*The layered Apple TV app icon (`1280x768`), exported 26 November 2026 so small shelf tiles keep the white title legible.*

## Getting Steam Deck Linux and CrossOver Windows running

Our first Linux attempt died on Steam Deck twice before printing a frame: first because the older binary was ARM64, then because Arch Linux linked against glibc 2.44 while SteamOS 3.7 ships 2.41–2.43. Building x86-64 inside Ubuntu 24.04 (`glibc 2.39`) solved ABI compatibility, packaging missing `librmlui` shared objects cured launch errors, and jumping from KDE's throttled 20 fps Desktop Mode compositor into `gamescope` locked combat cleanly at `60 fps` (`16.6–19.2 ms` frames). Meanwhile, Proton tripped early on `IDXGIFactory1`, and small-screen layout testing set a `960x600` minimum window floor after `640x480` crushed footer labels (see [the 30 November Deck follow-up](/eternal-darkness-steam-deck-iommu-tip-fails/2026-11-30/) for what broke next under Deck hardware checks).

![The launcher in a 1280 by 800 window](eternal-darkness-launcher-deck-1280x800.png)

*Testing the launcher inside a Steam Deck-sized `1280x800` window on macOS (29 November 2026) to verify zero clipped buttons.*

![The packaged launcher on the Steam Deck](eternal-darkness-deck-package-launcher-20261130.png)

*The packaged Steam Deck launcher running natively via `play.sh` under `gamescope` on 30 November 2026.*

<figure class="compare" data-before-label="Mac window (20 Nov)" data-after-label="Steam Deck 1280x800 (30 Nov)">
  <img src="/assets/2026-11-20/eternal-darkness-launcher-window.png" alt="Eternal Darkness macOS desktop launcher window captured 20 November 2026">
  <img src="/assets/2026-11-20/eternal-darkness-deck-package-launcher-20261130.png" alt="Eternal Darkness packaged Steam Deck launcher running under gamescope on 30 November 2026">
  <figcaption>Drag to compare the macOS desktop launcher (20 November 2026) with the native Steam Deck package launcher running under gamescope.</figcaption>
</figure>

<video controls preload="none" playsinline aria-label="Animated platform showcase cycling Eternal Darkness Mac, Options, gameplay, CrossOver Windows, and Steam Deck builds" poster="/assets/2026-11-20/eternal-darkness-platforms-reel-poster.png"><source src="/assets/2026-11-20/eternal-darkness-platforms-reel.mp4" type="video/mp4">Your browser cannot play this video.</video>

*Five-stage visual progression from macOS launcher to CrossOver Windows and Steam Deck builds, assembled 20 November 2026.*

Cross-compiling `EternalDarkness.exe` (`57.9 MB`, packaged as a `66.1 MB` zip in 540 files minus user disc assets) directly from macOS took clang, Microsoft SDK headers via `xwin` (`v0.10.0`), static CRT linking, and three build workarounds: forcing explicit C++20 syntax, feeding SDK paths manually to `windres` for FreeType, and hiding `awk` so `libpng` uses its prebuilt cross-compile header instead of executing a Windows helper binary on a Mac. Runtime Dawn patches under `tools/win` made `D3D11On12CreateDevice` optional, passed explicit executable directories when loading `d3dcompiler_47.dll`, attached proper scRGB / HDR10 swapchain color spaces, and hid the Windows console window behind `saves/log.txt` (`ED_LOG_STDERR=1` restores stderr). Running under CrossOver 25.1's D3DMetal now draws cleanly at `38–60` fps (`54` at title), though plain Wine fails on MoltenVK and software VMs still stall during shader compilation—so physical Windows PC hardware remains untested until someone drops a disc in and runs `play.bat`.

![The Windows build's title screen in a window reading 54 fps](eternal-darkness-title-screen-crossover-54fps.png)

*The Windows `EternalDarkness.exe` title screen running on macOS through CrossOver 25.1 D3DMetal at `54 fps` on 28 November 2026.*

## Where the multi-platform port stands

Between desktop Mac, Apple TV, Steam Deck under `gamescope`, and D3DMetal Windows builds, the core recompilation is solid enough to measure instead of guess at—and as [my Dante and GoW3 comparison](/dante-recomp-host-plays-gow3-recomp-hangs/2026-11-19/) shows, getting four platforms onto screen cleanly is real progress. Next up: verifying genuine memory-card save/reload cycles instead of host quick-states, tightening handheld usability on real Deck sessions, and resolving the lingering Apple TV menu click.

## Sources

- [Eternal Darkness Recomp](https://github.com/griches/EternalDarknessRecomp), read 20 November 2026 for upstream v0.9.6 baseline features (European disc support and faster-than-60 interpolation design).
- [displayUpdateGranularity](https://developer.apple.com/documentation/appkit/nsscreen/displayupdategranularity), read 20 November 2026 alongside macOS AppKit headers for fixed versus variable display refresh behavior.
- [SteamOS 3.7.20 package manifest](https://steamdeck-images.steamos.cloud/steamdeck/20260108.1/steamdeck-20260108.1-3.7.20.manifest.pacman), read 23 November 2026 for Steam Deck glibc baseline verification.
- [DirectX Shader Compiler v1.9.2609](https://github.com/microsoft/DirectXShaderCompiler/releases/tag/v1.9.2609) and [xwin](https://github.com/Jake-Shadle/xwin), read 27 November 2026 for `dxcompiler.dll`/`dxil.dll` hashes and cross-compile Windows SDK setup.
