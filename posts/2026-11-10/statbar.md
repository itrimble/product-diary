---
project: StatBar
title: StatBar Weather Learns to Follow Your Mac and Shows a Forecast
summary: StatBar's weather now follows the Mac to a new city if you ask it to, and shows today's high, low and chance of rain.
---

StatBar's menu-bar weather wouldn't follow me from Gonzales, Louisiana to Harrisburg, Pennsylvania because I'd hardcoded one city months ago, so on Tuesday (work-in-progress toward version 1.11.0, picking up from [Sunday's cleanup audit](/statbar/2026-11-08/)) I added an opt-in "use my location" toggle alongside daily highs, lows, and rain odds. Clicking asks once behind a short timeout instead of enabling always-on background tracking, updating every 30 minutes and after wake while avoiding Apple reverse geocoding so coordinates stay off a second server.

Fixing race conditions took most of the morning: waiting for coordinates before fetching, discarding stale replies from old cities, resetting cached labels when moving, deciding status from real permission state, and letting interrupted tests self-heal. Afterward I updated the user guide, site, sales text, and README across two passes (catching seven missed lines on round two), though I haven't run the extended tests or carried a live `1.11.0` build between cities yet.
