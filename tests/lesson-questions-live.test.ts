/**
 * PROD-CONTRACT: every question a class session projects is PUBLIC in the live
 * bank, belongs to the session's chapter, and has exactly one right option.
 * The page drops a missing question quietly, so this is what reports it. Read-only.
 */
import { describe, expect, it } from "vitest";
import { createClient } from "@supabase/supabase-js";
import { LESSON_SESSIONS, sessionsByChapter } from "@/lib/lessons/registry";
import { bankQuestionIds } from "@/lib/lessons/session";
import { CDS_ASKED } from "@/lib/lessons/sessions/cds-openers";
import { CET_ASKED } from "@/lib/lessons/sessions/cet-openers";
import { NDA_ASKED } from "@/lib/lessons/sessions/nda-openers";
import { queryQuestionsByIds } from "@/lib/questions/query";

/** Chapters too rarely asked to have a type in 3 papers. */
const RARE = ["NDA/Linear Inequalities", "NDA/Binary Numbers", "MHT-CET/Quadratic Equations", "MHT-CET/Elements of Group 13, 14 and 15"];
const NOTE = /^\s*\*\*Note:?\*\*/;
const askedOf = (exam: string, subject: string) => (exam === "CDS" ? CDS_ASKED : exam === "MHT-CET" ? CET_ASKED[subject] : NDA_ASKED);

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

describe.skipIf(!url || !key)("class sessions vs the live bank", { timeout: 30_000 }, () => {
  it.each(LESSON_SESSIONS.map((s) => [s.slug, s] as const))("%s", async (_slug, s) => {
    const ids = bankQuestionIds(s);
    // The anon key: exactly what is PUBLIC.
    const rows = await queryQuestionsByIds(createClient(url!, key!), ids);
    expect(rows.map((r) => r.id).sort()).toEqual([...ids].sort());
    for (const r of rows) {
      expect(r.chapter.name, r.id).toBe(s.chapter);
      expect(r.options.filter((o) => o.isCorrect), r.id).toHaveLength(1);
      expect(r.solution, r.id).toBeTruthy();
      // CLASS_SLIDES.md section 4: a question the bank marks as misprinted stays off the screen.
      if (s.exam !== "AFCAT") expect(r.solution, r.id).not.toMatch(NOTE);
    }
  });

  // CLASS_SLIDES.md section 2: a type the paper keeps asking is never left out of a chapter.
  it.each(sessionsByChapter().filter((c) => c.exam !== "AFCAT").map((c) => [`${c.exam} ${c.subject}, ${c.chapter}`, c] as const))("%s teaches every type asked in 3 or more papers", async (_name, c) => {
    const db = createClient(url!, key!);
    const { data, error } = await db
      .from("homework_plan_groups")
      .select("label, sittings, homework_plans!inner(exams!inner(name)), homework_plan_group_questions!inner(question_id, questions!inner(solution, chapters!inner(name, subjects!inner(name))))")
      .eq("homework_plans.exams.name", c.exam)
      .eq("homework_plan_group_questions.questions.chapters.name", c.chapter)
      // CET Biology has a Biomolecules chapter too. The bank calls Elementary Mathematics plain Mathematics.
      .eq("homework_plan_group_questions.questions.chapters.subjects.name", c.subject.replace("Elementary ", ""));
    expect(error).toBeNull();
    const used = new Set(c.sessions.flatMap(bankQuestionIds));
    const groups = data as unknown as { label: string; sittings: string[]; homework_plan_group_questions: { question_id: string; questions: { solution: string | null } }[] }[];
    const asked = groups.filter((g) => g.sittings.length >= 3);
    // A rare chapter may have no such type: NDA asked 14 questions on Binary Numbers in 19 papers, 6 on Linear Inequalities.
    if (!RARE.includes(`${c.exam}/${c.chapter}`)) expect(asked.length).toBeGreaterThan(0);
    // The chapter opener's "in 9 papers. Session 1." is still true.
    for (const a of askedOf(c.exam, c.subject)[c.chapter] ?? []) {
      const group = groups.find((g) => g.label === a.label);
      expect(new Set(group?.sittings.map((s) => s.replace(/\*$/, ""))).size, a.says).toBe(a.papers);
      const there = new Set(bankQuestionIds(c.sessions[a.session - 1]));
      expect(group!.homework_plan_group_questions.some((x) => there.has(x.question_id)), `${a.says}: session ${a.session}`).toBe(true);
    }
    // A type whose every bank question carries a Note (misprinted) cannot go on screen; our own question teaches it.
    const noted = (g: (typeof asked)[number]) => g.homework_plan_group_questions.every((x) => NOTE.test(x.questions.solution ?? ""));
    expect(asked.filter((g) => !noted(g) && !g.homework_plan_group_questions.some((x) => used.has(x.question_id))).map((g) => g.label)).toEqual([]);
  });
});
