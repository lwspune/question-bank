import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_EC_CONDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Conductance of Solutions",
  title: "Conductance of Solutions",
  oneLineDefinition:
    "Conductivity, cell constant, molar conductivity and Kohlrausch's law.",
  whyItMatters:
    "10 questions: 3 from KEAM Pharmacy and 7 from KEAM Engineering (6 of them EASY). Check the units of length.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecec-cell",
      name: "Conductivity and molar conductivity",
      intuition:
        "Ions carry the current in a solution. Molar conductivity tells how well one mole of the salt does this.",
      definition:
        "- \\(\\kappa=\\dfrac{G^*}{R}\\), with cell constant \\(G^*=\\dfrac lA\\).\n" +
        "- \\(\\Lambda_m=\\dfrac{\\kappa}{c}\\) in SI units, with \\(c\\) in mol/\\(\\text{m}^3\\) (1 mol/L \\(=1000\\)).\n" +
        "- \\(\\Lambda_m=\\dfrac{1000\\kappa}{M}\\) with \\(\\kappa\\) in S/cm, giving S \\(\\text{cm}^2\\)/mol.\n" +
        "- Dilution: \\(\\kappa\\) falls, \\(\\Lambda_m\\) rises.\n" +
        "- Metals: \\(\\mathrm{Ag}>\\mathrm{Cu}>\\mathrm{Au}>\\mathrm{Al}>\\mathrm{Na}>\\mathrm{Fe}\\).",
      formula: {
        label: "Molar conductivity",
        latex: "\\Lambda_m=\\dfrac{\\kappa\\times1000}{M}",
      },
      authoredExample: {
        prompt: "A 0.1 M solution has \\(\\kappa=0.013\\) S/cm. Find \\(\\Lambda_m\\).",
        steps: [
          "\\(\\dfrac{0.013\\times1000}{0.1}\\).",
        ],
        answer: "130 S \\(\\text{cm}^2\\)/mol",
      },
      selfCheckExample: {
        prompt: "A cell with constant 0.5 per cm holds a solution of \\(\\kappa=0.01\\) S/cm. Find the resistance.",
        steps: [
          "\\(R=\\dfrac{0.5}{0.01}\\).",
        ],
        answer: "50 ohm",
      },
      practiceSet: [
        { prompt: "Unit of cell constant?", answer: "\\(\\text{cm}^{-1}\\)" },
        { prompt: "1 S/cm in S/m?", answer: "100" },
        { prompt: "Dilution: molar conductivity?", answer: "rises" },
        { prompt: "Best conductor among metals?", answer: "silver" },
      ],
      pyqExampleId: "fd80967c-02da-4bc2-ad65-0ad708c205bd",
      traps: [
        {
          title: "Litre in SI",
          body: "With \\(\\kappa\\) in S/m change the concentration to mol/\\(\\text{m}^3\\). Missing the factor 1000 shifts the power of ten.",
        },
        {
          title: "Multiply or divide",
          body: "Cell constant is \\(\\kappa R\\), conductivity is \\(\\dfrac{G^*}{R}\\). Decide which one is asked.",
        },
        {
          title: "Sodium above iron",
          body: "Sodium conducts better than iron, although it is soft and reactive.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecec-kohlrausch",
      name: "Kohlrausch's law and degree of dissociation",
      intuition:
        "At infinite dilution every ion works alone. So the values of ions can be added, even for a weak acid that cannot be measured.",
      definition:
        "- \\(\\Lambda_m^\\circ=\\nu_+\\lambda_+^\\circ+\\nu_-\\lambda_-^\\circ\\).\n" +
        "- Weak acid HA: \\(\\Lambda^\\circ(HA)=\\Lambda^\\circ(HCl)+\\Lambda^\\circ(NaA)-\\Lambda^\\circ(NaCl)\\).\n" +
        "- \\(\\alpha=\\dfrac{\\Lambda_m}{\\Lambda_m^\\circ}\\) and \\(K_a=\\dfrac{c\\alpha^2}{1-\\alpha}\\).\n" +
        "- Strong electrolyte: \\(\\Lambda_m=\\Lambda_m^\\circ-A\\sqrt c\\), a straight line.\n" +
        "- Ions with the highest limiting values in \\(\\mathrm{S\\,cm^2/mol}\\): \\(\\mathrm{H^+}\\) 349.6 and \\(\\mathrm{OH^-}\\) 199.1. Others: \\(\\mathrm{K^+}\\) 73.5, \\(\\mathrm{Na^+}\\) 50.1.",
      visualizationSlug: "cet-molar-conductivity-dilution",
      formula: {
        label: "Degree of dissociation",
        latex: "\\alpha=\\dfrac{\\Lambda_m}{\\Lambda_m^\\circ}",
      },
      authoredExample: {
        prompt: "\\(\\Lambda^\\circ\\): HCl 426, NaF 105, NaCl 126 S \\(\\text{cm}^2\\)/mol. Find \\(\\Lambda^\\circ\\) of HF.",
        steps: [
          "\\(426+105-126\\).",
        ],
        answer: "405 S \\(\\text{cm}^2\\)/mol",
      },
      selfCheckExample: {
        prompt: "A weak acid has \\(\\Lambda_m=40\\) and \\(\\Lambda_m^\\circ=400\\) in the same unit at 0.1 M. Find \\(\\alpha\\) and \\(K_a\\).",
        steps: [
          "\\(\\alpha=0.1\\), \\(K_a=\\dfrac{0.1\\times0.01}{0.9}\\).",
        ],
        answer: "0.1 and \\(1.1\\times10^{-3}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\lambda_+=50,\\ \\lambda_-=76\\): \\(\\Lambda^\\circ\\) of the 1:1 salt?", answer: "126" },
        { prompt: "\\(\\Lambda_m^\\circ\\) of \\(\\mathrm{CaCl_2}\\) from ions 119 and 76?", answer: "271" },
        { prompt: "Type of electrolyte for which the graph is a straight line?", answer: "strong" },
        { prompt: "Infinite dilution: degree of dissociation?", answer: "1" },
      ],
      pyqExampleId: "7bc7e540-5ff6-428f-9442-541ece0c40a3",
      traps: [
        {
          title: "Which one to subtract",
          body: "Subtract the salt that contains the two ions you do not want, here \\(\\mathrm{Na^+}\\) and \\(\\mathrm{Cl^-}\\).",
        },
        {
          title: "Percentage",
          body: "\\(\\alpha=0.2\\) is 20%. Both forms are used in KEAM.",
        },
        {
          title: "Two chloride ions",
          body: "For \\(\\mathrm{CaCl_2}\\) count the chloride value twice.",
        },
      ],
    },
  ],
};
