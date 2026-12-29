import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_UM_DIMENSIONS_NOTE: SubtopicNote = {
  subtopicName: "Dimensions and Their Use",
  title: "Dimensions and Their Use",
  oneLineDefinition:
    "Writing a quantity in powers of mass, length, time and current, and checking or finding formulas with it.",
  whyItMatters:
    "3 questions, 1 from 2025 and 1 from 2026. Always start from a formula that contains the quantity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpum-formulas",
      name: "Dimensional formulas and analysis",
      intuition:
        "Every mechanical quantity is built from mass, length and time. If two sides of an equation do not have the same powers, the equation cannot be right. You can only add things of the same kind.",
      definition:
        "- Force \\([MLT^{-2}]\\), energy and torque \\([ML^2T^{-2}]\\), power \\([ML^2T^{-3}]\\).\n" +
        "- \\(G\\): \\([M^{-1}L^3T^{-2}]\\). \\(h\\) and angular momentum: \\([ML^2T^{-1}]\\).\n" +
        "- Charge \\([AT]\\), potential \\([ML^2T^{-3}A^{-1}]\\).\n" +
        "- Activity and frequency: \\([T^{-1}]\\).\n" +
        "- The method finds only products of powers. It cannot find numbers such as \\(6\\pi\\), sums, or functions such as \\(\\sin\\) and \\(e^x\\).",
      formula: {
        label: "Dimensions of h",
        latex: "[h]=\\dfrac{[E]}{[\\nu]}=[ML^2T^{-1}]",
      },
      authoredExample: {
        prompt: "Find the dimensions of electrical resistance.",
        steps: [
          "\\(R=\\dfrac VI\\).",
          "\\(\\dfrac{[ML^2T^{-3}A^{-1}]}{[A]}\\).",
        ],
        answer: "\\([ML^2T^{-3}A^{-2}]\\)",
      },
      selfCheckExample: {
        prompt: "The speed of waves on a string depends on the tension \\(F\\) and the mass per length \\(\\mu\\). Find the form of the law.",
        steps: [
          "\\(\\dfrac F\\mu\\) has \\(\\dfrac{[MLT^{-2}]}{[ML^{-1}]}=[L^2T^{-2}]\\).",
          "This is a speed squared.",
        ],
        answer: "\\(v=k\\sqrt{\\dfrac F\\mu}\\)",
      },
      practiceSet: [
        { prompt: "Dimensions of pressure?", answer: "\\([ML^{-1}T^{-2}]\\)" },
        { prompt: "Dimensions of strain?", answer: "None" },
        { prompt: "Dimensions of \\(\\dfrac12\\rho v^2\\)?", answer: "\\([ML^{-1}T^{-2}]\\)" },
        { prompt: "\\(x=at^2\\) in metres. Unit of \\(a\\)?", answer: "\\(m\\,s^{-2}\\)" },
      ],
      pyqExampleId: "f63a0c73-560d-4a35-bc94-fe1475fcdf7e",
      traps: [
        {
          title: "Settle one pair first",
          body: "In the matching question capacitance is the only quantity with current in it. Its pair is (i), and only one option has c with i.",
        },
        {
          title: "Torque and energy",
          body: "Both are \\([ML^2T^{-2}]\\). The same dimensions do not mean the same quantity.",
        },
        {
          title: "Checking is not deducing",
          body: "\\(s=ut+\\dfrac12at^2\\) passes the check of dimensions. But the method could never have found a sum of two terms or the number \\(\\dfrac12\\). In 2025 everybody got the mark for this question.",
        },
        {
          title: "Decays have no dimension",
          body: "Activity is a count divided by time. A count has no dimension, so only \\(T^{-1}\\) is left.",
        },
      ],
    },
  ],
};
