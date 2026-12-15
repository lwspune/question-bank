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

// ---------------------------------------------------------------------------
// Display text. latexToPlain also builds every question URL (slug.ts), so it
// cannot change without moving live URLs. latexToDisplay runs a pre-pass for
// what latexToPlain leaves as words ("beginbmatrix", "displaystyle",
// "underlineword", "xrightarrow") and then hands over to it. Titles,
// descriptions, structured data and link lists read this one.
// ---------------------------------------------------------------------------

const DISPLAY_SYMBOLS: Record<string, string> = {
  // latexToPlain's \left/\right rule eats the start of these ("\rightarrow" -> "arrow").
  to: "→", rightarrow: "→", leftarrow: "←", Rightarrow: "⇒", Leftarrow: "⇐", leftrightarrow: "↔", Leftrightarrow: "⇔",
  longrightarrow: "→", Longrightarrow: "⇒", longleftarrow: "←", implies: "⇒", iff: "⇔",
  rightleftharpoons: "⇌", leftrightharpoons: "⇌", uparrow: "↑", downarrow: "↓", mapsto: "↦",
  vee: "∨", lor: "∨", wedge: "∧", land: "∧", lnot: "¬", neg: "¬",
  oplus: "⊕", ominus: "⊖", otimes: "⊗", square: "□", bullet: "•", star: "⋆", ast: "∗",
  imath: "i", jmath: "j", ell: "ℓ", hbar: "ℏ", gg: "≫", ll: "≪", propto: "∝", cong: "≅",
  supset: "⊃", supseteq: "⊇", setminus: "∖", prime: "′", vert: "|", Vert: "‖",
  langle: "⟨", rangle: "⟩", lfloor: "⌊", rfloor: "⌋", lceil: "⌈", rceil: "⌉",
};

const FENCES: Record<string, [string, string]> = {
  bmatrix: ["[", "]"], pmatrix: ["(", ")"], vmatrix: ["|", "|"], Vmatrix: ["‖", "‖"],
  Bmatrix: ["\\{", "\\}"], cases: ["\\{", "\\}"],
};

/** Rows and cells of a tabular environment's body: "a & b \\ c & d" -> "a, b; c, d". */
function tabular(body: string): string {
  return body
    .replace(/\\hline/g, " ")
    .split(/\\\\(?:\[[^\]]*\])?/)
    .map((row) =>
      row
        .split(/(?<!\\)&/)
        .map((cell) => cell.trim().replace(/,$/, ""))
        .filter(Boolean)
        .join(", ")
    )
    .filter(Boolean)
    .join("; ");
}

/** An arrow a reagent can sit over (symbols are mapped by then), maybe already carrying one: "→(Δ)". */
const ARROW = /^\s*([→⇒⇌←])\s*(?:\((.*)\))?\s*$/;

/** The `{...}` group opening at s[i], braces balanced (`\{` `\}` are text): [inner, index after it]. */
function group(s: string, i: number): [string, number] | null {
  if (s[i] !== "{") return null;
  let depth = 0;
  for (let j = i; j < s.length; j++) {
    if (s[j] === "\\") { j++; continue; }
    if (s[j] === "{") depth++;
    else if (s[j] === "}" && --depth === 0) return [s.slice(i + 1, j), j + 1];
  }
  return null;
}

/** One argument at s[i]: a braced group, a command name, or one character ("\dfrac14"). */
function arg(s: string, i: number): [string, number] | null {
  while (s[i] === " ") i++;
  if (s[i] === "{") return group(s, i);
  const cmd = /^\\[A-Za-z]+/.exec(s.slice(i));
  if (cmd) return [cmd[0], i + cmd[0].length];
  return /[0-9A-Za-z]/.test(s[i] ?? "") ? [s[i], i + 1] : null;
}

/**
 * Rewrite `\name{a}{b}` (balanced groups, an optional `[...]` first when asked),
 * last occurrence first so an inner command is done before the one around it.
 */
function rewrite(s: string, names: string, arity: number, fn: (args: string[], opt: string | undefined, name: string) => string, optional = false): string {
  const re = new RegExp(`\\\\(${names})(?![A-Za-z])`, "g");
  const hits = [...s.matchAll(re)].reverse();
  for (const m of hits) {
    let at = m.index! + m[0].length;
    let opt: string | undefined;
    if (optional) {
      while (s[at] === " ") at++;
      if (s[at] === "[") {
        // Brackets nest: "\xrightarrow[[O]]{...}".
        let depth = 0;
        let close = -1;
        for (let j = at; j < s.length && close < 0; j++) {
          if (s[j] === "[") depth++;
          else if (s[j] === "]" && --depth === 0) close = j;
        }
        if (close < 0) continue;
        opt = s.slice(at + 1, close);
        at = close + 1;
      }
    }
    const args: string[] = [];
    for (let k = 0; k < arity; k++) {
      const a = arg(s, at);
      if (!a) break;
      args.push(a[0]);
      at = a[1];
    }
    if (args.length < arity) continue;
    s = s.slice(0, m.index!) + fn(args, opt, m[1]) + s.slice(at);
  }
  return s;
}

const X_ARROWS: Record<string, string> = { xleftarrow: "←", xrightleftharpoons: "⇌", xLeftrightarrow: "⇔" };

const FONTS = "text|textbf|textit|textrm|mathrm|mathbf|mathit|mathbb|mathcal|mathsf|operatorname|boldsymbol|bm|mbox";

function prepareDisplay(input: string): string {
  // Symbols first, while each command still ends at a non-letter: once a font
  // group is unwrapped, "\longrightarrow\text{H}" would read "\longrightarrowH".
  let s = input.replace(/\\([A-Za-z]+)(?![A-Za-z])/g, (m, name: string) => DISPLAY_SYMBOLS[name] ?? m);
  s = s.replace(/\\(?:displaystyle|textstyle|scriptstyle|scriptscriptstyle|limits|nolimits|hline)(?![A-Za-z])/g, " ");
  s = s.replace(/\\[hv]space\*?\s*\{[^{}]*\}/g, " ");

  // Font groups keep their words, braced or not ("\mathrm S_\mathrm N2");
  // an underline keeps its words too, and an empty one is a blank.
  s = rewrite(s, FONTS, 1, ([x]) => x);
  s = rewrite(s, "underline", 1, ([x]) => (x.replace(/\\q?quad|~|\\,|\\ /g, "").trim() ? x : "____"));
  // A group a cut stem left open has no end to find: drop the command.
  s = s.replace(new RegExp(`\\\\(?:${FONTS}|underline)\\s*\\{`, "g"), "");

  // Environments, innermost first.
  const env = /\\begin\{([A-Za-z]+\*?)\}(?:\{[^{}]*\})?((?:(?!\\begin\{)[\s\S])*?)\\end\{\1\}/;
  for (let i = 0; i < 6 && env.test(s); i++) {
    s = s.replace(env, (_m, name: string, body: string) => {
      const [open, close] = FENCES[name] ?? ["", ""];
      return `${open}${tabular(body)}${close}`;
    });
  }
  s = s.replace(/\\(?:begin|end)\{[^{}]*\}/g, " ");

  // A reagent over (or under) an arrow sits beside it: "A ->(H2O) B".
  s = rewrite(s, "xrightarrow|xleftarrow|xrightleftharpoons|xLeftrightarrow", 1, ([over], under, name) => {
    const said = [over, under].map((x) => x?.trim()).filter(Boolean).join(", ");
    const arrow = X_ARROWS[name] ?? "→";
    return said ? `${arrow}(${said})` : arrow;
  }, true);
  s = rewrite(s, "overset|underset|stackrel", 2, ([top, base]) => {
    const a = ARROW.exec(base);
    if (!a) return base;
    const said = [top.trim(), a[2]?.trim()].filter(Boolean).join(", ");
    return said ? `${a[1]}(${said})` : a[1];
  });

  s = rewrite(s, "binom|dbinom|tbinom", 2, ([n, r]) => `C(${n}, ${r})`);
  s = rewrite(s, "frac|dfrac|tfrac|cfrac", 2, ([a, b]) => {
    // A single number, letter or command reads bare; anything longer in brackets.
    const wrap = (x: string) => (/^\s*(?:[A-Za-z0-9.]+|\\[A-Za-z]+)\s*$/.test(x) ? x.trim() : `(${x.trim()})`);
    return `${wrap(a)}/${wrap(b)}`;
  });
  return s.replace(/\^\s*([+-])(?![0-9A-Za-z{])/g, "^{$1}");
}

export function latexToDisplay(input: string): string {
  return latexToPlain(prepareDisplay(input));
}
