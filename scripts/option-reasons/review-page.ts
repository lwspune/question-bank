/**
 * The owner's review page for a settled batch (QUESTION_PAGES_SPEC.md 8.6
 * step 1: "the owner reads about 30 and sets tone, length and the quality
 * bar"). A sample spread across subjects, most-missed first, each question
 * with its key and every wrong option's settled reason. Read-only.
 *
 *   npx tsx scripts/option-reasons/review-page.ts --batch=calibration-1 [--n=30]
 *
 * Writes generated-papers/option-reasons/<batch>/review.html (maths via KaTeX).
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { ReasonEntry } from "../../src/lib/optionReasons/validate";

function arg(name: string, fallback?: string): string {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  if (hit) return hit.slice(name.length + 3);
  if (fallback !== undefined) return fallback;
  throw new Error(`--${name}= is required`);
}

type SliceQuestion = {
  question_id: string;
  exam: string;
  subject: string;
  sitting: string;
  context: string | null;
  stem: string;
  options: { label: string; text: string; is_key: boolean }[];
  students_per_wrong_option: Record<string, number>;
};

const batch = arg("batch");
const n = Number(arg("n", "30"));
const dir = join("generated-papers", "option-reasons", batch);
const rows = JSON.parse(readFileSync(join("scripts", "option-reasons", "batches", `${batch}.json`), "utf8")) as ReasonEntry[];
const questions = readdirSync(dir)
  .filter((f) => /^slice-\d+\.json$/.test(f))
  .flatMap((f) => JSON.parse(readFileSync(join(dir, f), "utf8")) as SliceQuestion[]);

const byQ = new Map<string, ReasonEntry[]>();
for (const r of rows) byQ.set(r.question_id, [...(byQ.get(r.question_id) ?? []), r]);
const settled = questions.filter((q) => byQ.has(q.question_id));
const total = (q: SliceQuestion) => Object.values(q.students_per_wrong_option).reduce((s, x) => s + x, 0);

// Round-robin over subjects, most-missed first within each, so the sample shows every kind of question.
const groups = new Map<string, SliceQuestion[]>();
for (const q of [...settled].sort((a, b) => total(b) - total(a))) {
  const k = `${q.exam} / ${q.subject}`;
  groups.set(k, [...(groups.get(k) ?? []), q]);
}
const order = [...groups.entries()].sort((a, b) => b[1].length - a[1].length);
const sample: SliceQuestion[] = [];
for (let i = 0; sample.length < n && order.some(([, list]) => list.length > i); i++) {
  for (const [, list] of order) if (list[i] && sample.length < n) sample.push(list[i]);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const reasonCount = rows.filter((r) => !r.no_common_reason).length;
const kinds = new Map<string, number>();
for (const r of rows) if (r.mistake_kind) kinds.set(r.mistake_kind, (kinds.get(r.mistake_kind) ?? 0) + 1);
const lengths = rows.filter((r) => r.reason).map((r) => r.reason!.length).sort((a, b) => a - b);

const cards = sample
  .map((q, i) => {
    const entries = new Map((byQ.get(q.question_id) ?? []).map((r) => [r.label, r]));
    const opts = q.options
      .map((o) => {
        const r = entries.get(o.label);
        const picks = q.students_per_wrong_option[o.label] ?? 0;
        const body = o.is_key
          ? `<div class="key">Answer</div>`
          : r?.no_common_reason
            ? `<div class="none">No common reason: nothing shown to students</div>`
            : `<div class="reason">${esc(r?.reason ?? "")}</div><div class="meta">${r?.mistake_kind ?? ""} · ${r?.checked_how ?? ""}</div>`;
        return `<li class="${o.is_key ? "is-key" : ""}"><div class="opt"><b>${o.label}</b> ${esc(o.text)}${o.is_key ? "" : ` <span class="picks">${picks} students</span>`}</div>${body}</li>`;
      })
      .join("");
    return `<section><h2>${i + 1}. ${esc(q.exam)} · ${esc(q.subject)} <small>${esc(q.sitting)}</small></h2>${q.context ? `<p class="ctx">${esc(q.context)}</p>` : ""}<p class="stem">${esc(q.stem).replace(/\n/g, "<br>")}</p><ol>${opts}</ol></section>`;
  })
  .join("\n");

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Wrong-option reasons: ${esc(batch)} review</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/mhchem.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'\\\\(',right:'\\\\)',display:false},{left:'\\\\[',right:'\\\\]',display:true}]})"></script>
<style>
body{font:16px/1.5 system-ui,sans-serif;max-width:760px;margin:0 auto;padding:16px;color:#0F1D4A;background:#F5F7FB}
h1{font-size:22px}section{background:#fff;border:1px solid #dbe2f0;border-radius:12px;padding:14px 16px;margin:14px 0}
h2{font-size:15px;margin:0 0 8px;color:#1D4ED8}small{color:#64748b;font-weight:400}
.stem{font-family:Georgia,serif}.ctx{font-style:italic;color:#475569;font-size:14px}
ol{list-style:none;padding:0;margin:0}li{border-top:1px solid #eef2f8;padding:8px 0}
.opt{font-family:Georgia,serif}.picks{font:12px system-ui;color:#64748b;background:#eef2ff;border-radius:999px;padding:1px 8px;margin-left:6px}
.reason{margin-top:4px;padding:6px 10px;background:#fff7ed;border-left:3px solid #f59e0b;border-radius:6px}
.none{margin-top:4px;font-size:13px;color:#64748b}.key{margin-top:4px;font-size:13px;font-weight:700;color:#047857}
.meta{font-size:12px;color:#94a3b8;margin-top:2px}.stats{background:#fff;border-radius:12px;padding:12px 16px;border:1px solid #dbe2f0}
</style></head><body>
<h1>Wrong-option reasons: ${esc(batch)}</h1>
<div class="stats">
<p><b>${settled.length}</b> questions settled, <b>${rows.length}</b> wrong options: <b>${reasonCount}</b> with a reason, <b>${rows.length - reasonCount}</b> no common reason (nothing shown).</p>
<p>Reason length: median ${lengths[Math.floor(lengths.length / 2)] ?? 0} characters, longest ${lengths.at(-1) ?? 0} (limit 200).</p>
<p>Kinds: ${[...kinds].sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(" · ")}</p>
<p>Below: ${sample.length} questions across subjects, most-missed first. Each wrong option shows how many students picked it and the line they would see after picking it.</p>
</div>
${cards}
</body></html>`;

writeFileSync(join(dir, "review.html"), html);
console.log(`wrote ${join(dir, "review.html")}: ${sample.length} questions from ${groups.size} subject groups`);
