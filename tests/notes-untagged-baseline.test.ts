/**
 * PROD-CONTRACT (tests/prodContractFiles.ts): no /notes chapter gains untagged
 * past-year questions beyond scripts/lib/notesUntaggedBaseline.json. Runs daily
 * in prod-contract.yml, because an ingest changes data without a code diff:
 * MHT-CET 2026 and SSC CGL 2026 went PUBLIC wholly untagged, hidden from notes
 * drills, mastery checkpoints and Check my basics (PYQ_TOUCHPOINTS.md step 8).
 *
 * Fix: tag the new questions (scripts/notes-pipeline/jee/tag-chapter.ts), then
 * `npm run notes:untagged -- --update-baseline`. Raise the baseline only for
 * questions that honestly fit no concept.
 */
import { describe, expect, it } from "vitest";
import { createClient } from "@supabase/supabase-js";
import { overBaseline } from "../scripts/lib/notesUntagged";
import { loadUntaggedCounts, readBaseline } from "../scripts/lib/notesUntaggedLoad";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

describe("untagged PYQs in /notes chapters stay at or below the baseline", () => {
  it("has a baseline of whole numbers keyed by notes route", () => {
    for (const [route, n] of Object.entries(readBaseline())) {
      expect(route).toMatch(/^[a-z0-9-]+\/[a-z0-9-]+$/);
      expect(Number.isInteger(n) && n > 0, route).toBe(true);
    }
  });

  it.skipIf(!HAS_ENV)(
    "finds no chapter above its recorded count",
    async () => {
      const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
      const over = overBaseline(await loadUntaggedCounts(db), readBaseline());
      expect(
        over.slice(0, 20).map((o) => `${o.route}: ${o.untagged} untagged, baseline ${o.baseline}`),
        `${over.length} chapter(s) gained untagged PYQs: tag them, then npm run notes:untagged -- --update-baseline`,
      ).toEqual([]);
    },
    120_000,
  );
});
