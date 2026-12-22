import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EP_SYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Potential Energy of a System of Charges",
  title: "Potential Energy of a System of Point Charges",
  oneLineDefinition:
    "The potential energy of a group of point charges is the work done in bringing them from infinity to their places; for three charges it is the sum of one term q_i q_j/(4πε₀r_ij) for each pair.",
  whyItMatters:
    "1 question, from 2023: find the expression for the electric potential energy of a system of three point charges, a written derivation. The marks go to bringing the charges in one by one and writing the work for each step.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpep-assembly-work",
      name: "Potential energy of two and of three point charges",
      intuition:
        "Build the group one charge at a time. The first charge comes in free, since nothing is there yet. Each later charge has to be pushed in against every charge already placed. Add up all that pushing and you have the energy stored in the arrangement, one share for every pair.",
      definition:
        "**Derivation for three charges** \\(q_1, q_2, q_3\\) at distances \\(r_{12}, r_{13}, r_{23}\\) from one another (one step a line):\n" +
        "- Bring \\(q_1\\) from infinity to its place. There is no field yet, so \\(W_1 = 0\\).\n" +
        "- Bring \\(q_2\\). It moves in the potential of \\(q_1\\), so \\(W_2 = q_2 \\times \\dfrac{q_1}{4\\pi\\varepsilon_0 r_{12}} = \\dfrac{q_1q_2}{4\\pi\\varepsilon_0 r_{12}}\\).\n" +
        "- Bring \\(q_3\\). It moves in the potential of both: \\(W_3 = \\dfrac{1}{4\\pi\\varepsilon_0}\\left(\\dfrac{q_1q_3}{r_{13}} + \\dfrac{q_2q_3}{r_{23}}\\right)\\).\n" +
        "- The total work is stored as potential energy: \\(U = W_1 + W_2 + W_3 = \\dfrac{1}{4\\pi\\varepsilon_0}\\left(\\dfrac{q_1q_2}{r_{12}} + \\dfrac{q_1q_3}{r_{13}} + \\dfrac{q_2q_3}{r_{23}}\\right)\\).\n" +
        "- The electrostatic force is conservative, so U does not depend on the order in which the charges are brought or on the paths taken.\n" +
        "- **Sign:** like charges give a positive term (work was put in to push them together); unlike charges give a negative term (the system is bound). Each pair is counted once.",
      formula: {
        label: "Potential energy of three point charges",
        latex: "U = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q_1q_2}{r_{12}} + \\frac{q_1q_3}{r_{13}} + \\frac{q_2q_3}{r_{23}}\\right)",
        symbols: [
          { symbol: "\\(r_{12}\\)", meaning: "distance between the first and second charges" },
          { symbol: "\\(q_1, q_2, q_3\\)", meaning: "the charges, each with its sign" },
        ],
      },
      authoredExample: {
        prompt: "Charges of \\(+1\\ \\mu\\)C, \\(+2\\ \\mu\\)C and \\(+3\\ \\mu\\)C sit at the corners of an equilateral triangle of side 0.5 m. Find the potential energy of the system.",
        steps: [
          "Given: \\(q_1 = 1 \\times 10^{-6}\\) C, \\(q_2 = 2 \\times 10^{-6}\\) C, \\(q_3 = 3 \\times 10^{-6}\\) C, each distance 0.5 m.",
          "Formula: \\(U = \\dfrac{1}{4\\pi\\varepsilon_0}\\left(\\dfrac{q_1q_2}{r_{12}} + \\dfrac{q_1q_3}{r_{13}} + \\dfrac{q_2q_3}{r_{23}}\\right)\\).",
          "The products: \\(q_1q_2 + q_1q_3 + q_2q_3 = (2 + 3 + 6) \\times 10^{-12} = 11 \\times 10^{-12}\\) C².",
          "Substitution: \\(U = \\dfrac{9 \\times 10^9 \\times 11 \\times 10^{-12}}{0.5} = \\dfrac{0.099}{0.5} = 0.198\\) J.",
        ],
        answer: "0.198 J",
      },
      selfCheckExample: {
        prompt: "Find the potential energy of a charge of \\(+4\\ \\mu\\)C and a charge of \\(-5\\ \\mu\\)C kept 0.2 m apart.",
        steps: ["\\(U = \\dfrac{9 \\times 10^9 \\times (4 \\times 10^{-6}) \\times (-5 \\times 10^{-6})}{0.2} = \\dfrac{-0.18}{0.2} = -0.9\\) J. Negative: the pair attracts and is bound."],
        answer: "−0.9 J",
      },
      practiceSet: [
        { prompt: "How many pair terms does the potential energy of a system of four point charges have?", answer: "Six (one for each pair)" },
        { prompt: "Two protons are \\(1 \\times 10^{-10}\\) m apart. Find their potential energy, taking e = \\(1.6 \\times 10^{-19}\\) C.", answer: "\\(\\dfrac{9 \\times 10^9 \\times (1.6 \\times 10^{-19})^2}{10^{-10}} = 2.304 \\times 10^{-18}\\) J" },
        { prompt: "Does the potential energy of a group of charges depend on the order in which they were brought in?", answer: "No. The electrostatic force is conservative, so only the final positions matter." },
      ],
      pyqExampleId: "07d3e3f9-e713-42f9-b027-e4b42e9b0594",
      traps: [
        {
          title: "A pair counted twice or missed",
          body: "Three charges have exactly three pairs: 12, 13 and 23. Writing \\(q_2q_1\\) as well as \\(q_1q_2\\) doubles a term; forgetting \\(q_1q_3\\) when \\(q_3\\) is brought in is the commoner slip.",
        },
        {
          title: "First step left out",
          body: "Say that bringing the first charge needs no work because no field exists yet. The derivation is marked step by step, and this step is one of them.",
        },
        {
          title: "Potential written for potential energy",
          body: "Potential \\(V = \\dfrac{q}{4\\pi\\varepsilon_0 r}\\) is in volt; potential energy \\(U = \\dfrac{q_1q_2}{4\\pi\\varepsilon_0 r}\\) is in joule and needs a product of two charges.",
        },
      ],
    },
  ],
};
