---
project: mac-bin
title: Clicking a Download Link Now Reaches My File Server
summary: Clicking a download link on any of my Macs can now hand it straight to the file server's download manager.
---
Clicking a magnet link on any of my three Macs hands it straight over to my home file server's download queue now, alongside catching torrent files dropped into Downloads and notifying me cleanly if the server can't answer. Extending [Saturday's backup fixes](/mac-bin/2026-10-10/), this eliminates manual file copying across machines.

Restoring a rebuilt Mac hides one sneaky catch though: backups pull down the worker script and LaunchAgent, yet omit the small handler app registration and exclude credentials on purpose — so a clean install wouldn't do anything until those missing steps run (now spelled out in rebuild notes).

Underneath, a 110-line script authenticates against qBittorrent over LAN first, then falls back cleanly to Tailscale away from home. Two OS quirks sit documented too: background agents need one manual macOS `Downloads` permission click before reading files, and any locally installed qBittorrent desktop app steals magnet links back automatically.
