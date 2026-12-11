/**
 * /entrance-exams-after-12th: every entrance exam a Class 12 student can sit,
 * soonest registration deadline first (owner, 2026-12-11). The list is
 * hand-checked data (lib/entranceExams/catalog.ts); each exam links to its
 * pattern and syllabus page once that article is published, to its past papers
 * when the bank carries it, and always to its body's own site.
 *
 * Static, re-read once a day so "Open now" and the day counts move on their
 * own. It reads nothing about the visitor.
 */
import type { Metadata } from "next";
import { Info } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import { ENTRANCE_EXAMS } from "@/lib/entranceExams/catalog";
import { ENTRANCE_EXAMS_PATH, dateWords, groupByDeadline, todayIst } from "@/lib/entranceExams/select";
import { getPublishedArticles } from "@/lib/blog/articles";
import { syllabusHref } from "@/lib/blog/paths";
import { examHomeHref } from "@/lib/exam/examHome";
import EntranceExamCard from "./_components/EntranceExamCard";

export const revalidate = 86400;

const PAGE_TITLE = "Entrance exams after Class 12: registration dates for 2027";
const PAGE_DESCRIPTION =
  "Every entrance exam a Class 12 student can sit, soonest deadline first: JEE Main, NEET, MHT-CET, NDA, " +
  "BITSAT, CUET, VITEEE and more, with the registration window, exam date and official site.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: ENTRANCE_EXAMS_PATH },
  openGraph: { title: PAGE_TITLE, description: PAGE_DESCRIPTION, type: "website", url: ENTRANCE_EXAMS_PATH },
};

async function publishedSyllabusExams(): Promise<Set<string>> {
  try {
    const articles = await getPublishedArticles();
    return new Set(articles.filter((a) => a.kind === "evergreen" && a.examSlug).map((a) => a.examSlug as string));
  } catch (e) {
    // The list stands on its own; the syllabus links come back on the next render.
    console.error("entrance exams page: articles read failed", e instanceof Error ? e.message : e);
    return new Set();
  }
}

export default async function EntranceExamsAfter12thPage() {
  const today = todayIst();
  const groups = groupByDeadline(ENTRANCE_EXAMS, today);
  const withSyllabus = await publishedSyllabusExams();
  const checkedOn = ENTRANCE_EXAMS.map((e) => e.checkedOn).sort()[0];

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Entrance exams after Class 12</h1>
        <p className="mt-3 max-w-2xl font-serif text-base leading-relaxed text-muted-foreground">
          Every entrance exam you can sit after Class 12, for engineering, medicine, science, design,
          management, law and defence. The exam whose form closes soonest is at the top, so you can see
          what to apply for next.
        </p>

        <nav aria-label="Jump to a month" className="mt-6 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.key}
              href={`#${g.key}`}
              className="rounded-full border bg-card px-3 py-1 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {g.key === "open" ? "Open now" : g.key === "closed" ? "Closed" : g.key === "no-dates" ? "No dates yet" : g.title.replace("Registration closes in ", "Closes ")}
              <span className="ml-1 text-muted-foreground">({g.exams.length})</span>
            </a>
          ))}
        </nav>

        {groups.map((g) => (
          <section key={g.key} id={g.key} className="mt-10 scroll-mt-20" aria-labelledby={`h-${g.key}`}>
            <h2 id={`h-${g.key}`} className="text-lg font-semibold tracking-tight sm:text-xl">
              {g.title}
            </h2>
            <div className="mt-4 space-y-4">
              {g.exams.map((e) => (
                <EntranceExamCard
                  key={e.id}
                  exam={e}
                  today={today}
                  syllabusHref={withSyllabus.has(e.examKey) ? syllabusHref(e.examKey) : null}
                  papersHref={e.registrySlug ? examHomeHref(e.registrySlug) : null}
                />
              ))}
            </div>
          </section>
        ))}

        <aside className="mt-10 rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed text-muted-foreground">
          <p className="flex gap-2">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>
              Dates checked on {dateWords(checkedOn)}. Where this year&rsquo;s dates are not out, you see
              last year&rsquo;s window marked &ldquo;Expected&rdquo;, using the earliest likely deadline.
              Always confirm on the official site before you apply.
            </span>
          </p>
        </aside>
      </main>
      <Footer />
    </>
  );
}
