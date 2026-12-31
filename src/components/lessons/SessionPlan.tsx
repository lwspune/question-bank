import KatexRenderer from "@/components/math/KatexRenderer";
import { flattenSession, sessionMinutes, withQuestions } from "@/lib/lessons/session";
import { slideName } from "@/lib/lessons/slideName";
import { STAGE_LABEL, type LessonSession } from "@/lib/lessons/types";
import StartClass from "./LessonDeck";
import type { LessonQuestion } from "./LessonSlide";

/** The session's page body: what the hour holds, and the button that starts it. */
export default function SessionPlan({
  session,
  questions,
  supabaseUrl,
}: {
  session: LessonSession;
  questions: LessonQuestion[];
  supabaseUrl: string;
}) {
  const byId = new Map(questions.map((q) => [q.questionId, q]));
  const live = withQuestions(session, new Set(byId.keys()));
  const slides = flattenSession(live);
  const slideCount = slides.length;
  const homework = slides.flatMap(({ slide }) => (slide.kind === "homework" ? slide.questionIds : [])).map((id) => byId.get(id)!);

  return (
    <>
      <header className="space-y-3">
        <p className="text-sm text-muted-foreground">
          {session.exam} · {session.chapter} · {session.number === 0 ? "Chapter opener" : `Session ${session.number}`}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">{session.title}</h1>
        <p>{session.goal}</p>
        <p className="text-sm text-muted-foreground">
          {sessionMinutes(session)} minutes · {slideCount} slides
        </p>
        <StartClass session={live} questions={questions} supabaseUrl={supabaseUrl} />
      </header>

      <section aria-labelledby="plan" className="space-y-3">
        <h2 id="plan" className="text-xl font-semibold">
          {session.number === 0 ? "The ten minutes" : "The hour"}
        </h2>
        <ol className="divide-y rounded-lg border bg-card">
          {live.stages.map((stage) => (
            <li key={stage.id} className="px-4 py-3">
              <p className="flex justify-between gap-3 font-semibold">
                <span>{STAGE_LABEL[stage.id]}</span>
                <span className="font-normal text-muted-foreground">{stage.minutes} min</span>
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
                {stage.slides.map((slide, i) => (
                  <li key={i}>{slideName(slide, slide.kind === "question" ? (byId.get(slide.questionId)?.past ?? null) : null)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="text-sm text-muted-foreground">
          In class, use the arrow keys, the space bar or a slide remote. The minutes are a guide: skip or jump to any slide from the
          slide list.
        </p>
        {session.number === 0 && (
          <p className="text-sm text-muted-foreground">
            Run it before session 1, or at the end of the class before. On each quick check, ask for a show of hands. If many are wrong,
            open the reminder, and teach the session it names again if you need to.
          </p>
        )}
      </section>

      {homework.length > 0 && (
      <section aria-labelledby="homework" className="space-y-3">
        <h2 id="homework" className="text-xl font-semibold">
          Homework answers
        </h2>
        <ol className="list-decimal space-y-3 rounded-lg border bg-card py-3 pl-9 pr-4">
          {homework.map((q) => {
            const right = q.options.find((o) => o.label === q.answer?.correctLabel);
            return (
              <li key={q.questionId}>
                <KatexRenderer text={q.text} />
                {right && (
                  <p className="mt-1 font-semibold">
                    Answer: <KatexRenderer text={right.text} />
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </section>
      )}
    </>
  );
}
