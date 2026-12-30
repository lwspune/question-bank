import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GuideJsonLd from "@/app/guide/_components/GuideJsonLd";
import GuideShell from "@/app/guide/_components/GuideShell";
import { CA_EXAMS } from "@/lib/currentAffairs/caExams";
import { caText } from "@/lib/currentAffairs/caText";
import { CA_TOPICS, factDay, monthLabel, monthName, type CaFact, type CaLang, type CaMonth } from "@/lib/currentAffairs/month";
import { listMonths, loadMonth } from "@/lib/currentAffairs/monthQuery";
import FactGroups, { type FactGroup, type FactView } from "./FactGroups";
import LangSwitch from "./LangSwitch";
import { CA_ROOT, CaTop, MainAction, caMetadata, caSideNav, inLang, monthPath, tertiary, testPath } from "./shared";

/** A month's facts in the page's language: all of them in English, those with Marathi in Marathi. */
const factsIn = (m: CaMonth, lang: CaLang) => (lang === "mr" ? m.facts.filter((f) => f.mr) : m.facts);

export async function monthMetadata(month: string, lang: CaLang): Promise<Metadata> {
  const m = await loadMonth(month);
  if (!m) return {};
  const label = monthLabel(month, lang);
  const n = factsIn(m, lang).length;
  return lang === "mr"
    ? caMetadata(monthPath(month), lang, `चालू घडामोडी ${label}: MPSC साठी ${n} मुद्दे आणि चाचणी | PYQ Vault`, `${label} च्या चालू घडामोडी मराठीत, MPSC साठी: राष्ट्रीय, महाराष्ट्र, आंतरराष्ट्रीय, पुरस्कार, क्रीडा, विज्ञान. ${n} मुद्दे आणि 30 प्रश्नांची चाचणी.`)
    : caMetadata(monthPath(month), lang, `Current Affairs ${label}: ${n} Facts by Topic + Test | PYQ Vault`, `${label} current affairs for MPSC and other government exams: ${n} short facts by topic (national, international, awards, sports, science and defence), with a 30-question test. Free.`);
}

export default async function MonthPage({ month, lang }: { month: string; lang: CaLang }) {
  const [m, rows] = await Promise.all([loadMonth(month), listMonths()]);
  if (!m) notFound();
  const t = caText(lang);
  const path = monthPath(month);
  const label = monthLabel(month, lang);
  const facts = factsIn(m, lang);
  const running = m.status === "running";
  const view = (f: CaFact, topic: boolean): FactView => ({
    id: f.id,
    title: lang === "mr" && f.mr ? f.mr.title : f.title,
    body: lang === "mr" && f.mr ? f.mr.body : f.body,
    day: factDay(f.date, lang),
    exams: f.exams,
    topic: topic ? t.topic[f.topic] : undefined,
    asked: (f.asked ?? []).map((a) => ({ label: lang === "mr" ? a.mr : a.label, href: a.href })),
  });
  const newestFirst = (a: CaFact, b: CaFact) => b.date.localeCompare(a.date);
  const day = (d: string) => factDay(d, lang);
  const groups: FactGroup[] = running
    ? [...(m.weeks ?? [])].sort((a, b) => b.n - a.n).map((w) => {
        const questions = m.questions.filter((q) => q.week === w.n && (lang === "en" || q.mr)).length;
        return {
          id: `week-${w.n}`,
          title: `${day(w.from)} ${lang === "mr" ? "ते" : "to"} ${day(w.to)}`,
          facts: facts.filter((f) => f.week === w.n).sort(newestFirst).map((f) => view(f, true)),
          quiz: questions ? { href: testPath(path, lang, w.n), label: t.quizOf(questions) } : undefined,
        };
      })
    : CA_TOPICS.map((topic) => ({ id: topic, title: t.topic[topic], facts: facts.filter((f) => f.topic === topic).sort(newestFirst).map((f) => view(f, false)) }));
  const shown = groups.filter((g) => g.facts.length > 0);
  const lastQuiz = shown.find((g) => g.quiz)?.quiz;
  const total = Math.min(30, m.questions.filter((q) => lang === "en" || q.mr).length);
  const at = rows.findIndex((r) => r.month === month);
  const older = rows[at + 1];
  const newer = at > 0 ? rows[at - 1] : undefined;
  const updated = `${day(m.updatedOn)} ${m.updatedOn.slice(0, 4)}`;
  const action = running
    ? lastQuiz && <MainAction href={lastQuiz.href}>{t.weekQuiz}</MainAction>
    : total > 0 && <MainAction href={testPath(path, lang)}>{t.monthTest(monthName(month, lang), total)}</MainAction>;
  return (
    <GuideShell
      guideTitle={t.ca}
      sideNavLabel={t.months}
      sideNav={caSideNav(rows, lang)}
      breadcrumbs={[{ href: "/notes", label: "Notes" }, { href: CA_ROOT, label: t.ca }, { label }]}
      rail={
        <nav aria-label={t.onPage} className="sticky top-24 text-ui">
          <p className="mb-2 font-semibold">{t.onPage}</p>
          <ul>{shown.map((g) => <li key={g.id}><a href={`#${g.id}`} className={tertiary}>{g.title}</a></li>)}</ul>
        </nav>
      }
    >
      <GuideJsonLd type="Article" path={inLang(path, lang)} headline={`${t.ca}: ${label}`} description={`${t.ca} ${label}`} dateModified={m.updatedOn} inLanguage={lang === "mr" ? "mr-IN" : "en-IN"} />
      <div lang={lang} data-notes-lang={lang}>
        <CaTop title={`${t.ca}: ${label}`} line={`${t.facts(facts.length)}. ${running ? t.soFar(updated) : t.byTopic}`}>
          <LangSwitch path={path} lang={lang} />
          {action}
        </CaTop>
        <FactGroups groups={shown} lang={lang} exams={lang === "mr" ? [] : CA_EXAMS.map((e) => ({ key: e.key, name: e.name }))} />
        <section>
          <h2 className="mb-3 text-section font-semibold">{t.nextStep}</h2>
          {action}
          <p className="mt-3 flex flex-wrap gap-x-6">
            {[older, newer].map((r) => r && <Link key={r.month} href={inLang(monthPath(r.month), lang)} prefetch={false} className={tertiary}>{monthLabel(r.month, lang)}</Link>)}
            {CA_EXAMS.map((e) => <Link key={e.key} href={inLang(`${CA_ROOT}/${e.key}`, lang)} prefetch={false} className={tertiary}>{t.forExam(e.name)}</Link>)}
          </p>
        </section>
      </div>
    </GuideShell>
  );
}
