import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_GROUP17_NOTE: SubtopicNote = {
  subtopicName: "Group 17 Elements",
  title: "Group 17 Elements: Halogens as Oxidising Agents",
  oneLineDefinition:
    "The halogens, why they are strong oxidising agents with fluorine the strongest, and the preparation of hydrogen fluoride from fluorspar.",
  whyItMatters:
    "2 questions, both from the 2023 UP Board paper: why halogens are strong oxidising agents, and the equation for concentrated sulphuric acid with calcium fluoride.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcpb-halogens",
      name: "Oxidising power of the halogens",
      intuition:
        "A halogen atom is one electron short of a noble gas configuration, so it grabs an electron from almost anything. Fluorine wins most of all: its weak F-F bond breaks easily and its tiny F⁻ ion is held very strongly by water. That is why each halogen pushes the one below it out of its salts.",
      definition:
        "- **Group 17:** F, Cl, Br, I, At; valence configuration ns² np⁵; one electron short of the octet.\n" +
        "- They have very negative electron gain enthalpies, readily accept electrons, \\(\\text{X}_2 + 2e^{-} \\rightarrow 2\\text{X}^{-}\\), and so are strong **oxidising agents**.\n" +
        "- Oxidising power: F₂ > Cl₂ > Br₂ > I₂. Fluorine is the strongest because of its low F-F bond enthalpy, high electron gain and very high hydration enthalpy of F⁻.\n" +
        "- A halogen oxidises the halide ions of higher atomic number: \\(\\text{Cl}_2 + 2\\text{Br}^{-} \\rightarrow 2\\text{Cl}^{-} + \\text{Br}_2\\).\n" +
        "- **Hydrogen fluoride** from fluorspar and concentrated sulphuric acid: \\(\\text{CaF}_2 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{CaSO}_4 + 2\\text{HF}\\).",
      formula: {
        label: "A halogen gains electrons",
        latex: "\\text{X}_2 + 2e^{-} \\rightarrow 2\\text{X}^{-}",
      },
      authoredExample: {
        prompt: "What happens when chlorine water is added to potassium iodide solution?",
        steps: [
          "Chlorine is a stronger oxidising agent than iodine, so it oxidises iodide ions.",
          "\\(\\text{Cl}_2 + 2\\text{I}^{-} \\rightarrow 2\\text{Cl}^{-} + \\text{I}_2\\).",
        ],
        answer: "Iodine is set free and the solution turns brown",
      },
      selfCheckExample: {
        prompt: "Can bromine oxidise chloride ions to chlorine?",
        steps: ["Chlorine is a stronger oxidising agent than bromine.", "So bromine cannot take electrons from chloride ions."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Which halogen is the strongest oxidising agent?", answer: "Fluorine" },
        { prompt: "How is hydrogen fluoride prepared?", answer: "By heating calcium fluoride (fluorspar) with concentrated sulphuric acid" },
        { prompt: "What is the valence configuration of the halogens?", answer: "ns² np⁵" },
      ],
      pyqExampleId: "1b2c43b3-6e9e-4bd4-ada4-2df671ca3ffe",
      traps: [
        {
          title: "Electron gain alone for fluorine",
          body: "Chlorine has the most negative electron gain enthalpy, yet fluorine is the stronger oxidiser. Add the weak F-F bond and the large hydration enthalpy of F⁻.",
        },
        {
          title: "Halogens as reducing agents",
          body: "Halogens take electrons, so they are oxidising agents. Their ions, X⁻, are the reducing ones, I⁻ most of all.",
        },
      ],
    },
  ],
};
