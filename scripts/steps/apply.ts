/**
 * Keep the blind-checked step sets and (with --apply) write them (migration
 * 0374). Run from the MAIN checkout (it reads .env.local there):
 *
 *   npx tsx --tsconfig ../qb-steps/tsconfig.json ../qb-steps/scripts/steps/apply.ts --batch=wave1             # dry run
 *   ... --only=001,002                                                 # just these slices
 *   ... --sample=5                                                     # print 5 kept sets to read
 *   ... --apply                                                        # write them (psql, one transaction)
 *
 * For each built-NNN.json with its blind-answers-NNN.json (BLIND_BRIEF.md):
 * a check the blind solver missed becomes a plain step (lib.ts keepVerified),
 * and a set left with no check is not written. Each set is written only while
 * the row's solution is still the one it was drafted from (solution hash
 * re-read now), and a fresh set already there is never replaced (lib.ts
 * stepsSql). Writes generated-papers/steps/<batch>/apply.md.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { solutionHash } from "../../src/lib/chat/boardAnswer";
import { STEP_KIND_LABEL, type StepSet } from "../../src/lib/steps/core";
import { blindPick, enoughChecks, keepVerified, stepsSql } from "./lib";

function args() {
  const get = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  const batch = get("batch");
  if (!batch || !/^[a-z0-9-]+$/.test(batch)) throw new Error("--batch=<name> is required");
  const only = get("only")?.split(",").map((s) => s.trim().padStart(3, "0"));
  return { batch, only, sample: Number(get("sample") ?? 0), apply: process.argv.includes("--apply") };
}

async function main() {
  const { batch, only, sample, apply } = args();
  const dir = join(process.cwd(), "generated-papers", "steps", batch);
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

  const files = readdirSync(dir)
    .filter((f) => /^built-\d{3}\.json$/.test(f))
    .filter((f) => !only || only.includes(f.slice(6, 9)));
  if (!files.length) throw new Error(`no built sets in ${dir}`);

  type Kept = { id: string; set: StepSet; hash: string; checks: number; slice: string };
  const kept: Kept[] = [];
  const notes: string[] = [];
  let checksIn = 0;
  let dropped = 0;
  let unanswered = 0;
  for (const f of files) {
    const slice = f.slice(6, 9);
    const answersPath = join(dir, `blind-answers-${slice}.json`);
    if (!existsSync(answersPath)) {
      notes.push(`| ${slice} | (slice) | no blind answers yet: nothing kept |`);
      continue;
    }
    const built = JSON.parse(readFileSync(join(dir, f), "utf8")) as Record<string, { set: StepSet; hash: string }>;
    const answers = JSON.parse(readFileSync(answersPath, "utf8")) as Record<string, unknown>;
    for (const [id, { set, hash }] of Object.entries(built)) {
      const mine: Record<number, number | undefined> = {};
      set.steps.forEach((s, i) => {
        if (!s.check) return;
        checksIn++;
        // An answer whose copied text is not its option's counts as none (lib.ts blindPick).
        const a = blindPick(answers[`${id}#${i}`], s.check.options.map((o) => o.text));
        if (a === undefined) unanswered++;
        mine[i] = a;
      });
      const v = keepVerified(set, mine);
      dropped += v.dropped.length;
      if (!enoughChecks(v.checks)) {
        notes.push(`| ${slice} | ${id} | every check failed the blind pass |`);
        continue;
      }
      kept.push({ id, set: v.set, hash, checks: v.checks, slice });
    }
  }

  // Re-read each solution: a set drafted from an older solution is not written.
  const live = new Map<string, string | null>();
  const ids = kept.map((k) => k.id);
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await db.from("questions").select("id, solution, visibility").in("id", ids.slice(i, i + 200));
    if (error) throw new Error(error.message);
    for (const r of (data ?? []) as { id: string; solution: string | null; visibility: string }[]) {
      live.set(r.id, r.visibility === "PUBLIC" && r.solution ? solutionHash(r.solution) : null);
    }
  }
  const writes = kept.filter((k) => {
    if (live.get(k.id) === k.hash) return true;
    notes.push(`| ${k.slice} | ${k.id} | solution changed since the export (or no longer PUBLIC) |`);
    return false;
  });

  const head =
    `${writes.length} sets to write (${writes.reduce((n, w) => n + w.checks, 0)} checks) · ${checksIn} checks built · ` +
    `${dropped} dropped by the blind pass (${unanswered} unanswered or text not matching) · ${notes.length} not written`;
  writeFileSync(
    join(dir, only ? `apply-${only.join("-")}.md` : "apply.md"),
    `# Step sets: ${batch}\n\n${head}\n\n## Not written\n\n| slice | id | why |\n|---|---|---|\n${notes.join("\n")}\n`
  );
  console.log(head);

  for (const w of [...writes].sort(() => Math.random() - 0.5).slice(0, sample)) {
    console.log(`\n[${w.slice}] ${w.id}`);
    w.set.steps.forEach((s, i) => {
      if (s.check) {
        const c = s.check;
        console.log(`   ? ${STEP_KIND_LABEL[c.kind]} · ${c.conceptName ?? "-"}: ${c.question}`);
        c.options.forEach((o, j) => console.log(`       ${j === c.right ? "*" : " "} ${o.text}${o.why ? `  (${o.why})` : ""}`));
      }
      console.log(`  ${i + 1}. ${s.text.replace(/\s+/g, " ")}`);
    });
  }

  if (!apply) return;
  if (!writes.length) return console.log("nothing to write");
  const tag = `s${Date.now().toString(36)}`;
  const sqlPath = join(tmpdir(), `steps-${batch}-${tag}.sql`);
  writeFileSync(sqlPath, `\\set ON_ERROR_STOP on\nBEGIN;\n${stepsSql(writes, tag)}\nCOMMIT;\n`);
  const psql = ["C:/Program Files/PostgreSQL/17/bin/psql.exe", "psql"].find((p) => p === "psql" || existsSync(p))!;
  execFileSync(psql, [process.env.SUPABASE_DB_URL!, "-q", "-f", sqlPath], { stdio: ["ignore", "ignore", "inherit"] });
  console.log(`wrote ${writes.length} step sets (one transaction)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
