/**
 * The superadmin's data-partners page, server side (Phase 5; tables from
 * migration 0344). Every function takes the service-role client: the page
 * crosses every partner, and RLS gives a login no write to these tables. The
 * caller (the page's server actions) has already checked for a superadmin.
 *
 * Logins: the superadmin types the email and a password and hands both to the
 * company. An email that already has a PYQ Vault account is REFUSED, never
 * linked: linking would let whoever runs this page set a password on a
 * student's or teacher's account and sign in as them. So every partner login
 * is an account made here, and removing it deletes the account, unless it has
 * since been given a place elsewhere.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { getExamByName } from "@/lib/exam/examContext";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { loadExamSummaries } from "./service";
import { grantStatus, istDayStart, istToday, usageLines, type AccessStatus, type DataEndpointName, type UsageLine } from "./portal";
import type { PortalKey } from "./portalService";
import {
  validateGrantDates,
  validateLanguages,
  validateLoginInput,
  validatePartnerInput,
  validatePartnerStatus,
  type PartnerInput,
} from "./partnerAdminRules";

type Fail = { ok: false; message: string };
export type AdminResult = { ok: true } | Fail;

export type PartnerRow = {
  id: string;
  name: string;
  contact_email: string;
  status: string;
  licence_ends_on: string | null;
  notes: string | null;
  created_at: string;
  /** The languages it receives besides English (migration 0347). */
  languages: string[];
};

const PARTNER_COLUMNS = "id, name, contact_email, status, licence_ends_on, notes, created_at, languages";

// ─── Partners ──────────────────────────────────────────────────────────────

export async function createPartner(admin: SupabaseClient, raw: PartnerInput): Promise<{ ok: true; id: string } | Fail> {
  const v = validatePartnerInput(raw);
  if (!v.ok) return v;
  const { data, error } = await admin.from("data_partners").insert(v.value).select("id").single<{ id: string }>();
  if (error || !data) throw new Error(`partner insert: ${error?.message ?? "no row"}`);
  return { ok: true, id: data.id };
}

export async function updatePartner(
  admin: SupabaseClient,
  partnerId: string,
  raw: PartnerInput & { status: unknown },
): Promise<AdminResult> {
  const v = validatePartnerInput(raw);
  if (!v.ok) return v;
  const s = validatePartnerStatus(raw.status);
  if (!s.ok) return s;
  const { data, error } = await admin
    .from("data_partners")
    .update({ ...v.value, status: s.status })
    .eq("id", partnerId)
    .select("id");
  if (error) throw new Error(`partner update: ${error.message}`);
  return (data ?? []).length === 1 ? { ok: true } : { ok: false, message: "That partner no longer exists." };
}

/** The languages a partner receives besides English. */
export async function setPartnerLanguages(admin: SupabaseClient, partnerId: string, raw: unknown): Promise<AdminResult> {
  const v = validateLanguages(raw);
  if (!v.ok) return v;
  const { data, error } = await admin.from("data_partners").update({ languages: v.languages }).eq("id", partnerId).select("id");
  if (error) throw new Error(`partner languages: ${error.message}`);
  return (data ?? []).length === 1 ? { ok: true } : { ok: false, message: "That partner no longer exists." };
}

export type PartnerListRow = {
  id: string;
  name: string;
  status: string;
  licence_ends_on: string | null;
  examCount: number;
  workingKeys: number;
  loginCount: number;
  lastCallAt: string | null;
};

/** Every partner, newest first, with what the list shows beside it. */
export async function listPartners(admin: SupabaseClient): Promise<PartnerListRow[]> {
  const [partners, grants, keys, members] = await Promise.all([
    readAllPages<PartnerRow>((from, to) => admin.from("data_partners").select(PARTNER_COLUMNS).order("created_at", { ascending: false }).order("id").range(from, to)),
    readAllPages<{ partner_id: string }>((from, to) => admin.from("data_partner_grants").select("partner_id").order("id").range(from, to)),
    readAllPages<{ partner_id: string }>((from, to) => admin.from("data_api_keys").select("partner_id").is("revoked_at", null).order("id").range(from, to)),
    readAllPages<{ partner_id: string }>((from, to) => admin.from("data_partner_members").select("partner_id").order("partner_id").order("user_id").range(from, to)),
  ]);
  const tally = (rows: { partner_id: string }[]) => {
    const m = new Map<string, number>();
    for (const r of rows) m.set(r.partner_id, (m.get(r.partner_id) ?? 0) + 1);
    return m;
  };
  const [g, k, l] = [tally(grants), tally(keys), tally(members)];
  // One small read per partner: there are a handful, and the request log is large.
  const last = await Promise.all(partners.map((p) => lastCall(admin, p.id)));
  return partners.map((p, i) => ({
    id: p.id,
    name: p.name,
    status: p.status,
    licence_ends_on: p.licence_ends_on,
    examCount: g.get(p.id) ?? 0,
    workingKeys: k.get(p.id) ?? 0,
    loginCount: l.get(p.id) ?? 0,
    lastCallAt: last[i],
  }));
}

async function lastCall(admin: SupabaseClient, partnerId: string): Promise<string | null> {
  const { data, error } = await admin
    .from("data_api_requests")
    .select("at")
    .eq("partner_id", partnerId)
    .order("at", { ascending: false })
    .limit(1)
    .returns<{ at: string }[]>();
  if (error) throw new Error(`last call: ${error.message}`);
  return data?.[0]?.at ?? null;
}

export type PartnerLogin = { userId: string; email: string | null; role: string; createdAt: string };
export type PartnerGrant = {
  id: string;
  examId: string;
  examName: string;
  questionCount: number;
  startsOn: string;
  endsOn: string;
  status: AccessStatus;
};
export type PartnerDetail = {
  partner: PartnerRow;
  logins: PartnerLogin[];
  grants: PartnerGrant[];
  keys: PortalKey[];
  usage: UsageLine[];
  lastCallAt: string | null;
};

const ENDPOINTS: DataEndpointName[] = ["changes", "snapshot", "exams", "question"];

/** One partner whole, or null when there is no such partner. */
export async function loadPartnerDetail(admin: SupabaseClient, partnerId: string, now: Date): Promise<PartnerDetail | null> {
  const { data: partner, error } = await admin.from("data_partners").select(PARTNER_COLUMNS).eq("id", partnerId).maybeSingle<PartnerRow>();
  if (error) throw new Error(`partner: ${error.message}`);
  if (!partner) return null;

  const dayStart = istDayStart(now).toISOString();
  const [members, grants, keys, counts, lastCallAt] = await Promise.all([
    admin.from("data_partner_members").select("user_id, role, created_at").eq("partner_id", partnerId).order("created_at")
      .returns<{ user_id: string; role: string; created_at: string }[]>(),
    admin.from("data_partner_grants").select("id, exam_id, starts_on, ends_on").eq("partner_id", partnerId).order("starts_on")
      .returns<{ id: string; exam_id: string; starts_on: string; ends_on: string }[]>(),
    admin.from("data_api_keys").select("id, name, key_prefix, created_at, last_used_at, revoked_at").eq("partner_id", partnerId)
      .order("created_at", { ascending: false }).returns<PortalKey[]>(),
    // One count per endpoint: refused calls can run far past 1,000 rows a day.
    Promise.all(
      ENDPOINTS.map(async (endpoint) => {
        const { count, error: cErr } = await admin
          .from("data_api_requests")
          .select("id", { count: "exact", head: true })
          .eq("partner_id", partnerId)
          .eq("endpoint", endpoint)
          .eq("outcome", "ok")
          .gte("at", dayStart);
        if (cErr) throw new Error(`usage: ${cErr.message}`);
        return [endpoint, count ?? 0] as const;
      }),
    ),
    lastCall(admin, partnerId),
  ]);
  for (const r of [members, grants, keys]) if (r.error) throw new Error(`partner detail: ${r.error.message}`);

  const logins = await Promise.all(
    (members.data ?? []).map(async (m) => {
      const { data } = await admin.auth.admin.getUserById(m.user_id);
      return { userId: m.user_id, email: data?.user?.email ?? null, role: m.role, createdAt: m.created_at };
    }),
  );
  const summaries = await loadExamSummaries(admin, (grants.data ?? []).map((g) => g.exam_id));
  const today = istToday(now);
  return {
    partner,
    logins,
    grants: (grants.data ?? []).map((g) => ({
      id: g.id,
      examId: g.exam_id,
      examName: summaries.get(g.exam_id)?.name ?? "Unknown exam",
      questionCount: summaries.get(g.exam_id)?.questionCount ?? 0,
      startsOn: g.starts_on,
      endsOn: g.ends_on,
      status: grantStatus(g, partner, today),
    })),
    keys: keys.data ?? [],
    usage: usageLines(Object.fromEntries(counts)),
    lastCallAt,
  };
}

// ─── Logins ────────────────────────────────────────────────────────────────

const EXISTS_MESSAGE =
  "This email already has a PYQ Vault account. Ask the company for another address: an existing account is never turned into a partner login.";

function isEmailTaken(err: { code?: string; status?: number; message?: string }): boolean {
  return err.code === "email_exists" || err.code === "user_already_exists" || /already (been )?registered/i.test(err.message ?? "");
}

export async function addPartnerLogin(
  admin: SupabaseClient,
  input: { partnerId: string; email: unknown; password: unknown; role: unknown },
): Promise<{ ok: true; userId: string } | Fail> {
  const v = validateLoginInput(input);
  if (!v.ok) return v;
  const { data: partner, error: pErr } = await admin.from("data_partners").select("id").eq("id", input.partnerId).maybeSingle();
  if (pErr) throw new Error(`partner: ${pErr.message}`);
  if (!partner) return { ok: false, message: "That partner no longer exists." };

  const { data: created, error } = await admin.auth.admin.createUser({
    email: v.value.email,
    password: v.value.password,
    email_confirm: true,
  });
  if (error) {
    if (isEmailTaken(error)) return { ok: false, message: EXISTS_MESSAGE };
    throw new Error(`login create: ${error.message}`);
  }
  const userId = created.user!.id;
  const { error: mErr } = await admin.from("data_partner_members").insert({ partner_id: input.partnerId, user_id: userId, role: v.value.role });
  if (mErr) {
    // Do not leave an account that belongs to nothing.
    await admin.auth.admin.deleteUser(userId);
    throw new Error(`login membership: ${mErr.message}`);
  }
  return { ok: true, userId };
}

async function isMember(admin: SupabaseClient, partnerId: string, userId: string): Promise<boolean> {
  const { data, error } = await admin
    .from("data_partner_members")
    .select("user_id")
    .eq("partner_id", partnerId)
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error(`membership: ${error.message}`);
  return !!data;
}

const NOT_THEIRS = "That login does not belong to this partner.";

export async function resetPartnerLoginPassword(
  admin: SupabaseClient,
  input: { partnerId: string; userId: string; password: unknown },
): Promise<AdminResult> {
  const v = validateLoginInput({ email: "x@y.zz", password: input.password, role: "member" });
  if (!v.ok) return v;
  if (!(await isMember(admin, input.partnerId, input.userId))) return { ok: false, message: NOT_THEIRS };
  const { error } = await admin.auth.admin.updateUserById(input.userId, { password: v.value.password });
  if (error) throw new Error(`password reset: ${error.message}`);
  return { ok: true };
}

/**
 * Takes the login off this partner. The account itself is deleted too, unless
 * it also belongs to another partner, an organisation or the platform staff.
 */
export async function removePartnerLogin(
  admin: SupabaseClient,
  input: { partnerId: string; userId: string },
): Promise<{ ok: true; deletedAccount: boolean } | Fail> {
  if (!(await isMember(admin, input.partnerId, input.userId))) return { ok: false, message: NOT_THEIRS };
  const { error } = await admin.from("data_partner_members").delete().eq("partner_id", input.partnerId).eq("user_id", input.userId);
  if (error) throw new Error(`login remove: ${error.message}`);

  const [otherPartners, orgs, staff] = await Promise.all([
    admin.from("data_partner_members").select("user_id", { count: "exact", head: true }).eq("user_id", input.userId),
    admin.from("org_members").select("user_id", { count: "exact", head: true }).eq("user_id", input.userId),
    admin.from("platform_admins").select("user_id", { count: "exact", head: true }).eq("user_id", input.userId),
  ]);
  for (const r of [otherPartners, orgs, staff]) if (r.error) throw new Error(`login places: ${r.error.message}`);
  if ((otherPartners.count ?? 0) + (orgs.count ?? 0) + (staff.count ?? 0) > 0) return { ok: true, deletedAccount: false };

  const { error: dErr } = await admin.auth.admin.deleteUser(input.userId);
  if (dErr) throw new Error(`account delete: ${dErr.message}`);
  return { ok: true, deletedAccount: true };
}

// ─── Exams ─────────────────────────────────────────────────────────────────

/** The bank's exams, by name, for the "switch an exam on" picker. */
export async function listExamOptions(admin: SupabaseClient): Promise<{ id: string; name: string }[]> {
  const { data, error } = await admin.from("exams").select("id, name").order("name").returns<{ id: string; name: string }[]>();
  if (error) throw new Error(`exams: ${error.message}`);
  return (data ?? []).filter((e) => getExamByName(e.name));
}

/** Switches an exam on for the partner, or changes its dates when it is already on. */
export async function setPartnerGrant(
  admin: SupabaseClient,
  input: { partnerId: string; examId: string; startsOn: unknown; endsOn: unknown },
): Promise<AdminResult> {
  const d = validateGrantDates(input.startsOn, input.endsOn);
  if (!d.ok) return d;
  const { data: exam, error: eErr } = await admin.from("exams").select("id").eq("id", input.examId).maybeSingle();
  if (eErr && eErr.code !== "22P02") throw new Error(`exam: ${eErr.message}`);
  if (!exam) return { ok: false, message: "Pick an exam from the list." };
  const { error } = await admin
    .from("data_partner_grants")
    .upsert({ partner_id: input.partnerId, exam_id: input.examId, starts_on: d.startsOn, ends_on: d.endsOn }, { onConflict: "partner_id,exam_id" });
  if (error?.code === "23503") return { ok: false, message: "That partner no longer exists." };
  if (error) throw new Error(`grant: ${error.message}`);
  return { ok: true };
}

/** Switches an exam off. false when the grant is not this partner's. */
export async function removePartnerGrant(admin: SupabaseClient, input: { partnerId: string; grantId: string }): Promise<boolean> {
  const { data, error } = await admin
    .from("data_partner_grants")
    .delete()
    .eq("id", input.grantId)
    .eq("partner_id", input.partnerId)
    .select("id");
  if (error) throw new Error(`grant remove: ${error.message}`);
  return (data ?? []).length === 1;
}
