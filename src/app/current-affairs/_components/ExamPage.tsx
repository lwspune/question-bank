import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import GuideJsonLd from "@/app/guide/_components/GuideJsonLd";
import GuideShell from "@/app/guide/_components/GuideShell";
import { nextSitting, type SittingEntry } from "@/lib/exam/calendar";
import { loadExamCalendar } from "@/lib/exam/calendarQuery";
import type { CaExam } from "@/lib/currentAffairs/caExams";
import { caText } from "@/lib/currentAffairs/caText";
import { factDay, monthLabel, type CaLang } from "@/lib/currentAffairs/month";
import { readingPlan } from "@/lib/currentAffairs/monthPlan";
import { listMonths } from "@/lib/currentAffairs/monthQuery";
import { cn } from "@/lib/utils";
import LangSwitch from "./LangSwitch";
import MonthRows from "./MonthRows";
import { CA_ROOT, CaTop, MainAction, caMetadata, caSideNav, examPath, inLang, monthPath, tertiary, testPath } from "./shared";

export function examMetadata(e: CaExam, lang: CaLang): Metadata {
  return lang === "mr"
    ? caMetadata(examPath(e.key), lang, `${e.name} चालू घडामोडी 2026-27: महिन्यानुसार, मराठीत | PYQ Vault`, `${e.name} साठी चालू घडामोडी महिन्यानुसार, मराठीत: पुढच्या परीक्षेसाठी कोणते महिने आधी वाचावेत, दर महिन्याची चाचणी आणि ${e.past.total} मागील प्रश्न.`)
    : caMetadata(examPath(e.key), lang, `${e.name} Current Affairs 2026-27: Month by Month, with Tests | PYQ Vault`, `Current affairs for ${e.name}, month by month, in English and Marathi: which months to read first for the next exam, a test for every month, and ${e.past.total} past questions.`);
}

/** The nearest sitting of any exam the page serves. */
function nearest(e: CaExam, calendar: SittingEntry[], now: Date): SittingEntry | null {
  return e.examSlugs.flatMap((s) => nextSitting(s, now, calendar) ?? []).sort((a, b) => a.date.localeCompare(b.date))[0] ?? null;
}

export default async function ExamPage({ exam: e, lang }: { exam: CaExam; lang: CaLang }) {
  const [rows, calendar] = await Promise.all([listMonths(), loadExamCalendar()]);
  const t = caText(lang);
  const path = examPath(e.key);
  const sitting = nearest(e, calendar, new Date());
  const mine = rows.filter((r) => (r.summary.byExam[e.key]?.facts ?? 0) > 0);
  const plan = readingPlan(mine.map((r) => r.month), sitting?.date ?? null);
  const pick = (months: string[]) => mine.filter((r) => months.includes(r.month));
  const useful = [...plan.first, ...plan.then].sort();
  const top = plan.first[0] ?? plan.then[0];
  const row = "flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring";
  const h2 = "mb-3 text-section font-semibold";
  return (
    <GuideShell wide guideTitle={t.ca} sideNavLabel={t.months} sideNav={caSideNav(rows, lang)} breadcrumbs={[{ href: "/notes", label: "Notes" }, { href: CA_ROOT, label: t.ca }, { label: e.name }]}>
      <GuideJsonLd type="CollectionPage" path={inLang(path, lang)} headline={t.forExam(e.name)} description={e.weight[lang]} inLanguage={lang === "mr" ? "mr-IN" : "en-IN"} />
      <div lang={lang} data-notes-lang={lang}>
        <CaTop title={t.forExam(e.name)} line={e.weight[lang]}>
          <LangSwitch path={path} lang={lang} />
          {top && <MainAction href={inLang(monthPath(top), lang)}>{t.read(monthLabel(top, lang))}</MainAction>}
          {sitting && useful.length > 0 && (
            <p className="w-full rounded-card border border-amber-300 bg-amber-50 px-4 py-3 text-ui text-amber-950 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
              <strong className="font-semibold">{sitting.label}: {factDay(sitting.date, lang)} {sitting.date.slice(0, 4)}.</strong>{" "}
              {useful.length > 1 && t.readRange(monthLabel(useful[0], lang), monthLabel(useful[useful.length - 1], lang))}
            </p>
          )}
        </CaTop>
        {mine.length === 0 && <p className="mb-8 text-body text-muted-foreground">{t.soon}</p>}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-8">
            {plan.first.length > 0 && <section><h2 className={h2}>{t.readFirst}</h2><MonthRows rows={pick(plan.first)} lang={lang} exam={e.key} /></section>}
            {plan.then.length > 0 && <section><h2 className={h2}>{t.then}</h2><MonthRows rows={pick(plan.then)} lang={lang} exam={e.key} /></section>}
            {plan.older.length > 0 && (
              <details className="group">
                <summary className={cn(tertiary, "cursor-pointer list-none gap-1")}>{t.older}<ChevronDown className="h-4 w-4 group-open:rotate-180" aria-hidden /></summary>
                <MonthRows rows={pick(plan.older)} lang={lang} exam={e.key} />
              </details>
            )}
          </div>
          <div className="space-y-8">
            <section>
              <h2 className={h2}>{t.gapsTitle(e.name)}</h2>
              <div className="rounded-card border bg-card p-4">
                <ul className="space-y-2.5">
                  {e.gaps.map((g) => (
                    <li key={g.label.en} className="grid grid-cols-[7.5rem_1fr_2.75rem] items-center gap-2.5 text-ui">
                      <span>{g.label[lang]}</span>
                      <span aria-hidden className={cn("h-3.5 rounded-sm", g.main ? "bg-foreground" : "bg-muted-foreground/40")} style={{ width: `${(g.share / Math.max(...e.gaps.map((x) => x.share))) * 100}%` }} />
                      <span className="text-right tabular-nums">{g.share}%</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-caption text-muted-foreground">{e.gapsNote[lang]}</p>
              </div>
            </section>
            <section>
              <h2 className={h2}>{t.pastTitle}</h2>
              <ul className="divide-y rounded-card border bg-card">
                {e.past.topics.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} prefetch={false} className={row}>
                      <span><span className="block text-body font-semibold">{p.label[lang]}</span><span className="block text-caption text-muted-foreground">{t.questions(p.count)}</span></span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
        <section className="mt-8">
          <h2 className={h2}>{t.nextStep}</h2>
          {mine.length > 0 && <MainAction href={testPath(path, lang)}>{t.mixed}</MainAction>}
          <p className="mt-3"><Link href={e.notes.href} prefetch={false} className={tertiary}>{e.notes.label[lang]}</Link></p>
        </section>
      </div>
    </GuideShell>
  );
}
