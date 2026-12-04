/**
 * The "See it" panel of an exam-twin line (2026-12-03, owner: "see it as
 * panel"): one tab per exam, the student's own exam first, and inside a tab the
 * questions that exam ASKED (the same, or with new numbers) before the ones it
 * only resembles. Pure, so the order is pinned here; the panel only draws it.
 */
import { describe, it, expect } from "vitest";
import { twinPanelTabs } from "@/lib/crossExam/panel";
import type { TwinLink } from "@/lib/crossExam/summary";

let n = 0;
function link(over: Partial<TwinLink> & Pick<TwinLink, "kind" | "paper">): TwinLink {
  n += 1;
  return { targetId: `t${n}`, examName: "NDA", examLabel: "NDA", paperOrder: 202301, ...over };
}
const jee = (over: Partial<TwinLink> & Pick<TwinLink, "kind" | "paper">) =>
  link({ examName: "JEE Mains", examLabel: "JEE Mains", ...over });

const papersOf = (xs: TwinLink[]) => xs.map((l) => l.paper);

describe("twinPanelTabs", () => {
  it("is empty for a question with no links", () => {
    expect(twinPanelTabs([], null)).toEqual([]);
  });

  it("makes one tab per exam, counting every question in it", () => {
    const tabs = twinPanelTabs(
      [
        link({ kind: "numbers", paper: "NDA 2 2023" }),
        jee({ kind: "exact", paper: "JEE Mains 29 Jan 2024" }),
        jee({ kind: "similar", paper: "JEE Mains 8 Apr 2023" }),
      ],
      null
    );
    expect(tabs.map((t) => [t.examLabel, t.count])).toEqual([
      ["JEE Mains", 2],
      ["NDA", 1],
    ]);
  });

  it("puts the student's own exam first, whatever the others hold", () => {
    const links = [
      jee({ kind: "exact", paper: "JEE Mains 29 Jan 2024" }),
      jee({ kind: "numbers", paper: "JEE Mains 8 Apr 2023" }),
      link({ kind: "similar", paper: "NDA 1 2019" }),
    ];
    expect(twinPanelTabs(links, "NDA").map((t) => t.examName)).toEqual(["NDA", "JEE Mains"]);
    expect(twinPanelTabs(links, "JEE Mains").map((t) => t.examName)).toEqual(["JEE Mains", "NDA"]);
  });

  it("otherwise puts an exam that asked it before one that only resembles it", () => {
    const tabs = twinPanelTabs(
      [
        jee({ kind: "similar", paper: "JEE Mains 29 Jan 2024" }),
        jee({ kind: "similar", paper: "JEE Mains 8 Apr 2023" }),
        jee({ kind: "similar", paper: "JEE Mains 6 Apr 2024" }),
        link({ kind: "numbers", paper: "NDA 2 2023" }),
      ],
      null
    );
    expect(tabs.map((t) => t.examName)).toEqual(["NDA", "JEE Mains"]);
  });

  it("lists asked questions (same before new numbers, newest first) and similar ones apart", () => {
    const [tab] = twinPanelTabs(
      [
        jee({ kind: "similar", paper: "JEE Mains 24 Jun 2022", paperOrder: 202206.24 }),
        jee({ kind: "numbers", paper: "JEE Mains 8 Apr 2023", paperOrder: 202304.08 }),
        jee({ kind: "numbers", paper: "JEE Mains 29 Jan 2024", paperOrder: 202401.29 }),
        jee({ kind: "exact", paper: "JEE Mains 2021 Paper 3", paperOrder: 202100 }),
        jee({ kind: "similar", paper: "JEE Mains 2 Apr 2026 S1", paperOrder: 202604.02 }),
      ],
      null
    );
    expect(papersOf(tab.asked)).toEqual(["JEE Mains 2021 Paper 3", "JEE Mains 29 Jan 2024", "JEE Mains 8 Apr 2023"]);
    expect(papersOf(tab.similar)).toEqual(["JEE Mains 2 Apr 2026 S1", "JEE Mains 24 Jun 2022"]);
  });

  it("shows a past question once even when it is linked twice", () => {
    const one = link({ kind: "numbers", paper: "NDA 2 2023" });
    const [tab] = twinPanelTabs([one, { ...one, kind: "similar" }], null);
    expect(tab.count).toBe(1);
    expect(papersOf(tab.asked)).toEqual(["NDA 2 2023"]);
  });
});
