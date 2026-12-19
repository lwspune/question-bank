import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EP_EQUIPOTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Equipotential Surfaces",
  title: "Equipotential Surfaces",
  oneLineDefinition:
    "An equipotential surface has the same potential at every point, so no work is done moving a charge on it and the field cuts it at right angles; the field is the negative potential gradient, E = −dV/dr.",
  whyItMatters:
    "2 questions, one from 2024 and one from 2026, both MCQs on E = −dV/dr: the relation itself (2024), and what the potential does where the field is zero (2026: it stays constant).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpep-gradient",
      name: "Field as the negative potential gradient",
      intuition:
        "Think of potential as height on a hill. The field is like the slope: it points the way the potential falls fastest, and it is steep where the potential changes quickly with distance. Where the ground is flat, there is no slope, so no field.",
      definition:
        "- **Equipotential surface:** a surface on which the potential is the same at every point.\n" +
        "- No work is done in moving a charge along an equipotential surface, since \\(W = q\\,\\Delta V = 0\\).\n" +
        "- The field is always **perpendicular** to an equipotential surface; two equipotentials never cross.\n" +
        "- For a point charge the equipotentials are concentric spheres; for a uniform field, planes at right angles to it.\n" +
        "- **Relation:** \\(E = -\\dfrac{dV}{dr}\\). The minus sign says E points towards falling potential.\n" +
        "- If E = 0 in a region, dV/dr = 0: the potential is **constant** there (as inside a charged conductor).\n" +
        "- In a uniform field: \\(E = \\dfrac{V}{d}\\), so a field is also measured in V m⁻¹.",
      formula: {
        label: "Field and potential",
        latex: "E = -\\frac{dV}{dr}, \\qquad E = \\frac{V}{d}\\ \\text{(uniform field)}",
      },
      authoredExample: {
        prompt: "Two parallel plates 4 mm apart are kept at a potential difference of 200 V. Find the field between them.",
        steps: [
          "The field between parallel plates is uniform, so \\(E = \\dfrac{V}{d}\\).",
          "\\(E = \\dfrac{200}{4 \\times 10^{-3}} = 5 \\times 10^4\\) V m⁻¹, from the higher to the lower plate.",
        ],
        answer: "5 × 10⁴ V/m",
      },
      selfCheckExample: {
        prompt: "The potential in a region is \\(V = 6x\\) volt, x in metre. Find the field.",
        steps: ["\\(E = -\\dfrac{dV}{dx} = -6\\) V/m, that is 6 V/m along the negative x direction."],
        answer: "6 V/m towards −x",
      },
      practiceSet: [
        { prompt: "How much work is done in moving a charge of 3 C along an equipotential surface?", answer: "Zero" },
        { prompt: "What shape are the equipotential surfaces of a point charge?", answer: "Concentric spheres centred on the charge" },
        { prompt: "Why can two equipotential surfaces never intersect?", answer: "At the crossing point the potential would have two values" },
      ],
      pyqExampleId: "6030a545-6a25-49d7-a4ac-57d5db238f07",
      traps: [
        {
          title: "Losing the minus sign",
          body: "E = −dV/dr, not +dV/dr. The field points the way the potential DECREASES; the options without the minus sign are wrong.",
        },
        {
          title: "Zero field taken as zero potential",
          body: "Where E = 0 the potential does not change with distance: it is constant, which need not be zero.",
        },
      ],
    },
  ],
};
