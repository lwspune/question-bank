"use server";

/**
 * Server actions for the superadmin data-partners page (Phase 5). Each one is
 * a public POST endpoint whatever page renders it, and each writes with the
 * service-role client, so each checks for a superadmin FIRST
 * (tests/data-partner-admin-actions.test.ts reads this file to hold that).
 * The writes and their rules live in lib/dataApi/partnerAdmin.ts.
 */
import { revalidatePath } from "next/cache";
import { requireSuperadmin, HttpError } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  addPartnerLogin,
  createPartner,
  removePartnerGrant,
  removePartnerLogin,
  resetPartnerLoginPassword,
  setPartnerGrant,
  setPartnerLanguages,
  updatePartner,
} from "@/lib/dataApi/partnerAdmin";
import { cancelPartnerKey, createPartnerKey } from "@/lib/dataApi/portalService";
import { resolveReport } from "@/lib/dataApi/reportsService";

type Err = { ok: false; error: string };
type Result<T = unknown> = ({ ok: true } & T) | Err;
type PartnerForm = { name: string; contactEmail: string; licenceEndsOn: string; notes: string };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isId = (v: unknown): v is string => typeof v === "string" && UUID_RE.test(v);
const LIST = "/superadmin/data-partners";
const page = (partnerId: string) => `${LIST}/${partnerId}`;
const REPORTS = `${LIST}/reports`;

async function gate(): Promise<Err | { ok: true; userId: string }> {
  try {
    const user = await requireSuperadmin();
    return { ok: true, userId: user.id };
  } catch (e) {
    if (e instanceof HttpError) return { ok: false, error: e.message };
    return { ok: false, error: "Not authorized." };
  }
}

/** Logs the cause and hands the page a plain message. */
function failed(what: string, e: unknown): Err {
  console.error(`superadmin data partners: ${what} failed`, e instanceof Error ? e.message : e);
  return { ok: false, error: `Could not ${what}. Try again.` };
}

export async function createPartnerAction(form: PartnerForm): Promise<Result<{ id: string }>> {
  const g = await gate();
  if (!g.ok) return g;
  try {
    const r = await createPartner(createSupabaseAdminClient(), form);
    if (!r.ok) return { ok: false, error: r.message };
    revalidatePath(LIST);
    return { ok: true, id: r.id };
  } catch (e) {
    return failed("create the partner", e);
  }
}

export async function updatePartnerAction(partnerId: string, form: PartnerForm & { status: string }): Promise<Result> {
  const g = await gate();
  if (!g.ok) return g;
  if (!isId(partnerId)) return { ok: false, error: "No such partner." };
  try {
    const r = await updatePartner(createSupabaseAdminClient(), partnerId, form);
    if (!r.ok) return { ok: false, error: r.message };
    revalidatePath(page(partnerId));
    revalidatePath(LIST);
    return { ok: true };
  } catch (e) {
    return failed("save the partner", e);
  }
}

export async function setLanguagesAction(partnerId: string, languages: string[]): Promise<Result> {
  const g = await gate();
  if (!g.ok) return g;
  if (!isId(partnerId)) return { ok: false, error: "No such partner." };
  try {
    const r = await setPartnerLanguages(createSupabaseAdminClient(), partnerId, languages);
    if (!r.ok) return { ok: false, error: r.message };
    revalidatePath(page(partnerId));
    return { ok: true };
  } catch (e) {
    return failed("save the languages", e);
  }
}

export async function addLoginAction(partnerId: string, input: { email: string; password: string; role: string }): Promise<Result> {
  const g = await gate();
  if (!g.ok) return g;
  if (!isId(partnerId)) return { ok: false, error: "No such partner." };
  try {
    const r = await addPartnerLogin(createSupabaseAdminClient(), { partnerId, ...input });
    if (!r.ok) return { ok: false, error: r.message };
    revalidatePath(page(partnerId));
    return { ok: true };
  } catch (e) {
    return failed("add the login", e);
  }
}

export async function resetLoginPasswordAction(partnerId: string, userId: string, password: string): Promise<Result> {
  const g = await gate();
  if (!g.ok) return g;
  if (!isId(partnerId) || !isId(userId)) return { ok: false, error: "No such login." };
  try {
    const r = await resetPartnerLoginPassword(createSupabaseAdminClient(), { partnerId, userId, password });
    return r.ok ? { ok: true } : { ok: false, error: r.message };
  } catch (e) {
    return failed("set the password", e);
  }
}

export async function removeLoginAction(partnerId: string, userId: string): Promise<Result<{ deletedAccount: boolean }>> {
  const g = await gate();
  if (!g.ok) return g;
  if (!isId(partnerId) || !isId(userId)) return { ok: false, error: "No such login." };
  try {
    const r = await removePartnerLogin(createSupabaseAdminClient(), { partnerId, userId });
    if (!r.ok) return { ok: false, error: r.message };
    revalidatePath(page(partnerId));
    return { ok: true, deletedAccount: r.deletedAccount };
  } catch (e) {
    return failed("remove the login", e);
  }
}

export async function setGrantAction(partnerId: string, examId: string, startsOn: string, endsOn: string): Promise<Result> {
  const g = await gate();
  if (!g.ok) return g;
  if (!isId(partnerId)) return { ok: false, error: "No such partner." };
  if (!isId(examId)) return { ok: false, error: "Pick an exam from the list." };
  try {
    const r = await setPartnerGrant(createSupabaseAdminClient(), { partnerId, examId, startsOn, endsOn });
    if (!r.ok) return { ok: false, error: r.message };
    revalidatePath(page(partnerId));
    return { ok: true };
  } catch (e) {
    return failed("save the exam", e);
  }
}

export async function removeGrantAction(partnerId: string, grantId: string): Promise<Result> {
  const g = await gate();
  if (!g.ok) return g;
  if (!isId(partnerId) || !isId(grantId)) return { ok: false, error: "No such exam." };
  try {
    const done = await removePartnerGrant(createSupabaseAdminClient(), { partnerId, grantId });
    if (!done) return { ok: false, error: "That exam is already switched off." };
    revalidatePath(page(partnerId));
    return { ok: true };
  } catch (e) {
    return failed("switch the exam off", e);
  }
}

export async function createKeyAction(partnerId: string, name: string): Promise<Result<{ raw: string; name: string }>> {
  const g = await gate();
  if (!g.ok) return g;
  if (!isId(partnerId)) return { ok: false, error: "No such partner." };
  try {
    const r = await createPartnerKey(createSupabaseAdminClient(), { partnerId, userId: g.userId, name });
    // The shared cap message speaks to the partner ("You already have ...").
    if (!r.ok) return { ok: false, error: r.message.replace(/^You already have/, "This partner already has") };
    revalidatePath(page(partnerId));
    return { ok: true, raw: r.raw, name: r.key.name };
  } catch (e) {
    return failed("make the key", e);
  }
}

export async function cancelKeyAction(partnerId: string, keyId: string): Promise<Result> {
  const g = await gate();
  if (!g.ok) return g;
  if (!isId(partnerId) || !isId(keyId)) return { ok: false, error: "No such key." };
  try {
    const done = await cancelPartnerKey(createSupabaseAdminClient(), { partnerId, keyId });
    if (!done) return { ok: false, error: "That key is already cancelled." };
    revalidatePath(page(partnerId));
    return { ok: true };
  } catch (e) {
    return failed("cancel the key", e);
  }
}

/** Closes a partner's report with a status and a note the partner reads (migration 0348). */
export async function resolveReportAction(reportId: string, status: string, note: string): Promise<Result> {
  const g = await gate();
  if (!g.ok) return g;
  if (!isId(reportId)) return { ok: false, error: "No such report." };
  try {
    const r = await resolveReport(createSupabaseAdminClient(), { id: reportId, status, note });
    if (!r.ok) return { ok: false, error: r.message };
    revalidatePath(REPORTS);
    revalidatePath("/superadmin");
    return { ok: true };
  } catch (e) {
    return failed("save the answer", e);
  }
}
