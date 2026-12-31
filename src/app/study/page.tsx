import type { Metadata } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import IdeaNote from "@/components/basics/IdeaNote";
import MathText from "@/components/chat/MathText";
import PremiumLimitCard from "@/components/premium/PremiumLimitCard";
import { getSessionUser } from "@/lib/auth";
import { logActivityOnce } from "@/lib/activity/service";
import { paywallEvent } from "@/lib/activity/clientEvents";
import { surfaceViewedEvent } from "@/lib/activity/views";
import { getIdeaNote } from "@/lib/basics/checkService";
import type { Basic } from "@/lib/basics/plan";
import { premiumPassCta } from "@/lib/billing/premiumLimits";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { loadOwnPool } from "@/lib/drill/compose";
import { getOwnAllowance, serveThese } from "@/lib/drill/service";
import type { DrillAllowance } from "@/lib/drill/allowance";
import { readFocusExam } from "@/lib/pulse/build";
import { isIntlHost } from "@/lib/sites/intl";
import { loadFreshStepsMany } from "@/lib/steps/service";
import {
  LESSON,
  STUDY_PATH,
  lengthThatFits,
  lessonLeft,
  lessonResult,
  minutesLeft,
  parseMinutes,
  questionsNeeded,
  recallIdea,
  studyHref,
  studyOn,
  whyLine,
  type Lesson,
} from "@/lib/study/core";
import { lessonNow, loadAnswers, loadChapterName, loadLessons, type LessonNow } from "@/lib/study/query";
import { dueRecall, firstLesson, ideaNames, lessonChapters } from "@/lib/study/service";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import LessonShell from "./LessonShell";
import { AnotherWay, CheckPart, LearntButton, QuestionsPart, RecallPart, StartButtons } from "./parts";
import { CHOICES, FILLED, OUTLINED, PLAIN } from "./styles";
import VLine from "./VLine";

/**
 * `/study` (2026-12-31, 0401, lib/study): Study with V, a guided lesson on a
 * chapter this student is weak in. With a lesson open it is that lesson, at the
 * part their stored answers have reached; else the plan of a new one.
 *
 *   ?chapter= &minutes=   the plan of a new lesson, on this chapter or length
 *   ?done=1               what the lesson just finished changed
 *   ?recall=1             one question on what an earlier lesson taught
 *
 * Per student: never cached, never indexed.
 */
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Study with V", robots: { index: false } };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/** Hours the end of a lesson can be opened again. */
const DONE_HOURS = 24;
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;

type Db = ReturnType<typeof createSupabaseServerClient>;
type Admin = ReturnType<typeof createSupabaseAdminClient>;
type Ctx = { db: Db; admin: Admin; userId: string; now: Date };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const questionsLeft = (a: DrillAllowance) => (a.kind === "open" ? null : a.kind === "free" ? a.left : 0);

export default async function StudyPage(props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await props.searchParams;
  const asked = one(sp.chapter);
  const chapterId = asked && UUID_RE.test(asked) ? asked.toLowerCase() : undefined;
  const minutes = one(sp.minutes);
  const user = await getSessionUser();
  if (!user) {
    const back = one(sp.recall) ? `${STUDY_PATH}?recall=1` : studyHref({ chapterId, minutes: minutes ? parseMinutes(minutes) : undefined });
    redirect(`/login?next=${encodeURIComponent(back)}`);
  }
  if (isIntlHost((await headers()).get("host"))) redirect("/me");
  const admin = createSupabaseAdminClient();
  if (!studyOn(await readChatSettings(admin))) redirect("/me");

  const ctx: Ctx = { db: createSupabaseServerClient(), admin, userId: user.id, now: new Date() };
  const { open, last } = await loadLessons(admin, user.id, ctx.now);

  if (one(sp.done)) {
    if (!last || ctx.now.getTime() - Date.parse(last.finishedAt!) > DONE_HOURS * 3_600_000) redirect(STUDY_PATH);
    return <Frame>{await endView(ctx, last)}</Frame>;
  }
  if (one(sp.recall)) {
    const id = await dueRecall(admin, user.id, last, ctx.now);
    if (!id) redirect(STUDY_PATH);
    return <Frame>{await recallView(ctx, last!, id)}</Frame>;
  }
  if (open && !chapterId && !minutes) {
    const state = await lessonNow(ctx.db, admin, user.id, open, ctx.now);
    if (state.part.part === "end") redirect(`${STUDY_PATH}?done=1`);
    return <Frame>{await lessonView(ctx, state)}</Frame>;
  }
  return <Frame>{await planView(ctx, { chapterId, minutes, open })}</Frame>;
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-2xl px-4 pb-28 pt-5 sm:px-6 sm:py-8">{children}</main>
    </>
  );
}

function Title({ children }: { children: ReactNode }) {
  return (
    <>
      <h1 className="text-xl font-semibold tracking-tight">Study with V</h1>
      <p className="mb-5 text-sm text-muted-foreground">{children}</p>
    </>
  );
}

/* ---------------------------------------------------------------- the plan */

async function planView({ db, userId, admin, now }: Ctx, ask: { chapterId?: string; minutes?: string; open: Lesson | null }) {
  const [pool, allowance, focusExam] = await Promise.all([
    loadOwnPool(db, userId, now),
    getOwnAllowance(db, userId, now, false),
    readFocusExam(db, userId).catch(() => null),
  ]);
  const chapters = await lessonChapters(pool.drillable, focusExam);
  // A chapter asked for by name comes first, then the rest in their order.
  const order = [...chapters.filter((c) => c.chapterId === ask.chapterId), ...chapters.filter((c) => c.chapterId !== ask.chapterId)];
  const found = await firstLesson(userId, pool.drillable, order, now);
  const view = surfaceViewedEvent(userId, "study", now);
  await logActivityOnce(db, userId, {
    ...view,
    dedupeKey: `${view.dedupeKey}:plan`,
    metadata: { ...view.metadata, action: found ? "plan" : "none", ...(found ? { chapterId: found.chapter.chapterId } : {}) },
  });

  if (!found) {
    return (
      <>
        <Title>A short lesson, led by V</Title>
        <VLine>
          <p>I have no lesson for you right now. I make one when you have 3 or more mistakes waiting in a chapter of JEE Main, NDA, MHT-CET, CBSE Class 12 or Maharashtra HSC.</p>
        </VLine>
        <div className={`mt-4 ${CHOICES}`}>
          <Link href="/review" prefetch={false} className={FILLED}>
            Go to your mistakes
          </Link>
        </div>
      </>
    );
  }

  const want = parseMinutes(ask.minutes);
  const left = questionsLeft(allowance);
  const minutes = lengthThatFits(want, left);
  const { chapter, plan } = found;
  const others = chapters.filter((c) => c.chapterId !== chapter.chapterId);
  const title = <Title>{[chapter.chapter, chapter.place].filter(Boolean).join(" · ")}</Title>;

  if (!minutes) {
    return (
      <>
        {title}
        {await limitCard({ db, userId, now }, allowance, "Your lesson waits here. A short one needs 3 free questions, and more come back tomorrow.", studyHref({ chapterId: chapter.chapterId }))}
      </>
    );
  }

  const part = LESSON[minutes];
  const rows = [
    ["Check", `${Math.min(part.checks, plan.basics.length)} quick questions, to see what you know`, part.minutes.check],
    ["Learn", "Only the ideas you miss", part.minutes.learn],
    ["Practise", `${part.practice} questions on them`, part.minutes.practise],
    ["Fix", "1 old mistake, tried again", part.minutes.fix],
  ] as const;
  return (
    <>
      {title}
      <div className="space-y-4">
        <VLine>
          <p>{whyLine(chapter.waiting)} Here is our plan. You only have to tap, and I will take you from one part to the next.</p>
          <dl className="divide-y">
            {rows.map(([name, what, mins]) => (
              <div key={name} className="flex items-baseline justify-between gap-3 py-2.5">
                <div>
                  <dt className="text-sm font-semibold">{name}</dt>
                  <dd className="text-sm text-muted-foreground">{what}</dd>
                </div>
                <dd className="shrink-0 text-sm font-medium tabular-nums">{mins} min</dd>
              </div>
            ))}
          </dl>
          {minutes !== want && (
            <p className="text-sm text-muted-foreground">
              You have {left} free questions left today, so this is the 10 minute lesson.
            </p>
          )}
          {ask.open && <p className="text-sm text-muted-foreground">Starting this one closes the lesson you left halfway.</p>}
        </VLine>
        <StartButtons chapterId={chapter.chapterId} minutes={minutes} />
        <div className="flex flex-wrap justify-end gap-x-2">
          {minutes === 20 ? (
            <Link href={studyHref({ chapterId: chapter.chapterId, minutes: 10 })} prefetch={false} className={PLAIN}>
              Only 10 minutes
            </Link>
          ) : (
            (left === null || left >= questionsNeeded(20)) && (
              <Link href={studyHref({ chapterId: chapter.chapterId, minutes: 20 })} prefetch={false} className={PLAIN}>
                20 minutes
              </Link>
            )
          )}
        </div>
        {others.length > 0 && (
          <section aria-labelledby="other-chapters" className="border-t pt-4">
            <h2 id="other-chapters" className="text-sm font-semibold">
              Another chapter
            </h2>
            <ul className="divide-y">
              {others.map((c) => (
                <li key={c.chapterId}>
                  <Link
                    href={studyHref({ chapterId: c.chapterId, minutes })}
                    prefetch={false}
                    className="flex min-h-11 items-center justify-between gap-3 rounded py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="min-w-0">
                      <span className="block font-medium text-brand-accent">{c.chapter}</span>
                      <span className="block text-xs text-muted-foreground">{c.place}</span>
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">{c.waiting} mistakes</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}

/* ---------------------------------------------------------- the open lesson */

async function lessonView({ db, admin, userId, now }: Ctx, s: LessonNow) {
  const { lesson, answers, servable, part } = s;
  const { chapter } = await loadChapterName(admin, lesson.chapterId);
  const shell = { chapter, minutes: minutesLeft(lesson, answers, servable), left: lessonLeft(lesson, answers, servable) };
  const times = LESSON[lesson.minutes].minutes;
  // A new part is a new screen, never the last one's state.
  const key = now.getTime();

  if (part.part === "check") {
    const basics: Basic[] = lesson.checks.flatMap((c) => {
      const card = s.cards.get(c.checkId);
      return card && !answers.checks.has(c.checkId) ? [{ ...card, checkId: c.checkId, questionId: c.questionId, step: c.step, behind: [] }] : [];
    });
    return (
      <LessonShell key={key} {...shell} at={0} perItem={times.check / lesson.checks.length}>
        <CheckPart basics={basics} done={lesson.checks.length - basics.length} total={lesson.checks.length} />
      </LessonShell>
    );
  }

  if (part.part === "learn") {
    const ideas = lesson.ideas ?? [];
    const missed = lesson.checks.filter((c) => ideas.includes(c.concept) && answers.checks.get(c.checkId) !== true);
    const [names, notes, hosts] = await Promise.all([
      ideaNames(admin, ideas),
      Promise.all(ideas.map((i) => getIdeaNote(i))),
      loadFreshStepsMany(admin, missed.map((c) => c.questionId)),
    ]);
    return (
      <LessonShell key={key} {...shell} at={1} perItem={0}>
        <p className="text-sm">
          {ideas.length === 1 ? "You missed one idea. Read this, and then we use it." : `You missed ${ideas.length} ideas. Read these, and then we use them.`}
        </p>
        {ideas.map((idea, i) => {
          const c = missed.find((m) => m.concept === idea);
          const check = c && hosts.get(c.questionId)?.set.steps[c.step]?.check;
          return (
            <section key={idea} aria-labelledby={`idea-${i}`} className="flex flex-col gap-3">
              <VLine wide>
                <h2 id={`idea-${i}`} className="text-lg font-semibold">
                  {names[idea]}
                </h2>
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
                {notes[i] && <IdeaNote note={notes[i]!} />}
              </VLine>
              <AnotherWay idea={names[idea]} />
            </section>
          );
        })}
        <LearntButton lessonId={lesson.id} />
      </LessonShell>
    );
  }

  const ids = part.part === "practise" ? part.left : part.part === "fix" ? [part.id] : [];
  const fix = part.part === "fix";
  const allowance = await getOwnAllowance(db, userId, now, false);
  const room = questionsLeft(allowance);
  const questions = room === 0 ? [] : await serveThese(db, room === null ? ids : ids.slice(0, room), now);
  const place = part.part === "practise" ? { done: part.done, total: part.total } : null;
  return (
    <LessonShell key={key} {...shell} at={fix ? 3 : 2} perItem={fix ? times.fix : times.practise / Math.max(1, place?.total ?? 1)}>
      {questions.length > 0 ? (
        <>
          <p className="text-sm">
            {fix
              ? "Last one. You got this question wrong before. Try it again."
              : place!.done > 0
                ? "Let us carry on with the practice."
                : `Now ${place!.total === 1 ? "1 question" : `${place!.total} questions`}, new to you, to use what you know.`}
          </p>
          <QuestionsPart questions={questions} place={place} supabaseUrl={SUPABASE_URL} />
        </>
      ) : room === 0 ? (
        await limitCard({ db, userId, now }, allowance, "I have kept your place in this lesson. More free questions come back tomorrow.", STUDY_PATH)
      ) : (
        // Every question of this part was withdrawn between two reads: ask again.
        <Link href={STUDY_PATH} prefetch={false} className={FILLED}>
          Carry on
        </Link>
      )}
    </LessonShell>
  );
}

/* ------------------------------------------------------------------ the end */

async function endView({ admin, userId, db, now }: Ctx, lesson: Lesson) {
  const [answers, { chapter }, names] = await Promise.all([
    loadAnswers(admin, userId, lesson),
    loadChapterName(admin, lesson.chapterId),
    ideaNames(admin, lesson.ideas ?? []),
  ]);
  const r = lessonResult(lesson, answers);
  const view = surfaceViewedEvent(userId, "study", now);
  await logActivityOnce(db, userId, { ...view, dedupeKey: `${view.dedupeKey}:end:${lesson.id}`, metadata: { ...view.metadata, action: "end", chapterId: lesson.chapterId } });
  const list = (ideas: string[]) => ideas.map((i) => names[i]).join(" and ");
  const checked = lesson.checks.some((c) => answers.checks.has(c.checkId));
  const rows = [
    checked ? ["Check at the start", `${r.start.right} of ${r.start.total} right`] : null,
    r.practice.total > 0 ? ["Practice", `${r.practice.right} of ${r.practice.total} right`] : null,
    r.fix ? ["Old mistake", r.fix === "fixed" ? "Fixed" : "Still to fix"] : null,
  ].filter((x): x is string[] => x !== null);
  return (
    <>
      <h1 className="text-xl font-semibold tracking-tight">Lesson done</h1>
      <p className="mb-5 text-sm text-muted-foreground">{chapter}</p>
      <div className="space-y-4">
        <VLine>
          {r.can.length > 0 ? (
            <p>
              <span className="font-semibold">You can now do questions on {list(r.can)}.</span> You missed {r.can.length === 1 ? "it" : "them"} when we started.
            </p>
          ) : (lesson.ideas ?? []).length === 0 && checked ? (
            <p>
              <span className="font-semibold">You know the basics I asked about.</span> So we used the time to practise.
            </p>
          ) : (
            <p className="font-semibold">You finished the lesson.</p>
          )}
          <dl className="divide-y">
            {rows.map(([name, value]) => (
              <div key={name} className="flex items-baseline justify-between gap-3 py-2.5 text-sm">
                <dt className="font-medium">{name}</dt>
                <dd className="font-semibold tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          {r.practice.marked > 0 && (
            <p className="text-sm text-muted-foreground">
              You marked {r.practice.marked} written {r.practice.marked === 1 ? "answer" : "answers"} yourself.
            </p>
          )}
          {r.weak.length > 0 && (
            <p>
              <span className="font-semibold">Needs more practice:</span> {list(r.weak)}. We can do that next time.
            </p>
          )}
          {lesson.recallId && <p className="text-sm text-muted-foreground">Tomorrow I will ask you one question, to see if you still remember.</p>}
        </VLine>
        {/* Full loads: both pages are read again with these answers. */}
        <div className={CHOICES}>
          <a href="/me" className={FILLED}>
            Done for today
          </a>
          <a href={studyHref({ minutes: 10 })} className={OUTLINED}>
            10 more minutes
          </a>
        </div>
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- a later day */

async function recallView({ db, admin, userId, now }: Ctx, last: Lesson, id: string) {
  const idea = recallIdea(last);
  const [{ chapter }, names, allowance, [question]] = await Promise.all([
    loadChapterName(admin, last.chapterId),
    ideaNames(admin, idea ? [idea] : []),
    getOwnAllowance(db, userId, now, false),
    serveThese(db, [id], now),
  ]);
  // Withdrawn since: a new lesson instead.
  if (!question && allowance.kind !== "locked") redirect(STUDY_PATH);
  const name = idea ? names[idea] : null;
  return (
    <>
      <Title>{chapter}</Title>
      {allowance.kind === "locked" || !question ? (
        await limitCard({ db, userId, now }, allowance, "Your question waits here. More free questions come back tomorrow.", `${STUDY_PATH}?recall=1`)
      ) : (
        <div className="space-y-4">
          <VLine>
            <p>{name ? `Last time we did ${name}.` : "Last time we did a lesson here."} One quick question, to see if it stayed.</p>
          </VLine>
          <RecallPart question={question} idea={name} supabaseUrl={SUPABASE_URL} />
          <div className={CHOICES}>
            <Link href="/me" prefetch={false} className={PLAIN}>
              Not now
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------- today's limit */

async function limitCard({ db, userId, now }: Pick<Ctx, "db" | "userId" | "now">, allowance: DrillAllowance, body: string, returnTo: string) {
  const pass = await premiumPassCta("pyqvault", null);
  await logActivityOnce(db, userId, paywallEvent("shown", "drill", pass?.urlKey, { userId, now }));
  const limit = allowance.kind === "open" ? null : allowance.limit;
  return (
    <PremiumLimitCard
      title={allowance.kind === "free" ? "Not enough free questions left today" : `You've done today's ${limit ?? ""} free questions`}
      body={`${body} ${pass ? `The ${pass.label} gives you unlimited questions for ${pass.length}.` : "A pass gives you unlimited questions."}`}
      pass={pass}
      returnTo={returnTo}
    />
  );
}
