import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { readTokens, hslToRgb, hexToRgb, contrastRatio, channelDistance } from "../src/lib/theme/contrast";

/**
 * The colour tokens in globals.css, checked as they ship.
 *
 * 2026-10-04: the theme moved off the stock shadcn slate palette (white page,
 * white cards, near-black buttons, a user called it "black and white") onto
 * the logo's colours: navy text and dark buttons, royal-blue brand, a tinted
 * page under white cards, a navy dark mode. Two things must hold after any
 * later edit to those tokens:
 *
 * 1. Every text/background pair the UI actually uses clears WCAG AA (4.5:1),
 *    in BOTH modes. That is the project accessibility rule, made automatic.
 * 2. The brand stays the logo's royal blue and the text stays the logo's navy,
 *    so the site and the V mark cannot drift apart again.
 */
const css = readFileSync(join(process.cwd(), "src", "app", "globals.css"), "utf8");
const modes = { light: readTokens(css, ":root"), dark: readTokens(css, ".dark") } as const;
const rgb = (mode: keyof typeof modes, token: string) => hslToRgb(modes[mode][token]);

const PAIRS: [text: string, bg: string][] = [
  ["foreground", "background"],
  ["foreground", "card"],
  ["card-foreground", "card"],
  ["popover-foreground", "popover"],
  ["muted-foreground", "background"],
  ["muted-foreground", "card"],
  ["muted-foreground", "muted"],
  ["primary-foreground", "primary"],
  ["secondary-foreground", "secondary"],
  ["accent-foreground", "accent"],
  ["brand-foreground", "brand"],
  ["brand-accent", "background"],
  ["brand-accent", "card"],
  // The header's Ebooks and Tutor pills (2026-11-10): blue text on the light
  // accent tint, and on the secondary navy in dark mode.
  ["brand-accent", "accent"],
  ["brand-accent", "secondary"],
  // The homepage exam carousel (2026-11-09): white cards and controls on the
  // navy panel keep the same look in both modes, so they carry their own tokens.
  ["band-foreground", "band"],
  ["band-accent", "band"],
  ["showcase-ink", "showcase-card"],
  ["showcase-muted", "showcase-card"],
  ["showcase-accent", "showcase-card"],
  ["showcase-accent", "showcase-tint"],
];

describe("theme tokens clear WCAG AA in both modes", () => {
  for (const mode of ["light", "dark"] as const) {
    for (const [text, bg] of PAIRS) {
      it(`${mode}: --${text} on --${bg}`, () => {
        expect(contrastRatio(rgb(mode, text), rgb(mode, bg))).toBeGreaterThanOrEqual(4.5);
      });
    }
  }
});

/**
 * Brand-tinted panels (`bg-brand/5`, `bg-brand/10`) sit over the page or a
 * card. The notes pages moved their callouts onto them (2026-10-04) because a
 * 5% NAVY tint on the tinted page read as flat grey. Text on those panels must
 * clear AA too, so check it against the blended colour the browser paints.
 */
const blend = (fg: [number, number, number], bg: [number, number, number], alpha: number) =>
  fg.map((c, i) => Math.round(c * alpha + bg[i] * (1 - alpha))) as [number, number, number];

describe("text on brand-tinted panels clears WCAG AA in both modes", () => {
  for (const mode of ["light", "dark"] as const) {
    for (const base of ["background", "card"]) {
      for (const alpha of [0.05, 0.1]) {
        for (const text of ["foreground", "muted-foreground", "brand-accent"]) {
          it(`${mode}: --${text} on brand/${alpha * 100} over --${base}`, () => {
            const panel = blend(rgb(mode, "brand"), rgb(mode, base), alpha);
            expect(contrastRatio(rgb(mode, text), panel)).toBeGreaterThanOrEqual(4.5);
          });
        }
      }
    }
  }
});

describe("theme tokens follow the logo", () => {
  it("the light-mode brand fill is the logo's royal blue (#1D4ED8)", () => {
    expect(channelDistance(rgb("light", "brand"), hexToRgb("#1D4ED8"))).toBeLessThanOrEqual(3);
  });

  it("light-mode text is the logo's navy (#0F1D4A), not near-black", () => {
    expect(channelDistance(rgb("light", "foreground"), hexToRgb("#0F1D4A"))).toBeLessThanOrEqual(3);
  });

  it("the page is tinted so white cards stand off it", () => {
    expect(modes.light.background).not.toBe(modes.light.card);
    expect(channelDistance(rgb("light", "card"), [255, 255, 255])).toBe(0);
  });

  it("dark mode sits on navy, not slate black", () => {
    const [r, g, b] = rgb("dark", "background");
    expect(b).toBeGreaterThan(r + 25);
    expect(b).toBeGreaterThan(g + 15);
  });
});

/**
 * The PYQs chapter result bar (2026-12-05): right · wrong · seen on the
 * --muted track. WCAG 1.4.11 asks 3:1 for each part of a graphic against
 * what it touches. Four colours cannot all be 3:1 against each other, so
 * ChapterResultBar separates neighbours with a gap in the track colour, and
 * each segment must clear 3:1 against the track (and the card around it).
 */
describe("result bar segments clear 3:1 against the track in both modes", () => {
  for (const mode of ["light", "dark"] as const) {
    for (const seg of ["result-right", "result-wrong", "result-seen"]) {
      for (const bg of ["muted", "card"]) {
        it(`${mode}: --${seg} on --${bg}`, () => {
          expect(contrastRatio(rgb(mode, seg), rgb(mode, bg))).toBeGreaterThanOrEqual(3);
        });
      }
    }
  }
});

/**
 * Glass sidebars (2026-12-14). The desktop rails (browse filters, guide
 * chapter list, mock question grid) are a see-through card over the page,
 * and the page carries a soft blue glow (`body::before`) so the blur has
 * something to show. The phone slide-out panels are a stronger glass over
 * the dimmed page. Text on each must clear AA against what the browser
 * actually paints: the card at its glass opacity over the backdrop.
 *
 * Backdrops checked: the plain page, and the page at the CENTRE of each glow
 * (where the glow is strongest). For the slide-out panels: the page and a
 * card, each under the panel's scrim.
 */
const num = (mode: keyof typeof modes, token: string) => {
  const v = Number(modes[mode][token]);
  if (!Number.isFinite(v)) throw new Error(`--${token} is not a number in ${mode}: ${modes[mode][token]}`);
  return v;
};
const BLACK: [number, number, number] = [0, 0, 0];
const SHEET_SCRIM = 0.3; // bg-black/30 on the glass slide-out panels' overlay

describe("text on glass sidebars clears WCAG AA in both modes", () => {
  for (const mode of ["light", "dark"] as const) {
    const glow = num(mode, "glow-opacity");
    const page = rgb(mode, "background");
    const rails: [string, [number, number, number]][] = [
      ["the page", page],
      ["the blue glow's centre", blend(rgb(mode, "glow"), page, glow)],
      ["the sky glow's centre", blend(rgb(mode, "glow-sky"), page, glow * 0.8)],
    ];
    const sheets: [string, [number, number, number]][] = [
      ["the dimmed page", blend(BLACK, page, SHEET_SCRIM)],
      ["a dimmed card", blend(BLACK, rgb(mode, "card"), SHEET_SCRIM)],
    ];
    const cases: [string, number, [string, [number, number, number]][]][] = [
      ["rail", num(mode, "glass-opacity"), rails],
      ["slide-out panel", num(mode, "glass-sheet-opacity"), sheets],
    ];
    for (const [kind, alpha, backdrops] of cases) {
      for (const [where, backdrop] of backdrops) {
        for (const text of ["foreground", "muted-foreground", "brand-accent"]) {
          it(`${mode}: --${text} on a glass ${kind} over ${where}`, () => {
            const panel = blend(rgb(mode, "card"), backdrop, alpha);
            expect(contrastRatio(rgb(mode, text), panel)).toBeGreaterThanOrEqual(4.5);
          });
        }
      }
    }
  }

  it("the glass really is see-through, and the glow stays soft", () => {
    for (const mode of ["light", "dark"] as const) {
      expect(num(mode, "glass-opacity")).toBeLessThan(0.8);
      expect(num(mode, "glow-opacity")).toBeLessThanOrEqual(0.2);
    }
  });
});
