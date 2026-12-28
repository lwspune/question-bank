import { describe, expect, it } from "vitest";
import {
  AEDO_GENERAL_APTITUDE,
  AEDO_GENERAL_LANGUAGE,
  AEDO_GENERAL_STUDIES,
  getBlueprint,
  totalMarks,
  totalQuestions,
} from "@/lib/mocks/blueprints";
import { aedoSittings, deriveAedoSittings } from "../scripts/mocks/aedoSittings";
import { PAPERS } from "../scripts/bpsc-aedo/config";
import catalog from "../scripts/bpsc-aedo/catalog.json";

/**
 * BPSC AEDO mocks: one per committed booklet, each paper as BPSC set it: 100
 * questions in one section (the booklet prints no subject headings, so the mock
 * keeps the printed order), 2 hours, +1 for a right answer and -1/3 for a wrong
 * one (cover instructions 1, 2 and 9). Questions ruled defective ride as grace
 * through src/lib/mocks/flawed.json, so every mock is 100 questions.
 */
const BLUEPRINTS = [AEDO_GENERAL_LANGUAGE, AEDO_GENERAL_STUDIES, AEDO_GENERAL_APTITUDE];

describe("AEDO blueprints", () => {
  it.each(BLUEPRINTS.map((bp) => [bp.code, bp]))("%s is 100 questions, 100 marks, 120 minutes, +1 / -1/3", (_c, bp) => {
    expect(totalQuestions(bp)).toBe(100);
    expect(totalMarks(bp)).toBe(100);
    expect(bp.durationSecs).toBe(120 * 60);
    expect(bp.marking).toEqual({ correct: 1, wrong: -1 / 3 });
    expect(bp.sections).toHaveLength(1);
  });

  it("splits the catalog's subjects between the three papers, every subject in exactly one", () => {
    const all = BLUEPRINTS.flatMap((bp) => bp.sections[0].subjects);
    expect(new Set(all).size).toBe(all.length);
    expect([...all].sort()).toEqual(Object.keys(catalog).sort());
  });

  it("files the language and aptitude subjects on their own papers", () => {
    expect([...AEDO_GENERAL_LANGUAGE.sections[0].subjects].sort()).toEqual(["General English", "General Hindi"]);
    expect(AEDO_GENERAL_APTITUDE.sections[0].subjects).toEqual(
      expect.arrayContaining(["Basic Numeracy", "Logical Reasoning and Analytical Ability", "General Mental Ability"])
    );
    expect(AEDO_GENERAL_STUDIES.sections[0].subjects).toEqual(expect.arrayContaining(["History", "Bihar Geography"]));
  });

  it("resolves through getBlueprint", () => {
    expect(getBlueprint("bpsc-aedo", "general-language")).toBe(AEDO_GENERAL_LANGUAGE);
    expect(getBlueprint("bpsc-aedo", "general-studies")).toBe(AEDO_GENERAL_STUDIES);
    expect(getBlueprint("bpsc-aedo", "general-aptitude")).toBe(AEDO_GENERAL_APTITUDE);
  });
});

describe("AEDO sittings: one mock per committed booklet", () => {
  it("lists all eight committed booklets, three per paper but General Studies (two)", () => {
    const all = aedoSittings();
    expect(all.map((s) => s.key).sort()).toEqual(Object.keys(PAPERS).sort());
    expect(all).toHaveLength(8);
    expect(all.filter((s) => s.blueprint === AEDO_GENERAL_STUDIES)).toHaveLength(2);
  });

  it("names a booklet by its source file, slug and title", () => {
    expect(deriveAedoSittings([PAPERS["2026-gs-2"]])).toEqual([
      {
        key: "2026-gs-2",
        year: 2026,
        sourceFile: "BPSC_AEDO_General-Studies-AEDO-17-04-2026.pdf",
        slug: "bpsc-aedo-2026-general-studies-17-apr",
        title: "BPSC AEDO General Studies, 17 Apr 2026",
        blueprint: AEDO_GENERAL_STUDIES,
      },
    ]);
  });

  it("gives every sitting a distinct slug", () => {
    const slugs = aedoSittings().map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("orders by date held, then paper", () => {
    expect(aedoSittings().map((s) => s.key)).toEqual([
      "2026-gl-1",
      "2026-gs-1",
      "2026-ga-1",
      "2026-gl-2",
      "2026-gs-2",
      "2026-ga-2",
      "2026-gl-3",
      "2026-ga-3",
    ]);
  });
});
