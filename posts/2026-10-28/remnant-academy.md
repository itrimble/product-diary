---
project: Remnant Security Academy
title: Remnant Academy Gets a Tax Switch and a Payment Fix
summary: The academy's checkout can now collect sales tax once I switch it on, and a payment-recording check that could hide failures was tightened.
---
Remnant Security Academy picked up a sales-tax toggle in checkout Wednesday, left intentionally switched off until I verify state registrations and course tax rules — nobody's charging guesses with real customer billing. Extending [mid-October's search work](/remnant-academy/2026-10-15/), the live pages still show a beta signup instead of active payments.

Checkout logic gates tax calculation strictly behind `STRIPE_AUTOMATIC_TAX_ENABLED` matching `"true"`, collecting billing addresses and creating Stripe customer records only once flipped on — it won't fire prematurely.

Alongside it, payment webhooks fixed an error check that previously read an error code when it hadn't checked whether an error existed — now catching genuine recording faults cleanly while ignoring expected duplicate events, backed by a 1,900-word ad brief pointing ads strictly at the beta waitlist without building, paying or deploying tonight.
