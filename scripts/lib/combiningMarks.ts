/**
 * Combining marks (the Combining Diacritical Marks block, 0x0300-0x036F) that
 * the notes serif does NOT ship. Its Google Fonts latin subset carries only
 * three of them (0x0304 macron, 0x0308 diaeresis, 0x0329 vertical line below,
 * checked 2026-10-05), so x-bar draws correctly; any other mark is borrowed
 * from another font and lands off its letter ("k" + 0x0302 drew its hat beside
 * the k). notes:latex fails on any hit.
 * Spec: tests/combining-marks.test.ts.
 *
 * Compared by code point, not with a regex escape, so the range can't be
 * mangled into literal characters by an editor.
 */
const FIRST = 0x0300;
const LAST = 0x036f;
/** In the serif's latin subset, so they attach properly. */
const SHIPPED = new Set([0x0304, 0x0308, 0x0329]);

/**
 * Devanagari's combining signs (candrabindu, anusvara, visarga, nukta, vowel
 * signs, virama, 0x0900-0x0903 and 0x093A-0x094F, 0x0962-0x0963, less the avagraha 0x093D, a letter). The font has
 * them; they only break when cut off from their letter, as "लिख**ावट**" did
 * (2026-12-08): with no Devanagari letter before it the sign draws on a dotted
 * circle. Hindi and Marathi notes are written in Devanagari.
 */
function isDevanagariSign(cp: number): boolean {
  return (cp >= 0x0900 && cp <= 0x0903) || (cp >= 0x093a && cp <= 0x094f && cp !== 0x093d) || cp === 0x0962 || cp === 0x0963;
}

/** A Devanagari letter or sign, or a zero-width (non-)joiner, which a sign may follow. */
function carriesDevanagariSign(ch: string | undefined): boolean {
  const cp = ch?.codePointAt(0) ?? 0;
  return (cp >= 0x0900 && cp <= 0x097f) || cp === 0x200c || cp === 0x200d;
}

export type CombiningHit = { mark: string; after: string };

export function findCombiningMarks(s: string): CombiningHit[] {
  const hits: CombiningHit[] = [];
  const chars = Array.from(s);
  chars.forEach((ch, i) => {
    const cp = ch.codePointAt(0) ?? 0;
    const offLatin = cp >= FIRST && cp <= LAST && !SHIPPED.has(cp);
    const offDevanagari = isDevanagariSign(cp) && !carriesDevanagariSign(chars[i - 1]);
    if (offLatin || offDevanagari) {
      hits.push({
        mark: "U+" + cp.toString(16).toUpperCase().padStart(4, "0"),
        after: chars[i - 1] ?? "",
      });
    }
  });
  return hits;
}
