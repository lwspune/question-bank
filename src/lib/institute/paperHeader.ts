/**
 * An institute's name and logo, printed at the top of its staff's Word and PDF
 * papers and answer keys (migration 0394). One per institute, set by its ADMIN;
 * an institute's first teacher is its admin (lib/members/admin roleForNewMember).
 * Service role for writes and the logo; callers check the role first.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  logoResponse,
  readHeaderProfile,
  readPrintedHeader,
  saveHeader,
  type HeaderInput,
  type HeaderStore,
} from "@/lib/export/headerStore";

export const INSTITUTE_LOGO_BUCKET = "institute-logos";

const STORE: HeaderStore = {
  table: "organizations",
  idColumn: "id",
  nameColumn: "paper_name",
  updatedColumn: "paper_header_updated_at",
  bucket: INSTITUTE_LOGO_BUCKET,
};

export const readInstituteProfile = (db: SupabaseClient, orgId: string) => readHeaderProfile(db, STORE, orgId);
export const saveInstituteHeader = (admin: SupabaseClient, orgId: string, input: HeaderInput) =>
  saveHeader(admin, STORE, orgId, input);
export const readInstituteHeader = (admin: SupabaseClient, orgId: string) => readPrintedHeader(admin, STORE, orgId);
export const instituteLogoResponse = (admin: SupabaseClient, orgId: string) => logoResponse(admin, STORE, orgId);
