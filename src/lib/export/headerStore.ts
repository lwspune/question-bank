/**
 * Where a paper header (a name and a logo) is kept, and the one way it is read
 * and written: a row with a name column and a logo path, and a PRIVATE bucket
 * holding the logo at <row id>/logo. Two owners share it: a teacher-site
 * teacher (lib/teacher/profile, 0321) and an institute (lib/institute/paperHeader,
 * 0394). Writes are the service role's only; callers check who is asking first.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { logoMime, normalizeTeacherHeader, type TeacherHeader } from "./teacherHeader";

export const MAX_LOGO_BYTES = 512_000;
export const MAX_NAME_CHARS = 80;

export type HeaderStore = {
  table: string;
  idColumn: string;
  nameColumn: string;
  updatedColumn: string;
  bucket: string;
};

export type HeaderProfile = { displayName: string | null; hasLogo: boolean };
export type HeaderInput = { displayName?: string; logo?: Buffer; removeLogo?: boolean };

async function readRow(db: SupabaseClient, store: HeaderStore, id: string) {
  const { data, error } = await db
    .from(store.table)
    .select(`${store.nameColumn}, logo_path, ${store.updatedColumn}`)
    .eq(store.idColumn, id)
    .maybeSingle<Record<string, string | null>>();
  if (error) throw new Error(`${store.table} header: ${error.message}`);
  if (!data) return null;
  return { name: data[store.nameColumn] ?? null, logoPath: data.logo_path ?? null, savedAt: data[store.updatedColumn] ?? "" };
}

/**
 * The stored logo. Every save overwrites the same path, and storage serves a
 * cached copy of a path for a while, so the save time goes in the address: a
 * replaced logo prints at once (2026-12-29, an old one printed instead).
 */
function downloadLogo(admin: SupabaseClient, store: HeaderStore, row: { logoPath: string; savedAt: string }) {
  return admin.storage.from(store.bucket).download(row.logoPath, { cacheNonce: row.savedAt }, { cache: "no-store" });
}

/** The saved name and whether a logo is stored; null when there is no such row. */
export async function readHeaderProfile(db: SupabaseClient, store: HeaderStore, id: string): Promise<HeaderProfile | null> {
  const row = await readRow(db, store, id);
  return row && { displayName: row.name, hasLogo: !!row.logoPath };
}

/** A reason the logo cannot be stored, or null when it can. */
export function logoProblem(bytes: Buffer): string | null {
  if (bytes.length > MAX_LOGO_BYTES) return "The logo must be 500 KB or smaller.";
  if (!logoMime(bytes)) return "The logo must be a PNG or JPEG picture.";
  return null;
}

/**
 * Save the name and/or the logo (service role). An empty name clears it;
 * `removeLogo` deletes the stored logo. Every check runs before anything is
 * written, so a refused logo leaves the header as it was.
 */
export async function saveHeader(admin: SupabaseClient, store: HeaderStore, id: string, input: HeaderInput): Promise<void> {
  const patch: Record<string, unknown> = {};
  if (input.displayName !== undefined) {
    const name = input.displayName.trim();
    if (name.length > MAX_NAME_CHARS) throw new Error(`The name must be ${MAX_NAME_CHARS} characters or fewer.`);
    patch[store.nameColumn] = name || null;
  }
  const path = `${id}/logo`;
  if (input.logo) {
    const problem = logoProblem(input.logo);
    if (problem) throw new Error(problem);
    const { error } = await admin.storage
      .from(store.bucket)
      .upload(path, input.logo, { contentType: logoMime(input.logo)!, upsert: true });
    if (error) throw new Error(`${store.bucket} upload: ${error.message}`);
    patch.logo_path = path;
  } else if (input.removeLogo) {
    const { error } = await admin.storage.from(store.bucket).remove([path]);
    if (error) throw new Error(`${store.bucket} remove: ${error.message}`);
    patch.logo_path = null;
  }
  if (Object.keys(patch).length === 0) return;
  patch[store.updatedColumn] = new Date().toISOString();
  const { error } = await admin.from(store.table).update(patch).eq(store.idColumn, id);
  if (error) throw new Error(`${store.table} header save: ${error.message}`);
}

/**
 * The header a download prints (service role), or null when neither a name nor
 * a logo is saved. A logo that cannot be read is left out (logged), so a
 * storage hiccup still serves the paper.
 */
export async function readPrintedHeader(admin: SupabaseClient, store: HeaderStore, id: string): Promise<TeacherHeader | null> {
  try {
    const row = await readRow(admin, store, id);
    if (!row) return null;
    let logo: Buffer | null = null;
    if (row.logoPath) {
      const { data: blob, error } = await downloadLogo(admin, store, { logoPath: row.logoPath, savedAt: row.savedAt });
      if (error || !blob) console.error(`${store.bucket} read:`, error?.message ?? "empty");
      else logo = Buffer.from(await blob.arrayBuffer());
    }
    return normalizeTeacherHeader({ name: row.name, logo });
  } catch (e) {
    console.error("readPrintedHeader:", e instanceof Error ? e.message : e);
    return null;
  }
}

/** The settings form's fields, checked; or the refusal to send back. */
export type HeaderForm = { ok: true; input: HeaderInput } | { ok: false; error: string; status: number };

/** Read and check the name/logo form (`name`, `logo`, `removeLogo`="1"). The file's type is read from its bytes. */
export async function readHeaderForm(request: Request): Promise<HeaderForm> {
  const no = (error: string, status: number): HeaderForm => ({ ok: false, error, status });
  // Before reading the upload: a request over the limit costs no work.
  if (Number(request.headers.get("content-length") ?? "0") > MAX_LOGO_BYTES + 64_000) {
    return no("The logo must be 500 KB or smaller.", 413);
  }
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return no("Invalid request.", 400);
  }
  const name = form.get("name");
  const file = form.get("logo");
  if (name !== null && typeof name !== "string") return no("Invalid request.", 400);
  if (typeof name === "string" && name.trim().length > MAX_NAME_CHARS) {
    return no(`The name must be ${MAX_NAME_CHARS} characters or fewer.`, 400);
  }
  let logo: Buffer | undefined;
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_LOGO_BYTES) return no("The logo must be 500 KB or smaller.", 413);
    logo = Buffer.from(await file.arrayBuffer());
    const problem = logoProblem(logo);
    if (problem) return no(problem, 400);
  }
  return {
    ok: true,
    input: {
      ...(typeof name === "string" ? { displayName: name } : {}),
      ...(logo ? { logo } : form.get("removeLogo") === "1" ? { removeLogo: true } : {}),
    },
  };
}

/** The stored logo as a picture response for its owner's preview (the caller has checked who they are). */
export async function logoResponse(admin: SupabaseClient, store: HeaderStore, id: string): Promise<Response> {
  const none = () => new Response(null, { status: 404, headers: { "Cache-Control": "no-store, private" } });
  const row = await readRow(admin, store, id);
  if (!row?.logoPath) return none();
  const { data, error } = await downloadLogo(admin, store, { logoPath: row.logoPath, savedAt: row.savedAt });
  if (error || !data) return none();
  const bytes = Buffer.from(await data.arrayBuffer());
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": logoMime(bytes) ?? "application/octet-stream",
      "Cache-Control": "no-store, private",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
