import temml from "temml";
import { mml2omml } from "mathml2omml";
import { parseRichSegments } from "@/components/math/parseLatex";

export type OmmlSegment =
  | { type: "text"; content: string; bold?: true; italic?: true }
  | { type: "math"; content: string; display: boolean }
  | { type: "underlined-text"; content: string; italic: boolean };

// Word's <m:borderBox> with three sides hidden (the OMML mathml2omml
// emits for \underline{\text{x}}) does not render visibly under the
// <m:mathPr defJc="left" wrapIndent="0" lMargin="0" rMargin="0">
// defaults we inject for fraction alignment. Bypass the math pipeline
// for the documented underline patterns and emit a marker the docx
// builder turns into a native Word run with <w:u w:val="single"/>.
// Anchored to the whole inline segment + flat brace contents — any
// other shape falls through to the OMML pipeline (broken but unchanged).
//
// Trailing-punctuation capture covers the real-bank pattern where
// authors put sentence-ending punctuation inside the math delimiters
// (e.g. `\(\underline{\text{insidious}}.\)`). When matched it's split
// off into a separate text segment so it renders after the underline.
export const UNDERLINE_BYPASS_RE =
  /^\s*\\underline\{\s*\\(text|textit)\{([^{}]+)\}\s*\}\s*([.,;:!?]?)\s*$/;

export type OmmlResult =
  | { ok: true; omml: string }
  /** temml threw, or mml2omml produced nothing usable. */
  | { ok: false; reason: "unconvertible" }
  /** Conversion produced OMML, but it is structurally invalid — a converter or
   *  rewriter BUG, not an unsupported construct. Reported separately so
   *  `audit:omml` can tell the two apart; see ommlNestingError. */
  | { ok: false; reason: "malformed"; detail: string };

/**
 * Convert a LaTeX string to OMML, reporting WHY it failed when it does.
 * Prefer `latexToOmml` unless you need the reason (the audit probe does).
 */
export function convertLatexToOmml(
  latex: string,
  displayMode: boolean = false
): OmmlResult {
  const built = latexToOmmlUnchecked(latex, displayMode);
  if (built === null) return { ok: false, reason: "unconvertible" };
  const detail = ommlNestingError(built) ?? ommlStrayText(built);
  return detail ? { ok: false, reason: "malformed", detail } : { ok: true, omml: built };
}

/**
 * Convert a LaTeX string to OMML XML. Returns null if the LaTeX cannot be parsed
 * OR if conversion yielded structurally invalid OMML.
 * Caller should fall back to rendering the raw text so the document stays readable.
 */
export function latexToOmml(
  latex: string,
  displayMode: boolean = false
): string | null {
  const result = convertLatexToOmml(latex, displayMode);
  return result.ok ? result.omml : null;
}

/** The raw pipeline, WITHOUT the well-formedness guard. Internal. */
function latexToOmmlUnchecked(
  latex: string,
  displayMode: boolean
): string | null {
  try {
    const mathml = temml.renderToString(latex, {
      displayMode,
      throwOnError: true,
    });
    if (!mathml) return null;
    const omml = mml2omml(mathml);
    if (!omml || typeof omml !== "string" || !omml.includes("m:oMath")) {
      return null;
    }
    // The well-formedness guard lives in convertLatexToOmml, the sole caller.
    // mergeStrayRunText runs first so the text it moves into <m:t> is escaped.
    return fillEmptyScriptBases(
      wrapAccents(wrapMatrixDelimiters(sanitizeOmmlForXml(mergeStrayRunText(omml))))
    );
  } catch {
    return null;
  }
}

/**
 * Defensive XML-escape pass over <m:t>...</m:t> text content. mml2omml
 * (and temml upstream) sometimes emit raw `<` / `>` / `&` inside math text
 * — for example a LaTeX comparator like `0 < \alpha < 90` produces
 * `<m:t>0<α<90</m:t>` which Word's strict XML parser rejects.
 *
 * Only operates inside m:t bodies; pre-existing entities are left alone.
 * Self-closing `<m:t/>` is unaffected (no content to fix).
 */
export function sanitizeOmmlForXml(omml: string): string {
  return omml.replace(
    /<m:t(\s[^>]*)?>([\s\S]*?)<\/m:t>/g,
    (_, attrs, content) => `<m:t${attrs ?? ""}>${escapeXmlText(content)}</m:t>`
  );
}

// mml2omml (0.5.0) joins consecutive tokens (mi/mn/mo) into ONE run by
// appending each later token's text to "the last child of the parent's last
// element", assuming that element is the run it just wrote. After a big
// operator with limits (\int_0^4, \sum_{i=1}^n) that element is the <m:nary>,
// so the text lands loose inside its <m:e>, right after the first token's run:
// `<m:e><m:r><m:t>2</m:t></m:r>x</m:e>`. Word drops loose text silently, so
// `\int_0^4 2x\,dx` printed as `∫₀⁴ 2 dx`. Put the text where the library meant
// it to go: into that preceding run, exactly as it does for `{2x}`. Whitespace
// between tags is left alone. Pure.
export function mergeStrayRunText(omml: string): string {
  return omml.replace(/<\/m:t><\/m:r>([^<]+)/g, (whole, text: string) =>
    text.trim() ? `${text}</m:t></m:r>` : whole
  );
}

// A superscript or subscript with nothing in front of it (`m/s\(^2\)`,
// `X\(_2\)`, the isotope `\(^{14}_{6}C\)`, nCr `\({}^{4}C_{3}\)`) is valid LaTeX,
// but mml2omml writes its missing base as an empty `<m:e/>`, and Word and
// PowerPoint draw an empty base as a dotted placeholder box on screen and a gap
// in print ("m/s □²"). A zero-width space in the base hides the box and keeps
// the script tight to the text before it (checked in Word, 2026-12-24). Only
// the base of sSup / sSub / sSubSup is touched. Pure.
const EMPTY_SCRIPT_BASE_RE =
  /(<m:(sSup|sSub|sSubSup)>(?:<m:\2Pr\s*\/>|<m:\2Pr>(?:(?!<\/m:\2Pr>)[\s\S])*<\/m:\2Pr>)?)(?:<m:e\s*\/>|<m:e>\s*<\/m:e>)/g;

export function fillEmptyScriptBases(omml: string): string {
  return omml.replace(EMPTY_SCRIPT_BASE_RE, "$1<m:e><m:r><m:t>\u200B</m:t></m:r></m:e>");
}

// mml2omml converts a LaTeX matrix environment's grid to a proper OMML
// matrix (<m:m>), but renders the surrounding stretchy fence operators
// (the (), [], or || from pmatrix/bmatrix/vmatrix) as plain single-line
// text runs flanking the grid — so Word draws tiny, detached brackets
// that don't enclose the matrix. Rewrite the `fence-run + <m:m> + fence-run`
// shape into a real OMML delimiter object (<m:d>) whose begChr/endChr Word
// stretches to the matrix height — turning vmatrix into a proper
// determinant and pmatrix/bmatrix into proper bracketed matrices.
//
// Only a fence run IMMEDIATELY adjacent to <m:m> is consumed, so ordinary
// parenthesised math (f(x)) and a fence-less \begin{matrix} are untouched.
const MATRIX_FENCE_CLOSE: Record<string, string> = {
  "(": ")",
  "[": "]",
  "|": "|",
  "{": "}",
  "‖": "‖",
};

const MATRIX_DELIM_RE = new RegExp(
  // opening fence run, immediately before the matrix
  "<m:r>(?:<m:rPr>[\\s\\S]*?</m:rPr>)?<m:t[^>]*>([(\\[|{‖])</m:t></m:r>" +
    // the matrix grid (matrices don't nest in this bank)
    "(<m:m>[\\s\\S]*?</m:m>)" +
    // closing fence run, immediately after
    "<m:r>(?:<m:rPr>[\\s\\S]*?</m:rPr>)?<m:t[^>]*>([)\\]|}‖])</m:t></m:r>",
  "g"
);

export function wrapMatrixDelimiters(omml: string): string {
  return omml.replace(MATRIX_DELIM_RE, (whole, open, matrix, close) => {
    // Only wrap when the captured chars form a recognised fence pair; a
    // mismatched open/close is left untouched (defensive — shouldn't occur
    // for temml-emitted matrices).
    if (MATRIX_FENCE_CLOSE[open] !== close) return whole;
    return (
      "<m:d><m:dPr>" +
      `<m:begChr m:val="${open}"/>` +
      `<m:endChr m:val="${close}"/>` +
      "<m:ctrlPr/></m:dPr>" +
      `<m:e>${matrix}</m:e></m:d>`
    );
  });
}

// mml2omml maps temml's single-base accents (\bar \hat \vec \dot \tilde) to an
// over-LIMIT <m:limUpp> whose <m:lim> is the accent character. Word renders a
// limit at reduced size, detached above the base — so x-bar shows as a tiny
// floating dash instead of a proper bar. Rewrite a limUpp whose lim is exactly
// one recognised accent char into <m:acc> with the matching COMBINING char,
// which Word draws as a full-size accent bound to the base. A limUpp with any
// other lim content (real \lim / \overset / \overbrace) is left untouched.
const ACCENT_COMBINING: Record<string, string> = {
  "‾": "̅", // ‾ overline       → combining overline   (\bar)
  "¯": "̅", // ¯ macron         → combining overline
  "^": "̂", //       circumflex      → combining circumflex  (\hat)
  "ˆ": "̂", // ˆ modifier hat   → combining circumflex
  "→": "⃗", // → right arrow    → combining arrow above (\vec)
  "˙": "̇", // ˙ dot above      → combining dot above   (\dot)
  "~": "̃", //       tilde           → combining tilde       (\tilde)
  "˜": "̃", // ˜ small tilde    → combining tilde
};

// The INNER shape of an <m:limUpp> that is really an accent: a base <m:e> and
// an <m:lim> holding exactly one character.
//
// `<m:argPr>` is optional and load-bearing: temml emits <m:argPr><m:scrLvl/> in
// display contexts (\dfrac, \displaystyle). Requiring `<m:lim><m:r>` — as the
// original regex did — silently failed to match there, and because that regex
// also scanned across element boundaries it went on to consume a LATER accent's
// </m:limUpp>, producing `<m:acc>…</m:limUpp>` and a document Word won't open.
// Matching is now confined to one element's own content by rewriteElements().
const LIMUPP_ACCENT_INNER_RE = new RegExp(
  "^(?:<m:limUppPr>[\\s\\S]*?</m:limUppPr>)?" +
    "(?:<m:argPr>[\\s\\S]*?</m:argPr>)*" +
    "<m:e>([\\s\\S]*)</m:e>" +
    "<m:lim>(?:<m:argPr>[\\s\\S]*?</m:argPr>)*" +
    "<m:r>(?:<m:rPr>[\\s\\S]*?</m:rPr>)?<m:t[^>]*>([\\s\\S])</m:t></m:r></m:lim>$"
);

/**
 * Rewrite every `<tag>…</tag>` element in `xml`, innermost first.
 *
 * Finds each element's TRUE closing tag by depth-counting rather than by a
 * non-greedy regex, so a match can never span out of one element and into
 * another — the flaw that made downloaded papers unopenable. `transform`
 * receives the element's content (already rewritten) and returns replacement
 * markup, or null to leave the element as-is.
 *
 * Unbalanced input is left untouched from the first unclosed tag onward, so
 * this can only ever preserve or improve well-formedness. Pure.
 */
function rewriteElements(
  xml: string,
  tag: string,
  transform: (inner: string) => string | null
): string {
  const openRe = new RegExp(`<${tag}(?:\\s[^>]*)?>`, "g");
  const anyRe = new RegExp(`<(/?)${tag}(?:\\s[^>]*)?>`, "g");
  let out = "";
  let pos = 0;
  let open: RegExpExecArray | null;
  while ((open = openRe.exec(xml))) {
    const contentStart = open.index + open[0].length;
    anyRe.lastIndex = contentStart;
    let depth = 1;
    let contentEnd = -1;
    let elementEnd = -1;
    let step: RegExpExecArray | null;
    while ((step = anyRe.exec(xml))) {
      if (step[1] === "/") {
        if (--depth === 0) {
          contentEnd = step.index;
          elementEnd = step.index + step[0].length;
          break;
        }
      } else depth++;
    }
    if (contentEnd < 0) break; // unclosed — emit the remainder verbatim
    // Recurse first so nested accents (\bar{\bar{B}}, \overline{\overline{A}})
    // are already converted when the outer element is considered.
    const inner = rewriteElements(
      xml.slice(contentStart, contentEnd),
      tag,
      transform
    );
    out +=
      xml.slice(pos, open.index) +
      (transform(inner) ?? `${open[0]}${inner}</${tag}>`);
    pos = elementEnd;
    openRe.lastIndex = elementEnd;
  }
  return out + xml.slice(pos);
}

// \overline in math mode maps to a <m:borderBox> with bottom+left+right hidden
// (a top-only border) that does NOT render under our injected math defaults.
// Rewrite that top-only box → <m:bar pos=top> (overline), which Word draws
// reliably. A bottom-only box (\underline in math) is LEFT as a borderBox — the
// \underline text bypass (native <w:u>) already covers the common case, and the
// borderBox fallback for rare bare-\underline shapes is intentionally preserved
// (see tests/underline-roundtrip.test.ts).
const BORDERBOX_INNER_RE = new RegExp(
  "^<m:borderBoxPr>([\\s\\S]*?)</m:borderBoxPr><m:e>([\\s\\S]*)</m:e>$"
);

export function wrapAccents(omml: string): string {
  let out = rewriteElements(omml, "m:limUpp", (inner) => {
    const match = LIMUPP_ACCENT_INNER_RE.exec(inner);
    if (!match) return null; // not the accent shape — leave alone
    const combining = ACCENT_COMBINING[match[2]];
    if (!combining) return null; // a real limit (\lim, \overset) — leave alone
    return (
      `<m:acc><m:accPr><m:chr m:val="${combining}"/><m:ctrlPr/></m:accPr>` +
      `<m:e>${match[1]}</m:e></m:acc>`
    );
  });
  out = rewriteElements(out, "m:borderBox", (inner) => {
    const match = BORDERBOX_INNER_RE.exec(inner);
    if (!match) return null;
    const [, pr, base] = match;
    const hideTop = pr.includes("m:hideTop");
    const hideBot = pr.includes("m:hideBot");
    const hideLeft = pr.includes("m:hideLeft");
    const hideRight = pr.includes("m:hideRight");
    // overline: only the top border is drawn (bot+left+right hidden)
    if (hideBot && hideLeft && hideRight && !hideTop)
      return `<m:bar><m:barPr><m:pos m:val="top"/><m:ctrlPr/></m:barPr><m:e>${base}</m:e></m:bar>`;
    // underline (bottom-only) and any other box are LEFT alone — see note above.
    return null;
  });
  return out;
}

/**
 * Element-nesting check over an OMML fragment. Returns a human-readable
 * description of the first structural fault, or null when every tag is
 * properly closed in order.
 *
 * This exists because malformed OMML is not a cosmetic problem: Word validates
 * word/document.xml strictly and refuses to open the file AT ALL, so one bad
 * math zone corrupts an entire question paper. Cheap enough to run on every
 * conversion (see the guard in latexToOmml).
 *
 * Deliberately structural-only — it checks tag pairing, not schema validity.
 * Self-closing tags and attributes are skipped; `<m:t>` bodies have already had
 * their `<`/`>` escaped by sanitizeOmmlForXml, so text can't be mistaken for
 * markup. Pure.
 */
export function ommlNestingError(xml: string): string | null {
  const stack: string[] = [];
  const tag = /<(\/?)([A-Za-z_][\w:.-]*)([^>]*?)(\/?)>/g;
  let m: RegExpExecArray | null;
  while ((m = tag.exec(xml))) {
    const [, closing, name, attrs, selfClosing] = m;
    if (selfClosing === "/" || attrs.endsWith("/")) continue;
    if (closing === "/") {
      const open = stack.pop();
      if (open !== name) {
        return `</${name}> closes <${open ?? "nothing"}>`;
      }
    } else {
      stack.push(name);
    }
  }
  return stack.length ? `unclosed <${stack.join(">, <")}>` : null;
}

/**
 * Finds text sitting directly in an OMML element instead of inside `<m:t>`.
 * The XML is balanced, so Word opens the file, but the text is not in a run and
 * Word drops it without a warning: a question that prints `∫₀⁴ 2 dx` for
 * `∫₀⁴ 2x dx`. ommlNestingError cannot see this, so the two run side by side in
 * convertLatexToOmml. Only `m:` parents are checked; whitespace is ignored.
 * Returns a description of the first stray text, or null. Pure.
 */
export function ommlStrayText(xml: string): string | null {
  const stack: string[] = [];
  const tag = /<(\/?)([A-Za-z_][\w:.-]*)([^>]*?)(\/?)>/g;
  let m: RegExpExecArray | null;
  let textStart = 0;
  while ((m = tag.exec(xml))) {
    const text = xml.slice(textStart, m.index).trim();
    textStart = tag.lastIndex;
    const parent = stack[stack.length - 1];
    if (text && parent?.startsWith("m:") && parent !== "m:t") {
      return `stray text "${text}" inside <${parent}>`;
    }
    const [, closing, name, attrs, selfClosing] = m;
    if (selfClosing === "/" || attrs.endsWith("/")) continue;
    if (closing === "/") stack.pop();
    else stack.push(name);
  }
  return null;
}

function escapeXmlText(s: string): string {
  return s
    .replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const OVERLINE = "̅"; // combining overline (drawn after a base char)

// LaTeX macro → Unicode symbol. Negative lookahead (?![a-zA-Z]) matches a whole
// control word (\cup but not \cupfoo), independent of what follows — a plain
// \b breaks when the next char is a letter (e.g. \cap\bar → \cap∩bar).
const PRETTIFY_TOKENS: [RegExp, string][] = [
  [/\\cup(?![a-zA-Z])/g, "∪"],
  [/\\cap(?![a-zA-Z])/g, "∩"],
  [/\\subseteq(?![a-zA-Z])/g, "⊆"],
  [/\\subsetneq(?![a-zA-Z])/g, "⊊"],
  [/\\subset(?![a-zA-Z])/g, "⊂"],
  [/\\supseteq(?![a-zA-Z])/g, "⊇"],
  [/\\supset(?![a-zA-Z])/g, "⊃"],
  [/\\setminus(?![a-zA-Z])/g, "∖"],
  [/\\triangle(?![a-zA-Z])/g, "△"],
  [/\\notin(?![a-zA-Z])/g, "∉"],
  [/\\in(?![a-zA-Z])/g, "∈"],
  [/\\varnothing(?![a-zA-Z])/g, "∅"],
  [/\\emptyset(?![a-zA-Z])/g, "∅"],
  [/\\times(?![a-zA-Z])/g, "×"],
  [/\\cdot(?![a-zA-Z])/g, "·"],
  [/\\leq(?![a-zA-Z])/g, "≤"],
  [/\\geq(?![a-zA-Z])/g, "≥"],
  [/\\neq(?![a-zA-Z])/g, "≠"],
  [/\\ne(?![a-zA-Z])/g, "≠"],
];

// Single-char superscripts we can render as a real Unicode glyph: set
// complement (c) and small powers. `n` covers the common cardinality exponent.
const PRETTIFY_SUP: Record<string, string> = {
  c: "ᶜ",
  C: "ᶜ",
  "1": "¹",
  "2": "²",
  "3": "³",
  n: "ⁿ",
};

/**
 * Best-effort LaTeX → readable-Unicode rendering for a math zone the OMML
 * pipeline could NOT convert (temml/mml2omml failed → null). Used ONLY on the
 * fallback path, so it never touches convertible math; the goal is that a Word
 * paper shows `(A ∪ B)ᶜ` instead of raw `\((A \cup B)^c\)` markup.
 *
 * It deliberately does NOT restructure math (no complement-vs-derivative
 * guessing, no re-parenthesising) — worst case an unmapped macro is left
 * verbatim, which is never worse than today's raw fallback. Export-path only;
 * the website (KaTeX) is unaffected. Pure.
 */
export function prettifyMathFallback(latex: string): string {
  let s = latex;
  // Token macros first, while every macro's leading `\` boundary is intact.
  for (const [re, ch] of PRETTIFY_TOKENS) s = s.replace(re, ch);
  // \overline{…}/\bar{…}: overline each base char (skip spaces).
  s = s.replace(/\\(?:overline|bar)\s*\{([^{}]*)\}/g, (_, inner: string) =>
    [...inner].map((c) => (c === " " ? c : c + OVERLINE)).join("")
  );
  // Single-level fractions.
  s = s.replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, "$1/$2");
  // Complement/power superscripts (\^c, \^{c}, \^2, …); leave others as `^x`.
  s = s.replace(
    /\^\{([cC123n])\}|\^([cC123n])/g,
    (_, a: string, b: string) => PRETTIFY_SUP[a ?? b] ?? `^${a ?? b}`
  );
  // Spacing/delimiter cleanup, then prime.
  s = s
    .replace(/\\left(?![a-zA-Z])|\\right(?![a-zA-Z])/g, "")
    .replace(/\\([{}])/g, "$1")
    .replace(/\\[,;!]/g, " ")
    .replace(/\\ /g, " ")
    .replace(/\\[()[\]]/g, "")
    .replace(/'/g, "′");
  return s.replace(/[ \t]{2,}/g, " ").trim();
}

/**
 * Tokenize a question/option/solution text into a flat list of text and OMML
 * segments, ready to be emitted into a docx Paragraph.
 */
/** A text segment carrying the source run's bold / italic flags (absent when off). */
function textSeg(content: string, flags: { bold?: true; italic?: true }): OmmlSegment {
  return {
    type: "text",
    content,
    ...(flags.bold ? { bold: true as const } : {}),
    ...(flags.italic ? { italic: true as const } : {}),
  };
}

export function textWithMathToOmmlSegments(text: string): OmmlSegment[] {
  // parseRichSegments (not parseLatex) so Markdown `**bold**` is resolved —
  // it used to pass straight through and print as literal ** in every
  // downloaded paper — and so a bold span may CONTAIN math.
  const parsed = parseRichSegments(text);
  const out: OmmlSegment[] = [];
  for (const seg of parsed) {
    if (seg.type === "text") {
      out.push(textSeg(seg.content, seg));
      continue;
    }
    if (seg.type === "inline") {
      const match = UNDERLINE_BYPASS_RE.exec(seg.content);
      if (match) {
        out.push({
          type: "underlined-text",
          content: match[2],
          italic: match[1] === "textit",
        });
        if (match[3]) out.push({ type: "text", content: match[3] });
        continue;
      }
    }
    const isBlock = seg.type === "block";
    const omml = latexToOmml(seg.content, isBlock);
    if (omml) {
      out.push({ type: "math", content: omml, display: isBlock });
    } else {
      // Fallback: OMML conversion failed (temml/mml2omml). Emit readable
      // Unicode instead of raw \(...\) markup so the Word paper stays legible.
      // See prettifyMathFallback — this is the construct-agnostic safety net
      // that catches the mml2omml superscript-on-\cap/\cup-group crash and any
      // future conversion failure. Surfaced by `npm run audit:omml`.
      const fallback = prettifyMathFallback(seg.content);
      out.push(textSeg(fallback, seg));
    }
  }
  return out;
}
