---
project: DeepSeek Harness
title: DeepSeek Harness Gets Safer Remote Access
summary: I rebuilt my remote DeepSeek workspace so its sign-in links stay out of logs, then verified the setup on two Macs and backed it up.
format: longform
category: ai-local-models
stats: Raw bearer URLs in log = 0 | Macs verified = 2 | Repository copies checked = 3 | Stale patch warnings = 6
---
I can now open DeepSeek Harness from either Mac, see my workspaces, choose a model and start a session without copying secret sign-in links into a log file. The page still refuses strangers, the setup survives a restart, and there are two independent copies of the configuration if the main machine fails.

## The warning screen was doing its job

This started with a screen that looked like a failure. I opened my public DeepSeek Harness address and got an authentication warning telling me to reopen the address printed by the server. I had already repaired the site once, so seeing that message again felt like the same fault returning.

It was not.

The [official DeepSeek Harness deployment guide](https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/master/docs/user/guide/public-deployments.md) explains that the printed address carries a process credential. The first visit exchanges that credential for a session cookie. The remote interface then has a second check that pairs the browser as an approved device. A plain visit without either grant should be rejected.

That distinction matters. A `401` response from the public address was not evidence that the service or proxy had died. It was the gate working as designed. Once I reopened the current launch address and paired the browser, the workspace list and model controls appeared.

## The real problem was sitting in the log

The warning was expected. The logging was not.

The launch service had been writing the complete startup address into its normal output. That address included the same temporary credential the browser uses. It was not exposed on the public page, but it did sit in a local log long after it had done its job. Pairing addresses could take the same path.

I put a small wrapper between the service manager and DeepSeek Harness. It watches both output streams, recognizes launch and pairing addresses, writes the current launch address to a private runtime file, and replaces the credential portion with `[REDACTED]` before anything reaches the log. The runtime file is readable only by my account and disappears when the child process exits.

![A simulated terminal fixture showing launch and pairing addresses redacted](deepseek-harness-redaction-fixture.png)

*A simulated credential fixture captured on 30 November 2026; the values are synthetic, while the redaction and file-mode checks run through the real wrapper.*

I used synthetic values for this capture on purpose. The test sends one fake launch address and one fake pairing address through the production wrapper, then compares the live credential file's mode with the expected owner-only setting. Both fake values came out redacted. No real credential was exposed to make the screenshot.

Then I rotated the credential and checked the result instead of assuming the wrapper worked.

![A terminal report showing the DeepSeek Harness live validation results](deepseek-harness-validation.png)

*The live deployment check on 30 November 2026, with the public gate returning 401 and no raw bearer addresses left in the log.*

The full deployment check passed. An unauthenticated request still returned `401`. The scan found zero raw bearer addresses in the service log. Six old profile patches still point at optional tools or workflows that are no longer present, and I left those warnings visible in the evidence. They do not stop the web service, but they are cleanup, not a victory lap.

## I turned the repair into a deployment kit

The working setup used to live in several places: a launch service, a proxy file, a DeepSeek profile and whatever notes I remembered to keep. That is fine until the machine fails or I have to explain it to myself a month later. Past Ian is a surprisingly unreliable operator.

I built a private repository containing only the reproducible pieces: the launch template, the [Caddy](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy) configuration, the managed DeepSeek profile settings, the redacting wrapper and a validation script. Caddy terminates the secure public connection and forwards it to a listener that remains local to the Mac. DeepSeek Harness knows the public address and the browser-visible host, which its own deployment guide requires.

The first repository commit had accidentally included a browser capture, a runtime database and local agent settings. I caught that before pushing. Deleting those files in a later commit would still have left them in history, so I rewrote the unpublished root commit and scanned the final tree. The private remote received one clean commit with seven files. No tokens, environment files, runtime databases or browser state went with it.

## The Mini had to prove it

Command-line checks established that the public endpoint issued a session cookie. That was not enough. A browser can hold the right cookie and still render a blank page, and Chrome on the Mac mini did exactly that during the first attempt.

Safari got farther. It showed the DeepSeek interface and then stopped at the device-pairing fence. I issued a fresh one-time pairing address locally, passed it to the Mini without printing it, and reopened Safari. After the final credential rotation, I inspected the actual Safari window.

![DeepSeek Harness open in Safari with the sidebar collapsed and the session composer visible](deepseek-harness-mini.png)

*DeepSeek Harness in Safari on the Mac mini on 30 November 2026, showing the authenticated composer, access control and model selector after pairing.*

That is the acceptance test I wanted. The public address was clean in the browser bar. The session composer was available. Full access and the model selector were visible. The private workspace list was collapsed before capture.

![The DeepSeek Harness model menu showing the selected model and reasoning effort](deepseek-harness-model-menu.png)

*The real model menu in Safari on 30 November 2026, showing DeepSeek V4.1 Flash with High reasoning and Vision enabled.*

The model control was not decorative. Opening it showed the selected model, the High reasoning setting and the Vision switch in the same authenticated Mini session. I did not change those settings for the article.

![The DeepSeek Harness access menu showing three permission levels](deepseek-harness-access-menu.png)

*The real access menu in Safari on 30 November 2026, showing Read Only, Workspace Write and Full access without exposing workspace contents.*

The access menu also rendered correctly. It offered Read Only, Workspace Write and Full access, with Full access selected for this harness. That setting is intentionally broad on my coding machines, but the screenshot matters because it proves the remote interface is presenting the active permission policy rather than a generic landing page.

The normal remote-control relay timed out repeatedly while I was checking the Mini, so I used the already-installed computer driver directly over the authorized remote shell. That failure is worth recording: the site worked while one of my inspection tools did not. I also did not send a paid model request from the Mini during this pass. An earlier browser test had completed a DeepSeek response, but this run verified authentication, pairing and the rendered workspace interface.

## One remote copy was not enough

The repository now has three checked copies: the working copy, a private remote and a bare mirror on my network storage. The [Git documentation for mirror clones](https://git-scm.com/docs/git-clone.html#Documentation/git-clone.txt---mirror) is precise about the difference: a mirror carries all references and can be updated as a repository replica, rather than acting like another working folder.

![A terminal report showing the working copy, private remote and NAS mirror at the same revision](deepseek-harness-backup.png)

*The repository verification on 30 November 2026, with all three copies current and the network mirror passing its object check.*

All three resolved to the same revision, and the mirror passed a full object check. That is a useful backup, but it is not off-site recovery. The storage share also uses permissive file modes, and I did not establish or verify encryption for this copy. If the house has a very bad day, this mirror is having the same day.

## The dual-boot machine stopped pretending to be two places

One smaller repair came along for the ride. My Neo machine can boot macOS or Omarchy Linux, and the old remote-shell name still pointed at the sleeping macOS identity while Linux was the system actually running. I split the names by operating system, kept explicit routes for both, and made the short name follow the live Omarchy machine.

I did not bypass host verification to make that work. I compared the Linux host key with the already trusted route, then added the stable alias only after the fingerprints matched. Both Macs now reach the same Omarchy host through the short name, while the macOS route remains available when that side is booted. This follows the same pattern as the [headless Omarchy machine I documented earlier](/omarchy-ai-node/2026-10-17/): convenience is useful, but identity still has to be proved.

## What I would tell you

An authentication warning is not the same thing as an outage. Test the expected unauthenticated response, then test the credential exchange, pairing and final rendered page as separate steps.

Treat every printed sign-in address as a credential, even when the program helpfully prints it for you. Keep the current one in a short-lived private file, redact it before logs, and rotate it after any diagnostic tool exposes it.

Finally, a passing service check is not a backup and a backup is not disaster recovery. I now have a clean deployment kit and a verified local mirror. I still need encrypted off-site recovery, and those six stale profile warnings still need a quiet cleanup pass. This setup is much easier to trust because the unfinished parts are written down too.

## Sources

### DeepSeek Harness

- [DeepSeek Harness: Use the Web UI](https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/master/docs/user/guide/index.md), read 30 November 2026 for the documented workspace, model and session flow.
- [DeepSeek Harness: Publish the Web UI behind a reverse proxy](https://raw.githubusercontent.com/deepseek-ai/deepseek-harness/master/docs/user/guide/public-deployments.md), read 30 November 2026 for the public address, trusted-host, cookie, proxy and launch-credential behavior. I verified my deployment behavior, not every branch of the upstream implementation.

### Proxy and backup behavior

- [Caddy reverse proxy documentation](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy), read 30 November 2026 for upstream and forwarded-header behavior.
- [Git clone documentation](https://git-scm.com/docs/git-clone.html#Documentation/git-clone.txt---mirror), read 30 November 2026 for mirror semantics. I verified repository integrity and revision parity, but not an off-site restore.
