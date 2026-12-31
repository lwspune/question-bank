/**
 * PROD-CONTRACT: every question a class session projects is PUBLIC in the live
 * bank, belongs to the session's chapter, and has exactly one right option.
 * The page drops a missing question quietly, so this is what reports it. Read-only.
 */
import { describe, expect, it } from "vitest";
import { createClient } from "@supabase/supabase-js";
import { LESSON_SESSIONS } from "@/lib/lessons/registry";
import { bankQuestionIds } from "@/lib/lessons/session";
import { queryQuestionsByIds } from "@/lib/questions/query";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

describe.skipIf(!url || !key)("class sessions vs the live bank", () => {
  it.each(LESSON_SESSIONS.map((s) => [s.slug, s] as const))("%s", async (_slug, s) => {
    const ids = bankQuestionIds(s);
    // The anon key: exactly what is PUBLIC.
    const rows = await queryQuestionsByIds(createClient(url!, key!), ids);
    expect(rows.map((r) => r.id).sort()).toEqual([...ids].sort());
    for (const r of rows) {
      expect(r.chapter.name, r.id).toBe(s.chapter);
      expect(r.options.filter((o) => o.isCorrect), r.id).toHaveLength(1);
      expect(r.solution, r.id).toBeTruthy();
    }
  });
});
