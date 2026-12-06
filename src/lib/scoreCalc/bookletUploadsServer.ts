/**
 * Booklet-code uploads, the server half (migration 0324). Service role.
 *
 * start: one upload row per student per code (an earlier unfinished one is
 * replaced), and one signed upload link per photo, so the browser sends the
 * photos straight to the private bucket. submit: checks the photos arrived,
 * marks the row submitted and tells the owner by email, best effort.
 */
import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email/resend";
import { SITE_URL } from "@/lib/brand";
import { BOOKLET_BUCKET, BOOKLET_CALCULATORS, bookletFileExt, type BookletCalculator, type BookletStart } from "./bookletUploads";

export type BookletOrders = Record<string, number[]>;

async function readOrders(calculator: BookletCalculator): Promise<BookletOrders> {
  const admin = createSupabaseAdminClient();
  const { data, error } = await admin
    .from("score_booklet_orders")
    .select("code, ref_numbers")
    .eq("calculator", calculator)
    .eq("sitting", BOOKLET_CALCULATORS[calculator].sitting);
  if (error) throw new Error(`booklet orders: ${error.message}`);
  return Object.fromEntries((data ?? []).map((r) => [r.code as string, r.ref_numbers as number[]]));
}

/** The stored booklet orders (code -> code D numbers), cached 5 minutes. */
export function getBookletOrders(calculator: BookletCalculator): Promise<BookletOrders> {
  return unstable_cache(() => readOrders(calculator), ["booklet-orders", calculator, "v1"], { revalidate: 300 })();
}

export type StartOutcome =
  | { kind: "started"; uploadId: string; uploads: { path: string; token: string }[] }
  | { kind: "already-sent" };

export async function startBookletUpload(admin: SupabaseClient, userId: string, req: BookletStart): Promise<StartOutcome> {
  const sitting = BOOKLET_CALCULATORS[req.calculator].sitting;
  const { data: open, error: openErr } = await admin
    .from("score_booklet_uploads")
    .select("id, status")
    .eq("user_id", userId)
    .eq("calculator", req.calculator)
    .eq("sitting", sitting)
    .eq("code", req.code)
    .in("status", ["uploading", "submitted"]);
  if (openErr) throw new Error(`booklet open uploads: ${openErr.message}`);
  if ((open ?? []).some((r) => r.status === "submitted")) return { kind: "already-sent" };
  for (const r of open ?? []) {
    await removePhotos(admin, `${req.calculator}/${sitting}/${req.code}/${r.id}`);
    await admin.from("score_booklet_uploads").delete().eq("id", r.id);
  }

  const { data: row, error } = await admin
    .from("score_booklet_uploads")
    .insert({ calculator: req.calculator, sitting, code: req.code, user_id: userId, file_count: req.files.length })
    .select("id")
    .single();
  if (error || !row) throw new Error(`booklet upload insert: ${error?.message}`);

  const uploads: { path: string; token: string }[] = [];
  for (let i = 0; i < req.files.length; i++) {
    const path = `${req.calculator}/${sitting}/${req.code}/${row.id}/${String(i + 1).padStart(2, "0")}.${bookletFileExt(req.files[i].type)}`;
    const { data, error: signErr } = await admin.storage.from(BOOKLET_BUCKET).createSignedUploadUrl(path);
    if (signErr || !data) throw new Error(`booklet signed url: ${signErr?.message}`);
    uploads.push({ path, token: data.token });
  }
  return { kind: "started", uploadId: row.id as string, uploads };
}

async function removePhotos(admin: SupabaseClient, folder: string) {
  const { data } = await admin.storage.from(BOOKLET_BUCKET).list(folder, { limit: 100 });
  const paths = (data ?? []).map((f) => `${folder}/${f.name}`);
  if (paths.length) await admin.storage.from(BOOKLET_BUCKET).remove(paths);
}

export type SubmitOutcome = { kind: "submitted" } | { kind: "not-found" } | { kind: "no-photos" };

export async function submitBookletUpload(admin: SupabaseClient, userId: string, uploadId: string): Promise<SubmitOutcome> {
  const { data: row, error } = await admin
    .from("score_booklet_uploads")
    .select("id, calculator, sitting, code, status, file_count")
    .eq("id", uploadId)
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error(`booklet upload read: ${error.message}`);
  if (!row || row.status !== "uploading") return { kind: "not-found" };

  const folder = `${row.calculator}/${row.sitting}/${row.code}/${row.id}`;
  const { data: files } = await admin.storage.from(BOOKLET_BUCKET).list(folder, { limit: 100 });
  const count = (files ?? []).length;
  if (count === 0) return { kind: "no-photos" };

  const { error: upErr } = await admin
    .from("score_booklet_uploads")
    .update({ status: "submitted", submitted_at: new Date().toISOString(), file_count: count })
    .eq("id", row.id)
    .eq("status", "uploading");
  if (upErr) throw new Error(`booklet upload submit: ${upErr.message}`);

  await notifyOwner(admin, { calculator: row.calculator as string, code: row.code as string, photos: count }).catch((e) =>
    console.error("[booklet-upload] owner email failed", e instanceof Error ? e.message : e),
  );
  return { kind: "submitted" };
}

async function notifyOwner(admin: SupabaseClient, p: { calculator: string; code: string; photos: number }) {
  const { data, error } = await admin.from("platform_admins").select("user_id");
  if (error) throw new Error(`platform admins: ${error.message}`);
  const { count } = await admin
    .from("score_booklet_uploads")
    .select("id", { count: "exact", head: true })
    .eq("calculator", p.calculator)
    .eq("code", p.code)
    .eq("status", "submitted");
  const subject = `Booklet code ${p.code} photos for the ${p.calculator.toUpperCase()} calculator`;
  const text =
    `A student sent ${p.photos} photo(s) of booklet code ${p.code} (${count ?? 1} waiting for that code).\n\n` +
    `Map it in a Claude session: npx tsx scripts/scoreCalc/booklet-map.ts --calculator=${p.calculator} --code=${p.code}\n` +
    `Calculator: ${SITE_URL}/score-calculator/${p.calculator}`;
  for (const r of data ?? []) {
    const { data: u } = await admin.auth.admin.getUserById(r.user_id as string);
    const to = u?.user?.email;
    if (!to) continue;
    await sendEmail({ to, subject, text, html: `<p>${text.replace(/\n/g, "<br>")}</p>` });
  }
}
