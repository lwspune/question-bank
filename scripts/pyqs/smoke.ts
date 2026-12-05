/**
 * Drive the PYQs pages' own data chain against live data (2026-12-04).
 *
 *   npm run pyqs:smoke
 *
 * The PYQs index (/questions) and its exam and chapter pages are cached, and a
 * local build prerenders only some of them, so most are first rendered on a
 * real visit. Their personal parts are client islands no build runs at all.
 * This runs what they read, over EVERY exam, and the pure cores over it:
 *
 *  1. The index cards (examIndexCards over the all-chapters table): every www
 *     exam has questions and chapters, and its "Start with" chapter (startWith,
 *     with the exam's paper weights where it has mocks) is a chapter page that
 *     exists.
 *  2. The exam picker (get_exam_pick_counts + pickerChoices) for every stage
 *     and for none: each tab offers live www exams only, at most six, and a
 *     tab opens.
 *  3. The year buttons, on the biggest chapter of each exam with them: a
 *     "Last 3 years" view (get_chapter_topic_page with p_year_from) holds
 *     no more than All years and is not empty.
 *
 * Read-only. Reads the RPCs directly (the loaders wrap them in Next's cache,
 * which does not run outside Next). It does NOT prove a page lays out, nor the
 * signed-in reads (get_my_*, RLS); those are owed to a browser.
 */
import { join } from "node:path";

// eslint-disable-next-line @typescript-eslint/no-var-requires
require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

async function main() {
  const { createClient } = await import("@supabase/supabase-js");
  const { readChapterLandingsUncached, landingHref } = await import("@/lib/questions/landing");
  const { EXAM_REGISTRY, getExamBySlug } = await import("@/lib/exam/examContext");
  const { STAGES } = await import("@/lib/profile/onboarding");
  const { examIndexCards, startWith } = await import("@/lib/pyqs/examIndex");
  const { pickerChoices, PICKER_SIZE } = await import("@/lib/pyqs/examPicker");
  const { buildTopics } = await import("@/lib/pyqs/topics");
  const { yearChoices, yearsBetween } = await import("@/lib/pyqs/yearChoices");

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !service || !anonKey) throw new Error("NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY are needed");
  const admin = createClient(url, service, { auth: { persistSession: false } });
  const anon = createClient(url, anonKey, { auth: { persistSession: false } });

  const problems: string[] = [];
  const www = (slug: string) => {
    const e = getExamBySlug(slug);
    return !!e && e.site !== "intl";
  };

  // 1. Index cards
  const all = await readChapterLandingsUncached(1);
  const landings = all.filter((l) => l.questionCount >= 15);
  const landingHrefs = new Set(landings.map((l) => landingHref(l)));
  const cards = examIndexCards(all).filter((c) => www(c.slug));
  if (cards.length === 0) throw new Error("no exam cards: the all-chapters table came back empty");
  const examIdOf = new Map(all.map((l) => [l.examSlug, l.examId]));
  const tally = { byMarks: 0, biggest: 0, none: 0 };
  for (const c of cards) {
    if (c.questions <= 0 || c.chapters <= 0) problems.push(`${c.slug}: card with ${c.questions} questions, ${c.chapters} chapters`);
    const exam = getExamBySlug(c.slug);
    const examId = examIdOf.get(c.slug);
    let weights: Parameters<typeof startWith>[1] = [];
    if (exam?.hasMocks && examId) {
      const { data, error } = await admin.rpc("get_chapter_paper_weights", { p_exam_id: examId });
      if (error) problems.push(`${c.slug}: weights read failed: ${error.message}`);
      weights = ((data ?? []) as Record<string, unknown>[]).map((r) => ({
        chapterId: String(r.chapter_id),
        chapter: String(r.chapter),
        subject: String(r.subject),
        exam: String(r.exam),
        paperCode: String(r.paper_code),
        papers: Number(r.papers),
        qPerPaper: Number(r.q_per_paper),
        marksPerPaper: Number(r.marks_per_paper),
        paperMarks: Number(r.paper_marks),
      }));
    }
    const chapters = landings
      .filter((l) => l.examSlug === c.slug)
      .map((l) => ({ chapterId: l.chapterId, name: l.chapterName, href: landingHref(l), count: l.questionCount }));
    const start = startWith(chapters, weights);
    if (!start) tally.none += 1;
    else {
      tally[start.byMarks ? "byMarks" : "biggest"] += 1;
      if (!landingHrefs.has(start.href)) problems.push(`${c.slug}: Start with ${start.href} is not a chapter page`);
    }
  }
  console.log(`index: ${cards.length} exam cards; start with by marks ${tally.byMarks}, biggest chapter ${tally.biggest}, none ${tally.none}`);

  // 2. Exam picker
  const { data: countRows, error: countErr } = await admin.rpc("get_exam_pick_counts");
  if (countErr) throw new Error(`pick counts: ${countErr.message}`);
  const counts = ((countRows ?? []) as { exam_slug: string; stage: string | null; students: number }[]).map((r) => ({
    examSlug: r.exam_slug,
    stage: r.stage,
    students: Number(r.students),
  }));
  const withChapters = new Set(cards.map((c) => c.slug));
  const pickerExams = EXAM_REGISTRY.filter((e) => withChapters.has(e.slug)).map((e) => ({ slug: e.slug as string, tier: e.tier }));
  for (const stage of [null, ...STAGES]) {
    const p = pickerChoices({ stage, counts, exams: pickerExams });
    const label = stage ?? "no stage";
    if (p.tabs.length === 0) problems.push(`picker (${label}): no tabs`);
    if (!p.tabs.some((t) => t.tier === p.openTier)) problems.push(`picker (${label}): opens on ${p.openTier}, which is not a tab`);
    for (const t of p.tabs) {
      if (t.slugs.length === 0 || t.slugs.length > PICKER_SIZE) problems.push(`picker (${label}) ${t.tier}: ${t.slugs.length} exams`);
      for (const s of t.slugs) if (!withChapters.has(s)) problems.push(`picker (${label}): offers ${s}, which has no PYQs page`);
    }
    console.log(`picker ${label}: opens ${p.openTier}; ${p.tabs.map((t) => `${t.tier} [${t.slugs.join(", ")}]`).join(" · ")}`);
  }

  // 3. Year buttons on each exam's biggest chapter
  let checked = 0;
  for (const c of cards) {
    if (c.practiceOnly) continue;
    const big = all.filter((l) => l.examSlug === c.slug).sort((a, b) => b.questionCount - a.questionCount)[0];
    const minYear = big?.profile?.minYear ?? null;
    const maxYear = big?.profile?.maxYear ?? null;
    if (!big || minYear === null || maxYear === null) continue;
    const choice = yearChoices(yearsBetween(minYear, maxYear)).ranges.find((y) => y.key === "last3");
    if (!choice || choice.from === null) continue;
    const read = async (from?: number) => {
      const { data, error } = await anon.rpc("get_chapter_topic_page", {
        p_chapter_id: big.chapterId,
        p_kind: "pyq",
        p_per_topic: 10,
        ...(from !== undefined ? { p_year_from: from } : {}),
      });
      if (error) throw new Error(`${c.slug} ${big.chapterName}: topics read failed: ${error.message}`);
      return buildTopics(data ?? []).reduce((n, t) => n + t.count, 0);
    };
    const [every, recent] = [await read(), await read(choice.from)];
    checked += 1;
    if (every !== big.questionCount) problems.push(`${c.slug} ${big.chapterName}: All years ${every} vs table ${big.questionCount}`);
    if (recent > every) problems.push(`${c.slug} ${big.chapterName}: Last 3 years ${recent} > All years ${every}`);
    if (recent === 0) problems.push(`${c.slug} ${big.chapterName}: Last 3 years (${choice.from}+) is empty`);
  }
  console.log(`year buttons: ${checked} chapters checked`);

  if (problems.length > 0) {
    console.error(`\n${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  console.log("\nOK");
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
