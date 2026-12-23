/**
 * Pure half of `npm run ui:shots`: what to capture, where it goes, and the
 * before/after sheet's HTML. The browser half is scripts/ui/shots.ts.
 * Spec: tests/ui-shots-lib.test.ts.
 */

export type Viewport = "narrow" | "phone" | "tablet" | "laptop" | "desktop";
export type Theme = "light" | "dark";
export type Target = "before" | "after";

/**
 * Phone = a 390 px Android-class screen at 2x; desktop = a 1440 px laptop.
 * Narrow (`--narrow`) = a 360 px budget Android, the width the header must
 * still fit (2026-11-16: Play joined Ebooks and Classes with ~5 px to spare).
 * Tablet (`--tablet`, 820 px, iPad portrait) and laptop (`--laptop`, 1024 px,
 * iPad landscape or a smart board at high scaling) are the widths in between,
 * where the top nav shows beside the header buttons (2026-11-18: the tabs ran
 * under them there while every 390/1440 sheet looked fine).
 */
export const VIEWPORTS: Record<Viewport, { width: number; height: number; scale: number; mobile: boolean }> = {
  narrow: { width: 360, height: 780, scale: 2, mobile: true },
  phone: { width: 390, height: 844, scale: 2, mobile: true },
  tablet: { width: 820, height: 1180, scale: 1, mobile: false },
  laptop: { width: 1024, height: 768, scale: 1, mobile: false },
  desktop: { width: 1440, height: 900, scale: 1, mobile: false },
};

export type Capture = {
  target: Target;
  viewport: Viewport;
  theme: Theme;
  path: string;
  url: string;
  file: string;
};

export type ShotArgs = {
  pages: string[];
  targets: Record<Target, string>;
  viewports: Viewport[];
  themes: Theme[];
  waitMs: number;
  fullPage: boolean;
  /** Capture the page's last screen (a full-page capture stops at 6,000 px). */
  bottom: boolean;
  out: string | null;
  title: string;
  /** "before" / "after" capture one side only (a local-only change: shoot
   *  before, edit, shoot after into the same --out); "both" does both. */
  phase: "before" | "after" | "both";
  /** `--as-student=<exam,...>`: the browser answers /api/me/header as a plain
   *  student who chose these exams, so a signed-in view can be captured on
   *  both sides without signing in. Null = anonymous, as before. */
  asStudent: string[] | null;
  /** `--no-fullscreen`: the page reads full screen as unavailable, as on iPhone
   *  Safari (which allows it only for video), so its fallback can be captured. */
  noFullscreen: boolean;
  /** `--with-pass`: that student also holds the Premium Pass (the header's
   *  diamond). Needs --as-student. */
  withPass: boolean;
  /** `--click="<text>"`: tap the first visible button or link whose text (or
   *  aria-label) starts with this before the shot, so a dialog or sheet can be
   *  captured. `A >> B` taps A, waits, then taps B. */
  click: string[] | null;
  /** `--settle=<ms>`: wait after the LAST tap (default 1500), for a screen that
   *  loads after a tap, e.g. a chat against the slower test project. */
  settleMs: number;
  /** `--scroll-x[=n]`: before the shot, bring the n-th sideways-scrolling table
   *  (1 = the first) into view and scroll it to its right end, the state where
   *  a pinned or clipped column shows (2026-11-11). Null = leave tables alone. */
  scrollX: number | null;
  /** `--scroll-to=<#id or heading text>[@end]`: before the shot, scroll that
   *  element to the top of the screen (or its bottom to the bottom, with @end),
   *  so a spot past --full's 6,000 px can be shown on both sides (2026-12-21). */
  scrollTo: ScrollTo | null;
  /** `--storage=<file.json>`: a JSON object of localStorage entries set before
   *  every page load (shots.ts), e.g. a saved V conversation under "v-chat",
   *  so a state can be shown without writing anything to production. */
  storage: string | null;
  /** `--cookie=name=value[,name=value]`: cookies set on both sites before the shots, e.g.
   *  `qb_exam=cbse-12` so the nav shows that exam's tabs. */
  cookies: { name: string; value: string }[] | null;
  /** `--inject=<file.css>`: a stylesheet added to every AFTER page once it has
   *  loaded, so a proposed change can be shown on the live page before any
   *  code is written (pair with `--after=https://www.pyqvault.com`). */
  inject: string | null;
  /** `--inject-js=<file.js>`: a script run on every AFTER page after the CSS,
   *  for a proposal CSS cannot show (moving or relabelling an element). */
  injectJs: string | null;
  /** `--notes=<file.json>`: `{ "/path": "what changes and why" }`, printed
   *  under each page's heading on the sheet. */
  notes: string | null;
};

/** "/guide/nda?x=1" → "guide-nda"; "/" → "home". */
export function pageSlug(path: string): string {
  const [pathPart, query] = path.split("?");
  const bare = pathPart.replace(/^\/+|\/+$/g, "");
  const base = !bare
    ? "home"
    : bare
        .replace(/[^A-Za-z0-9/-]+/g, "")
        .replace(/\//g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");
  // A query gets a short hash, so /browse and /browse?examId=... do not share
  // a file name (the second capture used to overwrite the first).
  return query ? `${base}-q${shortHash(query)}` : base;
}

/** Six base-36 characters, stable for the same input (FNV-1a, 32-bit). */
function shortHash(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36).padStart(6, "0").slice(-6);
}

function join(base: string, path: string): string {
  return base.replace(/\/+$/, "") + (path.startsWith("/") ? path : `/${path}`);
}

export function planCaptures(opts: {
  pages: string[];
  viewports: Viewport[];
  themes: Theme[];
  targets: Record<Target, string>;
}): Capture[] {
  const out: Capture[] = [];
  for (const path of opts.pages)
    for (const viewport of opts.viewports)
      for (const theme of opts.themes)
        for (const target of ["before", "after"] as const)
          out.push({
            target,
            viewport,
            theme,
            path,
            url: join(opts.targets[target], path),
            file: `${target}-${viewport}-${theme}-${pageSlug(path)}.png`,
          });
  return out;
}

/**
 * A site path as typed. Git Bash converts an argument starting with "/" into a
 * Windows path ("/" → "C:/Program Files/Git/"), so strip that prefix back off;
 * and accept "pricing" for "/pricing".
 */
function sitePath(raw: string): string {
  const unmangled = raw.replace(/^[A-Za-z]:[\\/](?:.*?[\\/])?Git(?=[\\/]|$)/, "").replace(/\\/g, "/");
  return unmangled.startsWith("/") ? unmangled : `/${unmangled}`;
}

export type ScrollTo = { target: string; block: "start" | "end" };

export function parseShotArgs(argv: string[]): ShotArgs {
  const flag = (name: string) => argv.includes(`--${name}`);
  const value = (name: string) => argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
  const pages = (value("pages") ?? "").split(",").map((p) => p.trim()).filter(Boolean).map(sitePath);
  if (!pages.length) throw new Error("--pages=/,/mock,... is required: an empty sheet proves nothing");
  const phase = value("phase") ?? "both";
  if (phase !== "before" && phase !== "after" && phase !== "both") throw new Error(`--phase must be before, after or both, not "${phase}"`);
  const asStudent = asStudentArg(value("as-student"));
  if (flag("with-pass") && !asStudent) throw new Error("--with-pass needs --as-student=<exam,...>: there is no signed-in student to hold the pass");
  const scrollTo = scrollToArg(value("scroll-to"));
  if (scrollTo && (flag("full") || flag("bottom"))) throw new Error("--scroll-to cannot be combined with --full or --bottom: each picks its own part of the page");
  if (flag("bottom") && flag("full")) throw new Error("--bottom and --full cannot be combined: --full captures from the top");
  const base: Viewport[] = flag("phone") && !flag("desktop") ? ["phone"] : flag("desktop") && !flag("phone") ? ["desktop"] : ["phone", "desktop"];
  const extra = new Set<Viewport>([
    ...(flag("narrow") ? (["narrow"] as const) : []),
    ...(flag("tablet") ? (["tablet"] as const) : []),
    ...(flag("laptop") ? (["laptop"] as const) : []),
  ]);
  const order = Object.keys(VIEWPORTS) as Viewport[];
  const viewports = order.filter((v) => base.includes(v) || extra.has(v));
  return {
    pages,
    targets: {
      before: value("before") ?? "https://www.pyqvault.com",
      after: value("after") ?? "http://localhost:3000",
    },
    viewports,
    themes: flag("dark") ? ["light", "dark"] : ["light"],
    waitMs: Number(value("wait") ?? 8000),
    fullPage: flag("full"),
    bottom: flag("bottom"),
    out: value("out") ?? null,
    title: value("title") ?? "Before / after",
    phase,
    asStudent,
    withPass: flag("with-pass"),
    noFullscreen: flag("no-fullscreen"),
    click: clickArg(value("click")),
    settleMs: Number(value("settle") ?? 1500),
    scrollX: scrollXArg(flag("scroll-x"), value("scroll-x")),
    scrollTo,
    storage: value("storage") ?? null,
    cookies: cookieArg(value("cookie")),
    inject: injectArg(value("inject")),
    injectJs: value("inject-js") ?? null,
    notes: value("notes") ?? null,
  };
}

function injectArg(raw: string | undefined): string | null {
  if (raw === undefined) return null;
  if (!/\.css$/i.test(raw)) throw new Error(`--inject= takes a .css file (use --inject-js= for a script), not "${raw}"`);
  return raw;
}

/** Run on an AFTER page: add the proposal's stylesheet last in <head>, once. */
export function injectCssScript(css: string): string {
  return `(() => { if (document.getElementById("ui-shots-inject")) return; const s = document.createElement("style"); s.id = "ui-shots-inject"; s.textContent = ${JSON.stringify(css)}; document.head.appendChild(s); })()`;
}

function cookieArg(raw: string | undefined): { name: string; value: string }[] | null {
  if (raw === undefined) return null;
  return raw.split(",").map((pair) => {
    const at = pair.indexOf("=");
    if (at < 1) throw new Error(`--cookie= takes name=value pairs, e.g. --cookie=qb_exam=cbse-12, not "${pair}"`);
    return { name: pair.slice(0, at).trim(), value: pair.slice(at + 1).trim() };
  });
}

function scrollXArg(bare: boolean, raw: string | undefined): number | null {
  if (raw === undefined) return bare ? 1 : null;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1) throw new Error(`--scroll-x= takes the table's number on the page, 1 for the first, not "${raw}"`);
  return n;
}

function scrollToArg(raw: string | undefined): ScrollTo | null {
  if (raw === undefined) return null;
  const end = raw.endsWith("@end");
  const target = (end ? raw.slice(0, -4) : raw).trim();
  if (!target || target === "#") throw new Error(`--scroll-to= takes #element-id or the start of a heading's text, e.g. --scroll-to=#adjoint@end, not "${raw}"`);
  return { target, block: end ? "end" : "start" };
}

/** The page script `--scroll-to` runs: false when nothing matches, so the run
 *  stops rather than shooting the wrong part of the page. */
export function scrollToScript(s: ScrollTo): string {
  const t = JSON.stringify(s.target.startsWith("#") ? s.target.slice(1) : s.target);
  const find = s.target.startsWith("#")
    ? `document.getElementById(${t})`
    : `[...document.querySelectorAll("h1,h2,h3")].find((h) => (h.textContent || "").trim().startsWith(${t}))`;
  return `(() => {
  const el = ${find};
  if (!el) return false;
  el.scrollIntoView({ block: ${JSON.stringify(s.block)} });
  return true;
})()`;
}

/** The page script `--scroll-x` runs: the n-th sideways table into view, scrolled to its right end. Never throws. */
export function scrollXScript(n: number): string {
  return `(() => {
  const box = [...document.querySelectorAll(".overflow-x-auto")].filter((b) => b.querySelector(":scope > table"))[${n - 1}];
  if (!box) return false;
  box.scrollIntoView({ block: "center" });
  box.scrollLeft = box.scrollWidth;
  return true;
})()`;
}

function clickArg(raw: string | undefined): string[] | null {
  if (raw === undefined) return null;
  const taps = raw.split(">>").map((t) => t.trim());
  if (taps.some((t) => !t)) {
    throw new Error(`--click= needs the start of each button's text, e.g. --click="Download" or --click="Chat with V >> Build a practice test"`);
  }
  return taps;
}

/** The script that seeds localStorage (`--storage`); objects are stored as JSON. Never throws. */
/** Run before each load under `--no-fullscreen`: `document.fullscreenEnabled` reads false. */
/**
 * Printed at the end of every run (owner, 2026-11-21: "why dont you check
 * first"): a V lesson sheet went out after a glance and a real look then found
 * six faults in it. Do these before sending any sheet.
 */
export const BEFORE_YOU_SEND = [
  "BEFORE YOU SEND THIS SHEET:",
  "1. Open the approved mockup, if there is one, and compare element by element, order included.",
  "2. Read every capture as the student would, top to bottom: what would confuse them?",
  "3. Check every capture loaded: an empty card was taken too early; a stray launcher or overlay is page chrome.",
  "4. Name what the captures do not show (a row the real screen has, a screen behind a tap) when you send it.",
];

export const NO_FULLSCREEN_SCRIPT = `Object.defineProperty(Document.prototype, "fullscreenEnabled", { configurable: true, get: () => false });`;

export function storageScript(entries: Record<string, unknown>): string {
  const pairs = Object.entries(entries).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)]);
  return `try { for (const [k, v] of ${JSON.stringify(pairs)}) localStorage.setItem(k, v); } catch (e) {}`;
}

/** The page script that taps the control `--click` names; resolves whether it found one. */
export function clickScript(text: string): string {
  return `(() => {
  const want = ${JSON.stringify(text)};
  // An open dialog first: a page often repeats a dialog's button text (the
  // homepage lists the same exams V's builder offers).
  const dialogs = [...document.querySelectorAll('[role="dialog"]')];
  const scope = dialogs.length ? dialogs[dialogs.length - 1] : document;
  const pick = (root) => [...root.querySelectorAll("button, a, [role=button], summary")];
  const els = [...pick(scope), ...(scope === document ? [] : pick(document))];
  // Visible = has a box on screen. Not the offset-parent test, which fails for a
  // position:fixed element, so a floating button (the cart pill) never matched.
  const shown = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
  // Visible text first, then aria-label, which is all an icon-only button has.
  const el = els.find((e) => shown(e) && (e.textContent || "").trim().startsWith(want))
    || els.find((e) => shown(e) && (e.getAttribute("aria-label") || "").startsWith(want));
  if (!el) return false;
  // A button far down a long page would be tapped off screen and the shot would show the top.
  el.scrollIntoView({ block: "center" });
  el.click();
  return true;
})()`;
}

function asStudentArg(raw: string | undefined): string[] | null {
  if (raw === undefined) return null;
  const exams = raw.split(",").map((s) => s.trim()).filter(Boolean);
  if (!exams.length) throw new Error("--as-student= needs at least one exam slug");
  return exams;
}

/** The /api/me/header body for `--as-student`: a self-serve student, never staff. */
export function stubHeaderSession(exams: string[], opts: { hasPass?: boolean } = {}) {
  return {
    session: {
      email: "student@example.invalid",
      role: null,
      orgName: null,
      isStaff: false,
      isSuperadmin: false,
      hasPass: opts.hasPass ?? false,
      stage: null,
      targetExams: exams,
    },
  };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * The sheet: one row per page x viewport x theme, BEFORE on the left and
 * AFTER on the right, each shot at its CSS width so a phone reads as a phone.
 * Image paths are relative: the HTML is written next to the captures.
 */
/** Past this height one screenshot of the whole sheet can hang headless Edge
 *  (a 6-page --full sheet, ~36,000 px, never returned, 2026-12-23), so the
 *  sheet is captured one page section at a time instead. */
export const SHEET_MAX_HEIGHT = 15000;

/** File for one page's part of a split sheet: sheet-01-<page>-<viewport>-<theme>.png. */
export function sheetPartName(i: number, c: { path: string; viewport: Viewport; theme: Theme }): string {
  return `sheet-${String(i + 1).padStart(2, "0")}-${pageSlug(c.path)}-${c.viewport}-${c.theme}.png`;
}

export function sheetHtml(captures: Capture[], opts: { title: string; notes?: Record<string, string> }): string {
  const rows = new Map<string, Capture[]>();
  for (const c of captures) {
    const key = `${c.path}|${c.viewport}|${c.theme}`;
    rows.set(key, [...(rows.get(key) ?? []), c]);
  }
  const cell = (c: Capture | undefined, label: string, color: string) => {
    if (!c) return `<div class="cell"></div>`;
    const w = VIEWPORTS[c.viewport].width;
    return `<div class="cell"><div class="lab" style="color:${color}">${label}</div>` +
      `<img src="${esc(c.file)}" width="${w}" alt="${esc(`${label} ${c.path}`)}"></div>`;
  };
  const body = [...rows.values()].map((pair, i) => {
    const before = pair.find((c) => c.target === "before");
    const after = pair.find((c) => c.target === "after");
    const any = before ?? after!;
    const note = opts.notes?.[any.path];
    return `<section data-part="${i}"><h2>${esc(any.path)} <span>${any.viewport} · ${any.theme}</span></h2>` +
      (note ? `<div class="note">${esc(note)}</div>` : "") +
      `<div class="pair">${cell(before, "BEFORE", "#b91c1c")}${cell(after, "AFTER", "#15803d")}</div></section>`;
  }).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(opts.title)}</title><style>` +
    `body{margin:24px;font:15px/1.4 "Segoe UI",system-ui,sans-serif;color:#111827;background:#fff}` +
    `h1{font-size:26px;margin:0 0 16px}section{border-top:1px solid #e5e7eb;padding:14px 0}` +
    `h2{font-size:18px;margin:0 0 10px}h2 span{font-weight:400;color:#6b7280;font-size:14px;margin-left:8px}` +
    `.note{white-space:pre-wrap;max-width:820px;margin:0 0 12px;padding:10px 12px;background:#f3f4f6;border-radius:6px;font-size:14px}` +
    `.pair{display:flex;gap:24px;align-items:flex-start}.lab{font:700 15px "Segoe UI",sans-serif;margin-bottom:6px}` +
    `img{display:block;border:1px solid #e5e7eb;border-radius:6px;height:auto}` +
    `</style></head><body><h1>${esc(opts.title)}</h1>${body}</body></html>`;
}
