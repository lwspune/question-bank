/**
 * board_paper_languages (migration 0326): the papers that get a second URL in
 * their other language (lib/questionPapers/paperLanguages). A paper qualifies
 * for a language only when EVERY question in it has that translation's text,
 * and its passage and solution wherever the English has one, and only while
 * the paper is published. Read as anon, the way the page and sitemap read it.
 *
 * Fixtures: two copies of a PUBLIC seed question (fresh fingerprints) carrying
 * Hindi translations, on a paper of their own; all deleted in afterAll.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { testRunId } from "./helpers/runId";
import { SEED_CONTENT_HASH_PREFIX } from "./helpers/testdb";

const HAS_ENV =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const RUN_ID = testRunId();
type LangRow = { exam_id: string; subject_id: string; group_slug: string; lang: string };

describe.skipIf(!HAS_ENV)("board_paper_languages (migration 0326)", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  let examId = "";
  let subjectId = "";
  const qIds: string[] = [];
  const slug = `test-lang-${RUN_ID}`;

  const listed = async (): Promise<LangRow[]> => {
    const { data, error } = await anon.rpc("board_paper_languages");
    if (error) throw new Error(error.message);
    return ((data ?? []) as LangRow[]).filter((r) => r.group_slug === slug);
  };

  const replacePaper = async (published: boolean) => {
    const { error } = await admin.rpc("board_paper_replace", {
      p_paper: {
        examId,
        subjectId,
        slug,
        groupSlug: slug,
        setNumber: null,
        year: 2025,
        sitting: null,
        paperCode: null,
        title: `Test language paper ${RUN_ID}`,
        totalMarks: 4,
        durationMinutes: 60,
        sections: [{ key: "A", title: "Section A", note: "" }],
        published,
      },
      p_items: qIds.map((id, i) => ({
        position: i + 1,
        printedNumber: String(i + 1),
        section: "A",
        marks: 2,
        alternativeTo: null,
        caseKey: null,
        questionId: id,
      })),
    });
    if (error) throw new Error(`paper fixture: ${error.message}`);
  };

  const setTranslation = async (qid: string, t: { text: string; context?: string | null; solution?: string | null }) => {
    const { error } = await admin
      .from("question_translations")
      .upsert({ question_id: qid, lang: "hi", text: t.text, context: t.context ?? null, solution: t.solution ?? null });
    if (error) throw new Error(`translation fixture: ${error.message}`);
  };

  beforeAll(async () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    anon = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
    // A SEED row, never another file's fixture (tests/test-db-sharing.test.ts).
    const { data: seed } = await admin
      .from("questions")
      .select("*")
      .eq("visibility", "PUBLIC")
      .like("content_hash", `${SEED_CONTENT_HASH_PREFIX}%`)
      .limit(1)
      .single();
    if (!seed) throw new Error("no PUBLIC question in the test project");
    examId = seed.exam_id as string;
    subjectId = seed.subject_id as string;
    for (const n of [1, 2]) {
      const copy = { ...(seed as Record<string, unknown>) };
      delete copy.id;
      delete copy.created_at;
      delete copy.updated_at;
      delete copy.search_vector; // generated
      const { data, error } = await admin
        .from("questions")
        .insert({
          ...copy,
          context: n === 1 ? "A shared passage." : null,
          solution: n === 1 ? "Worked answer." : null,
          content_hash: `board-paper-lang-${RUN_ID}-${n}`,
        })
        .select("id")
        .single();
      if (error) throw new Error(`question fixture: ${error.message}`);
      qIds.push(data!.id as string);
    }
    await replacePaper(true);
  });

  afterAll(async () => {
    if (!admin) return;
    await admin.from("board_papers").delete().eq("slug", slug);
    if (qIds.length) await admin.from("questions").delete().in("id", qIds);
  });

  it("is not listed while any question lacks the translation", async () => {
    await setTranslation(qIds[0], { text: "प्रश्न", context: "गद्यांश", solution: "हल" });
    expect(await listed()).toEqual([]);
  });

  it("is listed once every question has it (a question with no English solution needs none)", async () => {
    await setTranslation(qIds[1], { text: "दूसरा प्रश्न" });
    expect(await listed()).toEqual([{ exam_id: examId, subject_id: subjectId, group_slug: slug, lang: "hi" }]);
  });

  it("is not listed when a solution the English has is missing in the translation", async () => {
    await setTranslation(qIds[0], { text: "प्रश्न", context: "गद्यांश", solution: "  " });
    expect(await listed()).toEqual([]);
    await setTranslation(qIds[0], { text: "प्रश्न", context: "गद्यांश", solution: "हल" });
  });

  it("is not listed when a passage the English has is missing in the translation", async () => {
    await setTranslation(qIds[0], { text: "प्रश्न", context: null, solution: "हल" });
    expect(await listed()).toEqual([]);
    await setTranslation(qIds[0], { text: "प्रश्न", context: "गद्यांश", solution: "हल" });
  });

  it("is not listed while the paper is unpublished", async () => {
    await replacePaper(false);
    expect(await listed()).toEqual([]);
    await replacePaper(true);
    expect(await listed()).toHaveLength(1);
  });
});
