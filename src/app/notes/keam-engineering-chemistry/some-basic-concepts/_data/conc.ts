import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_PC_CONC_NOTE: SubtopicNote = {
  subtopicName: "Concentration of Solutions",
  title: "Concentration of Solutions",
  oneLineDefinition:
    "Molarity, normality, mass percentage, and preparing a solution from a solid or a liquid.",
  whyItMatters:
    "11 questions: 1 from KEAM Pharmacy and 10 from KEAM Engineering (all EASY). This is the most asked part of the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecpc-molarity",
      name: "Molarity",
      intuition:
        "Molarity tells how many moles of solute are in one litre of solution. Two of the three values, mass, volume and molarity, give the third.",
      definition:
        "- \\(M=\\dfrac{\\text{moles of solute}}{\\text{volume of solution in L}}\\).\n" +
        "- With mass \\(w\\) in grams and \\(V\\) in mL: \\(M=\\dfrac{w\\times1000}{M_s\\times V}\\), where \\(M_s\\) is the molar mass.\n" +
        "- Mass needed: \\(w=M\\times V(L)\\times M_s\\).\n" +
        "- 250 mL is \\(\\dfrac14\\) L, so moles are a quarter of the molarity.",
      formula: {
        label: "Molarity",
        latex: "M=\\dfrac{w\\times1000}{M_s\\times V_{mL}}",
      },
      authoredExample: {
        prompt: "What mass of glucose (180 g/mol) is needed for 200 mL of 0.3 M solution?",
        steps: [
          "Moles \\(=0.3\\times0.2=0.06\\).",
          "\\(0.06\\times180\\).",
        ],
        answer: "10.8 g",
      },
      selfCheckExample: {
        prompt: "11.7 g of \\(\\mathrm{NaCl}\\) (58.5 g/mol) is dissolved to make 400 mL of solution. Find the molarity.",
        steps: [
          "0.2 mol in 0.4 L.",
        ],
        answer: "0.5 M",
      },
      practiceSet: [
        { prompt: "Moles in 500 mL of 0.2 M solution?", answer: "0.1" },
        { prompt: "4 g of NaOH in 1 L: molarity?", answer: "0.1 M" },
        { prompt: "0.05 mol in 250 mL: molarity?", answer: "0.2 M" },
        { prompt: "Does molarity change with temperature?", answer: "yes, because volume changes" },
      ],
      pyqExampleId: "de908c2d-72a4-4f1d-8e6e-77e1a159c3a3",
      traps: [
        {
          title: "mL not changed to L",
          body: "Dividing by 250 in place of 0.25 makes the answer 1000 times too small.",
        },
        {
          title: "Moles given as the answer",
          body: "After \\(\\dfrac wM\\) you have moles. For a volume other than 1 L one more step is needed, and the number of moles is often printed.",
        },
        {
          title: "Volume of water or of solution",
          body: "Molarity needs the volume of the solution. KEAM stems that say \"dissolved in 250 mL of water\" take this as the volume of the solution.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecpc-other",
      name: "Mass percentage, normality and volume from density",
      intuition:
        "A liquid is measured by volume, so you find its mass first and then use the density. Normality counts equivalents in place of moles.",
      definition:
        "- Mass percentage \\(=\\dfrac{\\text{mass of solute}}{\\text{mass of solution}}\\times100\\).\n" +
        "- Density \\(1\\text{ kg/L}=1\\text{ g/mL}\\).\n" +
        "- Volume of a pure liquid \\(=\\dfrac{\\text{mass}}{\\text{density}}\\).\n" +
        "- Equivalent mass of an acid \\(=\\dfrac{\\text{molar mass}}{\\text{basicity}}\\). Oxalic acid has basicity 2.\n" +
        "- \\(N=M\\times\\) basicity (or acidity).\n" +
        "- Dilution: \\(M_1V_1=M_2V_2\\).",
      formula: {
        label: "Volume of a liquid solute",
        latex: "V=\\dfrac{M\\,V_{L}\\,M_s}{d}",
      },
      authoredExample: {
        prompt: "A liquid has molar mass 46 g/mol and density 0.92 g/mL. What volume makes 1 L of 0.5 M solution?",
        steps: [
          "Mass \\(=0.5\\times46=23\\) g.",
          "\\(\\dfrac{23}{0.92}\\).",
        ],
        answer: "25 mL",
      },
      selfCheckExample: {
        prompt: "What mass of sulphuric acid (98 g/mol) is in 100 mL of 0.1 N solution?",
        steps: [
          "Equivalent mass 49. Equivalents \\(=0.1\\times0.1=0.01\\).",
        ],
        answer: "0.49 g",
      },
      practiceSet: [
        { prompt: "5 g of salt in 45 g of water: mass percentage?", answer: "10%" },
        { prompt: "Equivalent mass of oxalic acid dihydrate (126)?", answer: "63" },
        { prompt: "0.2 M sulphuric acid: normality?", answer: "0.4 N" },
        { prompt: "100 mL of 1 M diluted to 500 mL: molarity?", answer: "0.2 M" },
      ],
      pyqExampleId: "f33f9845-2974-472c-bd35-d13bd4540e65",
      traps: [
        {
          title: "Solvent in place of solution",
          body: "Divide by the mass of the solution, which is solute plus solvent.",
        },
        {
          title: "Basicity forgotten",
          body: "For oxalic acid the equivalent mass is half the molar mass. The hydrated crystal, 126 g/mol, is what you weigh.",
        },
        {
          title: "mg and g",
          body: "0.063 g is 63 mg. KEAM prints 0.063 mg beside 63 mg.",
        },
      ],
    },
  ],
};
