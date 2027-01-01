import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import VButtonRow, { VRowPill } from "@/components/chat/VButtonRow";
import { slideEdges, slideStep } from "@/lib/chat/buttonRow";

describe("slideEdges: which side of the row still hides buttons", () => {
  it("says neither when everything fits", () => {
    expect(slideEdges({ left: 0, width: 366, full: 366 })).toEqual({ before: false, after: false });
  });
  it("says after at the start, both in the middle, before at the end", () => {
    expect(slideEdges({ left: 0, width: 366, full: 600 })).toEqual({ before: false, after: true });
    expect(slideEdges({ left: 100, width: 366, full: 600 })).toEqual({ before: true, after: true });
    expect(slideEdges({ left: 234, width: 366, full: 600 })).toEqual({ before: true, after: false });
  });
  it("ignores a rounding pixel at either end", () => {
    expect(slideEdges({ left: 1, width: 366, full: 600 }).before).toBe(false);
    expect(slideEdges({ left: 233.2, width: 366, full: 600 }).after).toBe(false);
  });
});

describe("slideStep: one press of the arrow", () => {
  it("moves most of a row, so the last button seen stays in view", () => {
    expect(slideStep(400)).toBe(280);
    expect(slideStep(400)).toBeLessThan(400);
  });
});

describe("V's button row", () => {
  const html = renderToStaticMarkup(
    createElement(VButtonRow, null, createElement("button", null, createElement(VRowPill, { filled: true, children: "One" }))),
  );
  it("is one line that slides and names itself", () => {
    expect(html).toContain("overflow-x-auto");
    expect(html).not.toContain("flex-wrap");
    expect(html).toContain('role="group"');
    expect(html).toContain("aria-label=");
  });
  it("is what the window uses, with every button 44 px tall", () => {
    const src = readFileSync("src/components/chat/ChatWidget.tsx", "utf8");
    const row = src.slice(src.indexOf("<VButtonRow>"), src.indexOf("</VButtonRow>"));
    for (const label of ["Build a practice test", "My plan for today", "Study with V", "Teach me a chapter", "How&apos;s my progress"])
      expect(row).toContain(label);
    expect(row.match(/className=\{V_ROW_TAP\}/g)).toHaveLength(5);
    expect(readFileSync("src/components/chat/VButtonRow.tsx", "utf8")).toMatch(/V_ROW_TAP =\s*"[^"]*h-11/);
  });
});
