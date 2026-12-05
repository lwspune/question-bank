/**
 * Creator applications, videos and the free Practice Pass (migration 0319).
 * Service role only: the tables have no student grant, so students reach them
 * through /api/me/creator, and the owner through /api/admin/creators.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { handleFromChannel, type CreatorApplication, type CreatorPlatform } from "./apply";

export type ApplicationStatus = "pending" | "approved" | "rejected";

export type ApplicationRow = {
  id: string;
  userId: string;
  name: string;
  mobile: string;
  platform: CreatorPlatform;
  channel: string;
  followers: number;
  status: ApplicationStatus;
  rejectReason: string | null;
  createdAt: string;
  decidedAt: string | null;
};

type Raw = {
  id: string;
  user_id: string;
  name: string;
  mobile: string;
  platform: CreatorPlatform;
  channel: string;
  followers: number;
  status: ApplicationStatus;
  reject_reason: string | null;
  created_at: string;
  decided_at: string | null;
};

const COLS = "id, user_id, name, mobile, platform, channel, followers, status, reject_reason, created_at, decided_at";

const toRow = (r: Raw): ApplicationRow => ({
  id: r.id,
  userId: r.user_id,
  name: r.name,
  mobile: r.mobile,
  platform: r.platform,
  channel: r.channel,
  followers: r.followers,
  status: r.status,
  rejectReason: r.reject_reason,
  createdAt: r.created_at,
  decidedAt: r.decided_at,
});

const UNIQUE = "23505";

/** "sent", or "already" when this account has applied before (one per account, ever). */
export async function submitApplication(
  admin: SupabaseClient,
  userId: string,
  app: CreatorApplication
): Promise<"sent" | "already"> {
  const { error } = await admin.from("creator_applications").insert({
    user_id: userId,
    name: app.name,
    mobile: app.mobile,
    platform: app.platform,
    channel: app.channel,
    followers: app.followers,
    declared_graduate: true,
  });
  if (!error) return "sent";
  if (error.code === UNIQUE) return "already";
  throw new Error(`creator application insert: ${error.message}`);
}

export async function readMyApplication(
  admin: SupabaseClient,
  userId: string
): Promise<{ status: ApplicationStatus; rejectReason: string | null } | null> {
  const { data, error } = await admin
    .from("creator_applications")
    .select("status, reject_reason")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error(`creator application read: ${error.message}`);
  if (!data) return null;
  const r = data as { status: ApplicationStatus; reject_reason: string | null };
  return { status: r.status, rejectReason: r.reject_reason };
}

/** Every application, newest first (the owner's page splits waiting from decided). */
export async function readApplications(admin: SupabaseClient): Promise<ApplicationRow[]> {
  const rows = await readAllPages<Raw>((from, to) =>
    admin.from("creator_applications").select(COLS).order("created_at", { ascending: false }).order("id").range(from, to)
  );
  return rows.map(toRow);
}

/**
 * Approve: the creator gets a handle from their channel. If someone has it, the
 * next free ".2" to ".9". The seat limit and the "still waiting" rule are the
 * database's (approve_creator_application, 0319).
 */
export async function approveApplication(
  admin: SupabaseClient,
  id: string
): Promise<{ ok: true; handle: string } | { ok: false; error: string }> {
  const { data, error } = await admin.from("creator_applications").select("channel, status").eq("id", id).maybeSingle();
  if (error) throw new Error(`creator application read: ${error.message}`);
  if (!data) return { ok: false, error: "No such application." };
  const row = data as { channel: string; status: ApplicationStatus };
  if (row.status !== "pending") return { ok: false, error: "That application is already decided." };
  const base = (handleFromChannel(row.channel) ?? "creator").slice(0, 37);
  for (let n = 1; n <= 9; n++) {
    const handle = n === 1 ? base : `${base}.${n}`;
    const { error: e } = await admin.rpc("approve_creator_application", { p_id: id, p_handle: handle });
    if (!e) return { ok: true, handle };
    if (e.code === UNIQUE && /handle/.test(e.message)) continue;
    if (/seats full/.test(e.message)) return { ok: false, error: "All creator seats are used." };
    if (/not waiting/.test(e.message)) return { ok: false, error: "That application is already decided." };
    if (e.code === UNIQUE) return { ok: false, error: "This account is already a creator." };
    throw new Error(`approve creator: ${e.message}`);
  }
  return { ok: false, error: "Could not find a free handle. Add them with npm run creators instead." };
}

/** True when a waiting application was rejected. */
export async function rejectApplication(admin: SupabaseClient, id: string, reason: string | null): Promise<boolean> {
  const { data, error } = await admin
    .from("creator_applications")
    .update({ status: "rejected", reject_reason: reason?.trim() || null, decided_at: new Date().toISOString() })
    .eq("id", id)
    .eq("status", "pending")
    .select("id");
  if (error) throw new Error(`reject creator application: ${error.message}`);
  return (data ?? []).length > 0;
}

export type CreatorVideo = {
  id: string;
  url: string;
  status: "pending" | "ok" | "invalid";
  invalidReason: string | null;
  createdAt: string;
};

/** "added", "duplicate" (this link is already there) or "full" (20 waiting). */
export async function addCreatorVideo(
  admin: SupabaseClient,
  creatorId: string,
  url: string
): Promise<"added" | "duplicate" | "full"> {
  const { error } = await admin.from("creator_videos").insert({ creator_id: creatorId, url });
  if (!error) return "added";
  if (error.code === UNIQUE) return "duplicate";
  if (/too many videos waiting/.test(error.message)) return "full";
  throw new Error(`creator video insert: ${error.message}`);
}

export async function readCreatorVideos(admin: SupabaseClient, creatorId: string): Promise<CreatorVideo[]> {
  const rows = await readAllPages<{ id: string; url: string; status: CreatorVideo["status"]; invalid_reason: string | null; created_at: string }>(
    (from, to) =>
      admin
        .from("creator_videos")
        .select("id, url, status, invalid_reason, created_at")
        .eq("creator_id", creatorId)
        .order("created_at")
        .order("id")
        .range(from, to)
  );
  return rows.map((r) => ({ id: r.id, url: r.url, status: r.status, invalidReason: r.invalid_reason, createdAt: r.created_at }));
}

/** Mark a video ok or invalid (with an optional reason the creator sees). */
export async function reviewCreatorVideo(
  admin: SupabaseClient,
  id: string,
  ok: boolean,
  reason: string | null
): Promise<boolean> {
  const { data, error } = await admin
    .from("creator_videos")
    .update({
      status: ok ? "ok" : "invalid",
      invalid_reason: ok ? null : reason?.trim() || null,
      decided_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select("id");
  if (error) throw new Error(`review creator video: ${error.message}`);
  return (data ?? []).length > 0;
}

/** The free Practice Pass, by the database's rule (grant_creator_pass, 0319). */
export async function grantCreatorPass(
  admin: SupabaseClient,
  userId: string,
  grantedBy: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const { error } = await admin.rpc("grant_creator_pass", { p_user: userId, p_by: grantedBy });
  if (!error) return { ok: true };
  if (/needs 5 checked videos/.test(error.message)) return { ok: false, error: "It needs 5 checked videos first." };
  if (/not an active creator/.test(error.message)) return { ok: false, error: "They are not an active creator." };
  throw new Error(`grant creator pass: ${error.message}`);
}

/** Is the Practice Pass grant_creator_pass gave still on? */
export async function creatorPassActive(admin: SupabaseClient, userId: string): Promise<boolean> {
  const { data, error } = await admin.from("creators").select("pass_entitlement_id").eq("user_id", userId).maybeSingle();
  if (error) throw new Error(`creator pass read: ${error.message}`);
  const ent = (data as { pass_entitlement_id: string | null } | null)?.pass_entitlement_id;
  if (!ent) return false;
  const { data: e, error: e2 } = await admin.from("entitlements").select("status, expires_at").eq("id", ent).maybeSingle();
  if (e2) throw new Error(`creator pass read: ${e2.message}`);
  const row = e as { status: string; expires_at: string | null } | null;
  return !!row && row.status === "active" && (row.expires_at === null || Date.parse(row.expires_at) > Date.now());
}

export type JoinContext = {
  stage: string | null;
  exams: string[];
  /** The profile's saved mobile ("91XXXXXXXXXX"), to fill the form. */
  mobile: string | null;
  /** Has a creators row, running or ended. */
  isCreator: boolean;
  seatsLeft: number;
  seatCap: number;
};

/** What the /me invitation needs to decide: profile, creator row and seats. */
export async function readJoinContext(admin: SupabaseClient, userId: string): Promise<JoinContext> {
  const [profile, creator, settings, count] = await Promise.all([
    admin.from("student_profiles").select("stage, target_exams, focus_exam, mobile").eq("user_id", userId).maybeSingle(),
    admin.from("creators").select("user_id").eq("user_id", userId).maybeSingle(),
    admin.from("creator_settings").select("seat_cap").maybeSingle(),
    admin.from("creators").select("user_id", { count: "exact", head: true }),
  ]);
  for (const r of [profile, creator, settings, count]) if (r.error) throw new Error(`creator join read: ${r.error.message}`);
  const p = profile.data as { stage: string | null; target_exams: string[] | null; focus_exam: string | null; mobile: string | null } | null;
  const seatCap = (settings.data as { seat_cap: number } | null)?.seat_cap ?? 0;
  return {
    stage: p?.stage ?? null,
    exams: [...(p?.target_exams ?? []), ...(p?.focus_exam ? [p.focus_exam] : [])],
    mobile: p?.mobile ?? null,
    isCreator: creator.data !== null,
    seatsLeft: Math.max(0, seatCap - (count.count ?? 0)),
    seatCap,
  };
}

/**
 * The /dashboard hub's badge: applications plus videos waiting for the owner.
 * A failed read shows no badge, never an error.
 */
export async function countCreatorsWaiting(admin: SupabaseClient): Promise<number> {
  const count = (table: "creator_applications" | "creator_videos") =>
    admin
      .from(table)
      .select("id", { count: "exact", head: true })
      .eq("status", "pending")
      .then(({ count: n, error }) => (error ? 0 : (n ?? 0)), () => 0);
  const [apps, videos] = await Promise.all([count("creator_applications"), count("creator_videos")]);
  return apps + videos;
}
