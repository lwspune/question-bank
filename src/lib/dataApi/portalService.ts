/**
 * The partner portal's reads and writes (data.pyqvault.com, Phase 4).
 *
 * Two clients, on purpose:
 * - the partner's OWN signed-in client reads what RLS lets a partner login
 *   read (migration 0344): its company, members, grants, keys without their
 *   hash, and its own API calls;
 * - the service-role client does what RLS gives a login no write for (making
 *   and cancelling keys) or no read at all (the change log, the files). Every
 *   such call takes the company from the caller's verified sign-in, never
 *   from the browser, and is scoped to it here.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { getExamByName, getExamBySlug } from "@/lib/exam/examContext";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { newApiKey } from "./keys";
import { loadExamSummaries, examForSlug, loadTranslationCounts } from "./service";
import { latestSnapshot } from "./snapshotService";
import { SNAPSHOT_BUCKET, snapshotFileName } from "./snapshot";
import { languageName, orderLanguages, type DataLanguage, type SnapshotLang } from "./languages";
import {
  CHANGES_DAYS,
  CHANGES_PAGE_SIZE,
  PORTAL_MAX_ACTIVE_KEYS,
  grantStatus,
  istDayStart,
  istToday,
  usageLines,
  validateKeyName,
  type AccessStatus,
  type ChangeReason,
  type DataEndpointName,
  type UsageLine,
} from "./portal";

export type PortalPartner = {
  id: string;
  name: string;
  status: string;
  licence_ends_on: string | null;
  /** The languages the company receives besides English, in the list's order (migration 0347). */
  languages: DataLanguage[];
};

export type PortalAccount =
  | { kind: "signed-out" }
  | { kind: "no-access"; email: string | null }
  | { kind: "member"; userId: string; email: string | null; role: string; partner: PortalPartner };

/** Who the signed-in visitor is to the portal, read with their own client. */
export async function loadPortalAccount(client: SupabaseClient): Promise<PortalAccount> {
  const { data: auth } = await client.auth.getUser();
  const user = auth?.user;
  if (!user) return { kind: "signed-out" };
  const { data, error } = await client
    .from("data_partner_members")
    .select("role, created_at, data_partners(id, name, status, licence_ends_on, languages)")
    .eq("user_id", user.id)
    .order("created_at")
    .limit(1)
    .returns<{ role: string; data_partners: (Omit<PortalPartner, "languages"> & { languages: string[] | null }) | null }[]>();
  if (error) throw new Error(`portal account: ${error.message}`);
  const row = data?.[0];
  if (!row?.data_partners) return { kind: "no-access", email: user.email ?? null };
  const partner = { ...row.data_partners, languages: orderLanguages(row.data_partners.languages ?? []) };
  return { kind: "member", userId: user.id, email: user.email ?? null, role: row.role, partner };
}

export type PortalKey = {
  id: string;
  name: string;
  key_prefix: string;
  created_at: string;
  last_used_at: string | null;
  revoked_at: string | null;
};

/** The company's keys, newest first, without their hash (the login cannot read it). */
export async function listKeys(client: SupabaseClient, partnerId: string): Promise<PortalKey[]> {
  const { data, error } = await client
    .from("data_api_keys")
    .select("id, name, key_prefix, created_at, last_used_at, revoked_at")
    .eq("partner_id", partnerId)
    .order("created_at", { ascending: false })
    .returns<PortalKey[]>();
  if (error) throw new Error(`keys: ${error.message}`);
  return data ?? [];
}

export type CreateKeyResult = { ok: true; raw: string; key: PortalKey } | { ok: false; message: string };

const CAP_MESSAGE = `You already have ${PORTAL_MAX_ACTIVE_KEYS} working keys. Cancel one you no longer use, then make the new one.`;

/** Makes a key for the company. The raw key is returned once and never stored. */
export async function createPartnerKey(
  admin: SupabaseClient,
  input: { partnerId: string; userId: string; name: unknown },
): Promise<CreateKeyResult> {
  const name = validateKeyName(input.name);
  if (!name.ok) return name;
  const { count, error: countErr } = await admin
    .from("data_api_keys")
    .select("id", { count: "exact", head: true })
    .eq("partner_id", input.partnerId)
    .is("revoked_at", null);
  if (countErr) throw new Error(`key count: ${countErr.message}`);
  if ((count ?? 0) >= PORTAL_MAX_ACTIVE_KEYS) return { ok: false, message: CAP_MESSAGE };

  const k = newApiKey();
  const { data, error } = await admin
    .from("data_api_keys")
    .insert({ partner_id: input.partnerId, name: name.name, key_prefix: k.prefix, key_hash: k.hash, created_by: input.userId })
    .select("id, name, key_prefix, created_at, last_used_at, revoked_at")
    .returns<PortalKey[]>()
    .single();
  // Two presses at once: the database's cap (migration 0346) refuses the second.
  if (error?.code === "23514") return { ok: false, message: CAP_MESSAGE };
  if (error || !data) throw new Error(`key insert: ${error?.message ?? "no row"}`);
  return { ok: true, raw: k.raw, key: data };
}

/** Cancels one of the company's working keys. false when it is not theirs or already cancelled. */
export async function cancelPartnerKey(admin: SupabaseClient, input: { partnerId: string; keyId: string }): Promise<boolean> {
  const { data, error } = await admin
    .from("data_api_keys")
    .update({ revoked_at: new Date().toISOString() })
    .eq("id", input.keyId)
    .eq("partner_id", input.partnerId)
    .is("revoked_at", null)
    .select("id");
  if (error) throw new Error(`key cancel: ${error.message}`);
  return (data ?? []).length === 1;
}

export type OverviewExam = {
  examId: string;
  slug: string;
  name: string;
  subjects: string[];
  questionCount: number;
  startsOn: string;
  endsOn: string;
  status: AccessStatus;
  latestFile: OverviewFile | null;
  /** Each language the company receives: its questions in this exam and its own file. */
  languages: { code: DataLanguage; name: string; questionCount: number; latestFile: OverviewFile | null }[];
};

export type OverviewFile = { builtAt: string; questionCount: number; bytes: number };

const overviewFile = (f: { built_at: string; question_count: number; bytes: number } | null): OverviewFile | null =>
  f ? { builtAt: f.built_at, questionCount: f.question_count, bytes: f.bytes } : null;

export type Overview = { exams: OverviewExam[]; usage: UsageLine[]; lastSync: string | null };

const ENDPOINTS: DataEndpointName[] = ["changes", "snapshot", "exams", "question"];

/** The overview page: licensed exams with their latest file, today's use, the last sync. */
export async function loadOverview(
  client: SupabaseClient,
  admin: SupabaseClient,
  partner: PortalPartner,
  now: Date,
): Promise<Overview> {
  const today = istToday(now);
  const { data: grants, error } = await client
    .from("data_partner_grants")
    .select("exam_id, starts_on, ends_on")
    .eq("partner_id", partner.id)
    .order("starts_on")
    .returns<{ exam_id: string; starts_on: string; ends_on: string }[]>();
  if (error) throw new Error(`grants: ${error.message}`);

  const dayStart = istDayStart(now).toISOString();
  const examIds = (grants ?? []).map((g) => g.exam_id);
  const langs = partner.languages;
  const [summaries, files, langFiles, langCounts, counts, last] = await Promise.all([
    loadExamSummaries(admin, examIds),
    Promise.all(examIds.map((id) => latestSnapshot(admin, id))),
    Promise.all(examIds.map((id) => Promise.all(langs.map((l) => latestSnapshot(admin, id, l))))),
    loadTranslationCounts(admin, examIds, langs),
    // One count per endpoint: refused calls can run far past 1,000 rows a day.
    Promise.all(
      ENDPOINTS.map(async (endpoint) => {
        const { count, error: cErr } = await client
          .from("data_api_requests")
          .select("id", { count: "exact", head: true })
          .eq("partner_id", partner.id)
          .eq("endpoint", endpoint)
          .eq("outcome", "ok")
          .gte("at", dayStart);
        if (cErr) throw new Error(`usage: ${cErr.message}`);
        return [endpoint, count ?? 0] as const;
      }),
    ),
    client
      .from("data_api_requests")
      .select("at")
      .eq("partner_id", partner.id)
      .eq("endpoint", "changes")
      .eq("outcome", "ok")
      .order("at", { ascending: false })
      .limit(1)
      .returns<{ at: string }[]>(),
  ]);
  if (last.error) throw new Error(`last sync: ${last.error.message}`);

  const exams = (grants ?? []).flatMap((g, i) => {
    const s = summaries.get(g.exam_id);
    if (!s) return [];
    const file = files[i];
    return [{
      examId: g.exam_id,
      slug: getExamByName(s.name)?.slug ?? "",
      name: s.name,
      subjects: s.subjects,
      questionCount: s.questionCount,
      startsOn: g.starts_on,
      endsOn: g.ends_on,
      status: grantStatus(g, partner, today),
      latestFile: overviewFile(file),
      languages: langs.map((code, j) => ({
        code,
        name: languageName(code),
        questionCount: langCounts.get(g.exam_id)?.get(code) ?? 0,
        latestFile: overviewFile(langFiles[i][j]),
      })),
    }];
  });
  return { exams, usage: usageLines(Object.fromEntries(counts)), lastSync: last.data?.[0]?.at ?? null };
}

export type ChangeRow = { id: number; questionId: string; examId: string; action: string; reasons: string[]; changedAt: string };

/** The changes page: the last 14 days for these exams, newest first, 50 a page. */
export async function loadRecentChanges(
  admin: SupabaseClient,
  input: { examIds: readonly string[]; reason: ChangeReason | null; page: number; now: Date },
): Promise<{ rows: ChangeRow[]; hasMore: boolean }> {
  if (input.examIds.length === 0) return { rows: [], hasMore: false };
  const since = new Date(input.now.getTime() - CHANGES_DAYS * 86_400_000).toISOString();
  const from = (input.page - 1) * CHANGES_PAGE_SIZE;
  let q = admin
    .from("data_changes")
    .select("id, question_id, exam_id, action, reasons, changed_at")
    .in("exam_id", input.examIds as string[])
    .gte("changed_at", since);
  if (input.reason) q = q.contains("reasons", [input.reason]);
  // One row past the page says whether there is another.
  const { data, error } = await q
    .order("changed_at", { ascending: false })
    .order("id", { ascending: false })
    .range(from, from + CHANGES_PAGE_SIZE)
    .returns<{ id: number; question_id: string; exam_id: string; action: string; reasons: string[]; changed_at: string }[]>();
  if (error) throw new Error(`changes: ${error.message}`);
  const rows = (data ?? []).map((r) => ({
    id: r.id,
    questionId: r.question_id,
    examId: r.exam_id,
    action: r.action,
    reasons: r.reasons,
    changedAt: r.changed_at,
  }));
  return { rows: rows.slice(0, CHANGES_PAGE_SIZE), hasMore: rows.length > CHANGES_PAGE_SIZE };
}

/** A browser download is short-lived: the link is used at once. */
const DOWNLOAD_LINK_SECONDS = 300;

export type DownloadResult = { ok: true; url: string } | { ok: false; reason: "not_licensed" | "not_ready" };

/**
 * The newest file of an exam the company may read today, in English or in a
 * language it receives. Not counted against the API's daily limits: the file
 * is served from storage, not the database.
 */
export async function portalDownloadLink(
  admin: SupabaseClient,
  input: { partnerId: string; examSlug: string; lang?: SnapshotLang; now: Date },
): Promise<DownloadResult> {
  const lang = input.lang ?? "en";
  if (!getExamBySlug(input.examSlug)) return { ok: false, reason: "not_licensed" };
  const exam = await examForSlug(admin, input.examSlug);
  if (!exam) return { ok: false, reason: "not_licensed" };
  const [{ data: grant, error: gErr }, { data: partner, error: pErr }] = await Promise.all([
    admin
      .from("data_partner_grants")
      .select("starts_on, ends_on")
      .eq("partner_id", input.partnerId)
      .eq("exam_id", exam.id)
      .maybeSingle<{ starts_on: string; ends_on: string }>(),
    admin
      .from("data_partners")
      .select("status, licence_ends_on, languages")
      .eq("id", input.partnerId)
      .maybeSingle<{ status: string; licence_ends_on: string | null; languages: string[] | null }>(),
  ]);
  if (gErr) throw new Error(`grant: ${gErr.message}`);
  if (pErr) throw new Error(`partner: ${pErr.message}`);
  if (!grant || !partner || grantStatus(grant, partner, istToday(input.now)) !== "active") return { ok: false, reason: "not_licensed" };
  if (lang !== "en" && !(partner.languages ?? []).includes(lang)) return { ok: false, reason: "not_licensed" };

  const file = await latestSnapshot(admin, exam.id, lang);
  if (!file) return { ok: false, reason: "not_ready" };
  const { data: link, error } = await admin.storage
    .from(SNAPSHOT_BUCKET)
    .createSignedUrl(file.path, DOWNLOAD_LINK_SECONDS, { download: snapshotFileName(input.examSlug, file) });
  if (error || !link) throw new Error(`download link ${file.path}: ${error?.message ?? "none"}`);
  return { ok: true, url: link.signedUrl };
}

/** Every partner login's user id: they get no student emails. */
export async function readPartnerMemberIds(admin: SupabaseClient): Promise<Set<string>> {
  const rows = await readAllPages<{ user_id: string }>((from, to) =>
    admin.from("data_partner_members").select("user_id").order("user_id").range(from, to),
  );
  return new Set(rows.map((r) => r.user_id));
}
