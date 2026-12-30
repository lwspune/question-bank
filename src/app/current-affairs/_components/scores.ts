"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";

/**
 * A student's test scores: kept in this browser for everyone, and in their account when signed in.
 * Reads go through the browser client (own rows only, RLS), so the pages stay cached.
 */
export type CaScore = { score: number; total: number };
const KEY = "qb_ca_scores";

function local(): Record<string, CaScore> {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    return v && typeof v === "object" ? (v as Record<string, CaScore>) : {};
  } catch {
    return {};
  }
}

let mine: Promise<Record<string, CaScore>> | null = null;

/** Every score of this student, read once per page view. */
export function loadScores(): Promise<Record<string, CaScore>> {
  return (mine ??= (async () => {
    const out = local();
    const supabase = createSupabaseBrowserClient();
    const { data: auth } = await supabase.auth.getSession();
    if (!auth.session) return out;
    const { data } = await supabase.from("current_affairs_scores").select("test_key, score, total");
    for (const r of data ?? []) out[r.test_key] = { score: r.score, total: r.total };
    return out;
  })());
}

/** Keeps a finished test's score. "local" = kept in this browser only (not signed in). */
export async function saveScore(testKey: string, s: CaScore): Promise<"account" | "local"> {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...local(), [testKey]: s }));
  } catch {
    /* storage is off: the score still shows on the page */
  }
  mine = null;
  const { data } = await createSupabaseBrowserClient().auth.getSession();
  if (!data.session) return "local";
  const res = await fetch("/api/current-affairs/score", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ testKey, ...s }),
  });
  if (!res.ok) throw new Error(`score save: ${res.status}`);
  return "account";
}
