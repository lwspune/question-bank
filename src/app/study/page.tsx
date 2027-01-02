import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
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
import { scopeToExam, type DueQuestion } from "@/lib/drill/select";
import { getExamBySlug } from "@/lib/exam/examContext";
import { getExamIdMap } from "@/lib/exam/examIdMap";
import { loadFocus } from "@/lib/me/focusServer";
import { getNotesExamGroups } from "@/lib/notes/notesNav";
import { readFocusExam } from "@/lib/pulse/build";
import { isIntlHost } from "@/lib/sites/intl";
import { loadFreshStepsMany } from "@/lib/steps/service";
import {
  LESSON,
  STUDY_PATH,
  lengthThatFits,
  lessonResult,
  minutesLeft,
  parseMinutes,
  questionsNeeded,
  recallIdea,
  studyHref,
  studyOn,
  type Lesson,
} from "@/lib/study/core";
import { noLesson, type NoLesson } from "@/lib/study/none";
import { lessonNow, loadAnswers, loadChapterName, loadLessons, type LessonNow } from "@/lib/study/query";
import { dueRecall, firstLesson, ideaNames, lessonChapters } from "@/lib/study/service";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import LessonShell from "./LessonShell";
import { CheckPart, LearntButton, QuestionsPart, RecallPart } from "./parts";
import StudyFrame from "./StudyFrame";
import { CHOICES, FILLED, OUTLINED } from "./styles";
import { EndView, LearnView, PlanView, chapterLine } from "./views";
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
    return endView(ctx, last);
  }
  if (one(sp.recall)) {
    const id = await dueRecall(admin, user.id, last, ctx.now);
    if (!id) redirect(STUDY_PATH);
    return recallView(ctx, last!, id);
  }
  if (open && !chapterId && !minutes) {
    const state = await lessonNow(ctx.db, admin, user.id, open, ctx.now);
    if (state.part.part === "end") redirect(`${STUDY_PATH}?done=1`);
    return lessonView(ctx, state);
  }
  return planView(ctx, { chapterId, minutes, open });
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
  const none = found ? null : await whyNone(db, userId, scopeToExam(pool.drillable, focusExam));
  const view = surfaceViewedEvent(userId, "study", now);
  await logActivityOnce(db, userId, {
    ...view,
    dedupeKey: `${view.dedupeKey}:plan`,
    metadata: { ...view.metadata, ...(found ? { action: "plan", chapterId: found.chapter.chapterId } : { action: "none", why: none?.why }) },
  });

  if (!found) {
    return (
      <StudyFrame sub="A short lesson, led by V">
        <VLine>
          <p>{none!.line}</p>
        </VLine>
        <div className={`mt-4 ${CHOICES}`}>
          {none!.links.map((l, i) => (
            <Link key={l.href} href={l.href} prefetch={false} className={i === 0 ? FILLED : OUTLINED}>
              {l.label}
            </Link>
          ))}
        </div>
      </StudyFrame>
    );
  }

  const want = parseMinutes(ask.minutes);
  const left = questionsLeft(allowance);
  const minutes = lengthThatFits(want, left);
  const { chapter, plan } = found;
  if (!minutes) {
    return (
      <StudyFrame sub={chapterLine(chapter)}>
        {await limitCard({ db, userId, now }, allowance, "Your lesson waits here. A short one needs 3 free questions, and more come back tomorrow.", studyHref({ chapterId: chapter.chapterId }))}
      </StudyFrame>
    );
  }

  return (
    <PlanView
      chapter={chapter}
      minutes={minutes}
      checks={Math.min(LESSON[minutes].checks, plan.basics.length)}
      canBeLonger={left === null || left >= questionsNeeded(20)}
      shortened={minutes !== want ? left : null}
      closesOpen={ask.open !== null}
      others={chapters.filter((c) => c.chapterId !== chapter.chapterId)}
    />
  );
}

/** The student's exam is read only here: most visits have a lesson. */
async function whyNone(db: Db, userId: string, due: DueQuestion[]): Promise<NoLesson> {
  const slug = await getExamIdMap()
    .then((ids) => loadFocus(db, userId, ids))
    .then((f) => f.selected)
    .catch((e: unknown) => {
      console.error("study exam read failed", e instanceof Error ? e.message : e);
      return null;
    });
  const hasNotes = slug !== null && getNotesExamGroups().some((g) => g.slug === slug);
  return noLesson({ due, exam: getExamBySlug(slug), notesHref: hasNotes ? `/notes/${slug}` : null });
}

/* ---------------------------------------------------------- the open lesson */

async function lessonView({ db, admin, userId, now }: Ctx, s: LessonNow) {
  const { lesson, answers, servable, part } = s;
  const { chapter } = await loadChapterName(admin, lesson.chapterId);
  const shell = { chapter, minutes: minutesLeft(lesson, answers, servable) };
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
        <LearnView
          ideas={ideas.map((idea, i) => {
            const c = missed.find((m) => m.concept === idea);
            return { name: names[idea], note: notes[i], check: (c && hosts.get(c.questionId)?.set.steps[c.step]?.check) ?? null };
          })}
        />
        <LearntButton lessonId={lesson.id} ideas={ideas} />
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
  return (
    <EndView
      chapter={chapter}
      result={r}
      names={names}
      checked={lesson.checks.some((c) => answers.checks.has(c.checkId))}
      missed={(lesson.ideas ?? []).length}
      tomorrow={lesson.recallId !== null}
    />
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
    <StudyFrame sub={chapter} chapter={chapter} ask={allowance.kind !== "locked" && !!question}>
      {allowance.kind === "locked" || !question ? (
        await limitCard({ db, userId, now }, allowance, "Your question waits here. More free questions come back tomorrow.", `${STUDY_PATH}?recall=1`)
      ) : (
        <RecallPart question={question} idea={name} supabaseUrl={SUPABASE_URL} />
      )}
    </StudyFrame>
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
