import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import { nextSitting } from "@/lib/exam/calendar";
import { loadExamCalendar } from "@/lib/exam/calendarQuery";
import { caExam } from "@/lib/currentAffairs/caExams";
import { caText } from "@/lib/currentAffairs/caText";
import { monthFromSlug, monthLabel, type CaExamKey, type CaLang, type CaMonth } from "@/lib/currentAffairs/month";
import { readingPlan } from "@/lib/currentAffairs/monthPlan";
import { listMonths, loadMonth } from "@/lib/currentAffairs/monthQuery";
import TestRunner, { type TestQuestion } from "./TestRunner";
import { CA_ROOT, caMetadata, examPath, inLang, monthPath } from "./shared";

/** A test is a tool, not a page to land on from Google: its questions repeat the month's facts. */
const NOINDEX = { index: false, follow: true };

export function testMetadata(slug: string, lang: CaLang): Metadata {
  const month = monthFromSlug(slug);
  const name = month ? monthLabel(month, lang) : caExam(slug)?.name;
  if (!name) return {};
  return caMetadata(`${CA_ROOT}/${slug}/test`, lang, `${caText(lang).ca}: ${name} | PYQ Vault`, `${caText(lang).ca}: ${name}`, NOINDEX);
}

function questionsOf(m: CaMonth, lang: CaLang, exam?: CaExamKey): TestQuestion[] {
  const facts = new Map(m.facts.map((f) => [f.id, f]));
  return m.questions.flatMap((q) => {
    const f = facts.get(q.factId);
    if (!f || (lang === "mr" && !q.mr) || (exam && !f.exams.includes(exam))) return [];
    const x = lang === "mr" && q.mr ? q.mr : q;
    return [{ id: `${m.month}/${q.id}`, week: q.week, q: x.q, options: x.options, answer: q.answer, why: x.why }];
  });
}

export default async function TestPage({ slug, lang }: { slug: string; lang: CaLang }) {
  const t = caText(lang);
  const month = monthFromSlug(slug);
  let questions: TestQuestion[];
  let back: { href: string; label: string };
  let testKey: string;
  if (month) {
    const m = await loadMonth(month);
    if (!m) notFound();
    questions = questionsOf(m, lang);
    back = { href: inLang(monthPath(month), lang), label: monthLabel(month, lang) };
    testKey = month;
  } else {
    const e = caExam(slug);
    if (!e) notFound();
    const [rows, calendar] = await Promise.all([listMonths(), loadExamCalendar()]);
    const now = new Date();
    const date = e.examSlugs.flatMap((s) => nextSitting(s, now, calendar)?.date ?? []).sort()[0] ?? null;
    const plan = readingPlan(rows.map((r) => r.month), date);
    const months = await Promise.all((plan.first.length ? plan.first : plan.then).slice(0, 6).map((x) => loadMonth(x)));
    questions = months.flatMap((m) => (m ? questionsOf(m, lang, e.key) : []));
    back = { href: inLang(examPath(e.key), lang), label: t.forExam(e.name) };
    testKey = `mix:${e.key}`;
  }
  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-2xl px-4 pb-24 pt-4 sm:px-6 sm:pt-8" lang={lang} data-notes-lang={lang}>
        <Breadcrumbs items={[{ href: CA_ROOT, label: t.ca }, { href: back.href, label: back.label }]} />
        <h1 className="mb-5 mt-4 text-title font-semibold leading-tight">{back.label}</h1>
        <TestRunner questions={questions} testKey={testKey} back={back} lang={lang} size={30} />
      </main>
      <Footer />
    </>
  );
}
