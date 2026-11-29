"use client";

/**
 * The Homi Bhabha calculator on /score-calculator/homi-bhabha (2026-11-29).
 *
 * MSTA marks a paper OMR sheet, so there is no sheet to read: the student taps
 * the 100 answers they marked in their question booklet, twenty at a time.
 * The answers stay on this phone (localStorage), so when the page switches to
 * MSTA's key one tap re-checks them; they are never stored on our side
 * (POST /api/score/homi-bhabha keeps the marks only).
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ChevronDown, Loader2, MessageCircle, Pencil, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import BlockText from "@/components/math/BlockText";
import KatexRenderer from "@/components/math/KatexRenderer";
import ReportQuestionDialog from "@/app/browse/ReportQuestionDialog";
import { useSignedIn } from "@/components/auth/useSignedIn";
import { trackFunnel } from "@/lib/analytics/trackFunnel";
import { scoreInsights } from "@/lib/scoreCalc/insights";
import {
  HB_SECTIONS,
  HB_SITTING,
  HOMI_BHABHA_CALC_PAPER,
  encodeAnswers,
  hbShareText,
  insightScore,
  keyName,
  parseAnswers,
  type HbLabel,
  type KeyBy,
} from "@/lib/scoreCalc/homiBhabha";
import type { HbQuestionView } from "@/lib/scoreCalc/homiBhabhaServer";
import type { Score } from "@/lib/scoreCalc/score";
import type { Standing } from "@/lib/scoreCalc/standing";
import OthersScored from "./OthersScored";

const CALC = "homi-bhabha";
const STORE_KEY = `score-calc:${HB_SITTING.sitting}:answers`;
/** Set before "Sign in to compare": back from sign-in, the saved answers are checked again at once. */
const RECHECK_KEY = `score-calc:${HB_SITTING.sitting}:recheck`;
const PAGE = `/score-calculator/${CALC}`;
const LABELS: HbLabel[] = ["A", "B", "C", "D"];
const GROUPS = [0, 1, 2, 3, 4];
const PER_GROUP = 20;
const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

type Result = {
  /** The answers as they were when checked: the review shows these. */
  answers: (HbLabel | null)[];
  keyBy: KeyBy;
  score: Score;
  wrong: number[];
  blank: number[];
  grace: number[];
  questions: HbQuestionView[];
  signedIn: boolean;
  /** How others scored (migration 0302); null signed out or when the read failed. */
  standing: Standing | null;
};

const empty = (): (HbLabel | null)[] => Array.from({ length: 100 }, () => null);
const sectionLabel = (n: number) => HB_SECTIONS.find((s) => n >= s.from && n <= s.to)?.label ?? "";

export default function HomiBhabhaCalculator({ practiceHref, notesHref }: { practiceHref: string; notesHref: string }) {
  const [answers, setAnswers] = useState<(HbLabel | null)[]>(empty);
  const [group, setGroup] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [clearArmed, setClearArmed] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Answers kept on this phone from an earlier visit come back. Back from
  // "Sign in to compare", they are checked again at once.
  useEffect(() => {
    try {
      const kept = localStorage.getItem(STORE_KEY);
      const parsed = kept ? parseAnswers(kept) : null;
      if (parsed?.ok) setAnswers(parsed.answers);
      if (sessionStorage.getItem(RECHECK_KEY)) {
        sessionStorage.removeItem(RECHECK_KEY);
        if (parsed?.ok) void check(parsed.answers);
      }
    } catch {
      /* storage blocked: start empty */
    }
  }, []);

  // Saved only when the student changes an answer, never from an effect: an
  // effect that saved on every change wrote the empty starting grid over the
  // saved answers before they came back (React runs effects twice in
  // development, and the second run then restored the blank copy).
  function save(next: (HbLabel | null)[]) {
    setAnswers(next);
    try {
      localStorage.setItem(STORE_KEY, encodeAnswers(next));
    } catch {
      /* storage blocked: the answers live only in this tab */
    }
  }

  const answered = answers.filter((a) => a !== null).length;

  function pick(n: number, label: HbLabel) {
    const next = [...answers];
    next[n - 1] = answers[n - 1] === label ? null : label;
    save(next);
  }

  function clearAll() {
    if (!clearArmed) {
      setClearArmed(true);
      return;
    }
    save(empty());
    setResult(null);
    setClearArmed(false);
    setGroup(0);
    toast.success("All answers cleared.");
  }

  async function check(sheet: (HbLabel | null)[] = answers) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/score/homi-bhabha", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ answers: encodeAnswers(sheet) }),
      });
      const data = await res.json().catch(() => null);
      if (!data?.ok) {
        const msg = data?.error ?? "Something went wrong. Try again.";
        setError(msg);
        toast.error(msg);
        trackFunnel("score_calc_check", { calc: CALC, outcome: "error" });
        return;
      }
      setResult({
        answers: sheet,
        keyBy: data.keyBy,
        score: data.score,
        wrong: data.wrong,
        blank: data.blank,
        grace: data.grace,
        questions: data.questions,
        signedIn: data.signedIn === true,
        standing: data.standing ?? null,
      });
      toast.success("Your score is ready.");
      trackFunnel("score_calc_check", { calc: CALC, outcome: "scored" });
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch {
      const msg = "Could not reach PYQ Vault. Check your connection and try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  }

  function signInToCompare() {
    try {
      sessionStorage.setItem(RECHECK_KEY, "1");
    } catch {
      /* storage blocked: they tap Check my score again after signing in */
    }
    trackFunnel("score_calc_compare", { calc: CALC, outcome: "signin" });
    router.push(`/login?next=${encodeURIComponent(PAGE)}`);
  }

  function editAnswers() {
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function share(via: "share" | "whatsapp") {
    if (!result) return;
    const text = hbShareText({ total: result.score.total, max: result.score.max, keyBy: result.keyBy });
    if (via === "share" && typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ text });
        trackFunnel("score_calc_share", { calc: CALC, via: "share" });
      } catch {
        /* closed the share sheet */
      }
      return;
    }
    trackFunnel("score_calc_share", { calc: CALC, via: "whatsapp" });
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  const first = group * PER_GROUP + 1;
  const rows = Array.from({ length: PER_GROUP }, (_, i) => first + i);

  return (
    <div className="flex flex-col gap-6">
      <div ref={gridRef} className="scroll-mt-20 rounded-xl border bg-card">
        <div className="border-b p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold">{answered} of 100 answered</span>
            <span className="text-muted-foreground">Saved on this phone</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
            <div className="h-full rounded-full bg-brand" style={{ width: `${answered}%` }} />
          </div>
          <div className="mt-3 grid grid-cols-5 gap-1.5" role="tablist" aria-label="Questions">
            {GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                role="tab"
                aria-selected={g === group}
                onClick={() => setGroup(g)}
                className={`h-10 rounded-md text-xs font-semibold sm:text-sm ${FOCUS} ${
                  g === group ? "bg-brand text-brand-foreground" : "border bg-background text-foreground hover:bg-accent"
                }`}
              >
                {g * PER_GROUP + 1}-{g * PER_GROUP + PER_GROUP}
              </button>
            ))}
          </div>
        </div>

        <ul className="divide-y px-4" role="tabpanel" aria-label={`Questions ${first} to ${first + PER_GROUP - 1}`}>
          {rows.map((n) => (
            <li key={n} className="flex items-center gap-2 py-2">
              <span className="w-10 shrink-0 text-sm font-semibold text-muted-foreground">Q{n}</span>
              <div className="grid flex-1 grid-cols-4 gap-2">
                {LABELS.map((l) => {
                  const on = answers[n - 1] === l;
                  return (
                    <button
                      key={l}
                      type="button"
                      aria-label={`Question ${n}, option ${l}`}
                      aria-pressed={on}
                      onClick={() => pick(n, l)}
                      className={`h-11 rounded-lg text-base font-bold ${FOCUS} ${
                        on ? "bg-brand text-brand-foreground" : "border bg-background text-foreground hover:bg-accent"
                      }`}
                    >
                      {l}
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t p-4">
          {group < GROUPS.length - 1 ? (
            <Button variant="outline" onClick={() => setGroup(group + 1)}>
              Next: {first + PER_GROUP}-{first + 2 * PER_GROUP - 1}
            </Button>
          ) : (
            <span className="text-sm text-muted-foreground">That was the last question.</span>
          )}
          <Button variant="ghost" onClick={clearAll} disabled={answered === 0}>
            {clearArmed ? "Tap again to clear all" : "Clear all"}
          </Button>
        </div>
      </div>

      <div className="sticky bottom-0 z-10 -mx-4 border-t bg-background/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border">
        <Button className="w-full" size="lg" onClick={() => check()} disabled={busy}>
          {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {busy ? "Marking your answers" : "Check my score"}
        </Button>
        <p className="mt-1.5 text-center text-xs text-muted-foreground">
          Tap a letter again to clear it. A blank answer gets 0 marks.
        </p>
        {error && (
          <p role="alert" className="mt-2 text-center text-sm text-red-700 dark:text-red-300">
            {error}
          </p>
        )}
      </div>

      {result && (
        <div ref={resultRef} className="scroll-mt-20">
          <ResultView
            result={result}
            onShare={share}
            onEdit={editAnswers}
            onSignIn={signInToCompare}
            practiceHref={practiceHref}
            notesHref={notesHref}
          />
        </div>
      )}
    </div>
  );
}

function ResultView({
  result,
  onShare,
  onEdit,
  onSignIn,
  practiceHref,
  notesHref,
}: {
  result: Result;
  onShare: (via: "share" | "whatsapp") => void;
  onEdit: () => void;
  onSignIn: () => void;
  practiceHref: string;
  notesHref: string;
}) {
  const { score } = result;
  const lines = scoreInsights(HOMI_BHABHA_CALC_PAPER, insightScore(score));
  const byNumber = new Map(result.questions.map((q) => [q.number, q]));
  const toReview = [...result.wrong, ...result.blank];
  const graceCount = result.grace.length;
  const { signedIn } = useSignedIn();

  return (
    <section aria-live="polite" className="flex flex-col gap-4">
      <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
        <p className="text-sm opacity-80">
          {HB_SITTING.title} · {keyName(result.keyBy)}
        </p>
        <p className="mt-1 flex items-baseline gap-2">
          <span className="text-5xl font-bold leading-none">{score.total}</span>
          <span className="text-lg opacity-80">/ {score.max}</span>
        </p>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          <Stat label="Right" value={score.right + score.bonus} />
          <Stat label="Wrong" value={score.wrong} />
          <Stat label="Left blank" value={score.blank} />
        </dl>
        {graceCount > 0 && (
          <p className="mt-3 text-xs leading-relaxed opacity-80">
            Includes {graceCount} marks for questions with no right answer as printed (
            {result.grace.map((n) => `Q${n}`).join(", ")}). MSTA may treat them differently.
          </p>
        )}
      </div>

      <div className="rounded-xl border bg-card p-4 sm:p-6">
        <h2 className="text-base font-semibold">By section of the booklet</h2>
        <ul className="mt-3 flex flex-col gap-3">
          {score.sections.map((s) => {
            const range = HB_SECTIONS.find((x) => x.key === s.key);
            return (
              <li key={s.key}>
                <div className="flex justify-between text-sm">
                  <span>
                    {s.label}
                    {range && <span className="text-muted-foreground"> (Q{range.from}-{range.to})</span>}
                  </span>
                  <span className="font-semibold">
                    {s.marks} / {s.max}
                  </span>
                </div>
                <div className="mt-1.5 h-2 rounded bg-muted" aria-hidden>
                  <div className="h-2 rounded bg-brand" style={{ width: `${Math.max(0, (s.marks / s.max) * 100)}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {lines.length > 0 && (
        <div className="rounded-xl border bg-card p-4 sm:p-6">
          <h2 className="text-base font-semibold">What this means</h2>
          {lines.map((l) => (
            <p key={l} className="mt-2 text-sm leading-relaxed">
              {l}
            </p>
          ))}
        </div>
      )}

      {result.keyBy === "pyqvault" && (
        <div className="rounded-xl border bg-card p-4 sm:p-6">
          <h2 className="text-base font-semibold">When MSTA&rsquo;s key comes</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            We switch this page to MSTA&rsquo;s key. Your answers stay saved on this phone, so come back and tap Check
            my score again.
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" size="lg" onClick={() => onShare("whatsapp")}>
          <MessageCircle className="h-4 w-4" aria-hidden />
          WhatsApp
        </Button>
        <Button variant="outline" size="lg" onClick={() => onShare("share")}>
          <Share2 className="h-4 w-4" aria-hidden />
          Share score
        </Button>
      </div>
      <Button variant="ghost" onClick={onEdit}>
        <Pencil className="h-4 w-4" aria-hidden />
        Change my answers
      </Button>

      <OthersScored
        signedIn={result.signedIn}
        standing={result.standing}
        total={score.total}
        max={score.max}
        onSignIn={onSignIn}
      />

      {toReview.length > 0 && (
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">
            {result.wrong.length > 0 ? `${result.wrong.length} you got wrong` : "Nothing wrong"}
            {result.blank.length > 0 && <span className="font-normal text-muted-foreground">, {result.blank.length} left blank</span>}
          </h2>
          {toReview.map((n) => {
            const q = byNumber.get(n);
            return q ? (
              <ReviewCard key={n} q={q} given={result.answers[n - 1]} wrong={result.wrong.includes(n)} signedIn={signedIn} />
            ) : null;
          })}
        </div>
      )}

      <div className="rounded-xl border border-brand/30 bg-brand/5 p-4 sm:p-6">
        <h2 className="text-base font-semibold">For the next round, or next year</h2>
        <p className="mt-2 text-sm leading-relaxed">
          Past Homi Bhabha Std IX papers as timed tests, and chapter notes made from them. All free.
        </p>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Button asChild size="lg">
            <Link href={practiceHref}>Take a past paper</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={notesHref}>Read the notes</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({
  q,
  given,
  wrong,
  signedIn,
}: {
  q: HbQuestionView;
  given: HbLabel | null;
  wrong: boolean;
  signedIn: boolean;
}) {
  return (
    <details className="group rounded-xl border bg-card">
      <summary className={`flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl p-4 ${FOCUS}`}>
        <span className="flex flex-col">
          <span className="text-sm font-semibold">
            Q{q.number} · {sectionLabel(q.number)}
          </span>
          <span className="mt-0.5 text-xs text-muted-foreground">
            {wrong ? `You: ${given ?? "?"} · Answer: ${q.answer ?? "?"}` : `Left blank · Answer: ${q.answer ?? "?"}`}
          </span>
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="flex flex-col gap-3 border-t p-4">
        {q.context && <BlockText text={q.context} className="font-serif" />}
        <BlockText text={q.text} className="font-serif" />
        {q.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={q.imageUrl} alt={`Figure for question ${q.number}`} className="max-h-72 w-auto self-start" loading="lazy" />
        )}
        <ul className="flex flex-col gap-2">
          {q.options.map((o) => {
            const isAnswer = o.label === q.answer;
            const isGiven = o.label === given && !isAnswer;
            return (
              <li
                key={o.label}
                className={`rounded-lg border p-3 font-serif ${
                  isAnswer
                    ? "border-brand bg-brand/10"
                    : isGiven
                      ? "border-orange-600 bg-orange-50 dark:border-orange-400 dark:bg-orange-950/40"
                      : ""
                }`}
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="flex gap-2">
                    <span className="font-semibold">({o.label})</span>
                    <KatexRenderer text={o.text} />
                  </span>
                  {isAnswer && <span className="shrink-0 font-sans text-xs font-bold text-brand-accent">Answer</span>}
                  {isGiven && (
                    <span className="shrink-0 font-sans text-xs font-bold text-orange-800 dark:text-orange-200">Your answer</span>
                  )}
                </span>
                {o.imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={o.imageUrl} alt={`Option ${o.label}`} className="mt-2 max-h-40 w-auto" loading="lazy" />
                )}
              </li>
            );
          })}
        </ul>
        {(q.solution || q.solutionImageUrl) && (
          <div className="border-t pt-3">
            <p className="text-sm font-semibold">Solution</p>
            {q.solution && <BlockText text={q.solution} solution className="mt-1 font-serif" />}
            {q.solutionImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={q.solutionImageUrl} alt={`Solution figure for question ${q.number}`} className="mt-2 max-h-72 w-auto" loading="lazy" />
            )}
          </div>
        )}
        <div className="flex items-center justify-between gap-2 border-t pt-3">
          <span className="text-xs text-muted-foreground">Think our answer is wrong?</span>
          <ReportQuestionDialog questionId={q.id} isLoggedIn={signedIn} />
        </div>
      </div>
    </details>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-white/10 p-2.5">
      <dt className="order-2 text-xs opacity-80">{label}</dt>
      <dd className="text-xl font-bold">{value}</dd>
    </div>
  );
}
