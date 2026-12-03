---
project: Books Site
title: Dead Signal Gets a Reader Page and Tracking on the Books Site
summary: The Dead Signal pages on my books site got a proper reader page for the first chapter, tracking of visitors, and a corrected address.
---
Dead Signal's web pages gained an actual formatted reader route Monday carrying chapter one alongside visitor attribution tracking, turning [Wednesday's draft tracking work](/books-site/2026-10-28/) into clean committed code so small paid ad tests don't waste money unread.

Switching to the standard reader template renders `"Welcome Aboard"` with reading progress and book metadata on `/read/dead-signal/`, keeping `sample.html` as a redirect stub, updating sitemaps, stripping trailing `index.html` canonicals, and swapping word counts for `"17 days adrift"`.

`track.js` logs landing views, chapter reads and launch-list clicks into PostHog across preorder, privacy and support pages without recording addresses (keeping an email waitlist link until a mailing service hooks up), though I haven't verified clicks live in browsers or checked events overnight.
