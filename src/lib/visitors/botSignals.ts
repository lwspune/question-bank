/**
 * Bot traffic for /dashboard/bots and `npm run bots:smoke` (owner 2026-12-22), from our
 * own counter (site_events) through site_bot_signals (migration 0365), which does all the
 * counting in SQL. Service role only. The loader returns null when the read fails, so the
 * page still renders.
 *
 * The unit is the VISITOR-DAY (one browser on one IST day), as on the growth page. One
 * LOOKS AUTOMATED when it is one page view and nothing else, no referrer, not signed in,
 * from outside India. India's one-view visitor-days are counted apart and never called
 * bots. A suspicion, not a verdict: the CloudFront request log (scripts/aws/
 * request-log-trace.mjs, run on GitHub) is where a pattern gets confirmed.
 * Spec: tests/bot-signals.test.ts.
 */
import type { SupabaseClient } from "@supabase/supabase-js";

export type BotDay = {
  day: string;
  visitors: number;
  automated: number;
  indiaOneView: number;
  direct: number;
  directAutomated: number;
};
export type BotCountry = { country: string; visitors: number; oneView: number; oneViewDesktop: number };
export type BotPage = { path: string; visitors: number };
export type BotHour = { hour: number; automated: number; india: number };
export type BotDevice = { device: string; automated: number; visitors: number };

export type BotSignals = {
  daily: BotDay[];
  countries: BotCountry[];
  pages: BotPage[];
  hours: BotHour[];
  devices: BotDevice[];
};

export type BotRange = { from: string; to: string; breakdownFrom: string };

const n = (v: unknown) => Number(v ?? 0) || 0;
const s = (v: unknown) => (typeof v === "string" ? v : String(v ?? ""));
const list = (v: unknown): Record<string, unknown>[] =>
  Array.isArray(v) ? v.filter((x): x is Record<string, unknown> => !!x && typeof x === "object") : [];

/** The RPC's jsonb as typed sections. A broken payload reads as empty, never a throw. */
export function toBotSignals(raw: unknown): BotSignals {
  const o = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const hours: BotHour[] = Array.from({ length: 24 }, (_, hour) => ({ hour, automated: 0, india: 0 }));
  for (const h of list(o.hours)) {
    const hour = n(h.hour);
    if (Number.isInteger(hour) && hour >= 0 && hour < 24) hours[hour] = { hour, automated: n(h.automated), india: n(h.india) };
  }
  return {
    daily: list(o.daily).map((d) => ({
      day: s(d.day),
      visitors: n(d.visitors),
      automated: n(d.automated),
      indiaOneView: n(d.india_one_view),
      direct: n(d.direct),
      directAutomated: n(d.direct_automated),
    })),
    countries: list(o.countries).map((c) => ({
      country: s(c.country),
      visitors: n(c.visitors),
      oneView: n(c.one_view),
      oneViewDesktop: n(c.one_view_desktop),
    })),
    pages: list(o.pages).map((p) => ({ path: s(p.path), visitors: n(p.visitors) })),
    hours,
    devices: list(o.devices).map((d) => ({ device: s(d.device), automated: n(d.automated), visitors: n(d.visitors) })),
  };
}

const pct = (part: number, whole: number) => (whole > 0 ? (100 * part) / whole : null);

/** Sums of the days from `fromDay` on, with the automated visitor-days taken out. */
export function botWeek(daily: BotDay[], fromDay: string) {
  const days = daily.filter((d) => d.day >= fromDay);
  const sum = (k: keyof Omit<BotDay, "day">) => days.reduce((a, d) => a + d[k], 0);
  const visitors = sum("visitors");
  const automated = sum("automated");
  const direct = sum("direct");
  const directAutomated = sum("directAutomated");
  return {
    days: days.length,
    visitors,
    automated,
    sharePct: pct(automated, visitors),
    visitorsWithout: visitors - automated,
    direct,
    directAutomated,
    directWithout: direct - directAutomated,
    indiaOneView: sum("indiaOneView"),
  };
}

let regionNames: Intl.DisplayNames | null = null;

/** "VN" -> "Vietnam"; "??" (no country known) -> "Unknown"; an unrecognised code stays as it is. */
export function countryName(code: string): string {
  if (!/^[A-Z]{2}$/.test(code)) return "Unknown";
  try {
    regionNames ??= new Intl.DisplayNames(["en"], { type: "region" });
    return regionNames.of(code) ?? code;
  } catch {
    return code;
  }
}

export function countryRows(countries: BotCountry[]) {
  return countries.map((c) => ({
    code: c.country,
    name: countryName(c.country),
    visitors: c.visitors,
    oneView: c.oneView,
    oneViewDesktop: c.oneViewDesktop,
    oneViewPct: pct(c.oneView, c.visitors),
    baseline: c.country === "IN",
  }));
}

/** A short label for the kind of page a path is. */
export function pageKind(path: string): string {
  const seg = path.split("/").filter(Boolean);
  if (seg.length === 0) return "Home";
  switch (seg[0]) {
    case "questions":
      return seg.length >= 5 ? "One question" : seg.length === 4 ? "Chapter questions" : "Exam questions";
    case "question-papers":
      return "Past papers";
    case "notes":
      return "Notes";
    case "browse":
      return "Question bank";
    case "board":
      return "Textbook solutions";
    case "mock":
      return "Mock tests";
    case "blog":
      return "Blog";
    case "exams":
      return "Exam page";
    case "login":
    case "signup":
      return "Sign in";
    default:
      return "Other";
  }
}

// The same rule as parseTarget in scripts/aws/request-log-trace.mjs (the trace job refuses anything else).
const TRACE_PATH = /^\/[A-Za-z0-9\-._~/%]*\*?$/;

/** The command that traces one page in CloudFront's request log, a week back; null if the job would refuse it. */
export function traceCommand(path: string): string | null {
  if (!TRACE_PATH.test(path) || path.length > 200) return null;
  return `gh workflow run aws-prod.yml -f trace_path=${path} -f trace_hours=168`;
}

/** Subsets larger than their whole: none in a sound readout. The smoke throws on any. */
export function checkBotSignals(sig: BotSignals): string[] {
  const out: string[] = [];
  for (const d of sig.daily) {
    if (d.automated > d.visitors) out.push(`${d.day}: automated ${d.automated} > visitors ${d.visitors}`);
    if (d.automated + d.indiaOneView > d.visitors) out.push(`${d.day}: automated + India one-view > visitors`);
    if (d.direct > d.visitors) out.push(`${d.day}: direct ${d.direct} > visitors ${d.visitors}`);
    if (d.directAutomated > d.direct || d.directAutomated > d.automated) out.push(`${d.day}: direct automated is more than direct or automated`);
  }
  for (const c of sig.countries) {
    if (c.oneView > c.visitors) out.push(`${c.country}: one-view ${c.oneView} > visitors ${c.visitors}`);
    if (c.oneViewDesktop > c.oneView) out.push(`${c.country}: one-view on desktop ${c.oneViewDesktop} > one-view ${c.oneView}`);
  }
  for (const d of sig.devices) if (d.automated > d.visitors) out.push(`${d.device}: automated ${d.automated} > visitors ${d.visitors}`);
  return out;
}

const istDay = (now: Date, back: number) => new Date(now.getTime() + 5.5 * 3_600_000 - back * 86_400_000).toISOString().slice(0, 10);

/** 14 full IST days ending yesterday; the breakdown sections cover the last 7 of them. */
export function botRange(now: Date): BotRange {
  return { from: istDay(now, 14), to: istDay(now, 1), breakdownFrom: istDay(now, 7) };
}

export async function loadBotSignals(
  admin: SupabaseClient,
  opts: { now?: Date } = {}
): Promise<{ range: BotRange; signals: BotSignals } | null> {
  const range = botRange(opts.now ?? new Date());
  const { data, error } = await admin.rpc("site_bot_signals", {
    p_from: range.from,
    p_to: range.to,
    p_breakdown_from: range.breakdownFrom,
  });
  if (error) {
    console.error("bot signals read failed", error.message);
    return null;
  }
  return { range, signals: toBotSignals(data) };
}
