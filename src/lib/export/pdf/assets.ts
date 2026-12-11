/**
 * The fonts and KaTeX stylesheet the PDF page links, as `file://` URLs.
 *
 * WHY bundled fonts: the Chromium that prints on Vercel has almost no fonts of
 * its own, so whatever the page does not carry prints as boxes. Source Serif 4
 * is the site's question font; it lacks 46 of the 147 non-ASCII characters the
 * bank uses (measured 2026-10-05), so Noto Sans Math and DejaVu Sans follow it
 * in the stack, and that covers all but one emoji (see richHtml). Noto Serif
 * Devanagari is for MPSC's Marathi, Noto Serif Malayalam for Kerala's Malayalam,
 * Noto Serif Telugu for AP EAPCET's Telugu, Noto Serif Bengali for WBJEE's Bengali.
 *
 * Linked from disk rather than pasted into the page as base64, so a page
 * stays small and Chromium loads only the faces a paper uses. On Vercel these
 * files reach the function through `outputFileTracingIncludes` in
 * next.config.mjs — a file that is not listed there does not exist at run time.
 */
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const PDF_FONT_DIR = join(process.cwd(), "src", "lib", "export", "pdf", "fonts");
export const KATEX_CSS = join(process.cwd(), "node_modules", "katex", "dist", "katex.min.css");

const url = (file: string) => pathToFileURL(join(PDF_FONT_DIR, file)).href;

function face(family: string, file: string, extra = ""): string {
  const format = file.endsWith(".ttf") ? "truetype" : "woff2";
  return `@font-face{font-family:"${family}";src:url("${url(file)}") format("${format}");font-display:block;${extra}}`;
}

// Fixed weights, cut from the variable fonts (opsz 11 for Source Serif): a
// variable font is embedded in the PDF as a Type 3 font, which some viewers
// draw blurred, and the cut files are a fifth of the size.
const DEVANAGARI_RANGE = "unicode-range:U+0900-097F,U+1CD0-1CFF,U+200C-200D,U+25CC,U+A830-A839,U+A8E0-A8FF;";
// Malayalam (DHSE Kerala Plus Two, 2026-12-07): the Noto project's static TTFs,
// which Chromium reads as they are (no woff2 cut was at hand).
const MALAYALAM_RANGE = "unicode-range:U+0D00-0D7F,U+200C-200D,U+25CC;";
// Telugu (AP EAPCET, 2026-12-10): the Noto project's static TTFs cut to the
// Telugu block with every shaping feature kept, hinting dropped, as woff2.
const TELUGU_RANGE = "unicode-range:U+0C00-0C7F,U+200C-200D,U+25CC;";
// Bengali (WBJEE, 2026-12-11): cut the same way as Telugu.
const BENGALI_RANGE = "unicode-range:U+0980-09FF,U+200C-200D,U+25CC;";

export function pdfHead(): string {
  const faces = [
    face("PV Serif", "SourceSerif4-Regular.woff2", "font-weight:400;font-style:normal;"),
    face("PV Serif", "SourceSerif4-Semibold.woff2", "font-weight:600;font-style:normal;"),
    face("PV Serif", "SourceSerif4-Bold.woff2", "font-weight:700;font-style:normal;"),
    face("PV Serif", "SourceSerif4-Italic.woff2", "font-weight:400;font-style:italic;"),
    face("PV Serif", "SourceSerif4-BoldItalic.woff2", "font-weight:700;font-style:italic;"),
    face("PV Devanagari", "NotoSerifDevanagari-Regular.woff2", `font-weight:400;${DEVANAGARI_RANGE}`),
    face("PV Devanagari", "NotoSerifDevanagari-Bold.woff2", `font-weight:700;${DEVANAGARI_RANGE}`),
    face("PV Malayalam", "NotoSerifMalayalam-Regular.ttf", `font-weight:400;${MALAYALAM_RANGE}`),
    face("PV Malayalam", "NotoSerifMalayalam-Bold.ttf", `font-weight:700;${MALAYALAM_RANGE}`),
    face("PV Telugu", "NotoSerifTelugu-Regular.woff2", `font-weight:400;${TELUGU_RANGE}`),
    face("PV Telugu", "NotoSerifTelugu-Bold.woff2", `font-weight:700;${TELUGU_RANGE}`),
    face("PV Bengali", "NotoSerifBengali-Regular.woff2", `font-weight:400;${BENGALI_RANGE}`),
    face("PV Bengali", "NotoSerifBengali-Bold.woff2", `font-weight:700;${BENGALI_RANGE}`),
    face("PV Math", "NotoSansMath.woff2"),
    face("PV Sans", "DejaVuSans.woff2"),
  ].join("");
  return `<link rel="stylesheet" href="${pathToFileURL(KATEX_CSS).href}"><style>${faces}</style>`;
}
