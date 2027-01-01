// Copied from Concept Ladder (src/lib/renderedText.ts, afca8bf).
/**
 * Rich text with math already rendered to KaTeX HTML on the server. Plain,
 * JSON-safe data, so client components can display it without bundling KaTeX.
 * Produced by renderRichText (richText.ts); displayed by RenderedRichText.
 */
export type RenderedInline =
  | { type: "text"; text: string; bold: boolean; italic: boolean }
  /** `before`/`after`: punctuation touching the math, kept on its line (plain text). */
  | { type: "math"; html: string; bold: boolean; before: string; after: string }
  | { type: "code"; text: string };

export type RenderedBlock =
  | { type: "paragraph"; inline: RenderedInline[] }
  | { type: "list"; items: RenderedInline[][] }
  | { type: "math"; html: string }
  /** Shown as written, in a fixed-width font; `lang` is a CODE_LANGS key, or "". */
  | { type: "code"; lang: string; text: string };

/** The languages a code block may name, with the name a screen reader hears. */
export const CODE_LANGS: Record<string, string> = { cpp: "C++", html: "HTML", asm: "8085 assembly" };
