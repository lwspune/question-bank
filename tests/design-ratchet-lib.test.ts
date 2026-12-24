import { describe, it, expect } from "vitest";
import { countDesignDebt, isExemptFromPalette } from "../scripts/lib/designRatchet";

describe("countDesignDebt: text under 12 px (Rule 4)", () => {
  it("counts 9, 10 and 11 px, not 12 px or a named size", () => {
    const src = `<p className="text-[9px]">a</p><p className="sm:text-[10px] text-[11px]">b</p><p className="text-xs text-[12px] text-caption">c</p>`;
    expect(countDesignDebt("src/app/x.tsx", src).smallText).toBe(3);
  });
});

describe("countDesignDebt: small text written in rem", () => {
  it("counts a rem size under 0.75rem (12 px), not 0.75rem or more", () => {
    const src = `"text-[0.6rem] text-[0.6875rem] text-[.5rem] text-[0.75rem] text-[0.8rem] text-[0.85em]"`;
    expect(countDesignDebt("src/app/x.tsx", src).smallText).toBe(3);
  });
});

describe("countDesignDebt: SVG labels are not page text", () => {
  it("skips small text on SVG text, tspan and g, whose units scale with the viewBox", () => {
    const src = `<svg viewBox="0 0 320 200"><g className="text-[10px]"><text className="fill-current text-[9px]">F</text><tspan className="text-[11px]">x</tspan></g></svg><span className="text-[10px]">real</span>`;
    expect(countDesignDebt("src/app/notes/_components/visualizations/X.tsx", src).smallText).toBe(1);
  });
});

describe("countDesignDebt: raw palette colours (Rule 3)", () => {
  it("counts a raw Tailwind palette colour, with or without a prefix or opacity", () => {
    const src = `"text-slate-500 dark:bg-blue-900/40 hover:border-indigo-200 bg-brand text-muted-foreground"`;
    expect(countDesignDebt("src/app/x.tsx", src).rawPalette).toBe(3);
  });

  it("leaves amber alone: it is Rule 3's one 'important' colour and has no token yet", () => {
    expect(countDesignDebt("src/app/x.tsx", `"bg-amber-50 text-amber-900"`).rawPalette).toBe(0);
  });

  it("does not count the teaching colours of /notes and /guide or V's indigo", () => {
    expect(isExemptFromPalette("src/app/notes/x/page.tsx")).toBe(true);
    expect(isExemptFromPalette("src/lib/guide/a.ts")).toBe(true);
    expect(isExemptFromPalette("src/components/chat/ChatWidget.tsx")).toBe(true);
    expect(isExemptFromPalette("src/app/pyqs/page.tsx")).toBe(false);
    expect(countDesignDebt("src/app/notes/x/page.tsx", `"text-indigo-700"`).rawPalette).toBe(0);
  });
});

describe("countDesignDebt: retired button types (Rule 2)", () => {
  it("counts a Button with no variant, since the default is the retired navy fill", () => {
    expect(countDesignDebt("src/app/x.tsx", `<Button onClick={() => go(a > b)}>Go</Button>`).retiredButton).toBe(1);
    expect(countDesignDebt("src/app/x.tsx", `<Button\n  size="sm"\n  disabled={n > 0}\n>Go</Button>`).retiredButton).toBe(1);
  });

  it("counts the retired variants and not the four kept types", () => {
    const src = [
      `<Button variant="default">a</Button>`,
      `<Button variant="secondary">b</Button>`,
      `<Button variant={"link"}>c</Button>`,
      `<Button variant="brandOutline">d</Button>`,
      `<Button variant="brand">e</Button>`,
      `<Button variant="outline">f</Button>`,
      `<Button variant="tertiary">g</Button>`,
      `<Button variant="ghost" size="iconTap">h</Button>`,
      `<Button variant={tone}>i</Button>`,
    ].join("\n");
    expect(countDesignDebt("src/app/x.tsx", src).retiredButton).toBe(4);
  });

  it("counts buttonVariants() calls the same way", () => {
    const src = `buttonVariants() buttonVariants({ size: "sm" }) buttonVariants({ variant: "secondary" }) buttonVariants({ variant: "brand", size: "lg" })`;
    expect(countDesignDebt("src/app/x.tsx", src).retiredButton).toBe(3);
  });

  it("does not count ButtonGroup or the Button definition itself", () => {
    expect(countDesignDebt("src/app/x.tsx", `<ButtonGroup>x</ButtonGroup>`).retiredButton).toBe(0);
    expect(countDesignDebt("src/components/ui/button.tsx", `buttonVariants({ variant, size, className })`).retiredButton).toBe(0);
  });
});
