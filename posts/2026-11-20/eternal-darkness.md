---
project: Eternal Darkness
title: "Eternal Darkness: 4K on the Mac, 1080p under the Television, and Deck and Windows Builds"
summary: The recompilation runs on a Mac at 4K, on an Apple TV at 1080p and 60 a second, as a Linux build for a Steam Deck, and as a Windows build that now draws through CrossOver's D3DMetal, with a brightness slider that reaches black.
format: longform
stats: Render = 3840 by 2160 | Apple TV = 1080p, 59.94 Hz | Deck = x86-64, 60 fps under gamescope | Windows = x86-64, 62 MB | Windows on Mac = D3DMetal, 38 to 60 fps | TV app = 5.2 GiB
---

Eternal Darkness is running in a window on this MacBook Pro, from the European disc on my desk. Two sittings got it here. The first one was about the frame: a window, sixty a second, and a follow-the-screen choice that stayed hidden because nothing attached can change its rate. The second one was about the picture and the hands: 4K and ultrawide, a brightness slider that can go black, an Options spread that reads like the game's own book, the pad's own symbols, an R1 that skips, and an app you can double-click. The sound turned out to be fine all along.

## A window, not the whole screen

The game opened at 1454 by 777 points, which this display draws as 2908 by 1554 pixels. I left it windowed. The picture inside that frame is 2763 by 1554, the 16:9 fit, and the menu calls the resolution "Window" at that size.

![Eternal Darkness launcher in a Mac window before the game starts](eternal-darkness-launcher-window.png)

*The launcher, in one window, at 19:42 on 20 November 2026. Continue points at a save from 18 November, and the game has not started.*

I started it on a throwaway copy of the memory card, with sound off, because I was capturing rather than playing. After I quit, the real card, the real mid-game save and the real settings file were the same size and the same age as before the launch. The card is still 122,988 bytes.

## Sixty, once the movie was over

The counters did not agree with themselves until the title screen.

| Moment | When | Title bar | Corner |
| --- | --- | --- | --- |
| Nintendo logo | 19:43 | 58 | 58 |
| Opening movie, one blurred frame | 19:44 | 48 | 51 |
| Title screen | 19:45 | 60 | 60 |

![Nintendo logo on a black Eternal Darkness window reading 58](eternal-darkness-nintendo-logo-58fps.png)

*The Nintendo logo at 19:43 on 20 November 2026. The title bar and the corner counter both read 58 while the logo was up.*

![Eternal Darkness title screen in a window with both counters at 60](eternal-darkness-title-screen-60fps.png)

*The title screen at 19:45 on 20 November 2026. Both counters read 60, which is the number I trust from this sitting.*

A probe during the first launch settled on 17.074 ms between pictures, 58.57 a second, after an earlier pass that did not settle. The second launch, held on the options page, settled on 16.663 ms, 60.01 a second, after three passes that did not. The screen itself reports a fixed 60. I would not hang a claim of a perfect lock on one short probe. The title screen is the reading that sat still.

The dip during the logo and the movie is the disc video being decoded. A fight is now timed as well, at 1440p native on 28 November: in a room with a zombie, attacking every six seconds, the counter sampled 31, 48, 59, 34, 60, 53, 37, 60, 56 and 56, a median of 54 and a floor of 31. So 60 is the number for menus and the title, and the fight is a 31 to 60 range on this laptop.

At 720p the picture is calmer. On this laptop, with `ED_PERF_LOG` sampling presented frames every two seconds: standing still 58 to 60 (19 of 20 samples at 60), attacking 54 to 60 (33 of 35), and over four minutes 52 to 60 with 111 of 120 at 60. The walk needed a quiet machine, so it was measured on the Mac mini: the mansion hall, walking with the left stick held for twenty seconds, 60 in all ten samples; standing still afterwards, 60 in all twenty-two; the opening cutscenes there 51 to 60, 160 of 170 at 60. The walk had to be confirmed visually first (the hall frame, dumped at 640 wide), because the mini will not take a screenshot over SSH. The intro cinematic at the same setting ran 30 to 40 fps, which is the disc video being decoded rather than the 3D scene. Then the fight itself, on 30 November. The game hides a chapter select, Jump to Game, behind two completed playthroughs; it turns out to be a data word in guest RAM — write `0x0E000000` into `0x80308A88` and `0x3FFF3FFF` into `0x80308A8C` and the title menu grows Jump to Game and Credits, with all twelve chapters behind it. That is a toggle in this build's Debug menu and `ED_UNLOCK_JUMP_TO_GAME=1`. With it, Peter's chapter, the cathedral infirmary, a spawned horror from the debug menu's "Spawn enemy" (one of the area's own types, 21) and twenty seconds of scripted attacks: at 1280 by 720 with the game at 720 lines, **min 49, median 60, 10 of 11 samples at 60**. The whole run including the chapter load and the menus was min 33, median 60, 45 of 54.

The walk on the mini is the mansion hall rather than a corridor further in, and the 1440p fight above remains the only fight measured at that resolution.

## The menu will not invent a faster screen

Options, with Frame rate selected, shows 60. The note underneath says the screen is running at 60 Hz and that smoother motion needs a faster one. The program's own list of choices, printed as it started, was only 60. There is no row called Variable.

![Options page with frame rate selected and stuck at 60](eternal-darkness-options-frame-rate.png)

*Options at 19:48 on 20 November 2026, second launch. Frame rate is selected, the value is 60, and the note says this screen is at 60 and smoother motion needs a faster one.*

I asked the system about every attached screen at 19:49, after the game had quit.

| Screen | Points | Shortest interval | Longest interval | Step |
| --- | --- | --- | --- | --- |
| LF32TU87 | 2304 by 1296 | 0.016668 s | 0.016668 s | 0.016668 s |
| IIIP 44522 | 2496 by 1404 | 0.016668 s | 0.016668 s | 0.016668 s |
| 100027813 | 1920 by 1080 | 0.006061 s | 0.006061 s | 0.006061 s |
| Elgato Prom. | 1024 by 600 | 0.016667 s | 0.016667 s | 0.016667 s |

On each one the shortest gap equals the longest, and the step equals that same gap. A step of zero would mean the screen can take any rate between those limits. None of these four said zero. The 165 Hz panel (the 0.006061 second row, which is 165) is a fixed 165, not a screen that varies. The laptop's own panel was not in the list at all.

## What the hidden choice is for

The game still steps 60 times a second. I did not change that clock. When a screen can run faster than 60, the picture can be drawn more often than the game steps, with one blended frame in between. The new choice, Variable, is for a screen whose rate is allowed to move. It asks for the range that screen offers and prefers the top of the range, and the system may still drop lower. It does not pin the game at 120.

A fixed faster panel is a different offer: a number, such as 165, not the word Variable. That offer depends on the window actually being on that panel. Tonight it was not.

## Four thousand pixels into a 1454-point window

The internal resolution row now goes to 4K, which is 3840 by 2160. At 21:9 the same height becomes 5040 by 2160. The window does not change size when you pick it: the game draws at that size and the present pass fits it into whatever the window is.

On this laptop that is a downscale, and the log says so. With the window at 2908 by 1554 pixels, a 4K frame came back as 2763 by 1554, and the 21:9 frame as 2908 by 1246. MetalFX stayed off, because there is nothing there to upscale. It is the present pass doing the scaling, in the other direction.

Going the other way, a picture smaller than the window now goes through AMD's FSR 1: EASU rebuilds the edges, RCAS sharpens, and it is on by default with an Upscaler row in Options and `ED_FSR=0` to turn it off. It is MIT, it needs no motion vectors, and the two passes cost 0.2 ms of a 16.7 ms frame on this machine. The Mac keeps MetalFX for the same job; Windows and Linux, which had only a bilinear blit, get FSR 1. Measured on identical dumped frames at 1280 by 720 into 2560 by 1440, the intro frame held the same average brightness (19.52 both ways) with a mean difference of 0.65, all of it on edges, and the Poe text screen 28.31 against 28.38.

The counter read 60 in 24 of 26 one-second samples and 59 in the other two. The panel measured 59.97 Hz. Once the load settled, the process used about 55 to 62% CPU and 1.4 GB of memory, with HDR, ambient occlusion and the HD texture pack on.

HDR is the one place where the recomp is ahead of this desk. With the setting on, the log reads `[hdr] present format RGBA16Float (HDR on)`: the surface really does become 16-bit float scRGB, with SDR white at 1.0. But macOS reports no extended dynamic range for any of the three monitors here — `maximumPotentialExtendedDynamicRangeColorComponentValue` is 1.0 for each, including while the game is drawing — so the picture is clipped to SDR and looks the same. Two of the three advertise HDR10 in their EDID, both also BT2020; the third does not. The Mac's HDMI port itself advertises EDR at 1000 nits, so what is missing sits between the port and the panel: the monitor's own HDR mode, the cable, or the DisplayLink adapter in this setup, which cannot carry HDR at all. The FSR upscale was changed for this case too: its intermediate textures follow the source's 8-bit format instead of the surface's, so an HDR surface never gets an un-upscaled-looking picture shuffled through the wrong colour space.

What that buys on this desk is a finer picture before it is fitted to the window: the tome's page, the dialogue text, the stone under a lamp. What it does not buy is a 4K output, because the window is not 4K and the screen behind it is not either. The 165 Hz panel could not show 4K either: it is 1920 by 1080, so that combination does not exist on this desk, and I would rather say so than keep it on a list as if a cable could fix it.

## A slider that reaches black

Brightness is a row on the Picture page. Open it and the game's own dark room fills the window, with the game's TV warning under a parchment banner and the slider along the foot.

Fifty is the picture as it is. Left and right step by one. It does not touch `settings.ini` while you sit there; it is written when you quit, as `brightness = 50` alongside everything else that was already in the file.

The first version was wrong in a way only the person looking at the screen could catch. At 0% the room was half the light: the stone fell from mean RGB 25.1, 17.9, 9.0 to 16.4, 11.3, 5.5. Dimmer, and still plainly visible. I said black has to mean black. So the dark half is now a fraction of the light rather than half of it. At 0 the upper room has no pixel above 2, while the banner, the warning and the slider stay readable. At 50 the room matches the earlier capture exactly — pixel difference 0. At 100 the lamp went from 87.4, 64.1, 30.7 to 121.3, 90.3, 45.6.

The room is the game's, from the texture pack, not a grey card I drew to look like one. A room is a room.

![Alex standing in a dark bedroom at 60 fps](eternal-darkness-bedroom-720p-60fps.png)

*The first room at 18:55 on 28 November 2026: a 1280 by 720 window, the game drawn at 720 lines, both counters at 60. This is the room the four-minute sample above was taken in, and it is the game's own lighting — the lamp, the bed, the door on the right — not the gain overlay the brightness section uses.*

## The Options spread is a book again

For a while Options was a stack of pages you opened one at a time — the frame-rate picture further up is from before this layout. It is the game's own two-page spread now: display, picture and sound on the left, light, play and illusions on the right, with the disc and Back at the foot.

![Eternal Darkness options spread with Window selected and Brightness at 50%](eternal-darkness-options-book.png)

*The Options spread at 14:41 on 21 November 2026, windowed on a throwaway card. Window is selected, the resolution reads "Window (2763×1554)", Brightness sits at 50%, and the footer has switched to the pad's Cross and Circle.*

A value only wears ‹ › when left and right can change it. Frame rate on this 60 Hz screen has no arrows, because 60 is the only choice. Calibrate HDR has none either, because it opens three steps of its own. The arrows act on the press; there is no accept.

The pages are sized by their rows now, not by a fixed height. An earlier build fixed the height, and the right-hand page collapsed into a single column of rows. That is why the two pages line up the way they do.

## The pad's own pictures

A DualShock 4 (vendor 054c, product 09cc) switches the prompts to its own symbols: Cross to select, Circle to back, in the footer of the book and under the in-game menus. The startup check looks for both the keyboard and the PlayStation sheets on disk, and the log says so — `keyboard and ps4 icons present` — rather than trusting that they are there.

Turning a pad on while the menu is already open now marks the menu dirty, so the footer changes to Cross and Circle at that moment. Before that, the book kept showing keys until it was rebuilt. A key press switches the prompts back to the keyboard sheet, which is what you want when you are mapping something with the mouse.

The light bar is set through SDL, and the log records which path was used.

## R1 that did nothing

"I pressed R1 to skip and nothing happened." That was the report. The pad was innocent: vendor 054c, product 09cc, connected, buttons working.

The bug was in our fast-forward guard. A shoulder button that goes down outside a cutscene is remembered as "held from play", and the flag is only cleared when you let go. It exists so that holding R1 for something else during play does not fast-forward the next scene. But at the logo cards there is nowhere else for R1 to be, so holding it from launch armed the guard and then refused the movie.

Now a held R1 counts as a skip until the first cutscene ends, and while a movie file is open the game is handed its own skip — A, pulsed six frames in sixteen, the same path the automated intro skip uses. Cutscenes that play in the letterbox bars still fast-forward, because A means something else there.

Measured with a scripted pad, which runs through the same code as a real one:

| Held from frame | What happened |
| --- | --- |
| 880, from launch | movie 968 to 1002; next movie 1288 to 1323 |
| 1850, after the intro | movie 1970 to 2792 ran whole |
| 2000, inside a cutscene | skipped |

Fourteen seconds of intro becomes about half a second, and the guard still refuses a button held from play. The bottom-right prompt draws a skip sign while a movie is up, and it has now been looked at on screen: an "RB" pill followed by two triangles, in the bottom right of the opening movie's frame.

Two caveats, both mine to state. I have only done this with the scripted pad; a hand on the physical pad has not confirmed it yet. And the fast-forward that remains for letterbox scenes is not the 4x the clock asks for: the retraces follow the audio the game manages to produce, so a movie that decodes at 1.5x will run at 1.5x. That is why it felt like 1.25 or 1.5.

## The sound I captured was clean

There was a weird noise at launch, and it was heard while another converted game was also running on this Mac. So I captured what the recompilation sends to the speakers before changing anything.

`ED_PCM_OUT` wrote 1,618,352 stereo frames at 32 kHz — fifty and a half seconds of a disc boot. Peak 18816 out of 32767, no clipped sample, and the only silences are the boot's own: 3.13 seconds of it at 12.18, and 2.33 seconds at 29.69. No chunk was dropped in the middle of a piece of music.

The two streamed tracks the game prepares were decoded again, in Python, with Dolphin's ADPCM coefficients: the boot music at 0x08508000 and the drone under the Dolby card at 0x03A90000. The independent decode matches what the host sent, spectrum and all. The host was sending what the disc holds.

The start game, load game and options screens sound fine now. The earlier noise was heard with another converted game running, and I cannot prove which app made it — what I can say is that the fifty seconds I captured from ours were clean, and I am not going to quietly ship a change to a mixer that was never shown to be broken.

## One 9.1 GB app you can double-click

The build is a Mac app now. `dist/Eternal Darkness.app` is 9.1 GB and holds the game, 49 libraries, the European disc, the HD texture pack, the menus, the icon, a copy of the settings, the memory card and the saves. It boots the disc, not the tome: the launcher passes `--no-launcher`, so a double-click goes to the logos and then the title.

The disc, pack, card and saves are APFS clones, so they share blocks with the project copies until something writes to them. The signature is ad hoc and proves only that the bundle is internally consistent. It is not notarised, nothing was uploaded, and the game is Nintendo's.

The window that came up from the app loaded 7,738 textures, and with R1 held through a scripted pad it skipped the intro movies, same as the development build.

## The same game under the television

The Apple TV build is real now, not a laboratory note: an app that boots the European disc from inside itself, 1920 by 1080 fullscreen, 59.94 presents a second measured at the display, with the recomp's own Options book reachable instead of only the game's.

![The layered Eternal Darkness icon for the Apple TV home screen](tvos-app-icon.png)

*The television icon, 1280 by 768, captured on 26 November 2026 from the art layered for the home screen. The title reads in white and "Sanity's Requiem" keeps its dark outline so both survive at the small size.*

What it took, in the order it hurt. The graphics layer the recomp rests on builds for the television unchanged once a cross-compile stops it regenerating protocol buffers. The window, sound and controller libraries build there too, with the controller stack the television expects. The app is signed with a development profile that expires next October, which makes it a personal build and not something a store would accept.

The measurements are the part I trust. In the loaded save a frame takes 16.7 milliseconds: 2.4 in the graphics front end, 3.5 in planning, 1.5 submitting, and 12 of them waiting for the screen. That is about one core of the six, and 2.8 at the peak of a scripted walk and attack. There is slack there, which is why the title screen and a quiet room both hold 60.

Two limits I would rather write down than discover later. The full texture pack is 7.6 gigabytes and the television has 32 in total, so the pack that fits is the trimmed one at 3.8; the rest falls back to the original art. And every menu option still buzzes — one short burst of static per sound, on the game's own options screen, with nothing else running on the set.

## A Steam Deck build that matches its libc

The Linux binary already in the tree was built for ARM, and a Steam Deck is x86-64, so it could never have run there. That was the first surprise.

The second was libc. A first x86-64 build inside a current Arch container asked for glibc 2.44; SteamOS 3.7 ships 2.41, and a binary that wants a newer libc does not start at all. Rebuilt inside Fedora 42, which carries the same 2.41 family, the game asks for 2.38 and the Deck's loader will take it. The package is 9.1 gigabytes with the disc, the full texture pack, the shared libraries the Deck does not ship and a launcher script that sets the library path and starts the game with the disc.

That was the state of it until a Deck arrived. Then the guesses came apart usefully. SteamOS 3.7 on this unit reports glibc 2.43, so the Arch build asking for 2.44 still would not load; rebuilt inside Ubuntu 24.04, which carries 2.39, the binary started. The first attempt through Proton, the Windows package, died before a single frame: Dawn could not create an `IDXGIFactory1`, which is where a Windows build under Proton ends. The Linux binary is the one that works, and it works well enough to answer the real question. On the Deck's own Wayland session it drew the Poe screen, found the pad (*Steam Deck Controller, vendor 28de, product 1205*), and then sat at exactly 50 milliseconds a frame, 20 fps, whether the intro movie was playing or a combat state was loaded. The number was too exact to be the renderer. It was Desktop Mode: KWin throttles an unfocused window, and the game was behind the terminal. Under `gamescope`, which is what Game Mode runs, the same combat state presents every 16.6 to 18.9 milliseconds, 60 fps, and the frame dump shows the cathedral infirmary with a horror beside the player and the counter reading 60. The pad is real, the panel is real, the frame rate is real.

## A Windows build, made on the Mac

There is a Windows program now, and it has drawn. `EternalDarkness.exe` is a 64-bit Windows executable of 57,948,672 bytes, cross-built on this Mac rather than on a PC: clang in its Windows dialect, the real Microsoft headers and libraries from xwin's copy of the Windows SDK, and Dawn compiled from source for its Direct3D 12 backend. From an empty build tree it takes about ten minutes on eight jobs. The binary imports SDL3, the Dawn library and the Windows system DLLs, and it links the static C runtime, so the package carries no Visual C++ redistributable.

It is built as a GUI-subsystem program, like the Mac's `.app`, so no console window opens beside the game. The diagnostics go to `saves/log.txt` instead, and `ED_LOG_STDERR=1` puts them back on a terminal when I want them there.

Three things stopped the build before the graphics ever mattered, and each is worth knowing if you try this yourself.

The compiler quietly defaulted to C++14 even when asked for C++20, and two of the graphics libraries refuse anything older than 17. The flag has to be written the way that compiler reads it.

FreeType's version resource includes `windows.h`, and the resource compiler does not inherit the include paths the C compiler was given, so it has to be told where the SDK lives a second time.

The third was libpng, and it is the interesting one. While it builds, libpng compiles a small program, runs it, and uses what it prints to write its configuration header. Cross-compiling breaks that: the compiler produces a Windows program, and the Mac cannot run it. libpng keeps a prebuilt configuration for exactly this case, and the way in is to tell the build there is no AWK on the machine, so it stops trying to generate one. Finding that took longer than writing it down.

The package can be made without a PC too. A staging script gathers the executable, `SDL3.dll`, the Dawn library, and three Microsoft files Dawn opens at runtime: `dxcompiler.dll`, `dxil.dll` and `d3dcompiler_47.dll`. The first two come from the DirectX Shader Compiler release v1.9.2609, pinned by SHA-256; the third is the shader compiler Windows keeps in System32, which Dawn does not search, so it ships beside the executable and the stage records its SHA-256. The current zip is 66,083,479 bytes in 540 files at `792c9d3`: the game, the menus and fonts, `play.bat`, the readme and the licences, with no disc, no extracted program, no memory card and no settings.

Dawn needed two source patches, both scripts in `tools/win`. The first makes `D3D11On12CreateDevice` optional, because neither Wine nor D3DMetal exports it. The second gives the swapchain its DXGI colour space — scRGB for a 16-bit float surface, HDR10 PQ for a 10-bit one — which is what the HDR setting needs on Windows, since Dawn creates the swapchain without ever saying what it holds. The same build carries FSR 1 for the upscale and the Upscaler row from the Mac build, and under D3DMetal it logs `[fsr] EASU+RCAS 640x360 -> 1280x720`.

Three Windows gaps got closed since. The executable is a GUI-subsystem program now, so no console window opens beside the game; its diagnostics go to `saves/log.txt`, and `ED_LOG_STDERR=1` keeps them on stderr for a terminal. HDR needed a second Dawn patch: the swapchain is created without a DXGI colour space, so a 16-bit float surface would be presented as sRGB; the patch sets scRGB for the float format and HDR10 PQ for the 10-bit one, which is the Windows equivalent of what the Mac's layer does with extended range. And the Upscaler row now says what actually runs on the platform you are on, MetalFX on the Mac and FSR 1 elsewhere, rather than claiming FSR on a Mac that is using MetalFX.

The limit was the picture, and it turned out to be two small things in the graphics layer. CrossOver 25.1 carries Apple's D3DMetal, and a bottle set to it does hand Dawn a Direct3D 12 device, which is the thing Wine alone never manages here: Wine's Vulkan is MoltenVK, and Dawn has no portability-subset support, so that road ends at "No supported adapters". Two fixes opened the D3DMetal road. Dawn opened `d3dcompiler_47.dll` by bare name with a loader flag Wine rejects with Windows error 87, so Aurora now gives Dawn the executable's folder. And Dawn refused to start when `D3D11On12CreateDevice` was missing, though that function is only used for sharing Direct3D 11 textures, which neither Wine nor D3DMetal exports; I made it optional and kept the error for the case that actually asks for it. The patch is a script in the repository.

![The Windows build's title screen in a window reading 54 fps](eternal-darkness-title-screen-crossover-54fps.png)

*The Windows executable's title screen at 12:22 on 28 November 2026, running on this Mac through CrossOver 25.1's D3DMetal. Both counters read 54 while the title was up; the intro cutscene ran between 38 and 60 a second.*

Each place says something different now. On Windows itself, in a virtual machine with no graphics card, the window opens and stops at the shader compiler, and nothing has been drawn there. Under Wine on this Mac without D3DMetal, Dawn finds no adapter at all. Under CrossOver with D3DMetal, the game runs and draws, at 38 to 60 a second depending on the scene.

So this is a build I can hand to someone with a PC, not a Windows release, and it is no longer only a promise: the same executable that stops in the virtual machine draws on this Mac through D3DMetal. The note that goes with it still says the same thing: put your disc in the folder, run it, and tell me what the first frame looks like.

## What I would tell you

Leave the frame rate at 60 on this desk. Sixty is the game's own step, and once the title was up the picture matched it. The opening movie dipped, which I expected, and the play sessions now have numbers: at a 1280 by 720 window with the game drawn at 720 lines, standing still in the first room held 60 in 19 of 20 samples (min 58), attacking in it 54 to 60 (33 of 35), and four minutes of that room 52 to 60 with 111 of 120 at 60. On the quiet Mac mini the mansion hall held 60 in all ten samples while walking and all twenty-two while standing, with the opening cutscenes 51 to 60.

4K here is an internal resolution, and it is worth setting for the finer detail before the downscale. It is not a 4K picture on a 4K screen, and I will not pretend otherwise until I have put the window on a 4K display and looked.

Turn brightness down with your hand on the slider, not by trusting the number. The one thing that mattered was 0 being black, and that took a second pass.

R1 skips the movies now. Real-time cutscenes still fast-forward, and they will stay slower than the clock asks. If you want those to feel like a skip too, that is a different job and I have not done it.

And if the sound seems wrong, capture it before blaming the mixer. Ours was clean for the whole boot, and the noise was heard with another game running.

The 165 Hz monitor (1920 by 1080) was the nearer test for Variable, and it has now been run: with the window moved onto it and the frame rate set to Variable, the game reported `screen 165-165 Hz`, measured 13.019 ms a present (76.81 Hz) and the counter settled at 60 after one startup dip to 13. So Variable does present above 60 there, but it does not reach 165, and the counter stays at 60 because that is the game's own step.

If you want the game on a sofa, the television build is the one I would use: 1080p, the pad, and it holds 60 in the rooms I measured. Go in knowing the icon is the only thing on that set that is not a compromise: the texture pack is trimmed to fit, and the menu buzz is still there.

A handheld was the other size worth checking, because the menus are the thing that breaks first. At 1280 by 800 — a Steam Deck's panel — the launcher, the options spread, Controls and Button Mapping all sit inside the window with the footer and the version line visible. At 960 by 600 it still reads. At 640 by 480 the footer ran into the page, so the window now refuses to go below 960 by 600, and a small `settings.ini` is raised to that floor rather than opened as asked.

![The launcher in a 1280 by 800 window](eternal-darkness-launcher-deck-1280x800.png)

*The launcher in a 1280 by 800 window on 29 November 2026, which is a Steam Deck's panel size: disc, New game, Options and Quit, the footer along the foot and the version line bottom right, nothing clipped.*

That was a Mac test at Deck size. On the Deck itself the panel is 1280 by 800 and Desktop Mode scales it by 1.35, which is why the window reports 900 by 545 logical and 1215 by 736 pixels; the game still draws at its own 1280 by 720 and fills the panel. Played from `gamescope`, the pad and the 60 fps are both real; played from Desktop Mode with the terminal in front, it is 20, and that is the compositor, not the port.

The Deck build is now a result rather than a promise. It starts from the package a player would download, finds the disc in its `dump` folder, offers the save from earlier runs, and presents at 16.6 to 19.2 milliseconds under gamescope.

![The packaged launcher on the Steam Deck](eternal-darkness-deck-package-launcher-20261130.png)

*The launcher from the shipped package on the Deck on 30 November 2026, started by its own play.sh under gamescope: the disc is recognised, the save is offered, and the log reads 60.*

Getting there found a packaging fault: the two RmlUi libraries were missing from `lib`, because the packager only copied shared libraries named on the link line as paths and RmlUi is linked by name. A Deck would have answered "librmlui.so: cannot open shared object file". The packager copies them now.

The Windows build is the same kind of promise, and now a measured one: it compiles, it starts, and it draws through D3DMetal on this Mac, while a Windows virtual machine with no graphics card still stops at the shader compiler. If you have a PC with a real card, it is the copy I would test first: put the disc in the folder, run `play.bat`, and tell me what the first frame looks like.

These screenshots stay on this machine. On 19 November I made the same call for a PlayStation 3 conversion: the frames are from a commercial game, and they are not mine to post. [That write-up](/dante-recomp-host-plays-gow3-recomp-hangs/2026-11-19/) has the short version of how far that one got, and no pictures. Eternal Darkness is further along, in the sense that I played to the title screen and read 60 off it, then set 4K and a brightness slider and skipped an intro. It is not further along in the sense of being mine to publish.

## Sources

### The recompilation

- [Eternal Darkness Recomp](https://github.com/griches/EternalDarknessRecomp), read from the repository page on 20 November 2026. The readme says version 0.9.6, European disc only, and that a faster screen can draw frames between the game's own 60. I did not re-read every control picture in that file. The upstream project already had the "faster than 60" idea. Variable, as a choice that follows a screen whose rate can move, is the work on this machine, and it is not in that readme.

### How a Mac describes a screen's rate

- [displayUpdateGranularity](https://developer.apple.com/documentation/appkit/nsscreen/displayupdategranularity), Apple's documentation for the step between a screen's rates. I opened the page on 20 November 2026. The fetch came back as a title only, because the page is drawn in the browser. The sentences I am using are the documentation text returned for that same address the same evening: a step of zero means any rate between the shortest and longest interval, and a fixed screen reports the gap between the rates it supports. I also read the matching declarations in the Mac system headers on this machine. I did not watch Apple's variable-refresh talk, so I am not citing it.

### What the television and the handheld run

- [SteamOS 3.7.20 package manifest](https://steamdeck-images.steamos.cloud/steamdeck/20260108.1/steamdeck-20260108.1-3.7.20.manifest.pacman), read on 23 November 2026 for the libc version a Steam Deck carries: glibc 2.41. I read the package list, not the whole image, and I did not boot a Deck to confirm it. The version on my own build comes from asking the binary what it needs, not from this file.

### What the Windows build rests on

- [DirectX Shader Compiler v1.9.2609](https://github.com/microsoft/DirectXShaderCompiler/releases/tag/v1.9.2609), the release whose `dxcompiler.dll` and `dxil.dll` the package carries. I opened the release page on 27 November 2026; the asset name and its SHA-256 came from GitHub's API for that release, not from the page text, and I did not read the compiler's source or its release notes.
- [xwin](https://github.com/Jake-Shadle/xwin), the utility that downloads Microsoft's CRT and Windows SDK headers and libraries so a Mac can compile against them. I opened the repository page on 27 November 2026 and used version 0.10.0 splatted into a temporary folder. I did not read its source.

### What I could not open

- The Dolphin forum thread the readme links for the texture pack. The site answered with a bot check and no thread. I am not treating that thread as read.
