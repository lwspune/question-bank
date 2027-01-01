import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import IdeaNote from "@/components/basics/IdeaNote";
import MathText from "@/components/chat/MathText";
import { CHOICES, OUTLINED } from "@/app/study/styles";
import VLine from "@/app/study/VLine";
import { getSessionUser } from "@/lib/auth";
import { getIdeaNote } from "@/lib/basics/checkService";
import { serveThese } from "@/lib/drill/service";
import type { IdeaState } from "@/lib/plus/ideas";
import { memoryLines, recallLine } from "@/lib/plus/memory";
import { planLines, planTo, revising } from "@/lib/plus/plan";
import { lessonNow, loadEvents, loadLastLessons, loadMember, loadOpenLesson, loadPast, pausedLesson, resumeLesson, todayOf, type Member, type PlusNow } from "@/lib/plus/query";
import { nameOf } from "@/lib/plus/names";
import { catalogCached, examOnFor, getBelief } from "@/lib/plus/service";
import { CHECKS, lessonEnd, questionStep, type PlusLesson } from "@/lib/plus/session";
import { OFF, talkState } from "@/lib/plus/talk";
import { getTeaching } from "@/lib/plus/teach";
import { tapsOn } from "@/lib/plus/teach/core";
import { ASKED_LINE, PLAN_PATH, PLUS_PATH, STATE_LABEL, marksLine, minutesFor, todayLine } from "@/lib/plus/words";
import { isIntlHost } from "@/lib/sites/intl";
import { loadFreshStepsMany } from "@/lib/steps/service";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import Frame from "./Frame";
import { CheckPart, DaysPart, QuestionPart, StartButton, TaughtPart, TeachPart } from "./parts";

/**
 * `/plus` (0402, lib/plus): V+, a full-screen tutor for its members alone. With
 * a lesson open it is that lesson at the step the stored answers have reached,
 * else what V+ would do today and why. ?done=1: what the last lesson changed.
 *
 * Per student: never cached, never indexed. Not a member = not found.
 */
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "V+", robots: { index: false } };

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
/** Hours the end of a lesson can be opened again. */
const DONE_HOURS = 24;
/** Far more than one student has before an exam. */
const LESSONS = 400;
/** Lessons its memory reads closely. */
const REMEMBERED = 5;

export default async function PlusPage(props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await props.searchParams;
  const user = await getSessionUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(PLUS_PATH)}`);
  if (isIntlHost((await headers()).get("host"))) redirect("/me");
  const admin = createSupabaseAdminClient();
  const now = new Date();
  const [member, current] = await Promise.all([loadMember(admin, user.id), loadOpenLesson(admin, user.id, now).catch(() => null)]);
  if (!member) notFound();
  // One set aside for a lesson they asked for comes back once that one's end has been seen.
  const open = current ?? (sp.done ? null : await resumeLesson(admin, user.id, now));

  if (open) {
    const state = await lessonNow(admin, member, open, now);
    if (state.step.step === "end") redirect(`${PLUS_PATH}?done=1`);
    return lessonView(member, state, now);
  }
  if (sp.done) {
    const [last] = await loadLastLessons(admin, user.id, 1);
    if (last && now.getTime() - Date.parse(last.finishedAt!) < DONE_HOURS * 3_600_000) return endView(member, last);
  }
  return homeView(member, now);
}

/* --------------------------------------------------------------- the lesson */

async function lessonView(member: Member, s: PlusNow, now: Date) {
  const { step, lesson, events } = s;
  const { ideas } = await catalogCached(member.examId);
  const row = (idea: string) => ideas.find((i) => i.idea === idea) ?? { idea, name: null };
  const place = ideas.find((i) => i.chapterId === lesson.chapterId)?.chapter ?? "";

  if (step.step === "check") {
    const first = step.at === 0;
    const talk = await talkState(createSupabaseAdminClient(), member, lesson.id, now);
    return (
      <Frame place={place} at={s.card!.checkId!}>
        <VLine>
          <p>{first ? "First I want to find where it breaks. Up to 3 quick questions." : "Good, that part is there. One step further."}</p>
        </VLine>
        <CheckPart key={s.card!.checkId} check={s.card!} state={talk} />
      </Frame>
    );
  }

  if (step.step === "teach") {
    const missed = lesson.checks.find((c) => c.idea === step.idea && events.some((e) => e.ref === c.checkId && e.correct !== true));
    const [name, note, teaching, hosts, talk] = await Promise.all([
      nameOf(row(step.idea)),
      getIdeaNote(step.idea),
      getTeaching(step.idea),
      missed ? loadFreshStepsMany(createSupabaseAdminClient(), [missed.questionId]) : null,
      talkState(createSupabaseAdminClient(), member, lesson.id, now),
    ]);
    const check = missed ? hosts?.get(missed.questionId)?.set.steps[missed.step]?.check : null;
    if (teaching) {
      return (
        <Frame place={place} at="teach">
          <VLine>
            <h1 className="font-semibold">{name}</h1>
            {check ? (
              <>
                <p>Here is where it broke. I asked you:</p>
                <div className="border-l-2 pl-3 text-sm">
                  <div className="text-muted-foreground">
                    <MathText text={check.question} />
                  </div>
                  <div className="mt-1 font-medium">
                    Answer: <MathText text={check.options[check.right].text} />
                  </div>
                </div>
                <p>Let us build it up, one small step at a time.</p>
              </>
            ) : (
              <p>{lesson.asked ? ASKED_LINE : "This is the one thing in the way."} Let us build it up, one small step at a time.</p>
            )}
          </VLine>
          <TeachPart idea={step.idea} name={name} teaching={teaching} taps={teaching.steps.map((_, i) => tapsOn(events, i))} state={note ? talk : OFF}>
            {note && <IdeaNote note={note} />}
          </TeachPart>
        </Frame>
      );
    }
    // None written for this idea yet: its note.
    return (
      <Frame place={place} at="teach">
        <VLine>
          <p>Found it. This is the one thing in the way, so it is all we read today.</p>
        </VLine>
        <section className="space-y-4 rounded-2xl border bg-card p-4 sm:p-6">
          <h1 className="text-lg font-semibold">{name}</h1>
          {check && (
            <div className="border-l-2 pl-3 text-sm">
              <div className="text-muted-foreground">
                <MathText text={check.question} />
              </div>
              <div className="mt-1 font-medium">
                Answer: <MathText text={check.options[check.right].text} />
              </div>
            </div>
          )}
          {note && <IdeaNote note={note} />}
        </section>
        <TaughtPart state={note ? talk : OFF} step={0} />
      </Frame>
    );
  }

  if (step.step !== "try" && step.step !== "recall") redirect(PLUS_PATH);
  const at = questionStep(step.questionId, events);
  const struck = at.status === "closed" ? [] : at.struck;
  const db = createSupabaseServerClient();
  const [[question], hint, name, talk, then] = await Promise.all([
    serveThese(db, [step.questionId], now),
    struck.length > 0 ? db.from("questions").select("hint").eq("id", step.questionId).maybeSingle() : null,
    step.step === "recall" ? nameOf(row(step.idea)) : null,
    talkState(createSupabaseAdminClient(), member, lesson.id, now),
    step.step === "recall" ? lessonOn(member, step.idea) : null,
  ]);
  const line =
    step.step === "recall"
      ? recallLine(name!, then, now)
      : step.at > 0
        ? "Another one you have not seen before."
        : lesson.gap
          ? "Now use it. This question is new to you."
          : "You know the pieces. So the trouble is in putting them together. This question is new to you.";
  return (
    <Frame place={place} at={step.questionId}>
      <VLine>
        <p>{line}</p>
      </VLine>
      {question ? (
        <QuestionPart
          key={question.id}
          question={question}
          struck={struck}
          how={at.status === "how"}
          hint={(hint?.data as { hint: string | null } | null)?.hint ?? null}
          last="Go on"
          supabaseUrl={SUPABASE_URL}
          talk={talk}
        />
      ) : (
        // Withdrawn between two reads: ask again.
        <a href={PLUS_PATH} className={OUTLINED}>
          Carry on
        </a>
      )}
    </Frame>
  );
}

/** The last lesson they had on an idea. */
async function lessonOn(member: Member, idea: string) {
  const admin = createSupabaseAdminClient();
  const last = (await loadLastLessons(admin, member.userId, LESSONS)).find((l) => (l.gap ?? l.idea) === idea);
  return last ? (await loadPast(admin, [last]))[0] : null;
}

/* ------------------------------------------------------------------ the end */

async function endView(member: Member, lesson: PlusLesson) {
  const admin = createSupabaseAdminClient();
  const [events, { ideas }, kept] = await Promise.all([loadEvents(admin, [lesson.id]), catalogCached(member.examId), pausedLesson(admin, member.userId, new Date())]);
  const r = lessonEnd(lesson, events.get(lesson.id) ?? []);
  const name = (idea: string) => nameOf(ideas.find((i) => i.idea === idea) ?? { idea, name: null });
  const [worked, stayed, slipped] = await Promise.all([name(r.gap ?? lesson.idea), Promise.all(r.stayed.map(name)), Promise.all(r.slipped.map(name))]);
  return (
    <Frame place="Today" at="end">
      <VLine>
        <p className="font-semibold">{r.total > 0 ? `${r.right} of ${r.total} new questions right first time.` : "That is it for this one."}</p>
        <p>We worked on: {worked}.</p>
        {stayed.length > 0 && <p>Still with you from before: {stayed.join(", ")}.</p>}
        {slipped.length > 0 && <p>This one had slipped, so we took it up again: {slipped.join(", ")}.</p>}
        {kept && <p>The lesson we were in is still here, at the step you left it.</p>}
        <p className="text-sm text-muted-foreground">
          Right today does not mean it will be there on exam day. I will ask you a new question on it another day, and only then count it as yours.
        </p>
      </VLine>
      <div className={CHOICES}>
        <StartButton label={kept ? "Back to that lesson" : "One more"} />
        <Link href="/me" prefetch={false} className={OUTLINED}>
          Enough for today
        </Link>
      </div>
    </Frame>
  );
}

/* --------------------------------------------------------------- before one */

const SHOWN: IdeaState[] = ["knows", "fading", "shaky", "guessed", "missing"];

async function homeView(member: Member, now: Date) {
  const admin = createSupabaseAdminClient();
  const [rows, examOn, lessons] = await Promise.all([getBelief(member, now), examOnFor(member, now), loadLastLessons(admin, member.userId, LESSONS)]);
  const { idea, back } = todayOf(rows, now, revising(examOn, now));
  const past = await loadPast(admin, lessons.slice(0, REMEMBERED));
  const plan = member.days === null ? null : planTo({ cards: rows.map((r) => r.card), now, examOn, days: member.days, finished: lessons.map((l) => l.finishedAt!) });
  const rowOf = (i: string) => rows.find((r) => r.idea === i) ?? { idea: i, name: null };
  const taught = [...new Set(lessons.map((l) => l.gap ?? l.idea))];
  const next = (plan?.thisWeek ?? []).filter((c) => c.idea !== idea?.idea).slice(0, 3);
  const wanted = [...new Set([...(idea ? [idea.idea] : []), ...back.map((b) => b.idea), ...past.slice(0, 1).map((p) => p.lesson.gap ?? p.lesson.idea), ...next.map((c) => c.idea)])];
  const names = new Map(await Promise.all(wanted.map(async (i) => [i, await nameOf(rowOf(i))] as const)));
  const name = (i: string) => names.get(i) ?? i;
  const lines = memoryLines({
    past,
    name,
    now,
    back: back.map((b) => b.idea),
    worked: taught.length,
    yours: rows.filter((r) => r.reading.state === "knows" && taught.includes(r.idea)).length,
  });
  const count = (s: IdeaState) => rows.filter((r) => r.reading.state === s).length;
  return (
    <Frame place="Today" at="home">
      {lines.length > 0 && (
        <VLine>
          {lines.map((l) => (
            <div key={l}>
              <MathText text={l} />
            </div>
          ))}
        </VLine>
      )}
      {idea ? (
        <>
          <VLine>
            <p className="text-sm text-muted-foreground">
              {idea.chapter} · {idea.subject}
            </p>
            <h1 className="text-lg font-semibold leading-snug">{name(idea.idea)}</h1>
            <p>
              {idea.card.choice === "in" ? ASKED_LINE : todayLine(idea.reading.state, idea.reading.lastRight)} {marksLine(idea.card.marks)}
            </p>
            {back.length > 0 && <p>First, a quick look at what we did before: {back.map((b) => name(b.idea)).join(", ")}.</p>}
            <p className="text-sm text-muted-foreground">About {minutesFor({ recall: back.length, checks: idea.card.choice === "in" ? 0 : CHECKS })} minutes. You can leave at any point and carry on later.</p>
          </VLine>
          <div className={CHOICES}>
            <StartButton />
          </div>
        </>
      ) : (
        <VLine>
          <p>There is nothing I need to take up with you today. Practise as you like, and I will pick up what you miss.</p>
        </VLine>
      )}

      <section aria-labelledby="plus-plan" className="border-t pt-6">
        <h2 id="plus-plan" className="text-base font-semibold">
          Your plan
        </h2>
        {plan ? (
          <>
            {planLines(plan).map((l) => (
              <p key={l} className="mt-1 text-sm text-muted-foreground">
                {l}
              </p>
            ))}
            {next.length > 0 && (
              <ul className="mt-3 divide-y rounded-2xl border bg-card px-4">
                {next.map((c) => (
                  <li key={c.idea} className="py-3">
                    <p className="text-sm font-medium">{name(c.idea)}</p>
                    <p className="text-sm text-muted-foreground">{rows.find((r) => r.card === c)!.chapter}</p>
                  </li>
                ))}
              </ul>
            )}
            <div className={`mt-3 ${CHOICES}`}>
              <Link href={PLAN_PATH} prefetch={false} className={OUTLINED}>
                See the whole plan
              </Link>
            </div>
          </>
        ) : (
          <div className="mt-2">
            <DaysPart days={null} />
          </div>
        )}
      </section>

      <section aria-labelledby="plus-know" className="border-t pt-6">
        <h2 id="plus-know" className="text-base font-semibold">
          What I think you know
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          I see your exam as {rows.length} ideas. I call one yours only when you get a new question on it right, first time, on a later day.
        </p>
        <dl className="mt-3 divide-y rounded-2xl border bg-card px-4">
          {SHOWN.map((s) => (
            <div key={s} className="flex items-baseline justify-between gap-3 py-2.5 text-sm">
              <dt>{STATE_LABEL[s]}</dt>
              <dd className="font-semibold tabular-nums">{count(s)}</dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-3 py-2.5 text-sm text-muted-foreground">
            <dt>{STATE_LABEL.unseen}</dt>
            <dd className="tabular-nums">{count("unseen")}</dd>
          </div>
        </dl>
      </section>
    </Frame>
  );
}
