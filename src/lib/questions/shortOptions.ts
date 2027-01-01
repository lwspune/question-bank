/** Options short enough to sit two in a row on a wide screen (Study with V). Pure. Spec: tests/study-in-v.test.ts. */
const MAX_CHARS = 24;

/** Roughly what the reader sees of a line of text or maths. */
function seen(text: string): string {
  return text
    .replace(/\\[()]/g, "")
    .replace(/\\[a-zA-Z]+/g, (c) => (/^\\(frac|dfrac|tfrac|sqrt|left|right|text|mathrm|vec|hat|bar|overline)$/.test(c) ? "" : "x"))
    .replace(/[{}^_$\\]/g, "")
    .trim();
}

export function shortOptions(options: readonly { text: string; imageUrl?: string | null }[]): boolean {
  return options.length > 1 && options.every((o) => !o.imageUrl && !/\n|\\\[|\\begin|\|/.test(o.text) && seen(o.text).length <= MAX_CHARS);
}
