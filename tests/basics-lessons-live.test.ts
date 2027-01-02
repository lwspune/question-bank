/**
 * PROD-CONTRACT: src/lib/basics/ideaLessons.json vs the live Learn lessons (2027-01-02).
 * A lesson renamed by a `learn:import` would not error: its ideas would quietly go
 * back to the short note. Read-only. Fix: scripts/basics/README.md.
 */
import { createClient } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";
import ideaLessons from "@/lib/basics/ideaLessons.json";
import { ideaLesson, lessonKey } from "@/lib/basics/teach";
import { loadLiveLessons } from "@/lib/basics/teachQuery";
import type { Database } from "@/types/db";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

describe.skipIf(!HAS_ENV)("basics ideas and their Learn lessons, live", () => {
  it("every matched lesson is live", async () => {
    const db = createClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    const concepts = Object.keys(ideaLessons);
    const live = await loadLiveLessons(db, concepts);
    const gone = concepts.filter((c) => {
      const l = ideaLesson(c);
      return l && !live.has(lessonKey(l));
    });
    expect(gone).toEqual([]);
    expect(live.size).toBeGreaterThan(100);
  }, 60_000);
});
