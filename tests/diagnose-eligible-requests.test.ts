/**
 * "Find what's missing": which questions can start a check, read by QUESTION, not by subject.
 *
 * WHY (2026-12-14): the check used to read every mapped subject's whole tag list (7 subjects, 18
 * requests at ~1 s of database time each) before answering for one question, and it is asked on
 * every mock result page, /drill page and wrong pick in the bank and /board. The per-server cache
 * rarely held on AWS, so the read ran 4,833 times in a day and a half (~85 minutes of database
 * time). The answer for a question depends only on that question's own tags and chapter, so the
 * read now asks for those questions alone, one request per 200 of them, whatever the number of
 * subjects.
 *
 * A fake client counts the requests and records the filters each one carried.
 */
import { describe, expect, it } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { PilotConfig } from "@/lib/diagnose/pilot";
import { diagnosableAmong } from "@/lib/diagnose/service";

type Row = Record<string, unknown>;
type Request = { table: string; filters: string[] };

function fakeDb(tables: Record<string, Row[]>) {
  const requests: Request[] = [];
  const from = (table: string) => {
    let rows = [...(tables[table] ?? [])];
    let range: [number, number] | null = null;
    const req: Request = { table, filters: [] };
    const q = {
      select: () => q,
      in: (col: string, vals: string[]) => (req.filters.push(`in:${col}`), (rows = rows.filter((r) => vals.includes(r[col] as string))), q),
      eq: (col: string, val: unknown) => (req.filters.push(`eq:${col}`), (rows = rows.filter((r) => r[col] === val)), q),
      order: () => q,
      limit: () => q,
      range: (a: number, b: number) => ((range = [a, b]), q),
      then: (resolve: (v: { data: Row[]; error: null }) => unknown) => {
        requests.push(req);
        const page = range ? rows.slice(range[0], range[1] + 1) : rows;
        return Promise.resolve({ data: page.slice(0, 1000), error: null }).then(resolve);
      },
    };
    return q;
  };
  return { db: { from } as unknown as SupabaseClient, requests };
}

const tag = (questionId: string, concept: string, exam: string, subject: string, chapter: string, format = "mcq") => ({
  question_id: questionId,
  subtopic_slug: "s",
  concept_slug: concept,
  questions: { question_format: format, chapters: { name: chapter, subjects: { name: subject, exams: { name: exam } } } },
});

function pilot(exam: string, subject: string, chapters: string[], concepts: string[]): PilotConfig {
  return {
    learnChapters: [],
    bank: { exam, subject, chapters },
    skillsOf: (slug) => (concepts.includes(slug) ? [`learn/${slug}` as never] : null),
    fallbackCross: () => [],
    courses: [],
  };
}

const PILOTS = [
  pilot("NDA", "Mathematics", ["Trigonometry"], ["trig-a"]),
  pilot("HSC", "Physics", ["Rotational Dynamics"], ["rot-a"]),
  pilot("HSC", "Chemistry", ["Alcohols"], ["alc-a"]),
  pilot("MHT-CET", "Maths", ["Vectors"], ["vec-a"]),
  pilot("MHT-CET", "Physics", ["Optics"], ["opt-a"]),
  pilot("MHT-CET", "Chemistry", ["Solutions"], ["sol-a"]),
  pilot("HSC", "Mathematics", ["Integration"], ["int-a"]),
];

const TAGS = [
  tag("q-trig", "trig-a", "NDA", "Mathematics", "Trigonometry"),
  tag("q-vec", "vec-a", "MHT-CET", "Maths", "Vectors"),
  // Mapped concept, but a written question: no check.
  tag("q-written", "rot-a", "HSC", "Physics", "Rotational Dynamics", "subjective"),
  // Mapped concept slug, but under a chapter the subject's maps do not list.
  tag("q-other-chapter", "vec-a", "MHT-CET", "Maths", "Matrices"),
  // Same chapter name, another exam.
  tag("q-other-exam", "alc-a", "CBSE Class 12", "Chemistry", "Alcohols"),
  // Tagged with a concept no map names.
  tag("q-unmapped", "trig-zzz", "NDA", "Mathematics", "Trigonometry"),
  // Many other subjects' questions the answer must not need to read.
  ...Array.from({ length: 2500 }, (_, i) => tag(`bulk-${i}`, "trig-a", "NDA", "Mathematics", "Trigonometry")),
];

describe("diagnosableAmong", () => {
  it("answers for the questions asked about, in their order", async () => {
    const { db } = fakeDb({ question_concept_tags: TAGS });
    const asked = ["q-vec", "q-written", "q-trig", "q-other-chapter", "q-other-exam", "q-unmapped", "q-untagged"];
    expect(await diagnosableAmong(db, asked, PILOTS)).toEqual(["q-vec", "q-trig"]);
  });

  it("reads only those questions' tags: one request, whatever the number of subjects", async () => {
    const { db, requests } = fakeDb({ question_concept_tags: TAGS });
    await diagnosableAmong(db, ["q-trig", "q-vec"], PILOTS);
    expect(requests).toHaveLength(1);
    expect(requests[0]).toEqual({ table: "question_concept_tags", filters: ["in:question_id"] });
  });

  it("makes no request when nothing is asked", async () => {
    const { db, requests } = fakeDb({ question_concept_tags: TAGS });
    expect(await diagnosableAmong(db, [], PILOTS)).toEqual([]);
    expect(requests).toHaveLength(0);
  });
});
