import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_NU_SIZE_NOTE: SubtopicNote = {
  subtopicName: "Size of the Nucleus",
  title: "Size and Density of the Nucleus",
  oneLineDefinition:
    "The radius of a nucleus is R = R₀A^(1/3) with R₀ ≈ 1.2 fm, so its volume grows in step with its mass and nuclear density, about 2.3 × 10¹⁷ kg/m³, is the same for every nucleus.",
  whyItMatters:
    "1 question, a 2026 MCQ: nuclear density does not depend on the mass number. The board treats it as a quick mark that follows from one formula.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpnu-size",
      name: "Nuclear radius and density",
      intuition:
        "Nucleons pack together like marbles in a bag: add more and the bag simply grows to hold them, with the same tightness. So a big nucleus and a small one are equally dense, and enormously dense compared with ordinary matter.",
      definition:
        "- **Radius:** \\(R = R_0A^{1/3}\\), \\(R_0 \\approx 1.2\\) fm (1 fm = \\(10^{-15}\\) m).\n" +
        "- **Volume** \\(\\dfrac{4}{3}\\pi R^3 = \\dfrac{4}{3}\\pi R_0^3 A\\), proportional to A.\n" +
        "- **Density** \\(= \\dfrac{A m}{\\frac{4}{3}\\pi R_0^3 A} = \\dfrac{3m}{4\\pi R_0^3}\\), independent of A: about \\(2.3 \\times 10^{17}\\) kg/m³.",
      formula: { label: "Nuclear radius", latex: "R = R_0 A^{1/3}" },
      authoredExample: {
        prompt: "The radius of an aluminium-27 nucleus is about 3.6 fm. Estimate the radius of a nucleus of mass number 216.",
        steps: [
          "\\(\\dfrac{R_2}{R_1} = \\left(\\dfrac{216}{27}\\right)^{1/3} = 8^{1/3} = 2\\).",
          "\\(R_2 = 2 \\times 3.6 = 7.2\\) fm.",
        ],
        answer: "About 7.2 fm",
      },
      selfCheckExample: {
        prompt: "Find the ratio of the nuclear densities of \\({}^{64}\\text{Cu}\\) and \\({}^{1}\\text{H}\\).",
        steps: ["Nuclear density does not depend on A, so the ratio is 1."],
        answer: "1 : 1",
      },
      practiceSet: [
        { prompt: "How does nuclear radius depend on mass number?", answer: "R ∝ A^(1/3)" },
        { prompt: "Does nuclear density depend on mass number?", answer: "No" },
      ],
      pyqExampleId: "a75a2f5a-6355-45ef-b6fa-84f92a476fd7",
      traps: [
        {
          title: "Radius proportional to A",
          body: "Volume is proportional to A, so the radius goes as the CUBE ROOT of A.",
        },
        {
          title: "Heavier nuclei are denser",
          body: "Mass and volume both grow as A, so the density stays the same for all nuclei.",
        },
      ],
    },
  ],
};
