---
project: Epochs of Power
title: Meridian: Landfall Has a Front Door, a Trailer and a Way to Follow It
summary: The strategy game I've been building in private now has a public page, a gameplay trailer and an email list. There's no store listing, no demo and no release date yet.
category: games
format: longform
stats: Turns = 260 | Eras = 5 | Tech branches = 6 | Factions = 4 | Frames captured = 2,460
---

The game I've been building in private now has a place to look at it. Meridian: Landfall is a turn-based empire builder set on an original colony world, and as of today it has a page with real gameplay, a trailer, the four factions and a short email list. There's still no store listing, no demo and no release date. What changed is that you can finally see what I've been doing and decide whether you want to know when there's more.

The public name is new. I've been calling the project Epochs of Power in these notes, and the folder is still `civclone`, which is a terrible name for something people are supposed to remember. Meridian: Landfall is the name that'll go on the capsule, the site and the store page if there is one. The build is the same Rust game I've been testing: a 60 by 38 hex world, four factions, 54 technologies, five eras, and a campaign designed to finish in one sitting.

![The Meridian: Landfall title screen, with the campaign setup panel and the four playable civilizations](meridian-title.webp)

*The title screen from the development build on 8 December 2026. The public name is in place; the store listing isn't.*

## What the game actually is

You pick a charter, land on a procedurally generated planet, and try to bind a continent together before a rival does. Cities grow through population bands and work the tiles around them. Food fills the growth box, shields fill the production queue, and gold buys the queue out when you're in a hurry. Six city styles change what a city is good at, and a captured city keeps the style of the civilization that founded it.

The technology tree is the part I'm proudest of, because it does something the game it draws from never did. The 54 advances sit in six branches, and each branch stays shut until its keystone advance is researched. The era is a real gate too: you need a set number of advances from the era you're in before the next one opens. The original game defines branches and an era and then ignores both, so this is a deliberate inversion rather than a copy.

The rivals are the other reason to play. Each computer civilization sees only what its own units have seen, remembers a city or unit for twenty-four turns, and judges your strength from that memory. A rival that hasn't looked at you lately will underestimate you. It also means scouting matters, and a rival's mistake feels like a mistake rather than a cutscene.

![The Meridian map at turn 141, with the capital Aurora selected and three rival charters on the same continent](meridian-map.webp)

*Actual gameplay at turn 141 on 8 December 2026. The borders, the city panel and the rival list are all from the running build.*

## Why one sitting

I've got less time than I did in 2000. The games I loved then expected a weekend, and the ones I play now compete with a phone and a hundred unfinished saves. Meridian is designed around a 260-turn campaign that you can finish in an evening, with an autosave after every turn when life interrupts. It isn't a small game; it's a game with an ending you can actually reach.

That shape decides a lot. The map is one size, the tech tree is five eras deep, and the victory conditions are few: build the Gaia Controller, take every rival capital, or hold the highest score when the 260 turns run out. I'd rather ship one campaign that works than a menu of worlds that all feel half-finished.

![Aurora's city screen, showing population, food, shields, gold, the production queue and the improvements built so far](meridian-city.webp)

*Actual gameplay: the city screen. Food, housing, crime and production all feed the same economy.*

## The trailer is real gameplay

The trailer is 45 seconds and every frame of it comes from the running build. There's no cinematic, no concept animation and no invented UI. I added a deterministic recorder to the Rust app so a fixed seed and a fixed script produce the same camera move every time. The recorder writes a PNG for each frame, the frames become a 1080p master, and Remotion adds the titles, the lower thirds and the end card. The game footage stays game footage.

That matters to me because the alternative is so common. A trailer made of mood pieces tells you nothing about what a turn feels like. This one shows the map, the city panel, the technology screen and the borders. If the game looks slow or small, that's useful information too. The trailer lives on the site and will go to YouTube once I've got a channel cut that I'm happy with.

![The technology screen, with six branches, five eras and the advances available next](meridian-tech.webp)

*Actual gameplay: the technology screen. The branches, the era gate and the lock reasons are all visible.*

## The four factions

The world is an original colony planet called Meridian. The surviving orbital charters landed with founder rovers and salvaged tooling, and the first era starts at touchdown. Four primary factions have their own leader, colour, temperament and city style. Aurelia is the diplomatic and research charter, Kestrel is the frontier marshal, Verdant is the biosphere director, and Solaris is the syndicate that treats credit as a weapon.

The portraits are concept art, not screenshots, and the site says so. They're also the first thing I've made for this game that looks like a product rather than a prototype. I'm still deciding how much of that portrait style belongs in the game itself.

![Concept portraits of Ada Voss, Rook Calder, Mira Sol and Dane Okoye, one per faction](meridian-factions.webp)

*Concept art for the four leaders, left to right: Ada Voss of Aurelia, Rook Calder of Kestrel, Mira Sol of Verdant and Dane Okoye of Solaris.*

## What isn't done

There's no store page, so there's no wishlist button. That's why the site asks for an email instead. The list will get one note when there's a trailer, a demo or a release date, and nothing else. The form posts to my own list, and the page has no analytics or third-party trackers.

The ports are planned, not proven. Windows, Linux, macOS and Steam Deck are the targets. The macOS build is the one I use every day. The Linux build compiles, and I've run the capture build on the Omarchy desktop, but I haven't played a full campaign on a Steam Deck. Web and mobile are being evaluated; neither has a date, and I won't pretend otherwise.

The art and audio have a licence question I'm still working through. Some of the art comes from open image models, and the current music beds were made with a model whose licence is non-commercial. The shipping set will be cleared for commercial use, and the store page will carry the disclosure Valve requires for AI-generated content. The code, design, writing and sound effects are original. I'd rather say that plainly now than have it surface after a launch.

## What happens next

The next milestone is a playable demo, because a demo is what turns interest into a wishlist. Before that I need a Windows build and a Steam Deck test, a store page packet, and a hand-played campaign to find out whether three rounds of combat feel better than one blow. The dev diary will cover those as they happen, including the parts that don't work.

For now, the site is the front door. If the game looks like your kind of thing, put your email on the list. If it doesn't, the trailer is 45 seconds and you'll know.

![The Meridian: Landfall social card, with the game name, the promise and the status line](meridian-social.webp)

*The social card for the announcement, 1200 by 630. The status line is the honest one: in development, no store listing yet.*

## Sources and verification

The site, trailer and screenshots were built on 8 December 2026 from the Rust build in `app/`. The capture used seed `20261205`, a fixed camera script and the deterministic recorder described in `media/README.md`. The map, city and technology screens are PNG captures from the running build, converted to WebP. The four portraits are concept art generated for the project. The game facts come from `app/README.md`, `docs/completeness.md` and `WORLD.md`: 60 by 38 hexes, 260 turns, five eras, 54 technologies, six branches, six city styles and four factions. The licence state is recorded in `docs/media-rights.md`; the current music beds aren't cleared for commercial use, and the shipping set will be replaced.

I haven't verified a human playthrough of a full campaign, a Windows build, a Steam Deck run, a packaged Linux build, or a store page. No release date or price exists. The page will sit alongside [the apps index](https://apps.remnantsecurity.com/) and [the dev diary](https://blog.remnantsecurity.com/), and the games catalogue will be at games.remnantsecurity.com. The game page is at meridian.remnantsecurity.com.
