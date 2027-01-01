import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { FigureView } from "@/components/learn/FigureView";
import { RenderedInlineNodes } from "@/components/learn/RenderedRichText";
import { renderInlineText } from "@/lib/learn/richText";
import { FIGURE_KINDS, type Figure, type FigureElement } from "@/lib/learn/types";

/** Concept Ladder's chemistry drawings (2026-12-30): atoms, electron dots, wedge bonds. */
const html = (elements: FigureElement[]) => {
  const figure: Figure = { alt: "a molecule", axes: "none", view: { x: [-4, 4], y: [-2, 2] }, elements }; // 50px per unit
  return renderToStaticMarkup(createElement(FigureView, { figure }));
};

describe("FigureView: chemistry", () => {
  it("draws an atom as a disc with its symbol in the middle, hiding the bond behind it", () => {
    const out = html([
      { kind: "segment", from: [0, 0], to: [2, 0] },
      { kind: "atom", at: [0, 0], r: 0.5, label: "C" },
    ]);
    const discs = out.match(/<circle[^>]*r="25"[^>]*>/g) ?? [];
    expect(discs).toHaveLength(2); // an opaque one in the page's colour, then the tinted one
    const [opaque = ""] = discs;
    expect(opaque).toContain('fill="var(--lf-bg)"');
    expect(opaque).not.toContain("fill-opacity");
    expect(out.indexOf("<line")).toBeLessThan(out.indexOf(opaque));
    expect(out).toMatch(/<text[^>]*text-anchor="middle"[^>]*>C<\/text>/);
  });

  it("draws an electron's dot smaller than a point", () => {
    expect(html([{ kind: "point", at: [0, 0], small: true }])).toMatch(/<circle[^>]*r="3"/);
    expect(html([{ kind: "point", at: [0, 0] }])).toMatch(/<circle[^>]*r="4.5"/);
  });

  it("fills a solid area fully (a wedge bond), others lightly", () => {
    const points: [number, number][] = [[0, 0], [1, 0], [1, 1]];
    expect(html([{ kind: "area", points, solid: true }])).toMatch(/<path[^>]*fill-opacity="1"/);
    expect(html([{ kind: "area", points }])).toMatch(/<path[^>]*fill-opacity="0.18"/);
  });

  it("names every kind it draws, so the import can refuse the rest", () => {
    expect(FIGURE_KINDS).toContain("atom");
    expect(new Set(FIGURE_KINDS).size).toBe(FIGURE_KINDS.length);
  });
});

describe("RenderedInlineNodes", () => {
  it("lets a formula wider than its line wrap, its punctuation still attached", () => {
    const out = renderToStaticMarkup(createElement(RenderedInlineNodes, { nodes: renderInlineText("so $d = 6$.") }));
    const wrapper = out.match(/<span class="([^"]*)"><span><span><span class="katex">/)?.[1].split(" ");
    expect(wrapper).toEqual(expect.arrayContaining(["inline-block", "max-w-full", "whitespace-nowrap", "[&amp;_.katex-html]:whitespace-normal"]));
  });
});
