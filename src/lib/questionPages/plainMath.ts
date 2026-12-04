/**
 * LaTeX as plain text a student can read, for the places that cannot render
 * maths: titles, descriptions, structured data and long link lists. Pure.
 * Spec: tests/question-pages.test.ts ("plainStem reads maths as a student would").
 *
 * Why its own file: the rooms list's plainPreview drops backslashes and keeps
 * the command names, which on a question page read as "overrightarrow{c}" and
 * "sqrt{3}a" (seen on the first full-page screenshot, 2026-12-01).
 */

const SYMBOLS: Record<string, string> = {
  alpha: "α", beta: "β", gamma: "γ", delta: "δ", epsilon: "ε", varepsilon: "ε", zeta: "ζ", eta: "η",
  theta: "θ", vartheta: "θ", iota: "ι", kappa: "κ", lambda: "λ", mu: "μ", nu: "ν", xi: "ξ", pi: "π",
  rho: "ρ", sigma: "σ", tau: "τ", upsilon: "υ", phi: "φ", varphi: "φ", chi: "χ", psi: "ψ", omega: "ω",
  Gamma: "Γ", Delta: "Δ", Theta: "Θ", Lambda: "Λ", Pi: "Π", Sigma: "Σ", Phi: "Φ", Psi: "Ψ", Omega: "Ω",
  le: "≤", leq: "≤", ge: "≥", geq: "≥", ne: "≠", neq: "≠", approx: "≈", equiv: "≡", sim: "∼",
  in: "∈", notin: "∉", subset: "⊂", subseteq: "⊆", cup: "∪", cap: "∩", emptyset: "∅", varnothing: "∅",
  to: "→", rightarrow: "→", leftarrow: "←", Rightarrow: "⇒", Leftrightarrow: "⇔", leftrightarrow: "↔",
  infty: "∞", times: "×", cdot: "·", div: "÷", pm: "±", mp: "∓", circ: "°", degree: "°",
  int: "∫", sum: "Σ", prod: "Π", partial: "∂", nabla: "∇", angle: "∠", triangle: "△", bigtriangleup: "△",
  perp: "⊥", parallel: "∥", therefore: "∴", because: "∵", forall: "∀", exists: "∃",
  ldots: "…", cdots: "⋯", dots: "…", lbrack: "[", rbrack: "]", lvert: "|", rvert: "|", mid: "|",
  quad: " ", qquad: " ",
};

const SUB: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", "+": "₊", "-": "₋" };
const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻", n: "ⁿ" };

/** Map every character, or null when one has no small form. */
function small(s: string, table: Record<string, string>): string | null {
  let out = "";
  for (const ch of s) {
    const m = table[ch];
    if (m === undefined) return null;
    out += m;
  }
  return out;
}

/** The innermost `{...}` group after a command, repeatedly, so nesting resolves inside out. */
function replaceCommand(s: string, names: string, fn: (inner: string) => string): string {
  const re = new RegExp(`\\\\(?:${names})\\s*\\{([^{}]*)\\}`, "g");
  for (let i = 0; i < 6 && re.test(s); i++) {
    re.lastIndex = 0;
    s = s.replace(re, (_m, inner: string) => fn(inner));
  }
  return s;
}

const SIMPLE = /^[A-Za-z0-9.αβγδθλμπσφω]+$/u;

export function latexToPlain(input: string): string {
  // Literal braces and the maths delimiters first, so neither is read as grouping.
  let s = input
    .replace(/\\\{/g, "\u0001")
    .replace(/\\\}/g, "\u0002")
    .replace(/\\[()[\]]/g, " ")
    .replace(/\$\$?/g, " ");

  s = s.replace(/\\(left|right|big|Big|bigg|Bigg)\s*(\.|\\?[|[\]()]|\\[{}]|\u0001|\u0002)?/g, (_m, _w, d: string | undefined) =>
    !d || d === "." ? "" : d.replace(/^\\/, "")
  );

  s = replaceCommand(s, "text|textbf|textit|mathrm|mathbf|mathit|mathbb|mathcal|mathsf|operatorname|boldsymbol|bm", (x) => x);
  s = replaceCommand(s, "overrightarrow|vec", (x) => `${x}⃗`);
  s = replaceCommand(s, "overline|bar", (x) => `${x}̅`);
  s = replaceCommand(s, "widehat|hat", (x) => `${x}̂`);
  s = replaceCommand(s, "sqrt", (x) => (SIMPLE.test(x.trim()) ? `√${x.trim()}` : `√(${x.trim()})`));

  // \frac{a}{b}, \dfrac, \tfrac: the innermost pair first.
  const frac = /\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g;
  for (let i = 0; i < 6 && frac.test(s); i++) {
    frac.lastIndex = 0;
    s = s.replace(frac, (_m, a: string, b: string) => {
      const wrap = (x: string) => (SIMPLE.test(x.trim()) ? x.trim() : `(${x.trim()})`);
      return `${wrap(a)}/${wrap(b)}`;
    });
  }

  s = s.replace(/\^\s*\\circ/g, "°");
  s = s.replace(/\\([A-Za-z]+)/g, (_m, name: string) => SYMBOLS[name] ?? name);
  // Spacing commands: "\," "\;" "\!" "\ ".
  s = s.replace(/\\[,;:! ]/g, " ");

  s = s.replace(/_\{([^{}]*)\}|_([A-Za-z0-9])/g, (_m, g: string | undefined, c: string | undefined) => {
    const x = (g ?? c ?? "").trim();
    return small(x, SUB) ?? x;
  });
  s = s.replace(/\^\{([^{}]*)\}|\^([A-Za-z0-9])/g, (_m, g: string | undefined, c: string | undefined) => {
    const x = (g ?? c ?? "").trim();
    return small(x, SUP) ?? `^${x}`;
  });

  return s
    .replace(/[{}]/g, "")
    .replace(/\u0001/g, "{")
    .replace(/\u0002/g, "}")
    .replace(/\\/g, "")
    .normalize("NFC")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.;:)])/g, "$1")
    .trim();
}

/**
 * The text up to the last maths zone it closes. A stem cut at 400 characters
 * (question_page_pool) can stop inside `\( ... \)`, and a renderer then prints
 * the raw code; this drops the open zone instead.
 */
export function mathSafePrefix(text: string): string {
  const open = Math.max(text.lastIndexOf("\\("), text.lastIndexOf("\\["));
  if (open < 0) return text;
  const closer = text[open + 1] === "(" ? "\\)" : "\\]";
  if (text.indexOf(closer, open + 2) >= 0) return text;
  return text.slice(0, open).trimEnd();
}
