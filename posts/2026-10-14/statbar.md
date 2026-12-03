---
project: StatBar
title: StatBar Adds Local Weather and Fuller Mac Readouts
summary: The Mac menu bar monitor can now show the local weather, details about your Mac, and fuller battery, graphics and network readouts.
---
StatBar got far more informative about the Mac it runs on today, extending [September's release-pipeline fixes](/statbar/2026-09-28/) with an identity header showing matching model artwork, chip, memory, boot volume and OS version alongside battery cycles and opt-in local weather. Pale desktop wallpapers also gain a dark contrast plate behind menu bar metrics so colored labels stay legible.

Everything landed in one ~930-line commit: US forecasts query the National Weather Service while international coordinates fail over to MET Norway — skipping non-commercial Open-Meteo tiers intentionally because StatBar sells commercially, storing only city coordinates chosen through Apple Maps autocomplete.

Deep hardware readouts expand across battery wattage and temperatures, GPU cores and memory, per-core efficiency/performance CPU bars, and Wi-Fi RSSI, channel and link rates. Tests for parsers, weather columns and dark contrast checks landed cleanly inside the commit, though none of them ran yet so the code isn't verified — it's written, not proven.
