---
project: Conductor
title: Conductor and the Build That Waited 21 Hours
summary: A job that took 51 seconds sat in line for 21 hours, so I went through a week of requests to see why my spare computers couldn't help.
format: longform
category: apps
lifecycle: live
stats: Requests = 1,098 | Median wait = 1.4 seconds | Longest recorded wait = 21 hours 18 minutes
---

A job that took less than a minute sat in line for 21 hours and 18 minutes before one of my Macs got to it. I'm building an app called Conductor to share work among my computers. I wanted it to pick the fastest one for each job. I should have asked how often it had a choice.

I start new projects with alarming regularity. I'll have an editor open on one, be testing another and think of something to try on a third. Somewhere in the house there's usually a computer doing very little.

Build Fleet, my earlier attempt at spreading out the work, already had [a dashboard that showed me which computers were busy](/build-orchestration/2026-12-09/). I wanted to know why some of them weren't.

## The number I'd have bragged about

I connected Conductor to Build Fleet so I could see which computers qualified for a job. For the figures below, I went back to Build Fleet's own records for the week ending at 8:20 p.m. Central on December 19. Of 1,098 requests, 1,062 reached the point where a computer started preparing files. The median wait was 1.4 seconds.

Then I added up the waits.

Just 76 requests needed a Mac, or 6.9% of the week's total. The 46 Mac requests that got as far as file preparation accounted for 95.6% of all the recorded waiting time.

![Mac jobs accounted for 6.9% of submissions and 95.6% of waiting time. Removing the longest wait brings their share down to 79.4%.](conductor-week.svg)
*My December 12–19, 2026 queue records. The last row leaves out the longest wait. The figures at right are the totals across both systems.*

The job that waited 21 hours, a Swift build, took 51.4 seconds from the start of file preparation to the finish. I counted 119 log entries explaining why it was waiting. Of those, 110 mentioned memory. There were gaps between checks, so I can't account for every minute of those 21 hours.

I took that job out of the figures. The Macs still accounted for 79.4% of the wait.

## Automatic had a rather narrow definition

Of the 1,098 requests, 941 named a single computer. Sometimes there's good reason for that. If a test needs a phone plugged into a Mac, I'd like to use the Mac it's plugged into.

Two requests allowed a choice between two computers. That left 155 where the software could pick freely, subject to what each job needed. For the 131 it assigned, I looked at the last check it made before picking a computer.

![At least two computers qualified for 102 of 103 automatic Linux assignments and none of the 28 automatic Mac assignments.](conductor-choice.svg)
*Each square is one automatic assignment from December 12–19, 2026. A filled square means there was a second computer to choose from.*

On Linux, 102 times out of 103, the software had at least two computers to choose from. On the Mac it was zero for 28. The same Mac qualified every time.

I could have spent the weekend teaching a local model to sort a list of one.

I got a nice example of the opposite while making an animated version of the first chart. Three Linux computers could render it. When I enlarged the figures for the second cut, the first computer had no free slot. One of the other two did the work. Build Fleet could already do that when I gave it a choice.

## I had plenty of free space on the wrong drive

I'd set aside an external drive for finished work. It had more than a terabyte free. But [the files a build generates](/build-orchestration/2026-11-18/) have to go somewhere while it's running. That was still the laptop's internal drive, where I'd promised to leave some room for my own work.

I found 54 decisions for the laptop where I'd kept both the memory and disk readings. All 54 failed the disk check once I allowed for that reserve. In 47 of those cases I was also short of memory. The software reported the first problem it found. Clearing that one could leave me staring at the very same queue.

![The laptop's StatBar readings show some memory available for jobs and zero bytes of usable disk space.](conductor-notebook.png)
*Conductor in presentation mode on December 20, 2026 at 12:18 a.m. Central. The laptop still has 1.3 GiB of memory for jobs. It has no disk space left for them. The zero at the top counts jobs running for the selected project. Compute 1 is busy with another project.*

[StatBar already collected readings on my computers](/statbar/2026-12-08/). In Conductor I can select the laptop on the map and see what it can spare for a build. The Storage view explains that rather dramatic zero.

![Conductor lists the laptop's system drive at its reserve with space still available on the working drive and network archive.](conductor-storage.png)
*The Storage window on December 20, 2026 at 12:17 a.m. Central, with names masked. The system drive has 13.6 GiB free. I'd asked to keep 74.1 GiB free.*

If you're chasing a similar problem, look up the folder where the build writes its temporary files. Check [the available space for that folder](https://docs.python.org/3/library/shutil.html#shutil.disk_usage) and subtract whatever you've promised to leave free. My answer changed considerably depending on which drive I asked about.

## The job I still couldn't run

[GitHub's own runners have to match the requirements of a job before they can take it](https://docs.github.com/en/actions/reference/runners/self-hosted-runners). I got a particularly good illustration of that rule while packaging Conductor itself.

![Both Macs report too little free space for this package. Two computers run Linux. Another is offline and one is down for maintenance.](conductor-hold.png)
*The waiting package on December 20, 2026 at 12:17 a.m. Central. The closer of the two Macs was 3.5 GiB short at this check. The labels stand in for the computer names.*

The two Linux computers could have sat idle all night and neither would have produced that Mac package. They could, however, run the Linux build. I [recorded the Linux job finishing](https://conductor.remnantsecurity.com/) while the Mac was still waiting.

I did eventually [get the Mac app out the door](https://github.com/itrimble/conductor-fleet/releases/tag/v0.4.0). That didn't make this particular slot in the queue move any faster.

## Sources

I read [GitHub's rules for self-hosted runners](https://docs.github.com/en/actions/reference/runners/self-hosted-runners) and [Python's description of disk usage by path](https://docs.python.org/3/library/shutil.html#shutil.disk_usage) on December 19, 2026. The figures come from my earlier Build Fleet queue. I took the screenshots while preparing [Conductor 0.4.0](https://github.com/itrimble/conductor-fleet/releases/tag/v0.4.0) on December 20.

I counted retries as new submissions. The waits can overlap, so adding them up tells me how long the jobs waited. It doesn't tell me how long I was at my desk. I excluded 34 requests cancelled before file preparation and two that were still waiting. I can't tell from these records how fast another computer would have been.
