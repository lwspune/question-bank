import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_SE_TRANSISTOR_NOTE: SubtopicNote = {
  subtopicName: "Junction Transistor",
  title: "The Junction Transistor",
  oneLineDefinition:
    "A transistor has a heavily doped emitter, a thin lightly doped base and a collector; with the emitter-base junction forward biased and the collector-base junction reverse biased, I_E = I_B + I_C, and its current gains α = I_C/I_E and β = I_C/I_B obey β = α/(1 − α), which lets it amplify.",
  whyItMatters:
    "4 questions: two from 2024 and two from 2026. 2024 set a long answer on the working of p-n-p and n-p-n transistors; 2026 asked α and β with their relation. The MCQs ask which region is least doped (2026, the base) and what an amplifier does (2024). The present NCERT book has dropped the transistor, but Bihar still asks it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpse-transistor",
      name: "Structure and working of n-p-n and p-n-p transistors",
      intuition:
        "The emitter floods the base with carriers. The base is so thin and so lightly doped that almost none of them get lost there; nearly all sweep on into the collector. So a small base current controls a much larger collector current.",
      definition:
        "- **Regions:** emitter (heavily doped, supplies carriers), base (very **thin, lightly doped**), collector (moderately doped, largest, collects carriers).\n" +
        "- **Biasing for action:** emitter-base junction **forward** biased; collector-base junction **reverse** biased.\n" +
        "- **n-p-n:** electrons from the emitter enter the base; only about 2 to 5% recombine there (base current \\(I_B\\)); the rest reach the collector (\\(I_C\\)).\n" +
        "- **p-n-p:** the same with holes as the carriers and all polarities reversed.\n" +
        "- In both: \\(I_E = I_B + I_C\\).\n" +
        "- **Amplifier:** a device whose output signal (voltage or current) is larger than its input; a transistor in common-emitter connection is one.",
      formula: { label: "Transistor currents", latex: "I_E = I_B + I_C" },
      authoredExample: {
        prompt: "In a transistor the emitter current is 10 mA and 2% of the carriers recombine in the base. Find I_B and I_C.",
        steps: [
          "\\(I_B = 0.02 \\times 10 = 0.2\\) mA.",
          "\\(I_C = I_E - I_B = 9.8\\) mA.",
        ],
        answer: "I_B = 0.2 mA; I_C = 9.8 mA",
      },
      selfCheckExample: {
        prompt: "Which junction of a working transistor is reverse biased?",
        steps: ["The collector-base junction."],
        answer: "Collector-base",
      },
      practiceSet: [
        { prompt: "Which region of a transistor is most heavily doped?", answer: "The emitter" },
        { prompt: "Why is the base made thin and lightly doped?", answer: "So that few carriers recombine there and most reach the collector" },
      ],
      pyqExampleId: "63f3e121-324f-49f9-afd2-1adbf9d819f0",
      traps: [
        {
          title: "Collector least doped",
          body: "The BASE is the least doped (and thinnest) region. The emitter is the most heavily doped.",
        },
        {
          title: "Both junctions forward biased",
          body: "For amplifying action the emitter-base junction is forward biased and the collector-base junction REVERSE biased.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpse-alpha-beta",
      name: "Current gains α and β",
      intuition:
        "α says what share of the emitter's current makes it to the collector, a little under one. β says how many times bigger the collector current is than the small base current that controls it, often around a hundred.",
      definition:
        "- **α** (common-base current gain): \\(\\alpha = \\dfrac{I_C}{I_E}\\), slightly less than 1 (about 0.95 to 0.99).\n" +
        "- **β** (common-emitter current gain): \\(\\beta = \\dfrac{I_C}{I_B}\\), typically 20 to 200.\n" +
        "- **Relation:** divide \\(I_E = I_B + I_C\\) by \\(I_C\\): \\(\\dfrac{1}{\\alpha} = \\dfrac{1}{\\beta} + 1\\), so \\(\\beta = \\dfrac{\\alpha}{1 - \\alpha}\\) and \\(\\alpha = \\dfrac{\\beta}{1 + \\beta}\\).",
      formula: { label: "Relation between α and β", latex: "\\beta = \\frac{\\alpha}{1 - \\alpha}, \\qquad \\alpha = \\frac{\\beta}{1 + \\beta}" },
      authoredExample: {
        prompt: "A transistor has α = 0.98. Find β, and the collector current when the base current is 50 μA.",
        steps: [
          "\\(\\beta = \\dfrac{0.98}{0.02} = 49\\).",
          "\\(I_C = \\beta I_B = 49 \\times 50 = 2450\\) μA ≈ 2.45 mA.",
        ],
        answer: "β = 49; about 2.45 mA",
      },
      selfCheckExample: {
        prompt: "A transistor has β = 99. Find α.",
        steps: ["\\(\\alpha = \\dfrac{99}{100} = 0.99\\)."],
        answer: "0.99",
      },
      practiceSet: [
        { prompt: "Is α greater or less than 1?", answer: "Slightly less than 1" },
        { prompt: "Define β of a transistor.", answer: "The ratio of collector current to base current, I_C/I_B" },
      ],
      pyqExampleId: "f49e0953-0f39-403f-b158-42818b69e18a",
      traps: [
        {
          title: "α greater than 1",
          body: "I_C is always a little less than I_E, so α is just under 1. It is β that is large.",
        },
        {
          title: "β = α/(1 + α)",
          body: "β = α/(1 − α). The plus sign belongs to the reverse relation, α = β/(1 + β).",
        },
      ],
    },
  ],
};
