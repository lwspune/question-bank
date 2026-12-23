/**
 * New comments that might become a "What students say" quote
 * (src/lib/testimonials/quotes.ts): 9-10 score comments, Useful study ratings
 * with words, and feedback-form messages, from the last N days, minus any
 * already quoted. Read it in full, then add the good ones to the quotes file
 * by hand (rules at the top of that file).
 *
 *   npm run quotes:candidates                 the last 30 days
 *   npm run quotes:candidates -- --days=90
 *
 * Read-only, service role. Staff are left out. Prints the comment and its row
 * id, never an account id or name. V's relayed messages (source 'v') are left
 * out: they are V's words, not the student's.
 */
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { STUDENT_QUOTES } from "../../src/lib/testimonials/quotes";
import { alreadyQuoted, isQuoteCandidate, type FeedbackComment } from "../lib/quoteCandidates";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const PAGE = 1000;

type Row = { id: string; user_id: string | null; created_at: string } & Record<string, unknown>;

function arg(name: string): string | null {
  const a = process.argv.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : null;
}

async function main() {
  const days = Number(arg("days") ?? 30);
  if (!Number.isInteger(days) || days < 1 || days > 365) throw new Error("--days: a whole number from 1 to 365");
  const since = new Date(Date.now() - days * 86_400_000).toISOString();

  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  const { data: staff, error: staffErr } = await db.from("platform_admins").select("user_id");
  if (staffErr) throw new Error(staffErr.message);
  const staffIds = new Set((staff ?? []).map((r) => r.user_id as string));

  async function readAll(table: string, columns: string): Promise<Row[]> {
    const rows: Row[] = [];
    for (let from = 0; ; from += PAGE) {
      const { data, error } = await db
        .from(table)
        .select(columns)
        .gte("created_at", since)
        .order("created_at", { ascending: false })
        .range(from, from + PAGE - 1);
      if (error) throw new Error(`${table}: ${error.message}`);
      rows.push(...((data ?? []) as unknown as Row[]));
      if (!data || data.length < PAGE) return rows;
    }
  }

  const found: { date: string; where: string; id: string; text: string }[] = [];
  const consider = (r: Row, where: string, c: FeedbackComment) => {
    if (r.user_id && staffIds.has(r.user_id)) return;
    if (!isQuoteCandidate(c) || alreadyQuoted(c.text, STUDENT_QUOTES)) return;
    found.push({ date: r.created_at.slice(0, 10), where, id: r.id, text: c.text.replace(/\s+/g, " ").trim() });
  };

  for (const r of await readAll("user_feedback", "id, user_id, created_at, kind, score, message, source")) {
    const text = (r.message as string | null) ?? "";
    if (r.source === "v") continue;
    if (r.kind === "nps") consider(r, "score " + String(r.score), { kind: "score", score: Number(r.score), text });
    else consider(r, "form", { kind: "form", text });
  }
  for (const r of await readAll("study_feedback", "id, user_id, created_at, moment, rating, comment")) {
    const text = (r.comment as string | null) ?? "";
    consider(r, `study ${String(r.moment)}`, { kind: "study", rating: String(r.rating), text });
  }

  found.sort((a, b) => b.date.localeCompare(a.date));
  const line = (f: (typeof found)[number]) => console.log(`${f.date}  ${f.where.padEnd(22)} ${f.id.slice(0, 8)}  ${f.text}`);
  const rated = found.filter((f) => f.where !== "form");
  const form = found.filter((f) => f.where === "form");
  console.log(`Quote candidates, last ${days} days (already quoted ones left out)\n`);
  console.log(`Scores of 9-10 and Useful ratings: ${rated.length}`);
  rated.forEach(line);
  console.log(`\nFeedback-form messages, mostly requests (praise sometimes sits inside one): ${form.length}`);
  form.forEach(line);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
