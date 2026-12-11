/**
 * The production context for the data API's handlers: the service-role
 * client (partners have no database session; data_api_authorize checks the
 * key) and the project URL figure links are built from.
 */
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { DataApiContext } from "./handlers";

export function dataApiContext(): DataApiContext {
  return { admin: createSupabaseAdminClient(), supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "" };
}
