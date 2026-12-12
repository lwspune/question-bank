/**
 * npm run diagnose:readout [-- --days=N]: how "Find what's missing" is used (knowledge-graph
 * pilot, phase 2). Read-only, service role.
 *
 * Per source (mock review, drill): runs started, finished, students; the verdict mix; how
 * often a verdict that named a lesson led to it being opened; and the skills named most.
 * Staff accounts are left out (they test the button).
 */
import { createClient } from "@supabase/supabase-js";

const PAGE = 1000;

function arg(name: string): string | undefined {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit?.split("=")[1];
}

type Row = {
  user_id: string;
  source: string;
  probes: unknown[];
  verdict: { kind: string; skill?: string; suspect?: string | null } | null;
  lesson_opened_at: string | null;
};

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
  const db = createClient(url, key, { auth: { persistSession: false } });
  const days = Number(arg("days") ?? 30);
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

  const rows: Row[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await db
      .from("diagnose_runs")
      .select("user_id, source, probes, verdict, lesson_opened_at")
      .gte("created_at", since)
      .order("created_at")
      .range(from, from + PAGE - 1);
    if (error) throw new Error(`diagnose_runs: ${error.message}`);
    rows.push(...((data ?? []) as Row[]));
    if (!data || data.length < PAGE) break;
  }

  const [{ data: staff }, { data: admins }] = await Promise.all([
    db.from("org_members").select("user_id"),
    db.from("platform_admins").select("user_id"),
  ]);
  const staffIds = new Set([...(staff ?? []), ...(admins ?? [])].map((r) => (r as { user_id: string }).user_id));
  const runs = rows.filter((r) => !staffIds.has(r.user_id));

  console.log(`Find what's missing, last ${days} days (${runs.length} runs, ${rows.length - runs.length} staff runs left out)\n`);
  for (const source of ["mock", "drill"]) {
    const mine = runs.filter((r) => r.source === source);
    const finished = mine.filter((r) => r.verdict);
    const kinds = new Map<string, number>();
    for (const r of finished) kinds.set(r.verdict!.kind, (kinds.get(r.verdict!.kind) ?? 0) + 1);
    const linked = finished.filter((r) => r.verdict!.kind === "missing" || (r.verdict!.kind === "unsure" && r.verdict!.suspect));
    const opened = linked.filter((r) => r.lesson_opened_at).length;
    const probes = finished.map((r) => r.probes.length);
    const avg = probes.length ? (probes.reduce((a, b) => a + b, 0) / probes.length).toFixed(1) : "-";
    console.log(`${source === "mock" ? "Mock review" : "Drill"}:`);
    console.log(`  started ${mine.length}, finished ${finished.length}, students ${new Set(mine.map((r) => r.user_id)).size}, questions per run ${avg}`);
    console.log(`  verdicts: ${[...kinds].map(([k, n]) => `${k} ${n}`).join(", ") || "none"}`);
    console.log(`  lesson opened: ${opened} of ${linked.length} verdicts that named one`);
  }

  const named = new Map<string, number>();
  for (const r of runs) if (r.verdict?.kind === "missing" && r.verdict.skill) named.set(r.verdict.skill, (named.get(r.verdict.skill) ?? 0) + 1);
  const top = [...named].sort((a, b) => b[1] - a[1]).slice(0, 10);
  console.log(`\nSkills named missing most: ${top.map(([s, n]) => `${s} (${n})`).join(", ") || "none yet"}`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
