/**
 * The teacher's name and logo (migration 0321, TEACHER_SITE_SPEC.md Phase 2),
 * printed at the top of every Teacher Plan download. Written ONLY by the
 * server (service role) after the checks below; the logo lives in the private
 * bucket `teacher-logos` at <user_id>/logo, read only by the service role.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { logoMime, normalizeTeacherHeader, type TeacherHeader } from "@/lib/export/teacherHeader";

export const LOGO_BUCKET = "teacher-logos";
export const MAX_LOGO_BYTES = 512_000;
export const MAX_NAME_CHARS = 80;

export type TeacherProfile = { displayName: string | null; hasLogo: boolean };

/** The teacher's own name and whether a logo is stored; null when not a teacher account. */
export async function readTeacherProfile(db: SupabaseClient, userId: string): Promise<TeacherProfile | null> {
  const { data, error } = await db
    .from("teacher_accounts")
    .select("display_name, logo_path")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw new Error(`readTeacherProfile: ${error.message}`);
  if (!data) return null;
  return { displayName: (data.display_name as string | null) ?? null, hasLogo: !!data.logo_path };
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
 * written, so a refused logo leaves the profile as it was.
 */
export async function saveTeacherProfile(
  admin: SupabaseClient,
  userId: string,
  input: { displayName?: string; logo?: Buffer; removeLogo?: boolean }
): Promise<void> {
  const patch: Record<string, unknown> = {};
  if (input.displayName !== undefined) {
    const name = input.displayName.trim();
    if (name.length > MAX_NAME_CHARS) throw new Error(`The name must be ${MAX_NAME_CHARS} characters or fewer.`);
    patch.display_name = name || null;
  }
  if (input.logo) {
    const problem = logoProblem(input.logo);
    if (problem) throw new Error(problem);
    const path = `${userId}/logo`;
    const { error } = await admin.storage
      .from(LOGO_BUCKET)
      .upload(path, input.logo, { contentType: logoMime(input.logo)!, upsert: true });
    if (error) throw new Error(`saveTeacherProfile upload: ${error.message}`);
    patch.logo_path = path;
  } else if (input.removeLogo) {
    const { error } = await admin.storage.from(LOGO_BUCKET).remove([`${userId}/logo`]);
    if (error) throw new Error(`saveTeacherProfile remove: ${error.message}`);
    patch.logo_path = null;
  }
  if (Object.keys(patch).length === 0) return;
  patch.updated_at = new Date().toISOString();
  const { error } = await admin.from("teacher_accounts").update(patch).eq("user_id", userId);
  if (error) throw new Error(`saveTeacherProfile: ${error.message}`);
}

/**
 * The header a Teacher Plan download prints (service role), or null when the
 * teacher has set neither a name nor a logo. A logo that cannot be read is
 * left out (logged), so a storage hiccup still serves the paper.
 */
export async function readTeacherHeader(admin: SupabaseClient, userId: string): Promise<TeacherHeader | null> {
  const { data, error } = await admin
    .from("teacher_accounts")
    .select("display_name, logo_path")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) {
    console.error("readTeacherHeader:", error.message);
    return null;
  }
  if (!data) return null;
  let logo: Buffer | null = null;
  if (data.logo_path) {
    const { data: blob, error: dlError } = await admin.storage.from(LOGO_BUCKET).download(data.logo_path as string);
    if (dlError || !blob) console.error("readTeacherHeader logo:", dlError?.message ?? "empty");
    else logo = Buffer.from(await blob.arrayBuffer());
  }
  return normalizeTeacherHeader({ name: (data.display_name as string | null) ?? null, logo });
}
