# Product Diary — Repository Guidelines

## Purpose
Public build log for Remnant Security at `https://blog.remnantsecurity.com`, built from Markdown under `posts/YYYY-MM-DD/` and rolling project summaries under `projects/<slug>/index.md`.

## Key Documents
- `PRODUCT.md` — Audience, editorial register, and non-goals.
- `STYLE-GUIDE.md` — Canonical MacStories / Thurrott.com craft standards and anti-AI voice checklist.
- `bin/ENTRY-CONTRACT.md` — Normative schema, SEO constraints, and media rules enforced by `bin/validate-entries.mjs`.
- `README.md` — Nightly Mac mini runner (`~/diary/product-diary`), attestation, and deployment details.

## Testing standard

Cover new behavior with unit tests. For each bug fix, add a regression that fails on the original behavior and passes with the fix. Extend coverage for existing behavior when changing it. Exercise the public entry point when the failure crosses modules. Use temporary state and mock external publishing in automated tests. Run `npm test` and `npm run build` before pushing.

### Quality threshold

Nothing is done until the machine agrees:

- A post passes `bin/validate-entries.mjs` for its day. `tests/post-quality.test.mjs` pins every rule, so a lost rule fails CI instead of quietly lowering the bar.
- A sidecar draft prints `PASS` from `blog-check.sh`.
- An X draft passes all seven gates in `bin/x-publish.mjs`, including the required stealable `takeaway`.

### Rules that keep the threshold honest

- Every validator rule, publish gate, or script contract ships with a test in the same PR. A rule with no test is a rule nobody will notice losing.
- Policy documents and the code that enforces them must agree, and a contract test asserts it (`docs/X-PLAYBOOK.md` and `STYLE-GUIDE.md` against `bin/x-publish.mjs`).
- Never weaken a gate, a validator rule, or a test to make a draft pass. If a rule is wrong, change it deliberately in its own PR and update the test with it.
- Prove a new test bites: disable the rule it covers and confirm the test fails before you merge it.

## Publishing Workflow
1. Work on a feature branch off `origin/main` (never commit directly to `main`, and never delete `~/projects/product-diary`).
2. Run the full test suite and site build before pushing:
   ```sh
   node --test tests/*.test.mjs
   node build.mjs
   ```
3. Validate any modified day locally (`DIARY_NO_SURVEY=1 node bin/validate-entries.mjs YYYY-MM-DD`) and run `python3 bin/related-links.py --audit` to verify internal links.
4. Any modified or new `posts/YYYY-MM-DD/` day must be signed on an authorized Mac (Mac mini or MBP; see `.github/allowed_signers`) before CI will pass (`bash bin/attest-day.sh sign YYYY-MM-DD`). Never forge or hand-edit `.attest` or `.attest.sig`.
5. Merge via PR after `verify` passes, then deploy from clean `main` with `./deploy.sh` (from either the Mac mini or MBP).
