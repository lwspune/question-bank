/**
 * Question ids -> each one's place in its passage (2026-12-29, migration 0392):
 * "Questions 1 to 6 of 10". A passage is the questions of a chapter that share
 * a `list_anchor_id`, numbered in the paper's own order. RLS applies.
 * Spec: tests/passages-together.integration.test.ts.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { readInChunks } from "@/lib/supabase/readInChunks";
import type { PassagePlace } from "./passageLabel";

type Member = { id: string; list_anchor_id: string; source_row: number | null };

export async function loadPassagePlaces(client: SupabaseClient, ids: readonly string[]): Promise<Map<string, PassagePlace>> {
  const out = new Map<string, PassagePlace>();
  const anchored = await readInChunks<{ id: string; list_anchor_id: string }>([...new Set(ids)], (chunk, from, to) =>
    client.from("questions").select("id, list_anchor_id").not("list_anchor_id", "is", null).in("id", chunk).order("id").range(from, to)
  );
  const anchors = [...new Set(anchored.map((r) => r.list_anchor_id))];
  if (anchors.length === 0) return out;

  const members = await readInChunks<Member>(anchors, (chunk, from, to) =>
    client
      .from("questions")
      .select("id, list_anchor_id, source_row")
      .in("list_anchor_id", chunk)
      .order("source_row", { ascending: true, nullsFirst: false })
      .order("id")
      .range(from, to)
  );
  const byAnchor = new Map<string, string[]>();
  for (const m of members) byAnchor.set(m.list_anchor_id, [...(byAnchor.get(m.list_anchor_id) ?? []), m.id]);
  for (const group of byAnchor.values()) group.forEach((id, i) => out.set(id, { pos: i + 1, total: group.length }));
  return out;
}

/** The label is a help, never a reason to fail the page: an error logs and shows the plain label. */
export async function loadPassagePlacesSafe(client: SupabaseClient, ids: readonly string[]): Promise<Map<string, PassagePlace>> {
  try {
    return await loadPassagePlaces(client, ids);
  } catch (e) {
    console.error("passage places read failed", e instanceof Error ? e.message : e);
    return new Map();
  }
}
