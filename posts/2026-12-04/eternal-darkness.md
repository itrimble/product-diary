---
project: Eternal Darkness
title: Eternal Darkness Gets a Software Fallback for the VM
summary: My Eternal Darkness conversion now falls back to a software graphics adapter when a machine has no usable graphics card, though I haven't been able to test it.
---
My Eternal Darkness conversion now has a plan for machines that have no real graphics card. That matters because the Windows test machine I use is a virtual one, and until today it refused to show any picture at all. The game now asks for the graphics card first and, if there isn't one, asks for a software stand-in that draws on the processor. I can't tell you yet whether the stand-in works.

The virtual machine had two problems, and I got the first one wrong twice. It wouldn't power on, with an error that said there was no slot left for its network card. The configuration file I'd written by hand had no PCIe root ports, and the guest's slot space is small. Adding root ports 4 to 7 and switching the card to an e1000e let it start. It then stopped at the firmware menu with no keyboard, because an earlier attempt had stripped the USB devices out while I hunted for slots. Both are back.

The picture problem is separate. The guest has no Direct3D 12 device, so the graphics layer (Dawn) hands the game a null adapter and the game aborts while creating its first buffer. Dawn can render in software through Microsoft's WARP, but only when the request asks for the fallback adapter, and my code never did. It's now one request made twice, hardware first and fallback second, and the check that rejects CPU adapters lets the retry's adapter through.

What I did verify is narrow: the Mac build compiles and links, and a 14-second run drew the intro at 59 to 60 frames a second, so the hardware path didn't regress. WARP itself is untested. The disk that holds the VM returned "Operation not permitted" to every process started in that session, a removable-volume permission, not a fault, and it has to be granted before the VM can start again.
