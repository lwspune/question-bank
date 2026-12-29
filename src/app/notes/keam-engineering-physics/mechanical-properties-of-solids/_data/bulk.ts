import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_SO_BULK_NOTE: SubtopicNote = {
  subtopicName: "Bulk Modulus and Stored Energy",
  title: "Bulk Modulus and Stored Energy",
  oneLineDefinition:
    "Compression from all sides, and the elastic energy in each unit of volume.",
  whyItMatters:
    "3 questions: 1 from KEAM Pharmacy and 2 from KEAM Engineering (both from 2024). Both are direct uses of one formula.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepso-bulk",
      name: "Bulk modulus",
      intuition:
        "When pressure acts from all sides, the volume becomes smaller. A large bulk modulus means that this change is small.",
      definition:
        "- \\(B=-\\dfrac{\\Delta P}{\\Delta V/V}\\). The minus sign keeps \\(B\\) positive.\n" +
        "- Pressure needed: \\(\\Delta P=B\\dfrac{\\Delta V}{V}\\).\n" +
        "- Compressibility \\(=\\dfrac1B\\).\n" +
        "- Solids have the largest \\(B\\), then liquids. Gases have the smallest.",
      formula: {
        label: "Bulk modulus",
        latex: "B=\\dfrac{\\Delta P}{\\Delta V/V}",
      },
      authoredExample: {
        prompt: "Find the pressure that reduces the volume of water by \\(0.2\\%\\) if \\(B=2.2\\times10^9\\) Pa.",
        steps: [
          "\\(2.2\\times10^9\\times2\\times10^{-3}\\).",
        ],
        answer: "\\(4.4\\times10^6\\) Pa",
      },
      selfCheckExample: {
        prompt: "A pressure of \\(10^7\\) Pa reduces a volume by \\(0.05\\%\\). Find \\(B\\).",
        steps: [
          "\\(\\dfrac{10^7}{5\\times10^{-4}}\\).",
        ],
        answer: "\\(2\\times10^{10}\\) Pa",
      },
      practiceSet: [
        { prompt: "Unit of compressibility?", answer: "\\(N^{-1}m^2\\)" },
        { prompt: "Larger B: more or less compressible?", answer: "less" },
        { prompt: "Pressure doubled: fractional change of volume?", answer: "doubled" },
        { prompt: "\\(2\\%\\) as a number?", answer: "0.02" },
      ],
      pyqExampleId: "04a5dd92-259e-4576-8dd4-9c2983c4608c",
      traps: [
        {
          title: "Percentage again",
          body: "Divide the percentage by 100 before multiplying. The powers of ten in the options will not save you, since they are all the same.",
        },
        {
          title: "Fractional, not actual",
          body: "Use \\(\\dfrac{\\Delta V}{V}\\) and not \\(\\Delta V\\). The size of the sample is not needed.",
        },
        {
          title: "Sign",
          body: "A compression is a negative change, and the minus sign in the definition removes it. The stress asked for is a positive number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepso-energy",
      name: "Elastic energy per unit volume",
      intuition:
        "The stretching force grows from zero to its final value. So the work is half of the final force multiplied by the stretch.",
      definition:
        "- Energy per unit volume \\(=\\dfrac12\\times\\text{stress}\\times\\text{strain}\\).\n" +
        "- It can be written with stress alone or with strain alone: replace one of them by using \\(Y\\). With strain \\(\\epsilon\\) it is \\(\\dfrac12Y\\epsilon^2\\).\n" +
        "- Total energy \\(=\\dfrac12F\\,\\Delta L\\).",
      formula: {
        label: "Energy density",
        latex: "u=\\dfrac12\\times\\text{stress}\\times\\text{strain}",
      },
      authoredExample: {
        prompt: "A wire is stretched by 2 mm by a force of 300 N. Find the energy stored.",
        steps: [
          "\\(\\dfrac12\\times300\\times2\\times10^{-3}\\).",
        ],
        answer: "0.3 J",
      },
      selfCheckExample: {
        prompt: "Find the energy per unit volume for a strain of \\(10^{-3}\\) and \\(Y=2\\times10^{11}\\) Pa.",
        steps: [
          "\\(\\dfrac12\\times2\\times10^{11}\\times10^{-6}\\).",
        ],
        answer: "\\(10^5\\text{ J m}^{-3}\\)",
      },
      practiceSet: [
        { prompt: "Strain doubled: energy density?", answer: "4 times" },
        { prompt: "Unit of energy density?", answer: "\\(J\\,m^{-3}\\)" },
        { prompt: "F = 100 N, stretch 1 cm: energy?", answer: "0.5 J" },
        { prompt: "Same as the unit of which other quantity?", answer: "pressure" },
      ],
      pyqExampleId: "1284992f-a46a-4ab5-879e-551223a990a1",
      traps: [
        {
          title: "The half",
          body: "\\(\\text{stress}\\times\\text{strain}\\) without the half is twice the energy density.",
        },
        {
          title: "Check the dimensions",
          body: "Energy density has the same dimensions as stress. An expression that is only a ratio of stress and \\(Y\\) is a pure number, so it cannot be right.",
        },
        {
          title: "Density or total",
          body: "Per unit volume needs no size of the wire. For the total energy multiply by the volume.",
        },
      ],
    },
  ],
};
