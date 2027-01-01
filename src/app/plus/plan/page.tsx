import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { CHOICES, OUTLINED } from "@/app/study/styles";
import VLine from "@/app/study/VLine";
import { getSessionUser } from "@/lib/auth";
import { getExamByName } from "@/lib/exam/examContext";
import { outGroups } from "@/lib/plus/choice";
import { nameOf } from "@/lib/plus/names";
import { REVISE_DAYS, planLines, planTo } from "@/lib/plus/plan";
import { loadLastLessons, loadMember } from "@/lib/plus/query";
import { examOnFor, getBelief } from "@/lib/plus/service";
import { ASKED_LINE, PLAN_PATH, PLUS_PATH, marksLine } from "@/lib/plus/words";
import { isIntlHost } from "@/lib/sites/intl";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import Frame from "../Frame";
import { DaysPart, PlanRow, PutBack } from "../parts";

/** `/plus/plan` (0405, lib/plus/plan): the student's weeks up to the exam, worked out from today. Members only, never cached. */
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Your plan · V+", robots: { index: false } };

const LESSONS = 400;
const day = (iso: string, o: Intl.DateTimeFormatOptions = { day: "numeric", month: "long" }) => new Intl.DateTimeFormat("en-GB", { ...o, timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
const LIST = "mt-3 divide-y rounded-2xl border bg-card px-4";
const H2 = "text-base font-semibold";

export default async function PlusPlanPage() {
  const user = await getSessionUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(PLAN_PATH)}`);
  if (isIntlHost((await headers()).get("host"))) redirect("/me");
  const admin = createSupabaseAdminClient();
  const member = await loadMember(admin, user.id);
  if (!member) notFound();
  if (member.days === null) redirect(PLUS_PATH);
  const now = new Date();
  const [rows, examOn, lessons] = await Promise.all([getBelief(member, now), examOnFor(member, now), loadLastLessons(admin, user.id, LESSONS)]);
  const plan = planTo({ cards: rows.map((r) => r.card), now, examOn, days: member.days, finished: lessons.map((l) => l.finishedAt!) });
  const byCard = new Map(rows.map((r) => [r.card, r]));
  const named = (list: readonly (typeof rows)[number][]) => Promise.all(list.map(async (row) => ({ row, name: await nameOf(row) })));
  const out = outGroups(rows);
  // Asked for, and more of them than this week has lessons.
  const waiting = rows.filter((r) => r.card.choice === "in" && !plan.thisWeek.includes(r.card)).sort((a, b) => Date.parse(a.card.choiceAt!) - Date.parse(b.card.choiceAt!));
  const [week, asked, gone] = await Promise.all([named(plan.thisWeek.map((c) => byCard.get(c)!)), named(waiting), named(out.ideas)]);
  const ideaRow = ({ row, name }: (typeof week)[number]) => (
    <PlanRow key={row.idea} what={{ idea: row.idea }} name={name} says={`Take it out? ${marksLine(row.card.marks)}`}>
      <p className="font-medium">{name}</p>
      <p className="text-muted-foreground">
        {row.chapter}. {row.card.choice === "in" ? ASKED_LINE : row.reading.why}
      </p>
    </PlanRow>
  );

  /** The chapters after this week, in the order they are first met. */
  const chapters = new Map<string, { chapter: string; subject: string; ideas: number }>();
  const chapterSays = (id: string) => {
    const all = rows.filter((r) => r.chapterId === id && r.card.choice !== "out");
    return `Take the whole chapter out, all ${all.length} ideas? ${marksLine(all.reduce((n, r) => n + r.card.marks, 0))}`;
  };
  for (const c of plan.later.flat()) {
    const r = byCard.get(c)!;
    if (waiting.includes(r)) continue;
    const at = chapters.get(r.chapterId) ?? { chapter: r.chapter, subject: r.subject, ideas: 0 };
    at.ideas += 1;
    chapters.set(r.chapterId, at);
  }
  const mocks = getExamByName(member.exam);
  const reviseFrom = examOn && !plan.revise && plan.daysLeft !== null ? new Date(Date.parse(`${examOn}T00:00:00Z`) - REVISE_DAYS * 86_400_000).toISOString().slice(0, 10) : null;

  return (
    <Frame place="Your plan" at="plan" back={PLUS_PATH}>
      <VLine>
        <h1 className="text-lg font-semibold">{examOn && plan.daysLeft !== null ? `${member.exam} starts on ${day(examOn)}` : "This week"}</h1>
        {planLines(plan).map((l) => (
          <p key={l}>{l}</p>
        ))}
        {plan.leftOut > 0 && (
          <p>
            There is room for {plan.fits} ideas before revision. I put the ones worth the most marks first and left out {plan.leftOut}, worth the least.
          </p>
        )}
      </VLine>

      <section aria-labelledby="plan-week" className="pt-2">
        <h2 id="plan-week" className={H2}>
          This week
        </h2>
        {week.length > 0 ? (
          <ul className={LIST}>{week.map(ideaRow)}</ul>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">This week is done. Anything more is extra.</p>
        )}
      </section>

      {(chapters.size > 0 || asked.length > 0) && (
        <section aria-labelledby="plan-later" className="pt-2">
          <h2 id="plan-later" className={H2}>
            After that, up to revision
          </h2>
          <ul className={LIST}>
            {asked.map(ideaRow)}
            {[...chapters.entries()].map(([id, c]) => (
              <PlanRow key={id} what={{ chapterId: id }} name={c.chapter} says={chapterSays(id)}>
                <p className="font-medium">{c.chapter}</p>
                <p className="text-muted-foreground">
                  {c.subject}. {c.ideas} {c.ideas === 1 ? "idea" : "ideas"}
                </p>
              </PlanRow>
            ))}
          </ul>
        </section>
      )}

      {(reviseFrom || plan.revise) && (
        <section aria-labelledby="plan-revise" className="pt-2">
          <h2 id="plan-revise" className={H2}>
            {plan.revise ? "Revision" : `From ${day(reviseFrom!)}: revision`}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Nothing new. We go back over what is not firm, and you sit one full mock test a week. I read your mocks too, and take up what they show.</p>
          {plan.revise && mocks && (
            <div className={`mt-3 ${CHOICES}`}>
              <Link href={`/mock/exam/${mocks.slug}`} prefetch={false} className={OUTLINED}>
                Pick a mock test
              </Link>
            </div>
          )}
        </section>
      )}

      {(out.chapters.length > 0 || gone.length > 0) && (
        <section aria-labelledby="plan-out" className="pt-2">
          <h2 id="plan-out" className={H2}>
            You took out
          </h2>
          <ul className={LIST}>
            {out.chapters.map((c) => (
              <li key={c.chapterId} className="flex items-center justify-between gap-3 py-1.5 text-sm">
                <div>
                  <p className="font-medium">{c.chapter}</p>
                  <p className="text-muted-foreground">The whole chapter</p>
                </div>
                <PutBack what={{ chapterId: c.chapterId }} name={c.chapter} />
              </li>
            ))}
            {gone.map(({ row, name }) => (
              <li key={row.idea} className="flex items-center justify-between gap-3 py-1.5 text-sm">
                <div>
                  <p className="font-medium">{name}</p>
                  <p className="text-muted-foreground">{row.chapter}</p>
                </div>
                <PutBack what={{ idea: row.idea }} name={name} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="border-t pt-6" aria-label="Days a week">
        <DaysPart days={member.days} />
        <p className="mt-3 text-sm text-muted-foreground">The plan is made again each day from what you have done. A day missed is not added to the next one.</p>
      </section>
    </Frame>
  );
}
