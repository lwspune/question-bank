"use client";

/** What a student taps in each part of a lesson (LessonShell holds the frame, page.tsx picks the part). */
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import DrillRunner from "@/app/drill/DrillRunner";
import VCheckCard from "@/components/chat/VCheckCard";
import type { Basic } from "@/lib/basics/plan";
import { saveBasicPick } from "@/lib/basics/savePick";
import { askVText } from "@/lib/chat/askVEvent";
import type { ServedQuestion } from "@/lib/drill/service";
import { STUDY_PATH, type Minutes } from "@/lib/study/core";
import { noteAnswered, notePageQuestion } from "@/lib/chat/onScreen";
import { cn } from "@/lib/utils";
import { useLesson } from "./LessonShell";
import { Forward, LeaveLink, useBar, usePlace } from "./StudyFrame";
import { CHOICES, FILLED, OUTLINED, PLAIN } from "./styles";
import VLine from "./VLine";

async function post(body: Record<string, unknown>): Promise<string | null> {
  try {
    const res = await fetch("/api/study", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (res.ok) return null;
    const got = (await res.json().catch(() => ({}))) as { error?: string };
    return got.error ?? "That did not work. Please try again.";
  } catch {
    return "Couldn't reach the server. Check your connection.";
  }
}

/** The plan's two ways in. */
export function StartButtons({ chapterId, minutes, children }: { chapterId: string; minutes: Minutes; children?: ReactNode }) {
  const router = useRouter();
  const [busy, setBusy] = useState<"start" | "practice" | null>(null);
  const go = async (practice: boolean) => {
    setBusy(practice ? "practice" : "start");
    const error = await post({ action: "start", chapterId, minutes, practice });
    if (error) {
      toast.error(error);
      setBusy(null);
      return;
    }
    // Same address without the choice; the refresh covers a page already at it.
    router.replace(STUDY_PATH);
    router.refresh();
  };
  return (
    <div className={CHOICES}>
      <button type="button" disabled={busy !== null} onClick={() => void go(false)} className={FILLED}>
        {busy === "start" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        Let us start
      </button>
      <button type="button" disabled={busy !== null} onClick={() => void go(true)} className={PLAIN}>
        {busy === "practice" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        I know the basics, go to practice
      </button>
      {children}
    </div>
  );
}

/** Check: the quick questions, one at a time. A pick is kept before the next one opens, since the lesson is read back from them. */
export function CheckPart({ basics, done, total }: { basics: Basic[]; done: number; total: number }) {
  const { answered, next, loading } = useLesson();
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const saving = useRef<Promise<boolean> | null>(null);
  const shownAt = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    shownAt.current = Date.now();
    if (at > 0) box.current?.focus({ preventScroll: true });
  }, [at]);

  const basic = basics[at];
  const label = `Question ${done + at + 1} of ${total}`;
  usePlace(basic.checkId, label, { ideas: basic.concept ? [basic.concept] : [], check: { questionId: basic.questionId, step: basic.step } });
  const save = (p: number) => (saving.current = saveBasicPick(basic, p, (Date.now() - shownAt.current) / 1000, "study"));
  const pick = (p: number) => {
    if (picked !== null) return;
    setPicked(p);
    void save(p);
  };
  const forward = async () => {
    if (picked === null) return;
    setBusy(true);
    // A pick that was lost is sent once more here.
    const kept = (await saving.current) || (await save(picked));
    setBusy(false);
    if (!kept) {
      toast.error("Couldn't save that answer. Check your connection and tap again.");
      return;
    }
    answered();
    if (at === basics.length - 1) return next();
    setAt(at + 1);
    setPicked(null);
  };

  return (
    <div ref={box} tabIndex={-1} className="space-y-4 outline-none">
      <VCheckCard
        key={basic.checkId}
        check={{ ...basic, after: 1 }}
        picked={picked}
        onPick={pick}
        label={label}
        rightLine="Right."
        review={false}
        roomy
      />
      {picked !== null && (
        <Forward>
          <button type="button" disabled={busy || loading} onClick={() => void forward()} className={cn(FILLED, "min-h-12")}>
            {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {at === basics.length - 1 ? "Go on" : "Next question"}
          </button>
        </Forward>
      )}
    </div>
  );
}

export function AnotherWay({ idea }: { idea: string }) {
  return (
    <button
      type="button"
      onClick={() => askVText(`Explain ${idea} another way, with a simple example.`.slice(0, 300))}
      className={cn(OUTLINED, "self-end")}
    >
      Explain it another way
    </button>
  );
}

export function LearntButton({ lessonId, ideas }: { lessonId: string; ideas: string[] }) {
  usePlace(`learn:${lessonId}`, null, { ideas });
  const { next, loading } = useLesson();
  const [busy, setBusy] = useState(false);
  const go = async () => {
    setBusy(true);
    const error = await post({ action: "learnt", id: lessonId });
    setBusy(false);
    if (error) toast.error(error);
    else next();
  };
  return (
    <div className={CHOICES}>
      <button type="button" disabled={busy || loading} onClick={() => void go()} className={FILLED}>
        {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        Got it, let me practise
      </button>
    </div>
  );
}

/** Practise and Fix: the drill's own runner, which grades and keeps each answer. */
export function QuestionsPart({
  questions,
  place,
  supabaseUrl,
}: {
  questions: ServedQuestion[];
  place: { done: number; total: number } | null;
  supabaseUrl: string;
}) {
  const { answered, next } = useLesson();
  return <Questions questions={questions} place={place} supabaseUrl={supabaseUrl} lastLabel="Go on" onAnswered={answered} onFinish={next} />;
}

/** The runner inside the lesson's screen: its way on is in the bottom bar, and V knows which question is up. */
function Questions({
  questions,
  place = null,
  onAnswered,
  ...rest
}: Pick<ComponentProps<typeof DrillRunner>, "questions" | "place" | "supabaseUrl" | "lastLabel" | "onFinish"> & { onAnswered?: () => void }) {
  const bar = useBar();
  const [shown, setShown] = useState<string | null>(null);
  const [answeredId, setAnsweredId] = useState<string | null>(null);
  const at = questions.findIndex((q) => q.id === shown);
  usePlace(shown, place ? `Question ${place.done + at + 1} of ${place.total}` : null, { ideas: [], unanswered: answeredId !== shown });
  useEffect(() => (shown ? notePageQuestion(shown) : undefined), [shown]);
  return (
    <DrillRunner
      questions={questions}
      dueTotal={0}
      place={place}
      bar={bar}
      pairShort
      onShow={setShown}
      onAnswered={(id, chose) => {
        setAnsweredId(id);
        noteAnswered(id, chose);
        onAnswered?.();
      }}
      {...rest}
    />
  );
}

/** One question on a later day: did it stay? */
export function RecallPart({ question, idea, supabaseUrl }: { question: ServedQuestion; idea: string | null; supabaseUrl: string }) {
  const [right, setRight] = useState<boolean | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (right === null) return;
    window.scrollTo({ top: 0 });
    box.current?.focus({ preventScroll: true });
  }, [right]);
  if (right === null) {
    return (
      <div className="space-y-4">
        <VLine>
          <p>{idea ? `From our last lesson: ${idea}.` : "From our last lesson."} One quick question, to see if it stayed.</p>
        </VLine>
        <Questions questions={[question]} supabaseUrl={supabaseUrl} lastLabel="Done" onFinish={(o) => setRight(o.correct)} />
      </div>
    );
  }
  return (
    <div ref={box} tabIndex={-1} className="space-y-4 outline-none">
      <VLine>
        <p>
          <span className="font-semibold">{right ? "You still remember it." : "This one slipped, and that is normal."}</span>{" "}
          {right ? (idea ? `It has stayed with you: ${idea}.` : "What you learnt has stayed with you.") : "I have kept it with your mistakes, so it comes back."}
        </p>
      </VLine>
      {/* Full loads: Home and the next lesson are read again with this answer. */}
      <div className={CHOICES}>
        <LeaveLink full className={FILLED}>
          Done
        </LeaveLink>
        <a href={`${STUDY_PATH}?minutes=10`} className={OUTLINED}>
          Study for 10 minutes
        </a>
      </div>
    </div>
  );
}
