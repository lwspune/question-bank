"use client";

/**
 * The CLAT 2027 calculator on /score-calculator/clat (2026-12-07).
 *
 * The Consortium marks a paper OMR sheet, so the student picks their booklet's
 * set (O, *, ^ or #) and taps the 120 answers they marked, twenty at a time,
 * in THEIR set's numbering. The set and answers stay on this phone
 * (localStorage), so when the page switches to the Consortium's key one tap
 * re-checks them; they are never stored on our side (POST /api/score/clat
 * keeps the marks only). The reply speaks in Set O numbers; this card shows
 * every number in the student's own set (setNumber).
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
  CLAT_CALC_PAPER,
  CLAT_CALC_SECTIONS,
  CLAT_QUESTION_COUNT,
  CLAT_SETS,
  CLAT_SITTING,
  clatShareText,
  encodeAnswers,
  keyName,
  parseAnswers,
  parseSet,
  setNumber,
  type ClatLabel,
  type ClatSet,
  type KeyBy,
} from "@/lib/scoreCalc/clat";
import { CLAT_SET_HINT } from "@/lib/scoreCalc/clatSets";
import type { ClatQuestionView } from "@/lib/scoreCalc/clatServer";
import type { Score } from "@/lib/scoreCalc/score";
import type { Standing } from "@/lib/scoreCalc/standing";
import OthersScored from "./OthersScored";

const CALC = "clat";
const STORE_KEY = `score-calc:${CLAT_SITTING.sitting}:answers`;
const SET_KEY = `score-calc:${CLAT_SITTING.sitting}:set`;
/** Set before "Sign in to compare": back from sign-in, the saved answers are checked again at once. */
const RECHECK_KEY = `score-calc:${CLAT_SITTING.sitting}:recheck`;
const PAGE = `/score-calculator/${CALC}`;
const LABELS: ClatLabel[] = ["A", "B", "C", "D"];
const PER_GROUP = 20;
const GROUPS = Array.from({ length: CLAT_QUESTION_COUNT / PER_GROUP }, (_, i) => i);
const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

type Result = {
  set: ClatSet;
  /** The answers as they were when checked, in the student's set numbering. */
  answers: (ClatLabel | null)[];
  keyBy: KeyBy;
  score: Score;
  /** Set O numbers, as the API replies. */
  wrong: number[];
  blank: number[];
  grace: number[];
  argued: { number: number; gain: number }[];
  upTo: number;
  questions: ClatQuestionView[];
  signedIn: boolean;
  /** How others scored (migration 0302); null signed out or when the read failed. */
  standing: Standing | null;
};

const empty = (): (ClatLabel | null)[] => Array.from({ length: CLAT_QUESTION_COUNT }, () => null);
const sectionLabel = (oNumber: number) => CLAT_CALC_SECTIONS.find((s) => oNumber >= s.from && oNumber <= s.to)?.label ?? "";
/** Marks in quarters print as 117.75, never 117.75000001. */
const marks = (n: number) => String(Math.round(n * 100) / 100);

export default function ClatCalculator({ practiceHref }: { practiceHref: string }) {
  const [set, setSet] = useState<ClatSet | null>(null);
  const [answers, setAnswers] = useState<(ClatLabel | null)[]>(empty);
  const [group, setGroup] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [clearArmed, setClearArmed] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // The set and answers kept on this phone come back. Back from "Sign in to
  // compare", they are checked again at once.
  useEffect(() => {
    try {
      const keptSet = parseSet(localStorage.getItem(SET_KEY));
      const kept = localStorage.getItem(STORE_KEY);
      const parsed = kept ? parseAnswers(kept) : null;
      if (keptSet) setSet(keptSet);
      if (parsed?.ok) setAnswers(parsed.answers);
      if (sessionStorage.getItem(RECHECK_KEY)) {
        sessionStorage.removeItem(RECHECK_KEY);
        if (keptSet && parsed?.ok) void check(keptSet, parsed.answers);
      }
    } catch {
      /* storage blocked: start empty */
    }
  }, []);

  // Saved only when the student changes something, never from an effect (see
  // HomiBhabhaCalculator: an effect wrote the empty grid over saved answers).
  function save(next: (ClatLabel | null)[]) {
    setAnswers(next);
    try {
      localStorage.setItem(STORE_KEY, encodeAnswers(next));
    } catch {
      /* storage blocked: the answers live only in this tab */
    }
  }

  function chooseSet(s: ClatSet) {
    setSet(s);
    setResult(null);
    try {
      localStorage.setItem(SET_KEY, s);
    } catch {
      /* storage blocked */
    }
    // On a phone the four sets fill the screen: bring the answer grid up.
    requestAnimationFrame(() => gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  const answered = answers.filter((a) => a !== null).length;

  function pick(n: number, label: ClatLabel) {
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

  async function check(s: ClatSet | null = set, sheet: (ClatLabel | null)[] = answers) {
    if (!s) {
      const msg = "Pick the set printed on your booklet first.";
      setError(msg);
      toast.error(msg);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/score/clat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ set: s, answers: encodeAnswers(sheet) }),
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
        set: s,
        answers: sheet,
        keyBy: data.keyBy,
        score: data.score,
        wrong: data.wrong,
        blank: data.blank,
        grace: data.grace,
        argued: data.argued ?? [],
        upTo: data.upTo,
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
    const text = clatShareText({ total: result.score.total, max: result.score.max, keyBy: result.keyBy });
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
      <fieldset className="rounded-xl border bg-card p-4">
        <legend className="px-1 text-sm font-semibold">1. Your booklet&rsquo;s set</legend>
        <p className="text-sm text-muted-foreground">
          The symbol printed on your question booklet. The four sets have the same questions in a different order.
        </p>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Booklet set">
          {CLAT_SETS.map((s) => {
            const on = set === s;
            return (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => chooseSet(s)}
                className={`flex items-start gap-3 rounded-lg p-3 text-left ${FOCUS} ${
                  on ? "border-2 border-brand bg-brand/10" : "border bg-background hover:bg-accent"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-xl font-bold ${
                    on ? "bg-brand text-brand-foreground" : "bg-muted text-foreground"
                  }`}
                  aria-hidden
                >
                  {s}
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold">Set {s}</span>
                  <span className="mt-0.5 text-xs leading-snug text-muted-foreground">{CLAT_SET_HINT[s]}</span>
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {set && (
        <div ref={gridRef} className="scroll-mt-20 rounded-xl border bg-card">
          <div className="border-b p-4">
            <p className="text-sm font-semibold">2. Your answers, as numbered in Set {set}</p>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="font-semibold">
                {answered} of {CLAT_QUESTION_COUNT} answered
              </span>
              <span className="text-muted-foreground">Saved on this phone</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
              <div className="h-full rounded-full bg-brand" style={{ width: `${(answered / CLAT_QUESTION_COUNT) * 100}%` }} />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-6" role="tablist" aria-label="Questions">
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
                <span className="w-11 shrink-0 text-sm font-semibold text-muted-foreground">Q{n}</span>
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
      )}

      {set && (
        <div className="sticky bottom-0 z-10 -mx-4 border-t bg-background/95 px-4 py-3 backdrop-blur sm:mx-0 sm:rounded-xl sm:border">
          <Button className="w-full" size="lg" onClick={() => check()} disabled={busy}>
            {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {busy ? "Marking your answers" : "Check my score"}
          </Button>
          <p className="mt-1.5 text-center text-xs text-muted-foreground">
            Tap a letter again to clear it. A blank answer gets 0 marks, a wrong one loses 0.25.
          </p>
          {error && (
            <p role="alert" className="mt-2 text-center text-sm text-red-700 dark:text-red-300">
              {error}
            </p>
          )}
        </div>
      )}

      {result && (
        <div ref={resultRef} className="scroll-mt-20">
          <ResultView
            result={result}
            onShare={share}
            onEdit={editAnswers}
            onSignIn={signInToCompare}
            practiceHref={practiceHref}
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
}: {
  result: Result;
  onShare: (via: "share" | "whatsapp") => void;
  onEdit: () => void;
  onSignIn: () => void;
  practiceHref: string;
}) {
  const { score, set } = result;
  const lines = scoreInsights(CLAT_CALC_PAPER, score);
  const byNumber = new Map(result.questions.map((q) => [q.number, q]));
  // Reviewed in the student's own booklet order.
  const mine = (o: number) => setNumber(set, o);
  const toReview = [...result.wrong, ...result.blank].sort((a, b) => mine(a) - mine(b));
  const { signedIn } = useSignedIn();

  return (
    <section aria-live="polite" className="flex flex-col gap-4">
      <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
        <p className="text-sm opacity-80">
          {CLAT_SITTING.title} · Set {set} · {keyName(result.keyBy)}
        </p>
        <p className="mt-1 flex items-baseline gap-2">
          <span className="text-5xl font-bold leading-none">{marks(score.total)}</span>
          <span className="text-lg opacity-80">/ {score.max}</span>
        </p>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          <Stat label="Right" value={score.right + score.bonus} />
          <Stat label="Wrong" value={score.wrong} />
          <Stat label="Left blank" value={score.blank} />
        </dl>
        {result.grace.length > 0 && (
          <p className="mt-3 text-xs leading-relaxed opacity-80">
            Includes {result.grace.length} marks for questions given to everyone (
            {result.grace.map((n) => `Q${mine(n)}`).join(", ")}).
          </p>
        )}
      </div>

      {result.keyBy === "pyqvault" && result.argued.length > 0 && result.upTo > score.total && (
        <div className="rounded-xl border bg-card p-4 sm:p-6">
          <h2 className="text-base font-semibold">Your score could rise to {marks(result.upTo)}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Some questions can be read two ways, and on these your answer is the other reading. If the Consortium&rsquo;s
            key goes your way:
          </p>
          <ul className="mt-2 flex flex-col gap-1 text-sm">
            {[...result.argued]
              .sort((a, b) => mine(a.number) - mine(b.number))
              .map((a) => (
                <li key={a.number}>
                  Q{mine(a.number)} ({sectionLabel(a.number)}): +{marks(a.gain)}
                </li>
              ))}
          </ul>
        </div>
      )}

      <div className="rounded-xl border bg-card p-4 sm:p-6">
        <h2 className="text-base font-semibold">By section</h2>
        <ul className="mt-3 flex flex-col gap-3">
          {score.sections.map((s) => (
            <li key={s.key}>
              <div className="flex justify-between gap-3 text-sm">
                <span>{s.label}</span>
                <span className="shrink-0 font-semibold">
                  {marks(s.marks)} / {s.max}
                </span>
              </div>
              <div className="mt-1.5 h-2 rounded bg-muted" aria-hidden>
                <div className="h-2 rounded bg-brand" style={{ width: `${Math.max(0, (s.marks / s.max) * 100)}%` }} />
              </div>
            </li>
          ))}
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
          <h2 className="text-base font-semibold">When the Consortium&rsquo;s key comes</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The provisional key is due on 9 December. We switch this page to it. Your set and answers stay saved on this
            phone, so come back and tap Check my score again.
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

      <OthersScored signedIn={result.signedIn} standing={result.standing} total={score.total} max={score.max} onSignIn={onSignIn} />

      {toReview.length > 0 && (
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">
            {result.wrong.length > 0 ? `${result.wrong.length} you got wrong` : "Nothing wrong"}
            {result.blank.length > 0 && <span className="font-normal text-muted-foreground">, {result.blank.length} left blank</span>}
          </h2>
          {toReview.map((o) => {
            const q = byNumber.get(o);
            return q ? (
              <ReviewCard
                key={o}
                q={q}
                shown={mine(o)}
                given={result.answers[mine(o) - 1]}
                wrong={result.wrong.includes(o)}
                signedIn={signedIn}
              />
            ) : null;
          })}
        </div>
      )}

      <div className="rounded-xl border border-brand/30 bg-brand/5 p-4 sm:p-6">
        <h2 className="text-base font-semibold">For AILET, or CLAT next year</h2>
        <p className="mt-2 text-sm leading-relaxed">Every CLAT paper since 2022 as a timed test, and as a free PDF.</p>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Button asChild size="lg">
            <Link href={practiceHref}>Take a past paper</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={`${practiceHref}/download`}>Download past papers</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({
  q,
  shown,
  given,
  wrong,
  signedIn,
}: {
  q: ClatQuestionView;
  /** The question's number in the student's set. */
  shown: number;
  given: ClatLabel | null;
  wrong: boolean;
  signedIn: boolean;
}) {
  return (
    <details className="group rounded-xl border bg-card">
      <summary className={`flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl p-4 ${FOCUS}`}>
        <span className="flex flex-col">
          <span className="text-sm font-semibold">
            Q{shown} · {sectionLabel(q.number)}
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
              </li>
            );
          })}
        </ul>
        {q.solution && (
          <div className="border-t pt-3">
            <p className="text-sm font-semibold">Solution</p>
            <BlockText text={q.solution} solution className="mt-1 font-serif" />
          </div>
        )}
        <div className="flex items-center justify-between gap-2 border-t pt-3">
          <span className="text-xs text-muted-foreground">Think our answer is wrong?</span>
          <ReportQuestionDialog questionId={q.id} />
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
