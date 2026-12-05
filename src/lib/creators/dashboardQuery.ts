/**
 * /dashboard/creators' reads (migration 0319). Service role, superadmin pages
 * only. The money is creatorStatementFor, the same reader as
 * `npm run creators -- report`, so the page and the script always agree.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { readInChunks } from "@/lib/supabase/readInChunks";
import type { CreatorStatement } from "./commission";
import { readCreatorFriendJoins, readCreators, type Creator } from "./service";
import { creatorPassActive, readApplications, readCreatorVideos, type ApplicationRow, type CreatorVideo } from "./applications";
import { creatorStatementFor, type FetchFee } from "./statement";
import type { CreatorPlatform } from "./apply";
import { applicantProfileLine, saleCounts, signupsByDay, signupsSince } from "./dashboard";

export type ApplicationView = ApplicationRow & { profile: string };

export type CreatorRowView = {
  userId: string;
  handle: string;
  pct: number;
  startedAt: string;
  endedAt: string | null;
  platform: CreatorPlatform | null;
  channel: string | null;
  signups7: number;
  signupsAll: number;
  buyers: number;
  purchases: number;
  salesPaise: number;
  owedPaise: number;
  paidPaise: number;
  videosChecked: number;
  videosWaiting: number;
  passActive: boolean;
};

export type CreatorsOverview = {
  seats: { used: number; cap: number };
  pending: ApplicationView[];
  decided: ApplicationView[];
  creators: CreatorRowView[];
  totals: { students: number; buyers: number; salesPaise: number; owedPaise: number };
};

async function readProfiles(admin: SupabaseClient, ids: readonly string[]) {
  const rows = await readInChunks<{ user_id: string; stage: string | null; target_exams: string[] | null; focus_exam: string | null }>(
    ids,
    (part, from, to) =>
      admin.from("student_profiles").select("user_id, stage, target_exams, focus_exam").in("user_id", part).order("user_id").range(from, to)
  );
  return new Map(
    rows.map((r) => [r.user_id, applicantProfileLine(r.stage, [...(r.focus_exam ? [r.focus_exam] : []), ...(r.target_exams ?? [])])])
  );
}

async function seats(admin: SupabaseClient): Promise<{ used: number; cap: number }> {
  const [settings, count] = await Promise.all([
    admin.from("creator_settings").select("seat_cap").maybeSingle(),
    admin.from("creators").select("user_id", { count: "exact", head: true }),
  ]);
  if (settings.error) throw new Error(`creator seats read: ${settings.error.message}`);
  if (count.error) throw new Error(`creator seats read: ${count.error.message}`);
  return { used: count.count ?? 0, cap: (settings.data as { seat_cap: number } | null)?.seat_cap ?? 0 };
}

type CreatorFacts = {
  joins: { friendId: string; joinedAt: string }[];
  statement: CreatorStatement;
  videos: CreatorVideo[];
  passActive: boolean;
};

async function creatorFacts(admin: SupabaseClient, c: Creator, asOf: Date, fetchFee: FetchFee): Promise<CreatorFacts> {
  const [joins, statement, videos, passActive] = await Promise.all([
    readCreatorFriendJoins(admin, c.userId),
    creatorStatementFor(admin, c, asOf, fetchFee),
    readCreatorVideos(admin, c.userId),
    creatorPassActive(admin, c.userId),
  ]);
  return { joins, statement, videos, passActive };
}

/** At most `limit` creators read at once: up to 100 creators, several reads each. Keeps order. */
async function mapLimited<T, R>(xs: readonly T[], limit: number, f: (x: T) => Promise<R>): Promise<R[]> {
  const out = new Array<R>(xs.length);
  let next = 0;
  const worker = async () => {
    while (next < xs.length) {
      const i = next++;
      out[i] = await f(xs[i]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, xs.length) }, worker));
  return out;
}

export async function loadCreatorsOverview(admin: SupabaseClient, asOf: Date, fetchFee: FetchFee): Promise<CreatorsOverview> {
  const [apps, creators, seat] = await Promise.all([readApplications(admin), readCreators(admin), seats(admin)]);
  const profiles = await readProfiles(admin, apps.map((a) => a.userId));
  const views = apps.map((a) => ({ ...a, profile: profiles.get(a.userId) ?? "No profile yet" }));
  const byUser = new Map(apps.map((a) => [a.userId, a]));

  const rows = await mapLimited(creators, 5, async (c): Promise<CreatorRowView> => {
    const f = await creatorFacts(admin, c, asOf, fetchFee);
    const counts = saleCounts(f.statement.lines);
    const app = byUser.get(c.userId);
    return {
      userId: c.userId,
      handle: c.handle,
      pct: c.pct,
      startedAt: c.startedAt,
      endedAt: c.endedAt,
      platform: app?.platform ?? null,
      channel: app?.channel ?? null,
      signups7: signupsSince(f.joins.map((j) => j.joinedAt), asOf, 7),
      signupsAll: f.joins.length,
      ...counts,
      owedPaise: Math.max(0, f.statement.owedPaise),
      paidPaise: f.statement.paidPaise,
      videosChecked: f.videos.filter((v) => v.status === "ok").length,
      videosWaiting: f.videos.filter((v) => v.status === "pending").length,
      passActive: f.passActive,
    };
  });
  rows.sort((a, b) => b.signupsAll - a.signupsAll || a.handle.localeCompare(b.handle));

  return {
    seats: seat,
    pending: views.filter((v) => v.status === "pending").reverse(),
    decided: views.filter((v) => v.status !== "pending").slice(0, 20),
    creators: rows,
    totals: {
      students: rows.reduce((t, r) => t + r.signupsAll, 0),
      buyers: rows.reduce((t, r) => t + r.buyers, 0),
      salesPaise: rows.reduce((t, r) => t + r.salesPaise, 0),
      owedPaise: rows.reduce((t, r) => t + r.owedPaise, 0),
    },
  };
}

export type CreatorDetail = {
  creator: Creator;
  application: ApplicationRow | null;
  days: { day: string; n: number }[];
  joinedAll: number;
  studiedThisWeek: number;
  statement: CreatorStatement;
  counts: { buyers: number; purchases: number; salesPaise: number };
  videos: CreatorVideo[];
  passActive: boolean;
  payouts: { amountPaise: number; paidAt: string; reference: string }[];
};

export async function loadCreatorDetail(
  admin: SupabaseClient,
  handle: string,
  asOf: Date,
  fetchFee: FetchFee
): Promise<CreatorDetail | null> {
  const { data, error } = await admin
    .from("creators")
    .select("user_id, handle, commission_pct, started_at, ended_at, note")
    .eq("handle", handle)
    .maybeSingle();
  if (error) throw new Error(`creator read: ${error.message}`);
  if (!data) return null;
  const r = data as { user_id: string; handle: string; commission_pct: number; started_at: string; ended_at: string | null; note: string | null };
  const creator: Creator = { userId: r.user_id, handle: r.handle, pct: r.commission_pct, startedAt: r.started_at, endedAt: r.ended_at, note: r.note };

  const [facts, app, payouts] = await Promise.all([
    creatorFacts(admin, creator, asOf, fetchFee),
    admin
      .from("creator_applications")
      .select("id, user_id, name, mobile, platform, channel, followers, status, reject_reason, created_at, decided_at")
      .eq("user_id", creator.userId)
      .maybeSingle(),
    admin.from("creator_payouts").select("amount_paise, paid_at, reference").eq("creator_id", creator.userId).order("paid_at", { ascending: false }),
  ]);
  if (app.error) throw new Error(`creator application read: ${app.error.message}`);
  if (payouts.error) throw new Error(`creator payouts read: ${payouts.error.message}`);

  // Students who joined through them and did anything on PYQ Vault this week.
  const since = new Date(asOf.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const active = await readInChunks<{ user_id: string }>(
    facts.joins.map((j) => j.friendId),
    (part, from, to) =>
      admin.from("user_activity").select("user_id").in("user_id", part).gte("created_at", since).order("id").range(from, to)
  );

  const a = app.data as Record<string, unknown> | null;
  return {
    creator,
    application: a
      ? {
          id: a.id as string,
          userId: a.user_id as string,
          name: a.name as string,
          mobile: a.mobile as string,
          platform: a.platform as ApplicationRow["platform"],
          channel: a.channel as string,
          followers: a.followers as number,
          status: a.status as ApplicationRow["status"],
          rejectReason: a.reject_reason as string | null,
          createdAt: a.created_at as string,
          decidedAt: a.decided_at as string | null,
        }
      : null,
    days: signupsByDay(facts.joins.map((j) => j.joinedAt), asOf, 30),
    joinedAll: facts.joins.length,
    studiedThisWeek: new Set(active.map((x) => x.user_id)).size,
    statement: facts.statement,
    counts: saleCounts(facts.statement.lines),
    videos: facts.videos,
    passActive: facts.passActive,
    payouts: ((payouts.data ?? []) as { amount_paise: number; paid_at: string; reference: string }[]).map((p) => ({
      amountPaise: p.amount_paise,
      paidAt: p.paid_at,
      reference: p.reference,
    })),
  };
}
