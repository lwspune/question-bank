import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_WO_HUYGENS_NOTE: SubtopicNote = {
  subtopicName: "Huygens Principle",
  title: "Wavefronts and Huygens Principle",
  oneLineDefinition:
    "A wavefront is the locus of points vibrating in the same phase, with rays at right angles to it; a point source gives spherical wavefronts (intensity ∝ 1/r²), a line source cylindrical and a distant source plane ones, and by Huygens' principle every point on a wavefront sends out secondary wavelets.",
  whyItMatters:
    "3 questions: one from 2022 and two from 2026. Bihar asked the definition of a wavefront (2022 short answer), the shape of the wavefront from a point source (2026) and the source for which intensity falls as 1/r² (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpwo-wavefront",
      name: "Wavefronts and their shapes",
      intuition:
        "Drop a stone in a pond and the crests spread as rings. Every point on one ring is doing the same thing at the same moment; that ring is a wavefront. In three dimensions light from a point spreads as a growing sphere.",
      definition:
        "- **Wavefront:** the locus of all points vibrating in the same phase at a given instant. A **ray** is perpendicular to the wavefront.\n" +
        "- **Point source:** spherical wavefront; energy spreads over \\(4\\pi r^2\\), so \\(I \\propto \\dfrac{1}{r^2}\\).\n" +
        "- **Line source:** cylindrical wavefront, \\(I \\propto \\dfrac{1}{r}\\).\n" +
        "- **Very distant source:** plane wavefront, intensity does not fall.\n" +
        "- **Huygens' principle:** every point on a wavefront is a source of **secondary wavelets** moving at the wave speed; their forward envelope a time t later is the new wavefront.",
      formula: { label: "Intensity from a point source", latex: "I = \\frac{P}{4\\pi r^2} \\propto \\frac{1}{r^2}" },
      authoredExample: {
        prompt: "A small lamp gives intensity 12 units at 1 m. What is the intensity at 2 m and at 3 m?",
        steps: [
          "\\(I \\propto 1/r^2\\): at 2 m, \\(12/4 = 3\\) units.",
          "At 3 m, \\(12/9 \\approx 1.33\\) units.",
        ],
        answer: "3 units; about 1.33 units",
      },
      selfCheckExample: {
        prompt: "What is the shape of the wavefront of sunlight reaching the earth?",
        steps: ["The sun is so far away that a small part of its spherical wavefront is effectively flat."],
        answer: "Plane",
      },
      practiceSet: [
        { prompt: "What is the angle between a ray and its wavefront?", answer: "90°" },
        { prompt: "What is the shape of the wavefront from a line source?", answer: "Cylindrical" },
      ],
      pyqExampleId: "e73cf06e-216d-4dd8-b02f-c193a063694a",
      traps: [
        {
          title: "Circular wavefront for a point source",
          body: "In space light spreads in all three directions: the wavefront is SPHERICAL. Circles belong to a drawing or a pond surface.",
        },
        {
          title: "Inverse square for every source",
          body: "Only a POINT source gives I ∝ 1/r². A line source gives 1/r, and a plane wave does not weaken with distance.",
        },
      ],
    },
  ],
};
