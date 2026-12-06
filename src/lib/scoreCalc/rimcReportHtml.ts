/**
 * The RIMC full report as one printable HTML page (migration 0325, Phase 3).
 * Pure: the route reads the data and prints it (lib/export/pdf/printPdf.ts).
 *
 * What it holds, in order: the scores and the pass check per paper (GK exact,
 * Maths and English the student's own estimate, said plainly); where the marks
 * went, by topic; every GK question lost, by the student's OWN booklet number,
 * with the answer and solution; every Maths and English row marked Partly or
 * Wrong with its worked solution; how others scored (only once enough students
 * have checked); and what to prepare for the viva-voce. No price, no pass: the
 * report is what was bought, not an advert.
 */
import { blocksHtml, richHtml } from "@/lib/export/pdf/paperHtml";
import type { RimcPaperResult } from "./rimc";
import type { RimcGkView, RimcWrittenView } from "./rimcServer";
import type { Standing } from "./standing";

export type RimcReportInput = {
  /** Font faces + KaTeX stylesheet (lib/export/pdf/assets pdfHead). Empty in tests. */
  head: string;
  studentName: string;
  code: string;
  generatedOn: string;
  total: number;
  max: number;
  allPassed: boolean;
  papers: RimcPaperResult[];
  gkLost: { own: number; given: string | null; answer: string | null; chapter: string; view: RimcGkView }[];
  writtenLost: {
    paper: string;
    label: string;
    marks: number;
    lost: number;
    check: string;
    finalAnswer: string;
    chapter: string;
    view: RimcWrittenView;
  }[];
  standing: Standing | null;
};

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ESC[c]);
const num = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
const OPTION: Record<string, string> = { A: "(1)", B: "(2)", C: "(3)", D: "(4)" };

/** Marks lost per topic, biggest first. */
export function lostByChapter(items: { chapter: string; lost: number }[]): { chapter: string; lost: number }[] {
  const m = new Map<string, number>();
  for (const i of items) m.set(i.chapter, (m.get(i.chapter) ?? 0) + i.lost);
  return [...m.entries()].map(([chapter, lost]) => ({ chapter, lost })).sort((a, b) => b.lost - a.lost || a.chapter.localeCompare(b.chapter));
}

const CSS = `
@page { size: A4; margin: 16mm 14mm; }
body { font-family: "PV Sans", "PV Serif", sans-serif; color: #0F1D4A; font-size: 11pt; line-height: 1.45; }
h1 { font-size: 20pt; margin: 0 0 2mm; } h2 { font-size: 14pt; margin: 8mm 0 3mm; border-bottom: 1px solid #CBD5E1; padding-bottom: 1mm; break-after: avoid; page-break-after: avoid; }
.sec { break-before: auto; } .sec > .q:first-of-type { break-before: avoid; }
.muted { color: #475569; } .small { font-size: 9.5pt; }
.score { font-size: 30pt; font-weight: 700; } .score span { font-size: 14pt; color: #475569; font-weight: 400; }
table.s { width: 100%; border-collapse: collapse; margin-top: 3mm; } table.s td, table.s th { border-bottom: 1px solid #E3E8F2; padding: 2mm 1mm; text-align: left; }
.ok { color: #15803d; font-weight: 600; } .no { color: #b45309; font-weight: 600; }
.q { break-inside: avoid; border: 1px solid #E3E8F2; border-radius: 3mm; padding: 3mm 4mm; margin: 3mm 0; }
.q .h { font-weight: 700; margin-bottom: 1mm; } .q .serif, .q .p { font-family: "PV Serif", serif; }
.sol { margin-top: 2mm; padding-top: 2mm; border-top: 1px dashed #CBD5E1; }
table.t { border-collapse: collapse; margin: 2mm 0; } table.t td, table.t th { border: 1px solid #CBD5E1; padding: 1mm 2mm; }
ul { margin: 1mm 0 0 5mm; padding: 0; }
`;

export function buildRimcReportHtml(r: RimcReportInput): string {
  const papers = r.papers
    .map(
      (p) =>
        `<tr><td>${esc(p.label)}</td><td><strong>${num(p.marks)}</strong> / ${p.max}</td>` +
        `<td class="${p.passed ? "ok" : "no"}">${p.passed ? "above" : "below"} the pass mark ${num(p.pass)}</td>` +
        `<td class="muted small">${p.exact ? "marked on the key" : `your estimate (${p.checked} of ${p.rows} checked)`}</td></tr>`,
    )
    .join("");

  const topics = lostByChapter([
    ...r.gkLost.map((g) => ({ chapter: `GK: ${g.chapter}`, lost: 1 })),
    ...r.writtenLost.map((w) => ({ chapter: `${w.paper}: ${w.chapter}`, lost: w.lost })),
  ]);
  const topicRows = topics.length
    ? `<table class="s"><thead><tr><th>Topic</th><th>Marks lost</th></tr></thead><tbody>${topics
        .map((t) => `<tr><td>${esc(t.chapter)}</td><td>${num(t.lost)}</td></tr>`)
        .join("")}</tbody></table>`
    : `<p>You lost no marks on the questions you checked.</p>`;

  const gk = r.gkLost
    .map((g) => {
      const v = g.view;
      const opts = v.options.map((o) => `<div class="serif">${OPTION[o.label] ?? esc(o.label)} ${richHtml(o.text)}</div>`).join("");
      return (
        `<div class="q"><div class="h">GK Q${g.own} · ${esc(g.chapter)}</div>` +
        `<div class="muted small">${g.given ? `You marked ${OPTION[g.given] ?? esc(g.given)}` : "Left blank"} · Answer ${g.answer ? OPTION[g.answer] : "?"}</div>` +
        (v.context ? blocksHtml(v.context) : "") +
        blocksHtml(v.text) +
        opts +
        (v.solution ? `<div class="sol">${blocksHtml(v.solution)}</div>` : "") +
        `</div>`
      );
    })
    .join("");

  const written = r.writtenLost
    .map(
      (w) =>
        `<div class="q"><div class="h">${esc(w.paper)} ${esc(w.label.replace(/^Q\./, "Q"))} · ${w.marks} marks · ${esc(w.chapter)}</div>` +
        `<div class="muted small">You marked it ${w.check === "P" ? "partly right" : "wrong"} · our answer: ${esc(w.finalAnswer)}</div>` +
        (w.view.context ? blocksHtml(w.view.context) : "") +
        blocksHtml(w.view.text) +
        (w.view.solution ? `<div class="sol">${blocksHtml(w.view.solution)}</div>` : "") +
        `</div>`,
    )
    .join("");

  const others =
    r.standing && r.standing.shown
      ? `<h2>How others scored</h2><p>Your estimated total is higher than ${Math.round((r.standing.below / r.standing.students) * 100)}% of the ${r.standing.students} students who checked their score on PYQ Vault (each student counted once, at their latest check).</p>`
      : "";

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>RIMC December 2026 report</title>${r.head}<style>${CSS}</style></head><body>
<h1>RIMC December 2026: your report</h1>
<p class="muted small">Prepared for ${esc(r.studentName)} · GK booklet code ${esc(r.code)} · ${esc(r.generatedOn)} · PYQ Vault</p>
<p class="score">${num(r.total)} <span>/ ${r.max}, estimated written score</span></p>
<p>${r.allPassed ? "On these answers you are above the pass mark in all three papers." : "On these answers you are below the pass mark in at least one paper."} GK is marked on PYQ Vault&rsquo;s answer key (RIMC and NTA had not published one); Maths and English are your own estimate from checking each answer against ours, so your official marks can differ.</p>
<table class="s"><thead><tr><th>Paper</th><th>Marks</th><th>Pass check</th><th></th></tr></thead><tbody>${papers}</tbody></table>
<p class="muted small">Pass marks from RIMC&rsquo;s written result of June 2025. A candidate must pass all three papers to be called for the viva-voce.</p>
<h2>Where your marks went</h2>${topicRows}
${others}
<h2>GK questions to look at again (${r.gkLost.length})</h2>${gk || "<p>None: every GK answer you marked matches the key.</p>"}
<h2>Maths and English answers to look at again (${r.writtenLost.length})</h2>${written || "<p>None of the answers you checked were partly right or wrong.</p>"}
<h2>Preparing for the viva-voce</h2>
<p>RIMC says the viva-voce of qualified candidates is held in each state by the state government, which tells candidates the time and place directly. RIMC does not publish its questions; students usually prepare to:</p>
<ul>
<li>introduce themselves in English: name, school, class, family, hobbies;</li>
<li>say why they want to join RIMC and the armed forces;</li>
<li>talk about current events of 2026 (the GK questions above are a start);</li>
<li>know RIMC itself: the Rashtriya Indian Military College, Dehradun, founded in 1922;</li>
<li>answer simply from their school subjects, and say &ldquo;I don&rsquo;t know&rdquo; honestly when they don&rsquo;t.</li>
</ul>
<p class="muted small">Every RIMC paper on PYQ Vault, with answers explained: www.pyqvault.com/questions/rimc</p>
</body></html>`;
}
