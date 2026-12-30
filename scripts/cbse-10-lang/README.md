# CBSE Class 10 language papers: English (184), Hindi A (002), Hindi B (085)

Papers `2/s/n`, `3/s/n`, `4/s/n`, 2022 to 2026, from cbse.gov.in with CBSE's own marking schemes. Apart from `scripts/cbse-12-pyq` because a language paper has no per-question mark bands (see `config.ts`).

| Step | Command |
|---|---|
| 1. Pages, text and the set's new lines | `python -P scripts/cbse-10-lang/prep.py <id> ...` (writes `out/`, gitignored) |
| 2. Transcribe set 1 whole; sets 2 and 3 as `copyOf` rows plus their own questions | `ENGLISH_BRIEF.md` / `HINDI_BRIEF.md` |
| 3. Check, no database | `npx tsx scripts/cbse-10-lang/check.ts <id> ...` or `--all` |
| 4. Commit PRIVATE, set 1 first | `npx tsx --env-file=<main>/.env.local scripts/cbse-10-lang/commit.ts <id> ... --apply` |
| 5. Pictures | `attach-images.ts` |
| 6. Publish | `flip-public.ts`, then `npm run papers:build -- --exam=cbse-10 --apply --publish` |

`check.ts` also builds the paper page in memory, so a dropped question shows as a total that misses 80.
