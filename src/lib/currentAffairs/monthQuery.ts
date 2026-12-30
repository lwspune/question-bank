/** Reads the months for the pages: public rows, the anon client, a day's cache (each page's own window). */
import { cache } from "react";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { parseMonth, type CaMonth, type CaSummary } from "./month";

export type CaMonthRow = { month: string; status: CaMonth["status"]; updatedOn: string; summary: CaSummary };

/** Every month, newest first, with its counts. Throws on a failed read, so no page caches an empty list. */
export const listMonths = cache(async (): Promise<CaMonthRow[]> => {
  const { data, error } = await createSupabaseAnonClient()
    .from("current_affairs_months").select("month, status, updated_on, summary").order("month", { ascending: false }).limit(240);
  if (error) throw new Error(`current_affairs_months: ${error.message}`);
  return (data ?? []).map((r) => ({ month: r.month, status: r.status, updatedOn: r.updated_on, summary: r.summary as CaSummary }));
});

/** One month, whole; null when it is not there. */
export const loadMonth = cache(async (month: string): Promise<CaMonth | null> => {
  const { data, error } = await createSupabaseAnonClient().from("current_affairs_months").select("content").eq("month", month).maybeSingle();
  if (error) throw new Error(`current_affairs_months ${month}: ${error.message}`);
  return data ? parseMonth(data.content) : null;
});

