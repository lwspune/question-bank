/**
 * The teacher's name and logo (migration 0321, TEACHER_SITE_SPEC.md Phase 2),
 * printed at the top of every Teacher Plan download. The reading, checking and
 * saving live in lib/export/headerStore, shared with an institute's header.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  readHeaderProfile,
  readPrintedHeader,
  saveHeader,
  type HeaderInput,
  type HeaderProfile,
  type HeaderStore,
} from "@/lib/export/headerStore";

export { logoProblem, MAX_LOGO_BYTES, MAX_NAME_CHARS } from "@/lib/export/headerStore";
export const LOGO_BUCKET = "teacher-logos";
export type TeacherProfile = HeaderProfile;

const STORE: HeaderStore = {
  table: "teacher_accounts",
  idColumn: "user_id",
  nameColumn: "display_name",
  updatedColumn: "updated_at",
  bucket: LOGO_BUCKET,
};

/** The teacher's own name and whether a logo is stored; null when not a teacher account. */
export const readTeacherProfile = (db: SupabaseClient, userId: string) => readHeaderProfile(db, STORE, userId);

/** Save the name and/or the logo (service role). */
export const saveTeacherProfile = (admin: SupabaseClient, userId: string, input: HeaderInput) =>
  saveHeader(admin, STORE, userId, input);

/** The header a Teacher Plan download prints (service role), or null when none is set. */
export const readTeacherHeader = (admin: SupabaseClient, userId: string) => readPrintedHeader(admin, STORE, userId);
