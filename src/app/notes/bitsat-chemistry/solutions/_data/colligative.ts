import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_SN_COLLIGATIVE_NOTE: SubtopicNote = {
  subtopicName: "Vapour Pressure, Boiling Point and Osmosis",
  title: "Vapour Pressure, Boiling Point and Osmosis",
  oneLineDefinition:
    "Use the van't Hoff factor to compare and calculate colligative properties.",
  whyItMatters:
    "5 questions, 3 of them EASY. All need the number of particles in solution.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcsn-factor",
      name: "van't Hoff factor and freezing point",
      intuition:
        "A colligative property counts particles. Splitting into ions raises the count and joining in pairs lowers it.",
      definition:
        "- \\(i=\\dfrac{\\text{particles after}}{\\text{particles before}}\\).\n" +
        "- **Dissociation** into \\(N\\) ions with degree \\(\\alpha\\): \\(i=1+(N-1)\\alpha\\).\n" +
        "- **Association** of \\(N\\) molecules with degree \\(\\alpha\\): \\(i=1-\\alpha+\\dfrac{\\alpha}{N}\\).\n" +
        "- \\(\\Delta T_f=iK_fm\\).\n" +
        "- At equal molality and solvent, \\(\\Delta T_f\\) is proportional to \\(i\\).",
      formula: {
        label: "Freezing point depression",
        latex: "\\Delta T_f=iK_fm",
      },
      authoredExample: {
        prompt: "Find \\(i\\) for an acid that dimerises 60% in benzene.",
        steps: [
          "\\(i=1-0.6+\\dfrac{0.6}{2}\\).",
        ],
        answer: "0.7",
      },
      selfCheckExample: {
        prompt: "Find the freezing point depression of 0.2 m \\(\\mathrm{KCl}\\) in water, fully ionised (\\(K_f=1.86\\)).",
        steps: [
          "\\(i=2\\), so \\(\\Delta T_f=2\\times1.86\\times0.2\\).",
        ],
        answer: "0.744 K",
      },
      practiceSet: [
        { prompt: "\\(i\\) for complete dissociation of \\(\\mathrm{Al_2(SO_4)_3}\\)?", answer: "5" },
        { prompt: "\\(i\\) for glucose?", answer: "1" },
        { prompt: "\\(i\\) for complete dimerisation?", answer: "0.5" },
        { prompt: "\\(i\\) for 20% dissociation of a 1:1 electrolyte?", answer: "1.2" },
      ],
      pyqExampleId: "6ec472bc-2e62-4c18-9dcd-cfc609010892",
      traps: [
        {
          title: "Partial dissociation",
          body: "A weak electrolyte has \\(i\\) between 1 and the number of ions. Do not take it as fully split.",
        },
        {
          title: "Association upward",
          body: "Joining molecules makes fewer particles, so \\(i\\) is below 1.",
        },
        {
          title: "Ratio order",
          body: "Write the ratio in the order asked, first solution first.",
        },
        {
          title: "One plus alpha for all",
          body: "The form \\(1+\\alpha\\) holds only for two ions. Use \\(N-1\\) times \\(\\alpha\\) in general.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcsn-boiling",
      name: "Comparing boiling point elevation",
      intuition:
        "With the same solvent, the solution with more particles per kilogram boils higher.",
      definition:
        "- \\(\\Delta T_b=iK_bm\\).\n" +
        "- Compare \\(i\\times m\\) for each solution.\n" +
        "- **Non electrolytes** (urea, glucose, sucrose): \\(i=1\\).\n" +
        "- \\(\\mathrm{NaCl}\\) and \\(\\mathrm{KCl}\\): 2 ions. \\(\\mathrm{CaCl_2}\\) and \\(\\mathrm{Na_2SO_4}\\): 3 ions.\n" +
        "- A higher \\(i\\times m\\) also gives a **lower** freezing point.",
      visualizationSlug: "cet-boiling-point-elevation",
      formula: {
        label: "Comparison quantity",
        latex: "\\Delta T_b\\propto i\\,m",
      },
      authoredExample: {
        prompt: "Which boils higher: 0.2 m glucose or 0.15 m \\(\\mathrm{NaCl}\\)?",
        steps: [
          "\\(i\\times m\\): 0.2 and 0.3.",
        ],
        answer: "\\(\\mathrm{NaCl}\\) solution",
      },
      selfCheckExample: {
        prompt: "Arrange equimolal urea, \\(\\mathrm{KCl}\\) and \\(\\mathrm{AlCl_3}\\) solutions by boiling point.",
        steps: [
          "\\(i\\) values: 1, 2, 4.",
        ],
        answer: "urea < \\(\\mathrm{KCl}\\) < \\(\\mathrm{AlCl_3}\\)",
      },
      practiceSet: [
        { prompt: "\\(i\\times m\\) for 0.1 m \\(\\mathrm{Na_2SO_4}\\)?", answer: "0.3" },
        { prompt: "\\(i\\times m\\) for 0.3 m urea?", answer: "0.3" },
        { prompt: "Does dissolving a solute lower the boiling point?", answer: "no" },
        { prompt: "Unit of \\(K_b\\)?", answer: "K kg per mol" },
      ],
      pyqExampleId: "db105ccd-732a-4d6b-836a-bb56079e35be",
      traps: [
        {
          title: "Comparing molality only",
          body: "A smaller molality of an electrolyte can give more particles than a larger one of a non electrolyte.",
        },
        {
          title: "Equal moles, equal effect",
          body: "Equal moles give equal effect only if neither solute splits or joins.",
        },
        {
          title: "Grams compared",
          body: "Convert masses to moles before comparing solutions.",
        },
        {
          title: "Freezing reversed",
          body: "More particles raise the boiling point but lower the freezing point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcsn-osmotic",
      name: "Osmotic pressure",
      intuition:
        "Osmotic pressure behaves like gas pressure for the dissolved particles.",
      definition:
        "- \\(\\pi=iCRT\\), with \\(C\\) in mol per litre.\n" +
        "- \\(R=0.0821\\) L atm per K per mol gives \\(\\pi\\) in **atm**.\n" +
        "- \\(R=8.314\\) J per K per mol needs \\(C\\) in mol per \\(m^3\\) and gives Pa.\n" +
        "- \\(1\\ \\text{atm}=1.013\\) bar.\n" +
        "- \\(\\mathrm{K_4[Fe(CN)_6]}\\) gives 5 ions: 4 \\(\\mathrm{K^+}\\) and one complex ion.",
      visualizationSlug: "jee-osmosis-direction",
      formula: {
        label: "Osmotic pressure",
        latex: "\\pi=iCRT",
      },
      authoredExample: {
        prompt: "Find the osmotic pressure of 0.1 M \\(\\mathrm{CaCl_2}\\), fully ionised, at 300 K.",
        steps: [
          "\\(i=3\\).",
          "\\(\\pi=3\\times0.1\\times0.0821\\times300\\).",
        ],
        answer: "About 7.39 atm",
      },
      selfCheckExample: {
        prompt: "Find \\(\\pi\\) of 0.05 M urea at 300 K.",
        steps: [
          "\\(i=1\\).",
          "\\(\\pi=0.05\\times0.0821\\times300\\).",
        ],
        answer: "About 1.23 atm",
      },
      practiceSet: [
        { prompt: "Ions from \\(\\mathrm{K_3[Fe(CN)_6]}\\)?", answer: "4" },
        { prompt: "Solutions with equal \\(\\pi\\) are called?", answer: "isotonic" },
        { prompt: "\\(\\pi\\) if concentration doubles?", answer: "doubles" },
        { prompt: "\\(C\\) for 0.2 M in mol per \\(m^3\\)?", answer: "200" },
      ],
      pyqExampleId: "eac71044-59f0-40ec-8f46-266ddb97dfdd",
      traps: [
        {
          title: "Complex ion split",
          body: "The complex ion stays whole in water. Count it as one particle.",
        },
        {
          title: "Ions of nitrate",
          body: "A nitrate ion is one particle. Do not split it into nitrogen and oxygen atoms.",
        },
        {
          title: "Forgetting i",
          body: "Leaving out the factor gives the value for a non electrolyte.",
        },
        {
          title: "Units of R",
          body: "Match the unit of pressure to the value of \\(R\\) used.",
        },
      ],
    },
  ],
};
