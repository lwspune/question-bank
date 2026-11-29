/**
 * Pure core for V's in-app usage readout (/dashboard/chat). The rows live in
 * public.chat_interactions (migration 0127), counted in the database by
 * chat_event_counts() (migration 0300); this only shapes the counts.
 */
import { PREDEFINED_QUESTIONS } from "@/lib/chat/faq";
import { BUILDER_STEP_LABELS } from "@/lib/chat/builderSteps";
import { STEP_TAP_LABELS } from "@/lib/chat/stepChips";

/** One row of chat_event_counts() (migration 0300): rows per event type and button/step id. */
export type ChatEventCount = {
  eventType: "launcher_open" | "faq_click" | "typed_question" | "builder_step" | "hourly_limit" | "step_by_step";
  /** The button tapped (faq_click), the builder step, or the step tap's "<action>:<step>" code. */
  questionId: string | null;
  n: number;
};

/** One typed question with V's reply, as /dashboard/chat lists them (newest first). */
export type TypedQuestion = {
  text: string;
  createdAt: string;
  signedIn: boolean;
  /** The account that typed it; null when signed out. Dashboard only. */
  userId: string | null;
  reply: string | null;
  replySource: "ai" | "ai_failed" | "fallback" | "board" | null;
};

/** Claude Haiku 5.5 list prices, USD per token (lib/chat/anthropic.ts V_MODEL). */
const USD_PER_INPUT_TOKEN = 0.1 / 1_000_000;
const USD_PER_OUTPUT_TOKEN = 0.5 / 1_000_000;
// Prompt cache: a read is a tenth of the input price; a write a quarter extra for 5 minutes, double for an hour.
const USD_PER_CACHE_READ_TOKEN = USD_PER_INPUT_TOKEN * 0.1;
const USD_PER_CACHE_WRITE_TOKEN = USD_PER_INPUT_TOKEN * 1.25;
const USD_PER_CACHE_WRITE_1H_TOKEN = USD_PER_INPUT_TOKEN * 2;

/** One AI answer's cost at list price. Shared with V's test runner (scripts/chat/eval/run.ts). */
export function aiAnswerCostUsd(t: {
  tokensIn?: number | null;
  tokensOut?: number | null;
  cacheReadTokens?: number | null;
  cacheWriteTokens?: number | null;
  /** Part of `cacheWriteTokens`, not added to it. Rows before migration 0180 have none. */
  cacheWrite1hTokens?: number | null;
}): number {
  const writes1h = t.cacheWrite1hTokens ?? 0;
  return (
    (t.tokensIn ?? 0) * USD_PER_INPUT_TOKEN +
    (t.tokensOut ?? 0) * USD_PER_OUTPUT_TOKEN +
    (t.cacheReadTokens ?? 0) * USD_PER_CACHE_READ_TOKEN +
    ((t.cacheWriteTokens ?? 0) - writes1h) * USD_PER_CACHE_WRITE_TOKEN +
    writes1h * USD_PER_CACHE_WRITE_1H_TOKEN
  );
}

export type ChatInteractionSummary = {
  totalOpens: number;
  /** Messages V's hourly limit stopped (0226, since 2026-11-07). */
  totalHourlyLimited: number;
  totalClicks: number;
  byQuestion: { id: string; label: string; count: number }[];
  totalTyped: number;
  /** The practice-test builder's funnel (migration 0157), every step listed. */
  builder: { step: string; label: string; count: number }[];
  /** The step chips (event step_by_step, 0252; 2026-11-15): taps per action, in funnel order. */
  steps: { action: string; label: string; count: number }[];
  /** Explain by the step it was tapped on (1-based), lowest step first: which steps V's explanations rush. */
  explainAt: { step: number; count: number }[];
};

const LABELS = new Map<string, string>(PREDEFINED_QUESTIONS.map((q) => [q.id, q.label]));

/** The tiles and tables of /dashboard/chat from the database's counts (migration 0300), so no row limit applies. */
export function summarizeChatCounts(counts: readonly ChatEventCount[]): ChatInteractionSummary {
  let totalOpens = 0;
  let totalClicks = 0;
  let totalHourlyLimited = 0;
  let totalTyped = 0;
  const clickCounts = new Map<string, number>();
  const builderCounts = new Map<string, number>();
  const stepCounts = new Map<string, number>();
  const explainCounts = new Map<number, number>();
  const add = <K,>(m: Map<K, number>, k: K, n: number) => m.set(k, (m.get(k) ?? 0) + n);

  for (const { eventType, questionId, n } of counts) {
    switch (eventType) {
      case "launcher_open":
        totalOpens += n;
        break;
      // A message the hourly limit stopped (0226): counted apart, never as a button tap.
      case "hourly_limit":
        totalHourlyLimited += n;
        break;
      case "typed_question":
        totalTyped += n;
        break;
      case "builder_step":
        if (questionId) add(builderCounts, questionId, n);
        break;
      // A step tap (0252), coded "<action>:<step>": never an FAQ tap.
      case "step_by_step": {
        const [action, step] = (questionId ?? "").split(":");
        if (action) add(stepCounts, action, n);
        const at = Number(step);
        if (action === "explain" && Number.isInteger(at) && at > 0) add(explainCounts, at, n);
        break;
      }
      case "faq_click":
        totalClicks += n;
        if (questionId) add(clickCounts, questionId, n);
        break;
      // Anything else (a late answer, v_followup) is neither an open nor a tap.
    }
  }

  // A retired question keeps its raw id as the label, so old rows still render.
  const byQuestion = [...clickCounts.entries()]
    .map(([id, count]) => ({ id, label: LABELS.get(id) ?? id, count }))
    .sort((a, b) => b.count - a.count);

  const builder = BUILDER_STEP_LABELS.map(({ step, label }) => ({ step, label, count: builderCounts.get(step) ?? 0 }));

  // The retired "Teach me step by step" actions (open, next, lost, done) stay stored and are not listed.
  const steps = STEP_TAP_LABELS.map(({ action, label }) => ({ action, label, count: stepCounts.get(action) ?? 0 }));
  const explainAt = [...explainCounts.entries()].map(([step, count]) => ({ step, count })).sort((a, b) => a.step - b.step);

  return { totalOpens, totalClicks, byQuestion, totalTyped, builder, steps, explainAt, totalHourlyLimited };
}

/** One India-time day of V's AI use, as chat_ai_usage_by_day() (migration 0162) adds it up. */
export type AiUsageDay = {
  day: string;
  /** AI answers given. */
  answers: number;
  /** Answers that failed part-way: the student got the fixed reply, the tokens were still spent. */
  failed: number;
  tokensIn: number;
  tokensOut: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  cacheWrite1hTokens?: number;
};

export type AiUsageSummary = {
  /** Every day ever: the "AI cost so far" figure. */
  total: { answers: number; failed: number; costUsd: number };
  /** The last DAYS_SHOWN India-time days with any AI use, newest first. */
  days: (AiUsageDay & {
    costUsd: number;
    cachedShare: number | null;
    /** Cost over answers, failed ones included (they were billed too). */
    costPerAnswer: number | null;
    /** Share of input WRITTEN to the cache: the dear part, which the 1-hour cache exists to shrink. */
    writeShare: number | null;
  })[];
  weeks: CostWeeks;
};

export type CostWeek = { from: string; to: string; answers: number; costUsd: number; perAnswerUsd: number | null };

export type CostWeeks = {
  thisWeek: CostWeek;
  lastWeek: CostWeek;
  /** Change in cost per answer, 0.1 = 10% dearer; null when a week had too few answers to compare. */
  change: number | null;
  /** Cost per answer rose more than COST_RISE_FLAG. */
  flagged: boolean;
};

/** A rise in cost per answer above this gets flagged in the weekly review (V_SPEC.md). */
export const COST_RISE_FLAG = 0.2;
/** Fewer answers than this in either week and the change is noise (the first AI week had 2). */
export const MIN_ANSWERS_TO_COMPARE = 20;

const DAYS_SHOWN = 30;
const IST_OFFSET_MS = 330 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Prices V's AI use. The sums come from the database, one row per day, so no
 * row limit can make the total undercount (the old version added up the newest
 * 5,000 rows read). `cachedShare` is the part of the day's input read from the
 * prompt cache: near zero for days means the cache is not hitting.
 */
export function summarizeAiUsage(rows: readonly AiUsageDay[], now: Date): AiUsageSummary {
  const total = { answers: 0, failed: 0, costUsd: 0 };
  for (const r of rows) {
    total.answers += r.answers;
    total.failed += r.failed;
    total.costUsd += aiAnswerCostUsd(r);
  }
  const todayIst = new Date(now.getTime() + IST_OFFSET_MS);
  const cutoff = new Date(todayIst.getTime() - (DAYS_SHOWN - 1) * DAY_MS).toISOString().slice(0, 10);
  const days = rows
    .filter((r) => r.day >= cutoff)
    .sort((a, b) => b.day.localeCompare(a.day))
    .map((r) => {
      const input = r.tokensIn + r.cacheReadTokens + r.cacheWriteTokens;
      const costUsd = aiAnswerCostUsd(r);
      const billed = r.answers + r.failed;
      return {
        ...r,
        costUsd,
        cachedShare: input > 0 ? r.cacheReadTokens / input : null,
        costPerAnswer: billed > 0 ? costUsd / billed : null,
        writeShare: input > 0 ? r.cacheWriteTokens / input : null,
      };
    });
  return { total, days, weeks: compareCostWeeks(rows, now) };
}

/**
 * The Thursday cost line: cost per answer over the last 7 full India-time days
 * against the 7 before. Per answer, not the total: more students asking more
 * is the point, a dearer answer is what to look into. Today is left out, half done.
 */
export function compareCostWeeks(rows: readonly AiUsageDay[], now: Date): CostWeeks {
  const today = new Date(now.getTime() + IST_OFFSET_MS);
  const dayAgo = (n: number) => new Date(today.getTime() - n * DAY_MS).toISOString().slice(0, 10);
  const week = (from: string, to: string): CostWeek => {
    let answers = 0;
    let costUsd = 0;
    for (const r of rows) {
      if (r.day < from || r.day > to) continue;
      answers += r.answers + r.failed;
      costUsd += aiAnswerCostUsd(r);
    }
    return { from, to, answers, costUsd, perAnswerUsd: answers > 0 ? costUsd / answers : null };
  };
  const thisWeek = week(dayAgo(7), dayAgo(1));
  const lastWeek = week(dayAgo(14), dayAgo(8));
  const comparable = thisWeek.answers >= MIN_ANSWERS_TO_COMPARE && lastWeek.answers >= MIN_ANSWERS_TO_COMPARE;
  const change =
    comparable && thisWeek.perAnswerUsd !== null && lastWeek.perAnswerUsd
      ? thisWeek.perAnswerUsd / lastWeek.perAnswerUsd - 1
      : null;
  return { thisWeek, lastWeek, change, flagged: change !== null && change > COST_RISE_FLAG };
}
