---
project: Insider Threat Assessment Tool
title: Insider Threat Tool Compiles Again After a Year
summary: A website for rating how ready an organisation is for insider threats compiles again for the first time in over a year.
---
For more than a year, my Insider Threat Assessment Tool couldn't even compile, which kept it completely offline. The premise is simple: an organization answers a questionnaire and gets a clear report measuring how exposed it sits to threats from its own people. Now the whole site compiles cleanly — and fixing the build uncovered three latent bugs that would've broken live sign-in and sign-up immediately.

A messy May 2025 merge started the freeze, leaving unresolved conflict markers inside the admin benchmarks page. Clearing those exposed 22 compiler errors across dependencies, including three critical Clerk auth bugs: importing duplicate provider copies (which breaks live browser sessions), version 5 middleware signature drift, and relying on unstable internal user types swapped cleanly here for a narrow `AppUser` record (`id`, `name`, `email`, `sector`, `companySize`).

Smaller guards landed alongside: checking webhook deletion payloads before dereferencing user fields, guarding unconfigured Firebase stubs across three paths, handling paged user responses and cleaning dead imports. Full production build output generated all 23 routes cleanly, leaving one clear deploy catch: `OPENAI_API_KEY` must exist in the build environment or the results page won't prerender.
