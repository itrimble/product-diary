---
project: Escape from Butcher Bay
title: Butcher Bay: 362 Mystery Functions Now Have Names
summary: Most of my Butcher Bay day went into giving names to the game's unlabelled code, which now covers 362 of the 2,871 functions seen running.
stats: Observed functions named = 362 of 2,871 | Share named = 12.61% | Class slots labelled = 2,051 of 11,927 | Classes fully solved = 4 of 230
---
The long write-up from today is about a crash fix, but most of the evening went somewhere less visible. The game I'm converting shipped with every function name stripped out, so I'm working out what each piece of code does and giving it a label. Tonight the labels reached 362 of the 2,871 pieces of code I've actually seen running, about 12.6 percent. That's slow work, and it's what makes the next bug hunt shorter.

The method is differential. I recover the game's table of classes and their method slots from the retail image, line each slot up with the profiler captures, and name a function only where the slot, the body and the declaration agree. About 25 commits ran between 4:49 pm and midnight, and they went in passes: window methods first, then the world server and client cores, the physics-state prefix, the sound context and the front end. The sound context pass labelled 22 of its 35 unnamed slots, and the front end pass named 17 of 20.

Several passes were corrections. Thirty-nine functions filed under the exception log class weren't its at all, and I moved them to their real tables. A rule I'd marked "solved" wasn't, so I fixed it and stopped the report claiming 100 percent. At midnight a last commit cut a lighting-operator table that had picked up 87 rows for a class with 19 slots, because my walker ran on into the data that follows it.

The honest totals: 2,051 of 11,927 class slots are labelled (17.2 percent), only 4 of 230 classes are fully solved, and 2,467 observed functions are deferred, not reviewed. I haven't built or run the game against any of these names tonight. They're labels in a table, checked against the captures, and nothing in them changes what a player sees.
