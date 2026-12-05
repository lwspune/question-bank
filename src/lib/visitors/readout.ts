/**
 * Visitor numbers from our own counter (site_events, migration 0318) for
 * /dashboard/growth and `npm run visitors`. The counting happens in SQL
 * (site_visitors_daily, site_visitors_top), so no row cap applies. Service
 * role only. Null from the loader when the read fails, so the page still renders.
 *
 * READ EVERY NUMBER AS A FLOOR: ad blockers and JavaScript-off browsers send
 * nothing, and bots are left out by name. The counter started on the day it
 * shipped after the 2026-12-04 move to AWS; Vercel's figures before that were
 * counted by a different system and do not line up exactly.
 * Spec: tests/visitors-readout.test.ts.
 */
import type { SupabaseClient } from "@supabase/supabase-js";

export type VisitorDay = {
  day: string;
  visitors: number;
  indiaVisitors: number;
  signedInVisitors: number;
  pageViews: number;
  signups: number;
};

export type TopRow = { key: string; visitors: number; views: number };

export type VisitorsReadout = {
  from: string;
  to: string;
  days: VisitorDay[];
  /** The last 7 days (to inclusive). */
  pages: TopRow[];
  sources: TopRow[];
  countries: TopRow[];
  devices: TopRow[];
  events: TopRow[];
};

const n = (v: unknown) => Number(v ?? 0) || 0;

export function toVisitorDays(rows: unknown): VisitorDay[] {
  if (!Array.isArray(rows)) return [];
  return rows.map((r: Record<string, unknown>) => ({
    day: String(r.day),
    visitors: n(r.visitors),
    indiaVisitors: n(r.india_visitors),
    signedInVisitors: n(r.signed_in_visitors),
    pageViews: n(r.page_views),
    signups: n(r.signups),
  }));
}

export function toTopRows(rows: unknown): TopRow[] {
  if (!Array.isArray(rows)) return [];
  return rows.map((r: Record<string, unknown>) => ({ key: String(r.key), visitors: n(r.visitors), views: n(r.views) }));
}

/** Signups per 100 visitors, one decimal place; null with no visitors. */
export function signupsPer100(signups: number, visitors: number): number | null {
  if (visitors <= 0) return null;
  return Math.round((signups * 1000) / visitors) / 10;
}

/**
 * The last seven days, summed BY DAY: a visitor seen on three days counts three
 * times. That is how the experiments read Vercel ("summed by day per week"), so
 * the per-100 figure stays comparable with their baselines.
 */
export function weekTotals(days: VisitorDay[]) {
  const last = days.slice(-7);
  const sum = (f: (d: VisitorDay) => number) => last.reduce((a, d) => a + f(d), 0);
  const indiaVisitorDays = sum((d) => d.indiaVisitors);
  const signups = sum((d) => d.signups);
  return {
    days: last.length,
    visitorDays: sum((d) => d.visitors),
    indiaVisitorDays,
    pageViews: sum((d) => d.pageViews),
    signups,
    signupsPer100India: signupsPer100(signups, indiaVisitorDays),
  };
}

/** The IST date `back` days before `now`, as YYYY-MM-DD. */
export function istDaysBack(now: Date, back: number): string {
  const ist = new Date(now.getTime() + 5.5 * 3_600_000 - back * 86_400_000);
  return ist.toISOString().slice(0, 10);
}

export async function loadVisitorsReadout(
  admin: SupabaseClient,
  opts: { now?: Date; days?: number; topLimit?: number } = {}
): Promise<VisitorsReadout | null> {
  const now = opts.now ?? new Date();
  const to = istDaysBack(now, 0);
  const from = istDaysBack(now, Math.max(1, opts.days ?? 14) - 1);
  const weekFrom = istDaysBack(now, 6);
  const limit = opts.topLimit ?? 10;
  const top = (dim: string) => admin.rpc("site_visitors_top", { p_from: weekFrom, p_to: to, p_dim: dim, p_limit: limit });

  const [daily, pages, sources, countries, devices, events] = await Promise.all([
    admin.rpc("site_visitors_daily", { p_from: from, p_to: to }),
    top("path"),
    top("source"),
    top("country"),
    top("device"),
    top("event"),
  ]);
  const failed = [daily, pages, sources, countries, devices, events].find((r) => r.error);
  if (failed?.error) {
    console.error("visitors readout failed", failed.error.message);
    return null;
  }
  return {
    from,
    to,
    days: toVisitorDays(daily.data),
    pages: toTopRows(pages.data),
    sources: toTopRows(sources.data),
    countries: toTopRows(countries.data),
    devices: toTopRows(devices.data),
    events: toTopRows(events.data),
  };
}
