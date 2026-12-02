---
project: Hisense A4
title: Getting Control Back of My Hisense TV
summary: A television that had been crawling for three days turned out to be hung on a USB stick it had half-swallowed, and a second ghost drive nobody knew was there was blocking every app install.
format: longform
---
The TV in the family room had been crawling for three days. Menus took an extra beat to respond, apps dragged their feet, and an alert kept popping back up: *"hp USB drive is corrupt. Select to fix."* Clicking it didn't fix anything, and Android's Storage screen listed the exact same USB stick three different ways — once as a 121 GB drive, once as "Not connected", and once as safely ejected.

![The notification that would not go away](hisense-corrupt-notification.png)
*The notification that would not go away, Issue with hp USB drive, photographed on the television during the 11 October 2026 repair this post describes.*

My first guess was bloatware. On an entry-level Android TV with 4.3 GB of internal storage, slowdowns usually mean preinstalled junk eating RAM, and standard advice is to jump over ADB and disable everything non-essential. That guess was wrong twice over, and the second mistake was the real lesson.

![The Storage screen listing the same USB stick three times](hisense-three-entries.png)
*The television's Storage screen listing the same HP USB stick three ways, as 121 GB, as Not connected and as safely ejected, photographed during the 11 October 2026 repair this post describes.*

## The TV wasn't slow, it was hung

Connecting over ADB made the problem obvious immediately because `dumpsys` wouldn't answer at all:

```
$ dumpsys diskstats
Service dumps disabled due to hung system process.
```

Android's watchdog had flagged `system_server`, which isn't a tuning issue — it's a wedged OS. Checking the timestamps pinpointed the trigger:

| Event | Time |
|---|---|
| Adopted storage volume created | 2026-10-08 17:14 |
| `system_server` current start | 2026-10-08 ~17:00 |

Three days earlier I'd clicked **Set up as device storage** on that USB stick. That option tells Android to encrypt the drive to the TV and adopt it as internal storage. On this Hisense chassis, though, it partitioned the stick as *mixed* (half portable, half adopted), and the portable half ended up with a broken filesystem that `vold` couldn't mount. `sm mount` failed silently, `StorageManagerService` blocked waiting on it, the watchdog tripped, and the whole TV had been limping ever since.

```
$ sm list-volumes all
public:8,241   unmountable                    <- the corrupt notification
private:8,242  mounted  eb2f2137-...          <- adopted, and empty
emulated;0            unmounted null
emulated:8,242;0      unmounted null
```

Even worse, the adopted partition held 104 KB out of 113 GB — nothing had ever migrated there. Formatting the whole stick back to plain portable storage with one command and rebooting cleared the watchdog immediately:

```
$ sm partition disk:8,240 public
$ dumpsys diskstats
Latency: 1ms [512B Data Write]
Recent Disk Write Speed (kB/s) = 4621
```

## There was no bloatware

That settled my second wrong assumption too. Listing installed packages showed **131 packages and zero third-party apps** — everything on the TV shipped from the factory. Blindly running `pm disable-user` across the board would've bought almost nothing while risking HDMI inputs or the tuner.

Once `dumpsys` came back online, checking actual RAM consumers showed what was worth disabling and what needed to stay:

| Package | Holding | Verdict |
|---|---|---|
| `com.google.android.tvlauncher` | 193 MB | the launcher itself — kept |
| `com.netflix.ninja` | 97 MB | in use — kept |
| `com.android.vending` (+background) | 131 MB | Play Store, in use — kept |
| `com.google.android.gms` | 66 MB | Play Services — kept |
| `com.google.android.katniss` | 46 MB | Assistant on a TV nobody talks to — **disabled** |
| `com.google.android.videos` | 25 MB | Play Movies, unused — **disabled** |
| `com.hisense.tv.smartsense` | 11 MB | ACR viewing tracker — **disabled** |
| `air.com.vudu.air.DownloaderTablet` | 13 MB | Vudu, unused — **disabled** |

Fourteen packages came off in total, all via reversible `pm disable-user` rather than uninstalls. Meanwhile, CPU stayed 87% idle the entire time — the TV was never out of compute, it was blocked on storage.

## The second ghost

With the UI snappy again, Play Store installs still died on launch, first crashing with a dependency-injection error (fixed by clearing app data) and then immediately abandoning every download session.

The culprit was an older adopted drive nobody remembered existed:

```
$ sm get-primary-storage-uuid
c3603910-b796-4069-b1a2-e7e70e352d42

VolumeInfo{emulated;0}:
    type=EMULATED  state=UNMOUNTED
    path=null  internalPath=null
```

That UUID belonged to a long-gone USB drive from an earlier experiment, not the October 8 stick. Because Android still expected primary storage to live there, `/sdcard` refused to mount and every Play Store session aborted before downloading a byte. The volume list held two dead private volumes and five stale public entries dating back to 2020.

Running `sm forget all` wiped those records, reset primary storage back to `null` (internal), and let `emulated;0` mount cleanly on its own. Both queued apps installed right away, with Apple TV finishing in 17 seconds.

![The store page that had been refusing to install anything](hisense-appletv-store.png)
*The store page for the Apple TV app, with its Install button, that had been refusing to install anything. Screenshot from the 11 October 2026 repair this post describes.*

## Before and after

Every figure below was read directly from the TV rather than estimated:

| Metric | Before | After | Change |
|---|---|---|---|
| `system_server` | **hung** (watchdog tripped) | healthy | fixed |
| `dumpsys` | refused to answer | answers | fixed |
| Available memory | 397,768 kB | **848,912 kB** | **+113%** |
| Free memory | 60,604 kB | 395,320 kB | **+552%** |
| Swap in use | 332,668 kB (65%) | 228,624 kB (45%) | **−31%** |
| Running tasks | 614 | 446 | −27% |
| Zombie processes | 3 | **0** | cleared |
| Disk write latency | unmeasurable | 1 ms | measurable again |
| Disk write speed | unmeasurable | 4,621 kB/s | — |
| USB volume records | 3 (one `unmountable`) | 1 (`mounted`) | fixed |
| Usable USB capacity | 0 B | **115 GB** | fixed |
| `/sdcard` (`emulated;0`) | `UNMOUNTED`, `path=null` | `mounted` | fixed |
| Primary storage UUID | `c3603910-…` (ghost) | `null` (internal) | fixed |
| Stale volume records | 7 (2 private, 5 public) | 0 | cleared |
| Disabled packages | 1 | 15 | 14 added |
| Play Store app install | failed, `status_code 1047` | Apple TV 17 s, HBO Max 54 s | fixed |
| Remote power button | dead (emits no scancode) | **Harmony Ultimate One over IR**, on and off from deep standby | solved |
| CPU idle | 348% / 400% | 342% / 400% | unchanged — never the problem |
| Internal storage | 4.3 GB total | 4.3 GB total | unchanged — hardware |
| Max refresh rate | 60 Hz | 60 Hz | unchanged — hardware |

Those bottom three rows matter just as much as the fixes. You can't conjure extra flash past 4.3 GB or push a 60 Hz panel to 120 Hz, and flat CPU idle proves the SoC was never the bottleneck in the first place.

![The Hisense television's stock home screen with a sponsored banner and app shortcuts](hisense-home.png)
*The television's stock home screen, with a sponsored banner at the top and app shortcuts below it. Screenshot from the 11 October 2026 repair this post describes.*

## Replacing the home screen

Once storage stopped stalling, the biggest memory hog left was Google's stock launcher (`257 MB`) plus `tvrecommendations` (`75 MB`) — burning 332 MB on a 1.8 GB television just to advertise a colon cancer screening kit above the app row.

Installing Projectivy Launcher looked like a one-command swap, except `cmd package set-home-activity` reported `Success` while the Home button still dumped straight back into Google's launcher, even after a force-stop. Only disabling `com.google.android.tvlauncher` outright forced Android to actually hand Home over to Projectivy:

```
$ pm disable-user --user 0 com.google.android.tvlauncher
$ dumpsys activity activities | grep mResumedActivity
  mResumedActivity: ... com.spocky.projengmenu/.ui.home.MainActivity
```

| Launcher metric | Before | After | Change |
|---|---|---|---|
| Launcher process | 257,904 K | **159,908 K** | **−38%** |
| `tvrecommendations` | 73,828 K | disabled | −74 MB |
| Available memory | 539,208 K | **848,912 K** | **+57%** |
| Free memory | 43,256 K | 395,320 K | **+814%** |
| Swap free | 237,812 K | 283,372 K | +19% |
| Sponsored rows on home | 2 | **0** | — |

Projectivy isn't tiny at 160 MB (about 98 MB leaner than Google's launcher); most of the win came from retiring `tvrecommendations`. Its default layout also fits how this set is actually used — inputs first, apps second. (I'd assumed earlier this TV was watched through an Apple TV box and a PS5 on HDMI, which was wrong: Apple TV runs natively on the TV itself, and only the PlayStation sits on HDMI 2.)

![Projectivy, with inputs first and no sponsored rows](hisense-projectivy.png)
*The replacement launcher, Projectivy, showing inputs first and no sponsored rows, with a setup hint at the bottom. Screenshot from the 11 October 2026 repair this post describes.*

## The power button really was dead

Earlier in [the companion Hisense log](/hisense/2026-10-11/), I'd written off the remote's power button issue as solved because I saw a `KEY_POWER` event and matching `mLastSleepTime` right after putting in fresh batteries. That was embarrassing: the `KEY_POWER` event I saw was one I'd injected myself over ADB.

Watching `/dev/input/event2` with `getevent -lq` while someone pressed real physical keys settled it. Arrows, colour bars, and Menu all showed clean MStar IR scancodes, while the power button emitted zero bytes. Bluetooth showed no paired remotes, meaning it was pure IR and the physical switch inside the `ERF2K60H` remote had simply failed.

Because `/vendor/usr/keylayout/Vendor_3697_Product_0001.kl` is read-only without root, I couldn't remap `KEY_RED` to `POWER` at the kernel layer. The ADB shell user sits in group `1004(input)` though, so a small userspace watcher could read `/dev/input/event2` directly and inject `input keyevent 26` (or `224` for wake) on `KEY_RED`.

That worked great in a 7-second desk test — and failed completely in real use. This chassis enters two-stage standby: for roughly nine minutes (specifically 9 minutes 13 seconds with ADB holding a stream open, or ~60 seconds idle), the panel sleeps while Wi-Fi stays up. After that, the TV drops into deep standby and cuts power to the wireless radio. Once the TV leaves the network, Wake-on-LAN doesn't reach it and the ADB watcher goes blind, turning `KEY_RED` into a button that reliably turns the TV off and leaves you stranded unless you wake it via HDMI-CEC from the PlayStation or walk over to the chassis button.

Before giving up on software fixes, I tested three built-in TV paths and struck out on all three:

- **`WakeUpHotKey`:** Persisted cleanly as `1` across reboots in `settings global`, yet pressing `KEY_RED` in confirmed deep standby did nothing for three solid minutes. Reverted to `0`.
- **`IP Control Port`:** Turned on in Device Preferences to see if networked standby kept Wi-Fi alive. Deep standby still cut the radio at 8 minutes 43 seconds (within noise of 9:13), though I didn't test rebooting after flipping it. Left off to avoid leaving an extra LAN port open.
- **`FAV/TV Button Customization` (`com.hisense.favkey`):** Offers twenty shortcuts to apps and inputs, zero power or sleep actions, and doesn't bind the colour bars anyway.

The boring conclusion held: no userspace code runs when the OS is powered down, and a replacement `ERF2K60H` costs around ten dollars.

## The answer was sitting in a drawer

Then the owner dug an old Logitech `N-R0007` (**Harmony Ultimate One**) out of a drawer. Unlike my ADB watcher, an IR remote talks directly to the MStar IR receiver, which stays powered during deep standby so the TV can actually wake up.

Three caveats came with reviving it. First, Logitech killed legacy MyHarmony support on 28 May 2025, freezing older cradle remotes (880 through 1100) forever; the 64-bit Harmony Desktop app from January 2022 still supports the Ultimate One, though it needed macOS **Input Monitoring** permission and a direct USB cable (the charging dock failed to sync) before it would talk to the remote. Second, the PlayStation uses Bluetooth rather than IR, so without a Harmony Hub the console still keeps its own controller. Third, this set's `60A53FUA` model wasn't in Logitech's database, so I loaded the sibling `65A53FUA` profile instead.

To make sure this wasn't another false positive, I unloaded the ADB watcher, let the TV drop all the way into deep standby (no ping, no ARP, port 5555 closed), recorded `dumpsys` timestamps, and had a human press Power on the Harmony:

```
                 baseline        after
mLastWakeTime    2852948    ->   4412452      (+1,559,504 ms)
mLastSleepTime   3276567    ->   3276567      (unchanged)
mWakefulness     Asleep     ->   Awake
Display Power    OFF        ->   ON
```

`mLastWakeTime` jumped with `mLastSleepTime` unchanged, proving a genuine wake from deep standby — and because the profile lives on the Harmony itself, it needs no hub, no Mac, and no Logitech servers going forward.

## Odds and ends on the chassis

Two quick hardware checks wrapped up the afternoon. First, the TV itself has no microphone (`android.hardware.microphone` is absent and nothing holds `RECORD_AUDIO`); the only privacy piece to disable is Hisense's SmartSense ACR (`com.hisense.tv.smartsense`), which samples video frames even across HDMI inputs. Second, the display subsystem exposes a single native timing (`1920x1080 @ 60.000004` with `[0 60]` bounds), so anything marketed near 120 on this tier is motion smoothing rather than panel refresh.

The takeaway I won't repeat lightly: never pick **"Set up as device storage"** on an Android TV USB stick. One half-baked adoption hung `system_server` for three days, and an older forgotten adoption blocked every Play Store install while hiding completely from the settings UI. The hardware ceiling hasn't budged, yet clearing those two storage ghosts gave the living room TV its responsiveness back.
