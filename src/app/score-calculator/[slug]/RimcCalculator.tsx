"use client";

/**
 * The RIMC calculator on /score-calculator/rimc (2026-12-06).
 *
 * Three papers, three ways in: the GK booklet code first (only code D's order
 * is known; lib/scoreCalc/rimc.ts), then GK answers tapped from the booklet
 * (marked exactly), then a self-check of each Maths and English row against our
 * final answer (an estimate). Everything stays on this phone (localStorage); the
 * route keeps the marks only.
 */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ChevronDown, Loader2, MessageCircle, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import BlockText from "@/components/math/BlockText";
import KatexRenderer from "@/components/math/KatexRenderer";
import ReportQuestionDialog from "@/app/browse/ReportQuestionDialog";
import { trackFunnel } from "@/lib/analytics/trackFunnel";
import {
  RIMC_PAPERS,
  RIMC_SITTING,
  codeNumberOf,
  prettyAnswer,
  rimcShareText,
  type BandCheck,
  type GkLabel,
  type RimcPaperResult,
  type RimcWrittenRow,
  type RowCheck,
} from "@/lib/scoreCalc/rimc";
import { RIMC_2026_DEC_ENGLISH, RIMC_2026_DEC_MATHS } from "@/lib/scoreCalc/rimcWritten.generated";
import type { RimcGkView, RimcWrittenView } from "@/lib/scoreCalc/rimcServer";
import type { Standing } from "@/lib/scoreCalc/standing";
import OthersScored from "./OthersScored";
import BookletUpload from "./BookletUpload";
import ReportBox from "./ReportBox";

const CALC = "rimc";
const PAGE = `/score-calculator/${CALC}`;
const STORE_KEY = `score-calc:${RIMC_SITTING.sitting}:v1`;
const RECHECK_KEY = `score-calc:${RIMC_SITTING.sitting}:recheck`;
const GK_N = RIMC_PAPERS.gk.questions;
const GK_GROUP = 15;
const LABELS: GkLabel[] = ["A", "B", "C", "D"];
const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
const ON = "bg-brand text-brand-foreground";
const OFF = "border bg-background text-foreground hover:bg-accent";

type Tab = "gk" | "maths" | "english";
type Saved = { code: string | null; gk: string; maths: string; english: string };
type Result = {
  total: number;
  max: number;
  papers: RimcPaperResult[];
  allPassed: boolean;
  gkWrong: number[];
  gkBlank: number[];
  gkGrace: number[];
  gkQuestions: RimcGkView[];
  writtenReview: Record<string, RimcWrittenView>;
  signedIn: boolean;
  standing: Standing | null;
  answers: Saved;
  /** The student's code order onto code D (null = code D). */
  codeRef: number[] | null;
};

const blank = (n: number) => "-".repeat(n);
const fresh = (): Saved => ({ code: null, gk: blank(GK_N), maths: blank(RIMC_2026_DEC_MATHS.length), english: blank(RIMC_2026_DEC_ENGLISH.length) });

function setAt(s: string, i: number, c: string) {
  return s.slice(0, i) + c + s.slice(i + 1);
}

export default function RimcCalculator({
  practiceHref,
  markedCodes,
  reportPricePaise,
}: {
  practiceHref: string;
  markedCodes: readonly string[];
  /** The full report's price (paywall_settings, 0325), read by the cached page. */
  reportPricePaise: number;
}) {
  const [saved, setSaved] = useState<Saved>(fresh);
  const [tab, setTab] = useState<Tab>("gk");
  const [group, setGroup] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    try {
      const kept = localStorage.getItem(STORE_KEY);
      const parsed = kept ? (JSON.parse(kept) as Saved) : null;
      if (parsed && parsed.gk?.length === GK_N && parsed.maths?.length === RIMC_2026_DEC_MATHS.length && parsed.english?.length === RIMC_2026_DEC_ENGLISH.length) {
        setSaved(parsed);
        if (sessionStorage.getItem(RECHECK_KEY)) {
          sessionStorage.removeItem(RECHECK_KEY);
          void check(parsed);
        }
      }
    } catch {
      /* storage blocked: start empty */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function save(next: Saved) {
    setSaved(next);
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(next));
    } catch {
      /* storage blocked: the answers live only in this tab */
    }
  }

  const live = saved.code !== null && markedCodes.includes(saved.code);
  const gkAnswered = [...saved.gk].filter((c) => c !== "-").length;
  const mathsChecked = [...saved.maths].filter((c) => c !== "-").length;
  const englishChecked = [...saved.english].filter((c) => c !== "-").length;

  async function check(s: Saved = saved) {
    if (!s.code || !markedCodes.includes(s.code)) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/score/rimc", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ code: s.code, gk: s.gk, maths: s.maths, english: s.english }),
      });
      const data = await res.json().catch(() => null);
      if (!data?.ok) {
        const msg = data?.error ?? "Something went wrong. Try again.";
        setError(msg);
        toast.error(msg);
        trackFunnel("score_calc_check", { calc: CALC, outcome: "error" });
        return;
      }
      setResult({ ...data, signedIn: data.signedIn === true, standing: data.standing ?? null, codeRef: data.codeRef ?? null, answers: s });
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
      /* they tap Check again after signing in */
    }
    trackFunnel("score_calc_compare", { calc: CALC, outcome: "signin" });
    router.push(`/login?next=${encodeURIComponent(PAGE)}`);
  }

  async function share(via: "share" | "whatsapp") {
    if (!result) return;
    const text = rimcShareText({ total: result.total, max: result.max });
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

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-xl border bg-card p-4">
        <h2 className="text-base font-semibold">Your GK booklet code</h2>
        <p className="mt-1 text-sm text-muted-foreground">It is in the box at the top right of the GK cover. Maths and English have no code.</p>
        <div className="mt-3 grid grid-cols-4 gap-2" role="radiogroup" aria-label="GK booklet code">
          {RIMC_SITTING.allCodes.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-label={`Booklet code ${c}`}
              aria-checked={saved.code === c}
              onClick={() => save({ ...saved, code: c })}
              className={`h-12 rounded-lg text-lg font-bold ${FOCUS} ${saved.code === c ? ON : OFF}`}
            >
              {c}
            </button>
          ))}
        </div>
        {saved.code !== null && !live && (
          <>
            <p className="mt-3 text-sm font-semibold">We don&rsquo;t have code {saved.code} yet</p>
            <BookletUpload calculator="rimc" code={saved.code} page={PAGE} pages="pages 2 to 14" />
            <p className="mt-2 text-xs text-muted-foreground">
              Meanwhile you can check your Maths and English below; they stay saved on this phone.
            </p>
          </>
        )}
      </section>

      {saved.code !== null && (
        <section className="rounded-xl border bg-card">
          <div className="grid grid-cols-3 gap-2 border-b p-3" role="tablist" aria-label="Papers">
            {(
              [
                ["gk", `GK ${gkAnswered}/${GK_N}`],
                ["maths", `Maths ${mathsChecked}/${RIMC_2026_DEC_MATHS.length}`],
                ["english", `English ${englishChecked}/${RIMC_2026_DEC_ENGLISH.length}`],
              ] as [Tab, string][]
            ).map(([t, label]) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`h-11 rounded-lg text-sm font-semibold ${FOCUS} ${tab === t ? ON : OFF}`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "gk" &&
            (live ? (
              <GkGrid gk={saved.gk} group={group} setGroup={setGroup} onPick={(i, l) => save({ ...saved, gk: setAt(saved.gk, i, saved.gk[i] === l ? "-" : l) })} />
            ) : (
              <p className="p-4 text-sm text-muted-foreground">GK for code {saved.code} is coming. Check Maths and English meanwhile.</p>
            ))}
          {tab === "maths" && (
            <WrittenList rows={RIMC_2026_DEC_MATHS} checks={saved.maths} onSet={(i, c) => save({ ...saved, maths: setAt(saved.maths, i, c) })} />
          )}
          {tab === "english" && (
            <WrittenList rows={RIMC_2026_DEC_ENGLISH} checks={saved.english} onSet={(i, c) => save({ ...saved, english: setAt(saved.english, i, c) })} />
          )}
        </section>
      )}

      {saved.code !== null && (
        // On a phone the MobileTabBar (h-14 + safe area, sm:hidden) is fixed at the bottom: sit above it.
        <div className="sticky bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-10 -mx-4 border-t bg-background/95 px-4 py-3 backdrop-blur sm:bottom-0 sm:mx-0 sm:rounded-xl sm:border">
          <Button className="w-full" size="lg" onClick={() => check()} disabled={busy || !live || gkAnswered + mathsChecked + englishChecked === 0}>
            {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {busy ? "Marking your answers" : "See my score"}
          </Button>
          <p className="mt-1.5 text-center text-xs text-muted-foreground">
            {live ? "Saved on this phone. Tap a choice again to clear it." : `Scores open for code ${saved.code} once we have its order.`}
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
          <ResultView result={result} onShare={share} onSignIn={signInToCompare} practiceHref={practiceHref} reportPricePaise={reportPricePaise} />
        </div>
      )}
    </div>
  );
}

function GkGrid({ gk, group, setGroup, onPick }: { gk: string; group: number; setGroup: (g: number) => void; onPick: (i: number, l: GkLabel) => void }) {
  const groups = Math.ceil(GK_N / GK_GROUP);
  const first = group * GK_GROUP + 1;
  const last = Math.min(GK_N, first + GK_GROUP - 1);
  return (
    <div>
      <div className="grid grid-cols-5 gap-1.5 p-3" role="tablist" aria-label="GK questions">
        {Array.from({ length: groups }, (_, g) => (
          <button
            key={g}
            type="button"
            role="tab"
            aria-selected={g === group}
            onClick={() => setGroup(g)}
            className={`h-10 rounded-md text-xs font-semibold ${FOCUS} ${g === group ? ON : OFF}`}
          >
            {g * GK_GROUP + 1}-{Math.min(GK_N, (g + 1) * GK_GROUP)}
          </button>
        ))}
      </div>
      <p className="px-4 text-xs text-muted-foreground">The booklet prints options (1) to (4).</p>
      <ul className="divide-y px-4" role="tabpanel" aria-label={`GK questions ${first} to ${last}`}>
        {Array.from({ length: last - first + 1 }, (_, k) => first + k).map((n) => (
          <li key={n} className="flex items-center gap-2 py-2">
            <span className="w-10 shrink-0 text-sm font-semibold text-muted-foreground">Q{n}</span>
            <div className="grid flex-1 grid-cols-4 gap-2">
              {LABELS.map((l, i) => {
                const on = gk[n - 1] === l;
                return (
                  <button
                    key={l}
                    type="button"
                    aria-label={`Question ${n}, option ${i + 1}`}
                    aria-pressed={on}
                    onClick={() => onPick(n - 1, l)}
                    className={`h-11 rounded-lg text-base font-bold ${FOCUS} ${on ? ON : OFF}`}
                  >
                    ({i + 1})
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
      <div className="border-t p-3">
        {group < groups - 1 ? (
          <Button variant="outline" onClick={() => setGroup(group + 1)}>
            Next: {last + 1}-{Math.min(GK_N, last + GK_GROUP)}
          </Button>
        ) : (
          <span className="text-sm text-muted-foreground">That was the last GK question.</span>
        )}
      </div>
    </div>
  );
}

const ROW_CHOICES: { c: RowCheck; label: string; on: string }[] = [
  { c: "R", label: "Right", on: "border-green-700 bg-green-100 text-green-900 dark:bg-green-950/50 dark:text-green-100" },
  { c: "P", label: "Partly", on: "border-amber-700 bg-amber-100 text-amber-900 dark:bg-amber-950/50 dark:text-amber-100" },
  { c: "W", label: "Wrong", on: "border-red-700 bg-red-100 text-red-900 dark:bg-red-950/50 dark:text-red-100" },
];
const BAND_CHOICES: { c: BandCheck; label: string; on: string }[] = [
  { c: "G", label: "Good", on: "border-green-700 bg-green-100 text-green-900 dark:bg-green-950/50 dark:text-green-100" },
  { c: "A", label: "Average", on: "border-amber-700 bg-amber-100 text-amber-900 dark:bg-amber-950/50 dark:text-amber-100" },
  { c: "W", label: "Weak", on: "border-red-700 bg-red-100 text-red-900 dark:bg-red-950/50 dark:text-red-100" },
];

function WrittenList({ rows, checks, onSet }: { rows: readonly RimcWrittenRow[]; checks: string; onSet: (i: number, c: string) => void }) {
  return (
    <div>
      <p className="px-4 pt-3 text-xs leading-relaxed text-muted-foreground">
        Right = full marks, Partly = half (on answers worth more than 1 mark), Wrong = 0. Writing tasks: Good 8, Average
        6, Weak 3 out of 10. An examiner marks your working, so this is an estimate.
      </p>
      <ul className="divide-y px-4">
        {rows.map((r, i) => {
          // A 1-mark answer is right or wrong; "Partly" only where marks can be split.
          const choices = r.open ? BAND_CHOICES : r.marks === 1 ? ROW_CHOICES.filter((c) => c.c !== "P") : ROW_CHOICES;
          return (
            <li key={r.label} className="flex flex-col gap-2 py-3">
              <div className="flex justify-between gap-2 text-sm">
                <span className="font-semibold">{r.label.replace(/^Q\./, "Q")}</span>
                <span className="text-muted-foreground">
                  {r.marks} {r.marks === 1 ? "mark" : "marks"}
                </span>
              </div>
              <p className="text-sm">
                {r.open ? (
                  <span className="text-muted-foreground">Writing task: how well did you do?</span>
                ) : (
                  <>
                    <span className="text-muted-foreground">Our answer: </span>
                    <span className="font-serif">{prettyAnswer(r.finalAnswer)}</span>
                  </>
                )}
              </p>
              <div className={`grid gap-2 ${choices.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
                {choices.map((ch) => {
                  const on = checks[i] === ch.c;
                  return (
                    <button
                      key={ch.c}
                      type="button"
                      aria-pressed={on}
                      aria-label={`${r.label}: ${ch.label}`}
                      onClick={() => onSet(i, on ? "-" : ch.c)}
                      className={`h-11 rounded-lg border text-sm font-semibold ${FOCUS} ${on ? ch.on : OFF}`}
                    >
                      {ch.label}
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ResultView({
  result,
  onShare,
  onSignIn,
  practiceHref,
  reportPricePaise,
}: {
  result: Result;
  onShare: (via: "share" | "whatsapp") => void;
  onSignIn: () => void;
  practiceHref: string;
  reportPricePaise: number;
}) {
  const gkById = new Map(result.gkQuestions.map((q) => [q.number, q]));
  const toReview = [...result.gkWrong, ...result.gkBlank];
  const writtenRows = [
    ...RIMC_2026_DEC_MATHS.map((r, i) => ({ r, check: result.answers.maths[i], paper: "Maths" })),
    ...RIMC_2026_DEC_ENGLISH.map((r, i) => ({ r, check: result.answers.english[i], paper: "English" })),
  ].filter((x) => result.writtenReview[x.r.questionId]);

  return (
    <section aria-live="polite" className="flex flex-col gap-4">
      <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
        <p className="text-sm opacity-80">{RIMC_SITTING.title} · estimated written score</p>
        <p className="mt-1 flex items-baseline gap-2">
          <span className="text-5xl font-bold leading-none">{result.total}</span>
          <span className="text-lg opacity-80">/ {result.max}</span>
        </p>
        <p className="mt-3 text-sm leading-relaxed opacity-90">
          {result.allPassed
            ? "On course to pass all three papers."
            : "Below the pass mark in at least one paper on these answers."}{" "}
          GK is marked on PYQ Vault&rsquo;s key; Maths and English are your own estimate.
        </p>
      </div>

      <div className="rounded-xl border bg-card p-4 sm:p-6">
        <h2 className="text-base font-semibold">Paper by paper</h2>
        <ul className="mt-3 flex flex-col gap-4">
          {result.papers.map((p) => (
            <li key={p.key}>
              <div className="flex justify-between text-sm">
                <span className="font-medium">{p.label}</span>
                <span className="font-semibold">
                  {p.marks} / {p.max}
                </span>
              </div>
              <div className="relative mt-1.5 h-2 rounded bg-muted" aria-hidden>
                <div className={`h-2 rounded ${p.passed ? "bg-brand" : "bg-amber-600"}`} style={{ width: `${Math.max(0, (p.marks / p.max) * 100)}%` }} />
                <div className="absolute -top-1 h-4 w-0.5 bg-foreground" style={{ left: `${(p.pass / p.max) * 100}%` }} />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {p.passed ? "Above" : "Below"} the pass mark of {p.pass}
                {!p.exact && ` · ${p.checked} of ${p.rows} checked`}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Pass marks from RIMC&rsquo;s written result of June 2025. You must pass all three papers to be called for the viva-voce.
          {result.gkGrace.length > 0 && ` GK includes a mark for Q${result.gkGrace.join(", Q")}, which has two right options as printed.`}
        </p>
      </div>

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

      <ReportBox pricePaise={reportPricePaise} answers={{ code: result.answers.code ?? "D", gk: result.answers.gk, maths: result.answers.maths, english: result.answers.english }} page={PAGE} />

      <OthersScored signedIn={result.signedIn} standing={result.standing} total={result.total} max={result.max} onSignIn={onSignIn} />

      {toReview.length > 0 && (
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">
            GK: {result.gkWrong.length} wrong
            {result.gkBlank.length > 0 && <span className="font-normal text-muted-foreground">, {result.gkBlank.length} left blank</span>}
          </h2>
          {toReview.map((n) => {
            // n is a code D number; the student's answers and booklet are in their own code's order.
            const q = gkById.get(n);
            const own = codeNumberOf(n, result.codeRef);
            const given = result.answers.gk[own - 1];
            return q ? <GkReview key={n} q={q} own={own} given={given === "-" ? null : (given as GkLabel)} /> : null;
          })}
        </div>
      )}

      {writtenRows.length > 0 && (
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Maths and English to look at again</h2>
          {writtenRows.map(({ r, check, paper }) => (
            <WrittenReview key={r.questionId} row={r} view={result.writtenReview[r.questionId]} paper={paper} partly={check === "P"} />
          ))}
        </div>
      )}

      <div className="rounded-xl border border-brand/30 bg-brand/5 p-4 sm:p-6">
        <h2 className="text-base font-semibold">Every RIMC paper, with answers explained</h2>
        <p className="mt-2 text-sm leading-relaxed">Earlier RIMC papers chapter by chapter, free.</p>
        <Button asChild size="lg" className="mt-3">
          <Link href={practiceHref}>RIMC questions</Link>
        </Button>
      </div>
    </section>
  );
}

const OPTION_NUMBER: Record<string, string> = { A: "(1)", B: "(2)", C: "(3)", D: "(4)" };

function GkReview({ q, own, given }: { q: RimcGkView; own: number; given: GkLabel | null }) {
  return (
    <details className="group rounded-xl border bg-card">
      <summary className={`flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl p-4 ${FOCUS}`}>
        <span className="flex flex-col">
          <span className="text-sm font-semibold">GK Q{own}</span>
          <span className="mt-0.5 text-xs text-muted-foreground">
            {given ? `You: ${OPTION_NUMBER[given]} · Answer: ${q.answer ? OPTION_NUMBER[q.answer] : "?"}` : `Left blank · Answer: ${q.answer ? OPTION_NUMBER[q.answer] : "?"}`}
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
                className={`rounded-lg border p-3 font-serif ${isAnswer ? "border-brand bg-brand/10" : isGiven ? "border-orange-600 bg-orange-50 dark:border-orange-400 dark:bg-orange-950/40" : ""}`}
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="flex gap-2">
                    <span className="font-semibold">{OPTION_NUMBER[o.label] ?? o.label}</span>
                    <KatexRenderer text={o.text} />
                  </span>
                  {isAnswer && <span className="shrink-0 font-sans text-xs font-bold text-brand-accent">Answer</span>}
                  {isGiven && <span className="shrink-0 font-sans text-xs font-bold text-orange-800 dark:text-orange-200">Your answer</span>}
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

function WrittenReview({ row, view, paper, partly }: { row: RimcWrittenRow; view: RimcWrittenView; paper: string; partly: boolean }) {
  return (
    <details className="group rounded-xl border bg-card">
      <summary className={`flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl p-4 ${FOCUS}`}>
        <span className="flex flex-col">
          <span className="text-sm font-semibold">
            {paper} {row.label.replace(/^Q\./, "Q")} · {row.marks} marks
          </span>
          <span className="mt-0.5 text-xs text-muted-foreground">
            {partly ? "Partly right" : "Wrong"} · Answer: {prettyAnswer(row.finalAnswer)}
          </span>
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
      </summary>
      <div className="flex flex-col gap-3 border-t p-4">
        {view.context && <BlockText text={view.context} className="font-serif" />}
        <BlockText text={view.text} className="font-serif" />
        {view.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={view.imageUrl} alt={`Figure for ${paper} ${row.label}`} className="max-h-72 w-auto self-start" loading="lazy" />
        )}
        {view.solution && (
          <div className="border-t pt-3">
            <p className="text-sm font-semibold">Worked solution</p>
            <BlockText text={view.solution} solution className="mt-1 font-serif" />
          </div>
        )}
        <div className="flex items-center justify-between gap-2 border-t pt-3">
          <span className="text-xs text-muted-foreground">Think our answer is wrong?</span>
          <ReportQuestionDialog questionId={view.id} />
        </div>
      </div>
    </details>
  );
}
