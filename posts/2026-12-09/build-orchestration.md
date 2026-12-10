---
project: Build Fleet
title: Build Fleet Gets a Fleet Dashboard and Strix Workers
summary: The build system's Mac menu bar now opens onto a dashboard of every machine, and my two lab computers were added as places jobs can run.
lifecycle: development
---
Build Fleet is the system that spreads my compiling and test jobs across the computers in my house. On Wednesday its Mac menu bar was redesigned around a dashboard of the whole fleet, so one click shows which machines are online and what each one is running. It also learned to send Linux builds to my two lab computers and to say when their graphics chips are busy. It's still in development and not something you can install.

The fleet work landed at 11:04 am: 24 files and about 450 added lines to add the Strix workers and fix paths where a job could get stuck. A smaller fix keeps a quarantine reason on one line of the job queue. At 11:38 I corrected the record for the MacBook Neo, which is back online running Omarchy Linux, and at 12:25 I fixed a count that had stopped including it in the active fleet.

The menu bar redesign followed at 12:21 with 586 added lines across five files. At 12:40 came dashboard artwork, readable queue titles and a timeout on fetching, then at 12:51 every session expanded to show full details.

I've only read the commits. I haven't watched the new dashboard run on a Mac, so how it behaves with a flaky machine on the list is untested.
