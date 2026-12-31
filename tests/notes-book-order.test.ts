import { describe, it, expect } from "vitest";
import { NOTES_CHAPTERS, getNotesChaptersForSubject } from "@/lib/notes/chapters";
import { BOOK_POSITION } from "@/lib/notes/bookOrder";
import { topicNav } from "@/lib/notes/keepGoing";

const slugs = (route: string) => getNotesChaptersForSubject(route).map((c) => c.chapterSlug);

describe("KCET notes follow the NCERT order (Class XI, then XII)", () => {
  it("Maths", () => {
    expect(slugs("kcet-maths")).toEqual([
      "sets",
      "relations-and-functions",
      "trigonometric-identities",
      "complex-numbers",
      "linear-inequalities",
      "permutations-and-combinations",
      "sequences-and-series",
      "straight-lines",
      "limits-and-continuity",
      "statistics",
      "probability",
      "inverse-trigonometric-functions",
      "matrices",
      "determinants",
      "differentiation",
      "application-of-derivatives",
      "indefinite-integration",
      "definite-integration",
      "application-of-integrals",
      "differential-equations",
      "vector-algebra",
      "three-dimensional-geometry",
      "linear-programming",
    ]);
  });

  it("Physics", () => {
    expect(slugs("kcet-physics")).toEqual([
      "units-and-measurements",
      "motion-in-a-straight-line",
      "motion-in-a-plane",
      "laws-of-motion",
      "work-energy-and-power",
      "rotational-motion",
      "gravitation",
      "mechanical-properties-of-solids",
      "mechanical-properties-of-fluids",
      "thermodynamics",
      "oscillations",
      "electrostatics",
      "current-electricity",
      "moving-charges-and-magnetism",
      "magnetism-and-matter",
      "electromagnetic-induction",
      "alternating-current",
      "electromagnetic-waves",
      "ray-optics",
      "wave-optics",
      "dual-nature-of-radiation-and-matter",
      "atoms",
      "nuclei",
      "semiconductor-electronics",
    ]);
  });

  it("Chemistry", () => {
    expect(slugs("kcet-chemistry")).toEqual([
      "some-basic-concepts",
      "structure-of-atom",
      "periodicity",
      "chemical-bonding",
      "thermodynamics",
      "equilibrium",
      "redox",
      "organic-basics",
      "hydrocarbons",
      "solutions",
      "electrochemistry",
      "kinetics",
      "d-and-f-block",
      "coordination-compounds",
      "haloalkanes-haloarenes",
      "alcohols-phenols-ethers",
      "aldehydes-ketones-acids",
      "amines",
      "biomolecules",
      "solid-state",
      "surface-chemistry",
      "p-block",
      "polymers",
      "everyday-life",
    ]);
  });
});

describe("BITSAT notes follow the NCERT order (Class XI, then XII)", () => {
  it("Maths", () => {
    expect(slugs("bitsat-maths")).toEqual([
      "relations-and-functions",
      "trigonometric-identities",
      "height-and-distance",
      "complex-numbers",
      "quadratic-equations",
      "permutations-and-combinations",
      "binomial-theorem",
      "sequences-and-series",
      "straight-lines",
      "conic-sections",
      "limits-and-continuity",
      "probability",
      "matrices",
      "determinants",
      "application-of-derivatives",
      "indefinite-integration",
      "definite-integration",
      "application-of-integrals",
      "differential-equations",
      "vector-algebra",
      "three-dimensional-geometry",
    ]);
  });

  it("Physics", () => {
    expect(slugs("bitsat-physics")).toEqual([
      "work-energy-power",
      "rotational-motion",
      "gravitation",
      "fluids",
      "thermodynamics",
      "waves",
      "electrostatics",
      "current-electricity",
      "alternating-current",
      "em-waves",
      "ray-optics",
      "wave-optics",
      "dual-nature",
      "semiconductors",
    ]);
  });

  it("Chemistry", () => {
    expect(slugs("bitsat-chemistry")).toEqual([
      "structure-of-atom",
      "chemical-bonding",
      "thermodynamics",
      "equilibrium",
      "redox",
      "organic-basics",
      "states-of-matter",
      "hydrogen",
      "solutions",
      "electrochemistry",
      "d-and-f-block",
      "coordination-compounds",
      "haloalkanes-haloarenes",
      "aldehydes-ketones-acids",
      "biomolecules",
      "p-block",
    ]);
  });
});

describe("KEAM Engineering Maths notes follow the NCERT order (Class XI, then XII)", () => {
  it("Maths", () => {
    expect(slugs("keam-engineering-maths")).toEqual([
      "sets",
      "relations-and-functions",
      "trigonometric-identities",
      "trigonometric-equations",
      "complex-numbers",
      "linear-inequalities",
      "permutations-and-combinations",
      "binomial-theorem",
      "sequences-and-series",
      "straight-lines",
      "conic-sections",
      "limits-and-continuity",
      "statistics",
      "probability",
      "inverse-trigonometric-functions",
      "matrices",
      "determinants",
      "differentiation",
      "application-of-derivatives",
      "indefinite-integration",
      "definite-integration",
      "application-of-integrals",
      "differential-equations",
      "vector-algebra",
      "three-dimensional-geometry",
      "linear-programming",
    ]);
  });
});

describe("KEAM Engineering Physics notes follow the NCERT order (Class XI, then XII)", () => {
  it("Physics", () => {
    expect(slugs("keam-engineering-physics")).toEqual([
      "units-and-measurements",
      "motion-in-a-straight-line",
      "motion-in-a-plane",
      "laws-of-motion",
      "work-energy-and-power",
      "rotational-motion",
      "gravitation",
      "mechanical-properties-of-solids",
      "mechanical-properties-of-fluids",
      "thermal-properties-of-matter",
      "thermodynamics",
      "kinetic-theory",
      "oscillations",
      "waves",
      "electrostatics",
      "current-electricity",
      "moving-charges-and-magnetism",
      "magnetism-and-matter",
      "electromagnetic-induction",
      "alternating-current",
      "electromagnetic-waves",
      "ray-optics",
      "wave-optics",
      "dual-nature-of-radiation-and-matter",
      "atoms",
      "nuclei",
      "semiconductor-electronics",
    ]);
  });
});

describe("KEAM Engineering Chemistry notes follow the NCERT order (Class XI, then XII)", () => {
  it("Chemistry", () => {
    expect(slugs("keam-engineering-chemistry")).toEqual([
      "some-basic-concepts",
      "structure-of-atom",
      "periodicity",
      "chemical-bonding",
      "thermodynamics",
      "equilibrium",
      "redox",
      "organic-basics",
      "hydrocarbons",
      "solutions",
      "electrochemistry",
      "kinetics",
      "d-and-f-block",
      "coordination-compounds",
      "haloalkanes-haloarenes",
      "alcohols-phenols-ethers",
      "aldehydes-ketones-acids",
      "amines",
      "biomolecules",
    ]);
  });
});

describe("MHT-CET notes follow the Balbharati book order (Class XI, then XII)", () => {
  it("Maths", () => {
    expect(slugs("mht-cet-maths")).toEqual([
      // Class XI
      "trigonometry-ii",
      "determinants-and-matrices",
      "straight-line",
      "circle",
      "conic-sections",
      "measures-of-dispersion",
      "complex-numbers",
      "permutations-and-combinations",
      "sets-relations-and-functions",
      "limits",
      // Class XII
      "mathematical-logic",
      "trigonometric-functions",
      "pair-of-straight-lines",
      "vectors",
      "line-and-plane",
      "linear-programming",
      "differentiation",
      "applications-of-derivative",
      "indefinite-integration",
      "definite-integration",
      "applications-of-definite-integral",
      "differential-equations",
      "probability-distribution",
      "binomial-distribution",
    ]);
  });

  it("Chemistry", () => {
    expect(slugs("mht-cet-chemistry")).toEqual([
      // Class XI
      "some-basic-concepts",
      "structure-of-atom",
      "chemical-bonding",
      "redox-reactions",
      "modern-periodic-table",
      "elements-of-group-1-and-2",
      "states-of-matter",
      "surface-chemistry",
      "basic-principles-of-organic-chemistry",
      "alkanes",
      "alkenes",
      "alkynes",
      "aromatic-compounds",
      // Class XII
      "solid-state",
      "solutions",
      "ionic-equilibria",
      "chemical-thermodynamics",
      "electrochemistry",
      "chemical-kinetics",
      "elements-of-group-16-17-and-18",
      "transition-and-inner-transition-elements",
      "coordination-compounds",
      "halogen-derivatives",
      "alcohols-phenols-and-ethers",
      "aldehydes-ketones-and-carboxylic-acids",
      "amines",
      "biomolecules",
      "introduction-to-polymer-chemistry",
      "green-chemistry-and-nanochemistry",
    ]);
  });

  it("Physics", () => {
    expect(slugs("mht-cet-physics")).toEqual([
      // Class XI
      "units-and-measurement",
      "motion-in-a-plane",
      "laws-of-motion",
      "gravitation",
      "mechanical-properties-of-solids",
      "thermal-properties-of-matter",
      "sound",
      "ray-optics",
      // Class XII
      "rotational-dynamics",
      "mechanical-properties-of-fluids",
      "kinetic-theory-of-gases",
      "thermodynamics",
      "oscillations",
      "superposition-of-waves",
      "wave-optics",
      "electrostatics",
      "current-electricity",
      "magnetic-fields-due-to-electric-current",
      "magnetic-materials",
      "electromagnetic-induction",
      "ac-circuits",
      "dual-nature-of-radiation-and-matter",
      "structure-of-atoms-and-nuclei",
      "semiconductor-devices",
    ]);
  });

  it("NEET Botany, in NCERT order (Class XI then XII)", () => {
    expect(slugs("neet-botany")).toEqual([
      "living-world",
      "biological-classification",
      "plant-kingdom",
      "morphology",
      "anatomy",
      "cell-unit-of-life",
      "cell-cycle",
      "photosynthesis",
      "respiration",
      "plant-growth",
      "sexual-reproduction",
      "inheritance",
      "molecular-basis",
      "microbes",
      "organisms-populations",
      "ecosystem",
      "biodiversity",
    ]);
  });

  it("places every MHT-CET, NEET, MH HSC, CBSE Class 12 and CBSE Class 10 chapter — a new one cannot ship unplaced", () => {
    const booked = ["mht-cet-", "neet-", "mh-hsc-12-", "cbse-12-", "cbse-10-"];
    const unplaced = NOTES_CHAPTERS.filter(
      (c) => booked.some((p) => c.subjectRoute.startsWith(p)) && !BOOK_POSITION[c.subjectRoute]?.[c.chapterSlug]
    ).map((c) => `${c.subjectRoute}/${c.chapterSlug}`);
    expect(unplaced).toEqual([]);
  });

  it("has no position for a chapter that does not exist", () => {
    const stale: string[] = [];
    for (const [route, chapters] of Object.entries(BOOK_POSITION))
      for (const slug of Object.keys(chapters))
        if (!NOTES_CHAPTERS.some((c) => c.subjectRoute === route && c.chapterSlug === slug)) stale.push(`${route}/${slug}`);
    expect(stale).toEqual([]);
  });

  it("gives no two chapters of a subject the same position", () => {
    for (const [route, chapters] of Object.entries(BOOK_POSITION)) {
      const keys = Object.values(chapters).map((p) => `${p.cls}.${p.chapterNo}.${p.within ?? 0}`);
      expect(new Set(keys).size, route).toBe(keys.length);
    }
  });

  it("sends Differentiation on to Applications of Derivative", () => {
    const diff = NOTES_CHAPTERS.find((c) => c.subjectRoute === "mht-cet-maths" && c.chapterSlug === "differentiation")!;
    const order = diff.chapter.subtopicOrder;
    expect(topicNav(diff, order[order.length - 1]).next!.href).toBe("/notes/mht-cet-maths/applications-of-derivative");
  });
});

describe("subjects without a book order", () => {
  it("keep the registry order", () => {
    expect(slugs("nda-maths")).toEqual(
      NOTES_CHAPTERS.filter((c) => c.subjectRoute === "nda-maths").map((c) => c.chapterSlug)
    );
  });
});
