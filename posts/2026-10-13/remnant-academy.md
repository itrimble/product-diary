---
project: Remnant Security Academy
title: Remnant Academy Software Goes Under Private Version Control
summary: The paid training service's software and two private business documents were placed under private version control for the first time.
---
Until October 13, our live cybersecurity training platform didn't even sit inside git — leaving paying student software alongside two sensitive business files exposed to one clumsy terminal command. Now the web app's code lives safely inside a private repo, paired cleanly with its curriculum ([Remnant Security Courses](/remnant-security-courses/2026-10-13/)) and [the main site cleanup](/remnantsecurity-com/2026-10-13/).

Under the hood, Next.js and Supabase handle catalogs, quizzes, entitlements and magic-link auth, Stripe collects payments, and video delivery stays signed. Strict `.gitignore` guards blocked `.env` keys and certificates from commit zero, while sweeping July's existing browser-session captures cleanly into history.

Just as urgent was pulling two untracked documents (an investor business plan and equipment ledger) out of a public repo's working tree where one broad commit command wouldn't hesitate to stage them live. Combined with stripping an exposed email key off the marketing bundle, Tuesday moved sensitive assets out of accidental blast radius.
