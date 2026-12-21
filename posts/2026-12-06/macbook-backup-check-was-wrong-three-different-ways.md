---
project: MacbookPro
title: My MacBook Backup Check Was Wrong Three Different Ways
summary: I copied 82 GB from a USB drive to my network storage, and the check that was meant to reassure me cried wolf, then mistook a security notice for damage. Here's how I fixed it, and what I still haven't proved.
format: longform
category: homelab-hardware
stats: Copied = 82 GB in 9 folders | First check flagged = 192,228 | Second check flagged = 31 | Of those, security-notice lines = 27
---

On Friday 4 December I copied the folders I'd hate to lose from my MacBook's USB drive to the storage box on my home network. The copy finished without an error, and then the script's own safety check told me the backup had problems. It was wrong, and so were the two replacements I wrote that afternoon. On Sunday 6 December I wrote a fourth version with tests behind it and ran it on the real backup. Seven of the nine folders came back clean, and two didn't.

## 82 GB copied, 192,228 complaints

The drive is a 2 TB WD My Passport that's become the overflow for a laptop that keeps filling up. I picked nine folders that can't be downloaded again, such as chat histories, old project snapshots and database exports, and left out the AI models and apps that can. An rsync script sent them to my UGREEN NAS. With the checking included, it ran from 13:43 to 14:54.

No folder failed to copy. Then the script did a second pass, a dry run that should have found nothing left to send, and reported 86,817 differences in the first folder. By the ninth folder the total was 192,228, and the last line of the log read "BACKUP HAD PROBLEMS".

The cause was dull. My NAS share puts its own owner and wide-open permissions on every file it stores. I'd run the check with rsync's archive mode, which compares owners and permissions along with everything else, so a file could arrive intact and still count as different.

## The second check counted a security notice as damage

So I wrote a separate script that ignored owners and permissions and compared only what I cared about: does the file exist, is it the same size, does it have the same date. I ran it at 15:43. It found differences in all nine folders too, only far fewer of them. Eight folders had exactly three each.

Identical numbers in eight unrelated folders should've made me suspicious on the spot. Instead the log sat on my Desktop for two days before I read it properly for this post. [filelabel, my local AI file labeller](/filelabel-local-ai-file-labels/2026-12-04/), got to it first on Friday, noted that it mentioned security vulnerabilities, and tagged it as safe to delete.

None of those three lines was a file. They were a notice from SSH, the encrypted connection rsync travels over. [OpenSSH started printing it in version 10.1](https://www.openssh.com/pq.html) when the other end doesn't offer a key exchange designed to survive future quantum computers, and my NAS doesn't. It's a fair warning about the connection and has no bearing on whether my files arrived. My script had merged rsync's error messages into its results and counted every line, so 27 of the 31 differences were the same notice repeated nine times.

The other four were in the folder of Codex session history, and I couldn't explain them from that log. The script printed only the first five lines per folder, and the notice used up three of those. The two I could see were a folder for that day's sessions and one session file inside it, both missing from the NAS. The 6 December run showed more: it counted 8 differences in the Codex folder, and named that sessions folder plus four session files.

## The quick fix that could've said all clear

I'd also patched the check inside the backup script that afternoon, and this one worried me more. It ignored permissions and threw rsync's error messages away, which happens to dodge the SSH notice. It also counted lines without asking whether rsync had succeeded. If rsync can't reach the NAS, it lists no files, and no files counts as zero differences.

In fairness to the script, the hole was narrow. It tests the connection before copying and remembers any folder that fails, so the NAS would've had to vanish between the last copy and the check. I have no sign that it ever happened, and the log shows no backup run after I made that patch. Still, a backup check that can read "I couldn't look" as "everything's fine" isn't one I want to keep.

To be sure I had the story straight, I rebuilt all four versions on 6 December and ran them on three tiny test files. I faked the SSH notice with a wrapper and used an address that doesn't exist for the offline case, so this is a reconstruction and not the NAS itself.

| What I gave it | Right answer | Check 1: original | Check 2: separate script | Check 3: quick fix | Check 4: shared comparison |
|---|---|---|---|---|---|
| A perfect copy | 0 | 3 | 3 | 0 | 0 |
| One file missing | 1 | 3 | 4 | 1 | 1 |
| NAS offline | An error | 0 | 6 | 0 | Can't compare |

The original check says 3 for a perfect copy and 3 again when a file has gone missing, so that number told me nothing either way. It also says 0 with the NAS offline. I'd been blaming the quick fix for that hole, and it was there from the start.

![Terminal output of the replay script showing how many differences each of the four checks reported in three situations](backup-check-four-versions-replay.png)
*The replay on my MacBook Pro, 6 December 2026, using throwaway files. Only the last column gets all three rows right.*

## One comparison, with tests this time

Both scripts now share a single comparison. It ignores owners and permissions, keeps error messages out of the count, and checks rsync's exit status before it believes the answer. If the comparison can't run, the script says "COULD NOT COMPARE" and the whole check fails.

This folder of Mac maintenance scripts also became a proper Git repository on 6 December, with a check that runs on GitHub for every pull request. The new test builds two small folders, gives one the NAS's permissions, and makes sure the comparison stays calm about that while still catching a changed file, a missing file and a source that isn't there. All five assertions pass on my Mac, and GitHub's check passed at 13:45 on the branch that carries the fix. That branch still hasn't been merged into the main line, which is on my list.

![Terminal output of the repository check with all five backup comparison assertions marked ok and the gate passed](repo-gate-backup-tests-pass.png)
*The repository's own check on 6 December 2026. The first "ok" confirms that the old comparison really does complain about a good copy.*

There's a gap in that test, and I only saw it because of the replay: it has no chatty connection in it. The new comparison handles the SSH notice correctly, but nothing in the repository would stop me from breaking that again. That case should go in next.

## What I still don't know about my backup

The fixed check ran against the real NAS copy at 13:57 on 6 December, and I kept its log. Seven of the nine folders had 0 differences, the Codex folder had 8 and the folder of build results had 102. The log ended with "CONTENT CHECK FOUND DIFFERENCES", and this time the SSH notice wasn't in the count.

In the Codex folder, the log lists the 4 December sessions folder as missing from the NAS, along with four session files in it. Their names carry the times 10:17, 11:42, 12:37 and 16:27, and three of those are before the copy began at 13:43. The script still prints only the first five differences per folder, so I haven't seen the other three.

The build results are a newer problem. On 4 December that folder had only the three lines of the SSH notice, so its 102 differences appeared after that check. The five I can see are folders and files missing from the NAS, and I haven't confirmed why.

Even a clean result will have a limit. By default [rsync compares size and modification time](https://download.samba.org/pub/rsync/rsync.1), and doesn't read the contents of files that match on both. Its checksum option does, at the cost of reading all 82 GB at both ends. For folders I can't replace, I think that's worth one slow evening.

As of 6 December, I'd call this an incomplete backup. Seven folders match on size and date, but the Codex and build results folders have files on the USB drive that are missing from the NAS, and that won't change until I run the copy again. I'm not deleting anything from the USB drive on the strength of it.

## Sources

I opened both pages on 6 December 2026. The counts and times come from my own logs of 4 and 6 December, and the repository is private, so I can't link to the fix itself.

- [OpenSSH: Post-Quantum Cryptography](https://www.openssh.com/pq.html), for the exact wording of the notice, the version that introduced it and what it means.
- [The rsync manual page](https://download.samba.org/pub/rsync/rsync.1), for what archive mode includes, how the default quick check works and what the checksum option costs.
