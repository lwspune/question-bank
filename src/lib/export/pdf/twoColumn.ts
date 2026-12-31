/**
 * The staff PDF's stylesheet: the Word file's look (docxBuilder), on A4
 * (owner, 2026-12-31). Added after PAPER_CSS, so it only says what differs.
 * Which download gets it is `pdfLayoutFor` (lib/export/staffFormat); students
 * keep one column, which is read on a phone.
 *
 * It differs from Word on purpose in three places: A4 (what printers here
 * hold), questions kept whole where they fit, and a small page number.
 */
export type PdfLayout = "one-column" | "two-column";

/** A4 less the margins: FIT_COLUMNS_SCRIPT measures on screen, where @page does not apply. */
const CONTENT_WIDTH = "184.6mm";

export const TWO_COLUMN_CSS = `
@page { size: A4; margin: 12.7mm 12.7mm 14mm; }
@media screen { body { width: ${CONTENT_WIDTH}; } }
body { font-size: 9.5pt; line-height: 1.3; color: #000; }
main { column-count: 2; column-gap: 12.7mm; column-fill: auto; overflow-wrap: break-word; }
.masthead { border: 0; padding: 0; margin: 0 0 10pt; text-align: center; }
.masthead h1 { font-size: 14pt; color: #000; margin: 0; }
.kind { font-size: 12pt; font-weight: 700; }
.subtopic { font-size: 11.5pt; font-weight: 700; color: #000; border-bottom-color: #999; margin: 8pt 0 6pt; }
main > .subtopic:first-child { margin-top: 0; }
.q { display: block; margin: 0 0 10pt; }
.qn { font-weight: 400; color: #000; }
.pq .qn, .mk { font-weight: 700; color: #000; }
.or { color: #000; letter-spacing: 0; margin: 0 0 4pt; }
.src { color: #000; font-size: inherit; white-space: normal; }
.p + .p { margin-top: 0; }
.passage { background: none; border: 0; padding: 0; margin: 0 0 6pt; break-inside: auto; break-after: auto; }
.label { color: #000; }
.fig { max-width: 100%; max-height: 95mm; margin: 4pt 0; }
.opts { row-gap: 1.5pt; margin-top: 1.5pt; }
.opt:has(.mfrac) { padding: 2pt 0; }
.ol { color: #000; }
.t { font-size: inherit; margin: 3pt 0; }
.t th, .t td { padding: 1pt 4pt; border-color: #999; }
.t th { background: #EEE; }
.sol { break-inside: auto; margin-bottom: 8pt; }
.key .sol { margin-bottom: 1pt; }
.sol .p { color: #000; }
.ans { color: #000; margin: 0; break-after: avoid; }
.work { margin-left: 12.7mm; }
`;

/**
 * A formula or table wider than its half-page column would print over the next
 * column: neither can wrap, so it is scaled down to the column. Runs in the
 * printing browser, since only it knows the widths. Prose is never touched.
 */
export const FIT_COLUMNS_SCRIPT = `function fitColumns(root) {
  var items = root.querySelectorAll("main .katex-display > .katex, main .katex .base, main .t");
  for (var i = 0; i < items.length; i++) {
    var el = items[i], box = el.closest(".ot, td, th, .work, .qb, .passage");
    if (!box || el.closest(".t") && !el.classList.contains("t")) continue;
    var room = box.clientWidth, w = Math.max(el.scrollWidth, el.offsetWidth);
    if (room > 0 && w > room + 1) el.style.zoom = String(Math.floor((room / w) * 1000) / 1000);
  }
}
addEventListener("load", function () { document.fonts.ready.then(function () { fitColumns(document); }); });`;
