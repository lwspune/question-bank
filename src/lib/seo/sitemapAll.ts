import { LIVE_CALCULATORS } from "@/lib/scoreCalc/score";
import { SITE_URL } from "@/lib/brand";
import { teacherLandingSitemap } from "@/lib/teacher/landing";
import { readAllPages } from "@/lib/supabase/readAllPages";
import type { MetadataRoute } from "next";
import { ROUTES } from "@/app/guide/nda-maths/_data/nda-maths";
import { DETAIL_SLUGS } from "@/app/guide/nda-maths/_data/principle-details";
import { ROUTES as ENGLISH_ROUTES } from "@/app/guide/nda-english/_data/nda-english";
import { PLAY_SUBJECTS } from "@/lib/play/hub";
import { PLAYBOOK_SLUGS } from "@/app/guide/nda-english/_data/playbooks";
import { ROUTES as PHYSICS_ROUTES } from "@/app/guide/nda-physics/_data/nda-physics";
import { PLAYBOOK_SLUGS as PHYSICS_PLAYBOOK_SLUGS } from "@/app/guide/nda-physics/_data/playbooks";
import { ROUTES as CHEMISTRY_ROUTES } from "@/app/guide/nda-chemistry/_data/nda-chemistry";
import { PLAYBOOK_SLUGS as CHEMISTRY_PLAYBOOK_SLUGS } from "@/app/guide/nda-chemistry/_data/playbooks";
import { ROUTES as BIOLOGY_ROUTES } from "@/app/guide/nda-biology/_data/nda-biology";
import { PLAYBOOK_SLUGS as BIOLOGY_PLAYBOOK_SLUGS } from "@/app/guide/nda-biology/_data/playbooks";
import { ROUTES as GEOGRAPHY_ROUTES } from "@/app/guide/nda-geography/_data/nda-geography";
import { PLAYBOOK_SLUGS as GEOGRAPHY_PLAYBOOK_SLUGS } from "@/app/guide/nda-geography/_data/playbooks";
import { ROUTES as HISTORY_ROUTES } from "@/app/guide/nda-history/_data/nda-history";
import { PLAYBOOK_SLUGS as HISTORY_PLAYBOOK_SLUGS } from "@/app/guide/nda-history/_data/playbooks";
import { ROUTES as POLITY_ROUTES } from "@/app/guide/nda-polity/_data/nda-polity";
import { PLAYBOOK_SLUGS as POLITY_PLAYBOOK_SLUGS } from "@/app/guide/nda-polity/_data/playbooks";
import { ROUTES as CET_MATHS_ROUTES } from "@/app/guide/mht-cet-maths/_data/mht-cet-maths";
import { PLAYBOOK_SLUGS as CET_MATHS_PLAYBOOK_SLUGS } from "@/app/guide/mht-cet-maths/_data/playbooks";
import { ROUTES as CET_PHYSICS_ROUTES } from "@/app/guide/mht-cet-physics/_data/mht-cet-physics";
import { PLAYBOOK_SLUGS as CET_PHYSICS_PLAYBOOK_SLUGS } from "@/app/guide/mht-cet-physics/_data/playbooks";
import { ROUTES as CET_CHEMISTRY_ROUTES } from "@/app/guide/mht-cet-chemistry/_data/mht-cet-chemistry";
import { PLAYBOOK_SLUGS as CET_CHEMISTRY_PLAYBOOK_SLUGS } from "@/app/guide/mht-cet-chemistry/_data/playbooks";
import { ROUTES as CDS_MATHS_ROUTES } from "@/app/guide/cds-maths/_data/cds-maths";
import { PLAYBOOK_SLUGS as CDS_MATHS_PLAYBOOK_SLUGS } from "@/app/guide/cds-maths/_data/playbooks";
import { ROUTES as JEE_MATHS_ROUTES } from "@/app/guide/jee-mains-maths/_data/jee-mains-maths";
import { PLAYBOOK_SLUGS as JEE_MATHS_PLAYBOOK_SLUGS } from "@/app/guide/jee-mains-maths/_data/playbooks";
import { ROUTES as JEE_CHEM_ROUTES } from "@/app/guide/jee-mains-chemistry/_data/jee-mains-chemistry";
import { PLAYBOOK_SLUGS as JEE_CHEM_PLAYBOOK_SLUGS } from "@/app/guide/jee-mains-chemistry/_data/playbooks";
import { ROUTES as JEE_PHYS_ROUTES } from "@/app/guide/jee-mains-physics/_data/jee-mains-physics";
import { PLAYBOOK_SLUGS as JEE_PHYS_PLAYBOOK_SLUGS } from "@/app/guide/jee-mains-physics/_data/playbooks";
import { NOTES_OUTLINE_CHAPTERS as NOTES_CHAPTERS } from "@/lib/notes/chapterOutline";
import { CA_EXAMS } from "@/lib/currentAffairs/caExams";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { monthSlug } from "@/lib/currentAffairs/month";
import { notesAltLangOf, notesLangPath } from "@/lib/notes/translationIndex";
import { listPosts, type BlogPost } from "@/lib/blog/posts";
import { getPublishedArticles } from "@/lib/blog/articles";
import { mergeCatalog, type DbPost } from "@/lib/blog/catalog";
import { syllabusHref } from "@/lib/blog/paths";
import { SCHOOL_CLASSES, classHref } from "@/lib/schoolExams/select";
import { getNotesExamGroups } from "@/lib/notes/notesNav";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { listChapterLandings, landingHref } from "@/lib/questions/landing";
import { pyqsExamHref } from "@/lib/pyqs/tabHref";
import { getMockExams } from "@/lib/mocks/mocksNav";
import {
  buildMockSitemapEntries,
  type MockSitemapRow,
} from "@/lib/mocks/sitemapEntries";
import type { MockScope, MockSource } from "@/lib/mocks/query";
import { FORMULA_CHAPTERS, topicsByWeight } from "@/lib/formula";
import { formulaChapterHref, formulaExamSlugs, listFormulaChapterPages } from "@/lib/formula/chapterPages";
import { BOARD_EXAMS, STATE_BOARD_EXAMS, EXAM_REGISTRY, examDefaultLang, getExamBySlug } from "@/lib/exam/examContext";
import { examHomeHref } from "@/lib/exam/examHome";
import { TRENDS_REPORTS, reportUpdatedIso } from "@/lib/guide/trendsReports";
import { listBoardChapters } from "@/lib/board/query";
import { loadStateBoardHub } from "@/lib/board/stateBoardQuery";
import { stateBoardSitemapChapters } from "@/lib/board/stateBoard";
import { getPaperLanguages, getPublishedPapers } from "@/lib/questionPapers/query";
import { paperLangSitemapPaths } from "@/lib/questionPapers/paperLanguages";
import { getAllOutlines } from "@/lib/learn/query";
import { learnSitemapPaths } from "@/lib/learn/lessonState";
import { paperSitemapPaths } from "@/lib/questionPapers/listing";
import {
  buildBoardSitemapEntries,
  type BoardSitemapChapter,
} from "@/lib/board/sitemapEntries";
import { CONTENT_DATES } from "@/lib/seo/contentDates.generated";
import { readNotesContentDates, withoutLastModified } from "@/lib/notes/contentChangedDates";
import {
  contentDateFor,
  newestOf,
  parseIsoDate,
  type ContentDateMap,
} from "@/lib/seo/lastmod";


/**
 * Stamp each entry with the real date its CONTENT last changed, derived from its
 * own URL, replacing the build-date placeholder the builders above set.
 *
 * Doing it as one pass over the finished array rather than at each of the ~30
 * construction sites means a new guide or notes chapter inherits the behaviour
 * automatically — there is no per-entry line to forget.
 *
 * See src/lib/seo/lastmod.ts for why a truthful per-URL lastmod matters here: the
 * previous code stamped one build timestamp onto 984 of 988 URLs, which told
 * Google that everything changed on every deploy and therefore told it nothing.
 */
function withContentDates(
  entries: MetadataRoute.Sitemap,
  dates: ContentDateMap,
  fallback: Date
): MetadataRoute.Sitemap {
  return entries.map((e) => ({
    ...e,
    lastModified: contentDateFor(e.url.replace(SITE_URL, ""), dates, fallback),
  }));
}

/** /homework and each published homework plan (DB). Guarded like the quizzes. */
/** Each exam's newest chapter date (ISO strings compare as dates), in first-seen order. */
function newestByExam(landings: readonly { examSlug: string; lastAdded: string | null }[]): Map<string, string | null> {
  const out = new Map<string, string | null>();
  for (const l of landings) {
    const have = out.get(l.examSlug);
    if (!out.has(l.examSlug) || (l.lastAdded && (!have || new Date(l.lastAdded) > new Date(have)))) out.set(l.examSlug, l.lastAdded ?? have ?? null);
  }
  return out;
}

async function homeworkEntries(buildDate: Date): Promise<MetadataRoute.Sitemap> {
  try {
    const db = createSupabaseAdminClient();
    const { data } = await db.from("homework_plans").select("slug, updated_at").eq("published", true);
    if (!data || data.length === 0) return [];
    return [
      { url: `${SITE_URL}/homework`, lastModified: buildDate, changeFrequency: "weekly" as const, priority: 0.7 },
      // A plan's front page (its Top 10 PYQs) and its days (2026-11-24).
      ...data.flatMap((p) =>
        [`${SITE_URL}/homework/${p.slug}`, `${SITE_URL}/homework/${p.slug}/days`].map((url) => ({
          url,
          lastModified: p.updated_at ? new Date(p.updated_at as string) : buildDate,
          changeFrequency: "weekly" as const,
          priority: 0.7,
        }))
      ),
    ];
  } catch {
    return [];
  }
}

/**
 * /question-papers (migration 0146): the index, each board, subject and paper
 * group. Guarded like the homework entries; empty until a paper is published.
 */
async function questionPaperEntries(buildDate: Date): Promise<MetadataRoute.Sitemap> {
  try {
    const papers = await getPublishedPapers();
    const slugOf = (examName: string) => EXAM_REGISTRY.find((e) => e.examName === examName)?.slug ?? null;
    // A fully translated paper's one-language URL (0326, 2026-12-06). Its own
    // guard: a failed read drops only these, never the papers themselves.
    let langPaths: string[] = [];
    try {
      langPaths = paperLangSitemapPaths(await getPaperLanguages(), papers, slugOf, (slug) =>
        examDefaultLang(getExamBySlug(slug))
      );
    } catch (err) {
      console.warn(`[sitemap/question-papers] language entries omitted: ${(err as Error).message}`);
    }
    return [...paperSitemapPaths(papers, slugOf, (p) => p.examName), ...langPaths].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: buildDate,
      changeFrequency: "monthly" as const,
      priority: path.split("/").length > 4 ? 0.6 : 0.7,
    }));
  } catch (err) {
    console.warn(`[sitemap/question-papers] entries omitted: ${(err as Error).message}`);
    return [];
  }
}

/** The Learn tab (migration 0192): the hub, courses, chapters and one URL per published lesson.
 *  WARNED, not failed, so a missing table cannot drop the rest of the sitemap. */
async function learnEntries(buildDate: Date): Promise<MetadataRoute.Sitemap> {
  try {
    return learnSitemapPaths(await getAllOutlines()).map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: buildDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  } catch (err) {
    console.warn(`[sitemap/learn] entries omitted: ${(err as Error).message}`);
    return [];
  }
}

/** Published public quizzes (DB). Guarded so a missing-env build still produces
 *  the static sitemap rather than failing. */
/** /current-affairs: the index, each exam's page and each month, in both languages (migration 0399). */
async function currentAffairsEntries(buildDate: Date): Promise<MetadataRoute.Sitemap> {
  try {
    const { data, error } = await createSupabaseAnonClient().from("current_affairs_months").select("month, updated_on").order("month", { ascending: false }).limit(240);
    if (error) throw new Error(error.message);
    const rows = data ?? [];
    if (!rows.length) return [];
    const newest = parseIsoDate(rows.map((r) => r.updated_on as string).sort().at(-1) ?? null, buildDate);
    const both = (path: string, lastModified: Date, priority: number) =>
      [path, `${path}/mr`].map((p) => ({ url: `${SITE_URL}${p}`, lastModified, changeFrequency: "weekly" as const, priority }));
    return [
      { url: `${SITE_URL}/current-affairs`, lastModified: newest, changeFrequency: "weekly" as const, priority: 0.8 },
      ...CA_EXAMS.flatMap((e) => both(`/current-affairs/${e.key}`, newest, 0.8)),
      ...rows.flatMap((r) => both(`/current-affairs/${monthSlug(r.month as string)}`, parseIsoDate(r.updated_on as string, buildDate), 0.7)),
    ];
  } catch (err) {
    console.warn(`[sitemap/current-affairs] entries omitted: ${(err as Error).message}`);
    return [];
  }
}

async function publicQuizEntries(buildDate: Date): Promise<MetadataRoute.Sitemap> {
  try {
    const db = createSupabaseAdminClient();
    const { data } = await db
      .from("quizzes")
      .select("public_slug, updated_at")
      .not("public_slug", "is", null)
      .limit(1000);
    return (data ?? []).map((q) => ({
      url: `${SITE_URL}/quiz/${q.public_slug}`,
      lastModified: q.updated_at ? new Date(q.updated_at as string) : buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));
  } catch {
    return [];
  }
}

/**
 * The /mock surface: the exam picker, the per-exam catalogues and the per-type
 * listings. NOT the individual mock pages.
 *
 * The 192 leaf URLs came out on 2026-09-17. Measured against production,
 * /mock/<slug> renders 98 words of body text, and across all 192 the only
 * things that differ are the paper name and four numbers - the prose and the
 * whole Instructions block are byte-identical, because the questions sit behind
 * sign-in. Advertising 192 near-duplicate thin pages spends a measured ~4 HTML
 * fetches/day on pages that cannot rank. They stay reachable through
 * /mock/exam/<exam>/<type>; they are simply no longer advertised.
 *
 * Each PAST PAPER's reading page, /mock/<slug>/paper (2026-10-15), IS listed:
 * it prints every question, so it carries the content the start page lacks.
 *
 * The rows are still READ, because they are what dates the hubs - see
 * buildMockSitemapEntries, which is where that rule is pinned by tests. The
 * query is unfiltered, so a newly built exam enters the sitemap with no change
 * here. Guarded like publicQuizEntries so a missing-env build still emits a
 * sitemap.
 */
async function mockEntries(buildDate: Date): Promise<MetadataRoute.Sitemap> {
  try {
    const db = createSupabaseAdminClient();
    // Paged: 1,027 published on 2026-10-23, past the 1000 a single read returns.
    const data = await readAllPages<Record<string, unknown>>((from, to) =>
      db
        .from("mock_tests")
        .select("slug, updated_at, source, scope, exam:exams(name)")
        .eq("status", "published")
        .order("id", { ascending: true })
        .range(from, to)
    );

    const rows: MockSitemapRow[] = data.map((m) => {
      const exam = (Array.isArray(m.exam) ? m.exam[0] : m.exam) as { name: string } | null;
      return {
        slug: m.slug as string,
        updatedAt: (m.updated_at as string | null) ?? null,
        source: (m.source as MockSource | null) ?? null,
        scope: (m.scope as MockScope | null) ?? null,
        examName: exam?.name ?? null,
      };
    });

    return buildMockSitemapEntries(rows, getMockExams(EXAM_REGISTRY)).map((e) => ({
      url: `${SITE_URL}${e.path}`,
      lastModified: parseIsoDate(e.iso, buildDate),
      changeFrequency: e.changeFrequency,
      priority: e.priority,
    }));
  } catch {
    return [];
  }
}

/**
 * The /board tree — index, one hub per board exam, and every chapter leaf.
 *
 * ADDED 2026-09-18, having never been here: this file did not contain the
 * string "board" at all, so ~291 live, indexable, internally-linked pages were
 * never advertised for crawl. See src/lib/board/sitemapEntries.ts for why the
 * leaves belong in (4,969 words of public content each) where the /mock leaves
 * were removed the day before (98 words behind sign-in).
 *
 * Chapters come from listBoardChapters — the SAME loader the /board exam hub
 * renders from — so the sitemap cannot advertise a chapter the site does not
 * link, nor miss one it does. Dates come from get_chapter_last_added (migration
 * 0073) with p_kind='practice', because board textbook rows are the practice
 * kind; board PYQs carry no section_* fields and are not part of this surface.
 *
 * Guarded like mockEntries so a missing-env build still emits a sitemap, but a
 * failure is WARNED rather than swallowed — a silent catch here would drop 291
 * URLs and look exactly like success, which is how the /questions last-added
 * timeout went unnoticed for weeks (see src/lib/questions/landing.ts).
 */
async function boardEntries(buildDate: Date): Promise<MetadataRoute.Sitemap> {
  try {
    const db = createSupabaseAdminClient();
    const chapters: BoardSitemapChapter[] = [];

    for (const exam of BOARD_EXAMS) {
      const subjects = await listBoardChapters(db, exam.examName);

      for (const s of subjects) {
        const { data: lastAdded, error } = await db.rpc("get_chapter_last_added", {
          p_subject_id: s.subjectId,
          p_kind: "practice",
        });
        if (error) {
          console.warn(
            `[sitemap/board] last-added lookup failed for ${exam.slug}/${s.subjectName}: ${error.message}`
          );
        }
        const dateOf = new Map(
          ((lastAdded ?? []) as { chapter_id: string; last_added: string }[]).map((r) => [
            r.chapter_id,
            r.last_added,
          ])
        );

        for (const c of s.chapters) {
          chapters.push({
            examSlug: exam.slug,
            subjectRoute: c.subjectRoute,
            chapterSlug: c.chapterSlug,
            iso: dateOf.get(c.chapterId) ?? null,
          });
        }
      }
    }

    // State boards (2026-12-07): every hub, and only the chapter pages that are
    // their own original and big enough to index (an NCERT chapter's page names
    // the textbook board's page as canonical, so it stays out).
    for (const exam of STATE_BOARD_EXAMS) {
      const { hub, pyqSubjects } = await loadStateBoardHub(db, exam);
      const dateOf = new Map<string, string>();
      for (const s of pyqSubjects) {
        const { data: lastAdded, error } = await db.rpc("get_chapter_last_added", { p_subject_id: s.subjectId, p_kind: "pyq" });
        if (error) console.warn(`[sitemap/board] last-added lookup failed for ${exam.slug}/${s.subjectName}: ${error.message}`);
        for (const r of (lastAdded ?? []) as { chapter_id: string; last_added: string }[]) dateOf.set(r.chapter_id, r.last_added);
      }
      for (const c of stateBoardSitemapChapters(hub)) {
        chapters.push({
          examSlug: exam.slug,
          subjectRoute: c.subjectRoute,
          chapterSlug: c.chapterSlug,
          iso: (c.stateChapterId && dateOf.get(c.stateChapterId)) || null,
        });
      }
    }

    return buildBoardSitemapEntries(
      chapters,
      [...BOARD_EXAMS, ...STATE_BOARD_EXAMS].map((e) => e.slug)
    ).map((e) => ({
      url: `${SITE_URL}${e.path}`,
      lastModified: parseIsoDate(e.iso, buildDate),
      changeFrequency: e.changeFrequency,
      priority: e.priority,
    }));
  } catch (err) {
    console.warn(`[sitemap/board] board entries omitted: ${(err as Error).message}`);
    return [];
  }
}

/**
 * Every public URL on BOTH hosts, as www URLs. Moved here from src/app/sitemap.ts
 * on 2026-10-30 so one list feeds two sitemaps: www's (src/app/sitemap.ts) keeps
 * PYQ Vault's pages, intl.pyqvault.com's (src/app/intl/sitemap.xml) keeps the
 * international ones (lib/sites/intl `isIntlUrl`). So the exam loops below read
 * the FULL registry, never a www-only list.
 */
export async function allSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  const buildDate = new Date();
  // Notes chapters' dates come from the database since 2026-12-26 (migration 0380); null = the read
  // failed, and the notes pages then carry no lastmod rather than the build date.
  const notesDates = await readNotesContentDates();

  const guideEntries: MetadataRoute.Sitemap = [
    // /guide WAS deliberately absent while it was a bare redirect to
    // /guide/nda — listing a redirecting URL asks Google to index something
    // that does not exist, and it was one of the 3 "Page with redirect"
    // entries in the 2026-08-09 coverage report. It became a real exam picker
    // on 2026-08-22 (NDA + MHT-CET), so it is a genuine page again and belongs
    // here. Highest priority of the guide tree: it is the tree's front door.
    {
      url: `${SITE_URL}/guide`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guide/nda`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...ROUTES.map((r) => ({
      url: r.slug
        ? `${SITE_URL}/guide/nda-maths/${r.slug}`
        : `${SITE_URL}/guide/nda-maths`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...DETAIL_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/nda-maths/principles/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...ENGLISH_ROUTES.map((r) => ({
      url: r.slug
        ? `${SITE_URL}/guide/nda-english/${r.slug}`
        : `${SITE_URL}/guide/nda-english`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/nda-english/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...PHYSICS_ROUTES.map((r) => ({
      url: r.slug
        ? `${SITE_URL}/guide/nda-physics/${r.slug}`
        : `${SITE_URL}/guide/nda-physics`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...PHYSICS_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/nda-physics/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...CHEMISTRY_ROUTES.map((r) => ({
      url: r.slug
        ? `${SITE_URL}/guide/nda-chemistry/${r.slug}`
        : `${SITE_URL}/guide/nda-chemistry`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...CHEMISTRY_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/nda-chemistry/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...BIOLOGY_ROUTES.map((r) => ({
      url: r.slug
        ? `${SITE_URL}/guide/nda-biology/${r.slug}`
        : `${SITE_URL}/guide/nda-biology`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...BIOLOGY_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/nda-biology/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...GEOGRAPHY_ROUTES.map((r) => ({
      url: r.slug
        ? `${SITE_URL}/guide/nda-geography/${r.slug}`
        : `${SITE_URL}/guide/nda-geography`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...GEOGRAPHY_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/nda-geography/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...HISTORY_ROUTES.map((r) => ({
      url: r.slug
        ? `${SITE_URL}/guide/nda-history/${r.slug}`
        : `${SITE_URL}/guide/nda-history`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...HISTORY_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/nda-history/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...POLITY_ROUTES.map((r) => ({
      url: r.slug
        ? `${SITE_URL}/guide/nda-polity/${r.slug}`
        : `${SITE_URL}/guide/nda-polity`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    {
      url: `${SITE_URL}/guide/mht-cet`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...CET_MATHS_ROUTES.map((r) => ({
      url: r.slug
        ? `${SITE_URL}/guide/mht-cet-maths/${r.slug}`
        : `${SITE_URL}/guide/mht-cet-maths`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...CET_MATHS_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/mht-cet-maths/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...CET_PHYSICS_ROUTES.map((r) => ({
      url: r.slug
        ? `${SITE_URL}/guide/mht-cet-physics/${r.slug}`
        : `${SITE_URL}/guide/mht-cet-physics`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...CET_PHYSICS_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/mht-cet-physics/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...CET_CHEMISTRY_ROUTES.map((r) => ({
      url: r.slug
        ? `${SITE_URL}/guide/mht-cet-chemistry/${r.slug}`
        : `${SITE_URL}/guide/mht-cet-chemistry`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...CET_CHEMISTRY_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/mht-cet-chemistry/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    // CDS — the exam hub, then the Maths guide (Template C).
    {
      url: `${SITE_URL}/guide/cds`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...CDS_MATHS_ROUTES.map((r) => ({
      url: r.slug ? `${SITE_URL}/guide/cds-maths/${r.slug}` : `${SITE_URL}/guide/cds-maths`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...CDS_MATHS_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/cds-maths/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    // JEE Mains — the exam hub, then the Maths guide (Template C).
    {
      url: `${SITE_URL}/guide/jee-mains`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    ...JEE_MATHS_ROUTES.map((r) => ({
      url: r.slug ? `${SITE_URL}/guide/jee-mains-maths/${r.slug}` : `${SITE_URL}/guide/jee-mains-maths`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...JEE_MATHS_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/jee-mains-maths/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    // JEE Mains Chemistry guide (Template C, strands by kind of work).
    ...JEE_CHEM_ROUTES.map((r) => ({
      url: r.slug ? `${SITE_URL}/guide/jee-mains-chemistry/${r.slug}` : `${SITE_URL}/guide/jee-mains-chemistry`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...JEE_CHEM_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/jee-mains-chemistry/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    // JEE Mains Physics guide (Template C, tiers on recent weight, as JEE Maths).
    ...JEE_PHYS_ROUTES.map((r) => ({
      url: r.slug ? `${SITE_URL}/guide/jee-mains-physics/${r.slug}` : `${SITE_URL}/guide/jee-mains-physics`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: r.slug === "" ? 0.9 : 0.8,
    })),
    ...JEE_PHYS_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/jee-mains-physics/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...POLITY_PLAYBOOK_SLUGS.map((slug) => ({
      url: `${SITE_URL}/guide/nda-polity/playbooks/${slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    // NDA Economics — single-page landing, no sub-routes.
    {
      url: `${SITE_URL}/guide/nda-economics`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    // NDA Current Affairs — single-page Template D (theme-prep checklist).
    // Priority 0.6 — thinner than Economics's 0.7 to flag the unusual template
    // shape for crawlers (content is shape-calibration, not memorise-this).
    {
      url: `${SITE_URL}/guide/nda-current-affairs`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];

  // Index + hub pages (/notes, /notes/<exam>, /notes/<subject>) have no chapter
  // row of their own, so they have no date in notesDates. For them
  // "last modified" honestly means "when did anything I list last change" — the
  // newest of their children. Computed here and merged into the lookup so the
  // single withContentDates() pass below covers every notes URL uniformly.
  const notesDatesByRoute = Object.entries(notesDates ?? {});
  const newestUnder = (prefix: string): string | null => {
    const under = notesDatesByRoute
      .filter(([k]) => k === prefix || k.startsWith(`${prefix}/`))
      .map(([, v]) => v);
    if (under.length === 0) return null;
    // newestOf parses, so mixed UTC-offset strings compare correctly — a plain
    // lexical max would silently mis-order "…+05:30" against "…Z".
    return newestOf(under, new Date(0)).toISOString();
  };

  const aggregateDates: Record<string, string> = {};
  const allNotes = newestUnder("/notes");
  if (allNotes) aggregateDates["/notes"] = allNotes;
  for (const g of getNotesExamGroups(EXAM_REGISTRY)) {
    const perExam = newestOf(
      g.subjects.map((s) => newestUnder(`/notes/${s.subjectRoute}`)),
      new Date(0)
    );
    if (perExam.getTime() > 0) {
      aggregateDates[`/notes/${g.slug}`] = perExam.toISOString();
    }
  }
  for (const c of NOTES_CHAPTERS) {
    const perSubject = newestUnder(`/notes/${c.subjectRoute}`);
    if (perSubject) aggregateDates[`/notes/${c.subjectRoute}`] = perSubject;
  }
  const contentDates = { ...CONTENT_DATES, ...(notesDates ?? {}), ...aggregateDates };

  // Notes routes derive from NOTES_CHAPTERS. Adding a chapter to that
  // registry automatically adds: the cross-exam index, each per-exam hub,
  // the subject-route landing (once per distinct subjectRoute), the chapter
  // landing, and one entry per slug.
  const notesEntries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/notes`, lastModified: buildDate, changeFrequency: "weekly", priority: 0.7 },
  ];
  for (const g of getNotesExamGroups(EXAM_REGISTRY)) {
    notesEntries.push({
      url: `${SITE_URL}/notes/${g.slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }
  const subjectRoutesSeen = new Set<string>();
  for (const c of NOTES_CHAPTERS) {
    if (!subjectRoutesSeen.has(c.subjectRoute)) {
      subjectRoutesSeen.add(c.subjectRoute);
      notesEntries.push({
        url: `${SITE_URL}/notes/${c.subjectRoute}`,
        lastModified: buildDate,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
    notesEntries.push({
      url: `${SITE_URL}/notes/${c.subjectRoute}/${c.chapterSlug}`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.8,
    });
    for (const slug of c.slugs) {
      notesEntries.push({
        url: `${SITE_URL}/notes/${c.subjectRoute}/${c.chapterSlug}/${slug}`,
        lastModified: buildDate,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
    // The same pages in the chapter's second language, each at its own address.
    const alt = notesAltLangOf(c.subjectRoute, c.chapterSlug);
    if (alt) {
      const base = `/notes/${c.subjectRoute}/${c.chapterSlug}`;
      for (const path of [base, ...c.slugs.map((slug) => `${base}/${slug}`)]) {
        notesEntries.push({
          url: `${SITE_URL}${notesLangPath(path, alt)}`,
          lastModified: buildDate,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    }
  }

  // One home per exam with public content: /nda (hand-built) plus the
  // data-driven /exams/<slug> pages (2026-09-29). Derived from the registry so
  // a new exam's home is advertised the day its entry lands.
  const examHomeEntries: MetadataRoute.Sitemap = EXAM_REGISTRY.filter(
    (e) => !e.noPublicContent
  ).map((e) => ({
    url: `${SITE_URL}${examHomeHref(e.slug)}`,
    lastModified: buildDate,
    changeFrequency: "weekly",
    priority: e.slug === "nda" ? 0.95 : 0.85,
  }));

  // The trends pages, listed as dated reports (src/lib/guide/trendsReports.ts).
  const reportsIndexEntry: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/guide/reports`,
      lastModified: newestOf(
        TRENDS_REPORTS.map((r) => reportUpdatedIso(r.route)),
        buildDate
      ),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const quizEntries = await publicQuizEntries(buildDate);
  const currentAffairsUrlEntries = await currentAffairsEntries(buildDate);
  const mockUrlEntries = await mockEntries(buildDate);
  const boardUrlEntries = await boardEntries(buildDate);
  const homeworkUrlEntries = await homeworkEntries(buildDate);
  const questionPaperUrlEntries = await questionPaperEntries(buildDate);
  const learnUrlEntries = await learnEntries(buildDate);

  // Per-chapter question landing pages — the cacheable, indexable face of the
  // bank. Until these existed the sitemap offered Google exactly ONE URL
  // (/browse) for ~24k questions, all of them hidden behind UUID query strings.
  // Guarded like publicQuizEntries so a missing-env build still emits a sitemap.
  let landingEntries: MetadataRoute.Sitemap = [];
  try {
    const landings = await listChapterLandings();
    landingEntries = [
      {
        url: `${SITE_URL}/questions`,
        lastModified: buildDate,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      },
      // The real signal: each chapter page's date is the newest PUBLIC question
      // ingested into that chapter (migration 0072). An ingest now moves exactly
      // the pages it touched, instead of every URL on the site.
      // Each exam's PYQs page (/questions/<exam>, 2026-12-04), dated by its
      // newest chapter, so an ingest moves the exam page with its chapters.
      ...[...newestByExam(landings)].map(([examSlug, lastAdded]) => ({
        url: `${SITE_URL}${pyqsExamHref(examSlug)}`,
        lastModified: parseIsoDate(lastAdded, buildDate),
        changeFrequency: "weekly" as const,
        priority: 0.75,
      })),
      ...landings.map((l) => ({
        url: `${SITE_URL}${landingHref(l)}`,
        lastModified: parseIsoDate(l.lastAdded, buildDate),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
    ];
  } catch {
    landingEntries = [];
  }

  /**
   * /blog — the index plus every post.
   *
   * Deliberately NOT routed through `withContentDates`: a post DECLARES its own
   * datePublished/dateModified in the registry, those are validated by
   * tests/blog-registry.test.ts, and they are the same dates the BlogPosting
   * JSON-LD publishes. Deriving a second date from git would let the sitemap and
   * the structured data disagree, and would move a post's date whenever someone
   * fixed a typo in a code comment.
   *
   * Database posts (migration 0263) carry the same two dates as columns. A
   * failed read falls back to the code posts rather than failing the sitemap;
   * Publish clears /sitemap.xml so a new post appears without a deploy.
   */
  let posts: BlogPost[] = listPosts();
  let evergreen: DbPost[] = [];
  try {
    const articles = await getPublishedArticles();
    posts = mergeCatalog(listPosts(), articles);
    evergreen = articles.filter((a) => a.kind === "evergreen" && a.examSlug && a.datePublished);
  } catch (e) {
    console.error("sitemap: articles read failed", e instanceof Error ? e.message : e);
  }
  // Formula axis — the index plus one page per identity. Static, prerendered
  // and text-rich, and the only surface on the site addressed by what a
  // SOLUTION does rather than by taxonomy, so it has no duplicate elsewhere.
  const formulaEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/formula`,
      lastModified: buildDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...FORMULA_CHAPTERS.flatMap((chapter) =>
      topicsByWeight(chapter).map((t) => ({
        url: `${SITE_URL}/formula/${t.slug}`,
        lastModified: buildDate,
        // Membership only moves when a chapter is re-tagged by hand, which is
        // a deliberate, infrequent act — not something to invite a daily crawl.
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }))
    ),
    // Chapter formula pages (2026-10-10) and their exam hubs. A chapter page
    // is the notes chapter's formulas, so it carries that chapter's date.
    ...formulaExamSlugs().map((slug) => ({
      url: `${SITE_URL}/formula/${slug}`,
      lastModified: buildDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...listFormulaChapterPages().map((p) => ({
      url: `${SITE_URL}${formulaChapterHref(p)}`,
      ...(notesDates ? { lastModified: contentDateFor(p.notesHref, contentDates, buildDate) } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const blogEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/blog`,
      // The index changes only when a post lands, so it inherits the newest.
      lastModified: parseIsoDate(posts[0]?.dateModified ?? posts[0]?.datePublished, buildDate),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: parseIsoDate(p.dateModified ?? p.datePublished, buildDate),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // An exam's pattern, syllabus and marks page: a top search for every exam.
    ...evergreen.map((a) => ({
      url: `${SITE_URL}${syllabusHref(a.examSlug)}`,
      lastModified: parseIsoDate(a.dateModified ?? a.datePublished, buildDate),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  return [
    {
      // The homepage — highest-authority URL, now a real landing page (was a
      // bare redirect to /browse until 2026-07-07).
      url: SITE_URL,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      // /browse is uncached (searchParams force it dynamic) and the heaviest
      // query, so we don't invite a daily recrawl. weekly + 0.8 keeps it
      // indexed without driving Supabase egress on every Googlebot pass.
      url: `${SITE_URL}/browse`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...landingEntries,
    ...learnUrlEntries,
    ...examHomeEntries,
    ...reportsIndexEntry,
    ...withContentDates(guideEntries, contentDates, buildDate),
    ...(notesDates ? withContentDates(notesEntries, contentDates, buildDate) : withoutLastModified(notesEntries)),
    ...quizEntries,
    ...currentAffairsUrlEntries,
    ...mockUrlEntries,
    ...boardUrlEntries,
    ...homeworkUrlEntries,
    ...questionPaperUrlEntries,
    ...formulaEntries,
    ...blogEntries,
    {
      // How the product works — the page the welcome email, footer and account
      // menu point at (STUDENT_EDUCATION_SPEC.md). Static and indexable.
      url: `${SITE_URL}/start`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      // Every feature with its moving preview (lib/featurePreview/catalog).
      // Static and indexable; it grows as features ship.
      url: `${SITE_URL}/features`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      // Every entrance exam a Class 12 student can sit, soonest deadline first
      // (lib/entranceExams). Weekly: its "Open now" lines move with the dates.
      url: `${SITE_URL}/entrance-exams-after-12th`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      // The exams a school child can sit, by class (lib/schoolExams). The index
      // and one page per class: parents search "exams for class 5 students".
      url: `${SITE_URL}/school-exams`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...SCHOOL_CLASSES.map((n) => ({
      url: `${SITE_URL}${classHref(n)}`,
      lastModified: buildDate,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      // Named-author / provenance page. Indexed deliberately: it is the page
      // that answers "who is behind this", for readers and for E-E-A-T alike.
      url: `${SITE_URL}/about`,
      lastModified: buildDate,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    // The teacher site's www page (TEACHER_SITE_SPEC.md Phase 4), once the site is live.
    ...teacherLandingSitemap(buildDate),
    {
      // The book store (migration 0172). Each book's own page joins once it is
      // on sale; the store page lists them.
      url: `${SITE_URL}/store`,
      lastModified: buildDate,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      // Students' published results (migration 0149).
      url: `${SITE_URL}/results`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      // How to install PYQ Vault on a phone (2026-11-14).
      url: `${SITE_URL}/app`,
      lastModified: buildDate,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      // Answer-key score calculators (2026-11-16): the list, then one per live exam.
      url: `${SITE_URL}/score-calculator`,
      lastModified: buildDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...LIVE_CALCULATORS.map((c) => ({
      url: `${SITE_URL}/score-calculator/${c.slug}`,
      lastModified: buildDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    // The /play games hub and its games (2026-11-16; a hub since 2026-11-17,
    // seven arcade games since 2026-11-18), open to everyone, signed in or not.
    // Derived from the hub, so a new game is listed without touching this.
    ...["/play", ...PLAY_SUBJECTS.flatMap((s) => s.games.map((g) => g.href))].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: buildDate,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${SITE_URL}/privacy`,
      lastModified: buildDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: buildDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/refunds`,
      lastModified: buildDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: buildDate,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
