---
project: Omarchy
title: I Turned My Old Proxmox PC Into a Headless AI Box
summary: A retired server became an always-on machine for local AI models, until failing builds proved its RAM was silently flipping bits at rest.
format: longform
stats: Bits flipped at rest = 1,876 | Memory read back = 2,700 GiB | Speech to text = 18x faster on the graphics card | Image time = about 3 s
---

I took a retired Proxmox server and turned it into a headless, always-on local AI machine for every computer in my house. Most of it came up inside a day—chatting locally, transcribing speech 18x faster than CPU, cloning audio, and rendering images over an SSH tunnel. Then failing compilers and broken PNGs revealed its memory was silently flipping bits at rest, which I refused to believe until we proved it with isolated benchmarks.

## Repurposing the Proxmox box

Hardware sitting under the desk beats a hypervisor idling in a corner: an MSI MAG X570 Tomahawk WiFi board, 16-core Ryzen 9 5950X, 64 GB of RAM, and an 8 GB Radeon RX 6600 XT—moving heavy AI loads off my MacBook Neo, 16 GB Mac mini M4, and 36 GB M4 Max MacBook Pro. Installing [Omarchy](https://omarchy.org) (`v4.0.4`, Arch + Hyprland) onto a 1.8 TB drive stopped immediately on Limine's `"efi: LoadImage failure"` until I toggled Secure Boot off in BIOS.

![A phone photo of a monitor showing a boot panic from the Limine bootloader](luks-boot-error.jpg)

*Limine panicking on first boot until Secure Boot came off in BIOS (`16–17 October 2026`).*

From the LUKS prompt onward, I drove nearly everything over SSH from my Neo, installing [Tailscale](https://tailscale.com), scoped sudo rules, audited local installers (never `curl | sh`), and formatting three secondary drives after dismantling an old software RAID lock holding the ADATA disk hostage.

## First Vulkan vs ROCm benchmarks

Ollama booted within an hour alongside source builds of [llama.cpp](https://github.com/ggml-org/llama.cpp) on Vulkan and ROCm (using an RDNA2 override env var for the 6600 XT):

| Test (best configuration of each) | Vulkan | ROCm |
|---|---|---|
| Qwen3 8B (all GPU, tok/s) | 47.1 | 44.5 |
| 35B MoE (experts on CPU, tok/s) | 21.4 | 22.5 |

Getting 47 tok/s on Qwen3 8B and 21–22 tok/s on a 35B MoE felt great—except those numbers came off hardware whose RAM hadn't passed a checksum yet.

## Running headless over VNC

An HDMI dummy plug tricked the GPU into headless display output (`3840x2160` worked cleanly at `~610 MB` VRAM, so I dialed down to `1080p`), while Wayland VNC through SSH tunnels cleared three fast quirks: shifting macOS Screen Sharing's `5900` collision over to `5901`, swapping RealVNC for TigerVNC, scaling desktop resolution down to `1280x720`, and toggling visible software cursors.

![macOS Screen Sharing dialog saying You cannot control your own screen](screen-sharing-own-screen.png)

*Detour one: tunneling port 5900 collided with macOS's own Screen Sharing port (`5901` fixed it).*

![TigerVNC window showing only the top left corner of the Omarchy desktop with scrollbars](vnc-first-look.png)

*Detour two: 1080p scaled past laptop screen bounds before dropping resolution to 720p.*

![The whole Omarchy desktop in the viewer, a terminal on the left and the Grok Bot sign-in on the right](vnc-fits.png)

*Detour three fixed: full desktop inside 1280x720 with terminal and Grok Bot sign-in alongside cursor rendering.*

Installing Claude Code, Codex, OpenCode, Grok, MiniMax, Qwen, DeepSeek, Cua, and Antigravity behind locked Bitwarden secrets worked cleanly—though signing into autonomous Grok Bot proved why permissions matter: at 20:49 it spun up a 10 GB vLLM compile on its own and stalled right at an approval gate waiting for me the next morning. Meanwhile, another session saturating my 4-core Ugreen NAS (`load > 50`) unpacking 264 disc images dropped cleanly to `0.26` load once capped at a single worker.

## Fast GPU speech & glitched images

Installing [whisper.cpp](https://github.com/ggml-org/whisper.cpp), [Piper](https://github.com/rhasspy/piper), [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), and [ComfyUI](https://github.com/comfyanonymous/ComfyUI) turned up dramatic GPU speedups—followed by suspicious image streaks:

| What | Result |
|---|---|
| Whisper large-v3-turbo (11 s clip) | `0.73 s` GPU vs `13.1 s` CPU (18x faster) |
| Kokoro-82M TTS / SDXL-turbo (512x512, warm) | `0.79 s` for 5.8 s audio / `~3 s` per image |

![A server on a desk with a black square covering the top left quarter and horizontal streaks](sdxl-tiled-glitch.png)

*Initial SDXL tiled decode output with black corner quadrant and horizontal banding.*

![The same scene without the black square but with thin colored horizontal lines](sdxl-fp32-vae-lines.png)

*Full-precision tiled decode cleared the black corner while leaving colored row lines across seeds.*

![A clean render of a glowing server box on a desk](sdxl-clean.png)

*Disabling tiled decode altogether produced a clean server render.*

## Bit flips at rest: "Prove me wrong"

Compiler crashes across `llama.cpp` (even flipping a character inside generated shader source) preceded vLLM failing on PyTorch headers that don't exist upstream:

```
error: no template named 'optiofal' in namespace 'std'; did you mean 'optional'?
```

Auditing installed Python wheels against package manifests flagged **97 corrupted files of 78,042** inside vLLM's environment and two genuine mismatches in ComfyUI (seven others turned out to be stale Triton package checksums verified against pristine downloads), alongside a kernel Btrfs/page-cache checksum alarm. Still skeptical, I sent Claude a typo-ridden challenge:

![The prompt in my terminal, with my typos intact, asking Claude to prove me wrong about the RAM](ram-bogus-prompt.png)

*My unedited terminal prompt asking Claude to isolate disk, OS, CPU, and RAM suspects cleanly.*

> i am suspicious, how do we really know the ram is messing up the builds, maybe it is something else, i think the ram issue is bogus, prove me wrong

Even `memtester` lied politely first—printing `"ok"` across `40 GB` while its log warned `"too many pages, reducing"` meant it had failed to lock memory. Writing pure in-RAM pattern sweeps (zero disk, zero files) alongside cache-vs-4 GiB arithmetic benchmarks settled every doubt:

| Test | Result |
|---|---|
| RAM held idle (`300` read-back passes x `9 GiB`) | `1,876` bytes corrupted (100% single-bit flips, both `0->1` and `1->0`) |
| Repeat bad locations (`worker 1`) | `38` of `44` repeated failures clustered inside `30 KiB` |
| CPU arithmetic in L1/L2 cache vs 4 GiB RAM | `20,100` runs (`0` errors) vs `67` runs (`1` error) |

Sitting data flipped bits at identical chip offsets while CPU cache arithmetic passed twenty thousand passes error-free. Because these four 16 GB G.Skill sticks (`2133 MT/s`, XMP off) lack ECC, Linux logged nothing while compilers choked—still leaving open whether the fault sits in one DIMM, motherboard trace, or CPU memory controller until physical MemTest86 stick swaps run. Keeping idle sleep masked prevented overnight lockouts (`box-lock-screen.png`), even if wake-on-AC and console LUKS typing stay manual.

![The Omarchy lock screen showing only an Enter Password box over a purple and pink background](box-lock-screen.png)

*Idle five-minute lock screen captured at 14:32 before disabling Omarchy sleep/suspend targets.*

## Where this leaves the box

Verify tools with your own eyes (`memtester` silently skipped what it couldn't pin), run wheel checksums before blaming compilers, and remember speed timings stay valid even when non-ECC RAM makes compiles untrustworthy. Before re-running vLLM, the next step is hands-on MemTest86 passes swapping DIMM pairs—meanwhile, I priced whether [clustering used PS5s could hit 128 GB](/ps5-ai-cluster/2026-10-17/) and later graduated real local LLM work onto [128 GB Bosgame M5 Strix Halo hardware](/m5-omarchy-day-one/2026-11-22/).

## Sources

- [Omarchy](https://omarchy.org), [Tailscale](https://tailscale.com), [TigerVNC](https://github.com/tigervnc/tigervnc), [llama.cpp](https://github.com/ggml-org/llama.cpp), [whisper.cpp](https://github.com/ggml-org/whisper.cpp), [Piper](https://github.com/rhasspy/piper), [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), and [ComfyUI](https://github.com/comfyanonymous/ComfyUI), installed and benchmarked locally `16–17 October 2026`.
- [vLLM issue 38107](https://github.com/vllm-project/vllm/issues/38107), [vLLM issue 52391](https://github.com/vllm-project/vllm/issues/52391), and [MemTest86](https://www.memtest86.com/), read `17 October 2026` for RX 6600 XT support gaps and offline DIMM testing.
