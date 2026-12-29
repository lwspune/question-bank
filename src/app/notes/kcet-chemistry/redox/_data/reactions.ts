import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_RD_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Types of Reaction and Balancing",
  title: "Types of Reaction and Balancing",
  oneLineDefinition:
    "Which species is oxidised, what permanganate turns into, and how to balance.",
  whyItMatters:
    "4 questions, one in each year from 2023 to 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccrd-types",
      name: "Types of redox reaction",
      intuition:
        "Name the reaction by what happens to the substances: they join, split, push one another out, or one element goes both up and down.",
      definition:
        "- **Combination**: two or more substances join, at least one an element. \\(\\mathrm{C}+\\mathrm{O_2}\\rightarrow \\mathrm{CO_2}\\). Burning of methane is put here too by NCERT.\n" +
        "- **Decomposition**: one compound breaks, and at least one product is an element.\n" +
        "- **Displacement**: one element takes the place of another. \\(\\mathrm{Cl_2}+\\mathrm{2Br^-}\\rightarrow \\mathrm{2Cl^-}+\\mathrm{Br_2}\\).\n" +
        "- **Disproportionation**: the same element is both oxidised and reduced. \\(\\mathrm{2H_2O_2}\\rightarrow \\mathrm{2H_2O}+\\mathrm{O_2}\\).\n" +
        "- An element in its highest state (\\(\\mathrm{ClO_4^-}\\)) cannot disproportionate.",
      visualizationSlug: "ssc-redox-numbers",
      formula: {
        label: "Disproportionation",
        latex: "\\mathrm{2\\,H_2O_2\\,(-1)\\to 2\\,H_2O\\,(-2)+O_2\\,(0)}",
      },
      authoredExample: {
        prompt: "Name the type: \\(\\mathrm{2KClO_3}\\rightarrow \\mathrm{2KCl}+\\mathrm{3O_2}\\).",
        steps: [
          "One compound breaks up and oxygen, an element, is set free.",
        ],
        answer: "Decomposition",
      },
      selfCheckExample: {
        prompt: "Name the type: \\(\\mathrm{Zn}+\\mathrm{CuSO_4}\\rightarrow \\mathrm{ZnSO_4}+\\mathrm{Cu}\\).",
        steps: [
          "Zinc takes the place of copper.",
        ],
        answer: "Displacement",
      },
      practiceSet: [
        { prompt: "Type: \\(\\mathrm{Cl_2}+\\mathrm{2OH^-}\\rightarrow \\mathrm{Cl^-}+\\mathrm{ClO^-}+\\mathrm{H_2O}\\)?", answer: "disproportionation" },
        { prompt: "Type: \\(\\mathrm{3Mg}+\\mathrm{N_2}\\rightarrow \\mathrm{Mg_3N_2}\\)?", answer: "combination" },
        { prompt: "Is \\(\\mathrm{CaCO_3}\\rightarrow \\mathrm{CaO}+\\mathrm{CO_2}\\) a redox reaction?", answer: "no" },
        { prompt: "Can the perchlorate ion disproportionate?", answer: "no" },
      ],
      pyqExampleId: "8a092db1-b716-48b3-8ed7-b193cc4f9b87",
      traps: [
        {
          title: "Hydrogen peroxide splits too",
          body: "Both the splitting of water and that of \\(\\mathrm{H_2O_2}\\) look like decomposition. Only in \\(\\mathrm{H_2O_2}\\) does oxygen go to \\(-2\\) and to 0, so it is the disproportionation.",
        },
        {
          title: "Start with the displacement",
          body: "Chlorine and bromide is the only pair that can be a displacement. That fixes one letter, but not all of them, so go on to (d).",
        },
        {
          title: "Every decomposition is redox",
          body: "Limestone breaks into two oxides with no change of oxidation number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccrd-permanganate",
      name: "Permanganate and sulphur dioxide",
      intuition:
        "Permanganate takes electrons and loses its purple colour. Whatever gives them goes up in oxidation number.",
      definition:
        "- **Acid**: \\(\\mathrm{MnO_4^-}\\rightarrow \\mathrm{Mn^{2+}}\\), gain of 5 electrons.\n" +
        "- **Neutral or weakly basic**: \\(\\mathrm{MnO_4^-}\\rightarrow \\mathrm{MnO_2}\\), gain of 3.\n" +
        "- **Strongly basic**: \\(\\mathrm{MnO_4^-}\\rightarrow \\mathrm{MnO_4^{2-}}\\), gain of 1.\n" +
        "- It oxidises \\(\\mathrm{SO_2}\\) to \\(\\mathrm{SO_4^{2-}}\\), \\(\\mathrm{Fe^{2+}}\\) to \\(\\mathrm{Fe^{3+}}\\), \\(\\mathrm{H_2S}\\) to S, \\(\\mathrm{C_2O_4^{2-}}\\) to \\(\\mathrm{CO_2}\\) and \\(\\mathrm{I^-}\\) to \\(\\mathrm{I_2}\\) (in acid).",
      formula: {
        label: "In acid",
        latex: "\\mathrm{MnO_4^-+8H^++5e^-\\to Mn^{2+}+4H_2O}",
      },
      authoredExample: {
        prompt: "Which is oxidised and which is reduced when acidified \\(\\mathrm{KMnO_4}\\) meets \\(\\mathrm{Fe^{2+}}\\)?",
        steps: [
          "Fe: \\(+2\\) to \\(+3\\). Mn: \\(+7\\) to \\(+2\\).",
        ],
        answer: "Iron(II) is oxidised, permanganate is reduced",
      },
      selfCheckExample: {
        prompt: "How many moles of \\(\\mathrm{KMnO_4}\\) in acid oxidise 5 mol of \\(\\mathrm{Fe^{2+}}\\)?",
        steps: [
          "Each iron gives 1 electron, each permanganate takes 5.",
        ],
        answer: "1 mol",
      },
      practiceSet: [
        { prompt: "Colour change of permanganate in acid?", answer: "purple to colourless" },
        { prompt: "Change in oxidation number of S, \\(\\mathrm{SO_2}\\) to \\(\\mathrm{SO_4^{2-}}\\)?", answer: "+4 to +6" },
        { prompt: "Is \\(\\mathrm{SO_2}\\) here an oxidising or a reducing agent?", answer: "reducing agent" },
        { prompt: "\\(\\mathrm{I^-}\\) with \\(\\mathrm{MnO_4^-}\\) in acid gives?", answer: "\\(\\mathrm{I_2}\\)" },
      ],
      pyqExampleId: "82e46c6c-9847-46f2-a09c-200b90e586cf",
      traps: [
        {
          title: "Sulphite instead of sulphate",
          body: "\\(\\mathrm{SO_2}\\) and \\(\\mathrm{SO_3^{2-}}\\) both have S at \\(+4\\), so going from one to the other is not an oxidation.",
        },
        {
          title: "MnO₄⁻ cannot be oxidised",
          body: "Mn is already at \\(+7\\), its highest value. Any option that oxidises it is wrong at once.",
        },
        {
          title: "Product for the wrong medium",
          body: "\\(\\mathrm{MnO_2}\\) forms in a neutral or weakly basic solution. The question said acidified.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccrd-balance",
      name: "Balancing with electrons",
      intuition:
        "Every electron given must be taken. So cross the two electron numbers, and the main coefficients are done.",
      definition:
        "- Find electrons lost and gained **per ion**, counting all its atoms.\n" +
        "- Cross-multiply to make them equal.\n" +
        "- Balance O with \\(\\mathrm{H_2O}\\), then H with \\(\\mathrm{H^+}\\). In base, use \\(\\mathrm{OH^-}\\).\n" +
        "- Oxalate and permanganate in acid: \\(5:2\\), giving 10 \\(\\mathrm{CO_2}\\).\n" +
        "- Thiosulphate and permanganate in weak base: 8 \\(\\mathrm{MnO_4^-}\\) with 3 \\(\\mathrm{S_2O_3^{2-}}\\), giving 6 \\(\\mathrm{SO_4^{2-}}\\).",
      visualizationSlug: "neet-redox-balance",
      formula: {
        label: "Acid medium",
        latex: "\\mathrm{5\\,C_2O_4^{2-}+2\\,MnO_4^-+16\\,H^+\\to2\\,Mn^{2+}+8\\,H_2O+10\\,CO_2}",
      },
      authoredExample: {
        prompt: "Balance the main ions: \\(\\mathrm{Cr_2O_7^{2-}}+\\mathrm{Fe^{2+}}\\rightarrow \\mathrm{Cr^{3+}}+\\mathrm{Fe^{3+}}\\) in acid.",
        steps: [
          "Dichromate gains \\(2\\times3=6\\) electrons. Iron loses 1.",
          "So 1 dichromate to 6 iron(II), giving 2 \\(\\mathrm{Cr^{3+}}\\) and 6 \\(\\mathrm{Fe^{3+}}\\).",
        ],
        answer: "1 : 6 gives 2 and 6",
      },
      selfCheckExample: {
        prompt: "\\(\\mathrm{MnO_4^-}\\) oxidises \\(\\mathrm{SO_2}\\) to \\(\\mathrm{SO_4^{2-}}\\) in acid. Find the ratio of the two reactants.",
        steps: [
          "Mn gains 5, S loses 2.",
        ],
        answer: "2 \\(\\mathrm{MnO_4^-}\\) to 5 \\(\\mathrm{SO_2}\\)",
      },
      practiceSet: [
        { prompt: "Electrons lost by one oxalate ion?", answer: "2" },
        { prompt: "Electrons gained by one permanganate ion in acid?", answer: "5" },
        { prompt: "Electrons lost by one thiosulphate ion going to sulphate?", answer: "8" },
        { prompt: "Moles of carbon dioxide from 5 mol of oxalate?", answer: "10" },
      ],
      pyqExampleId: "8d6ff0ed-a3f4-4595-abb2-d86c279bdb91",
      traps: [
        {
          title: "One atom only",
          body: "Each \\(\\mathrm{S_2O_3^{2-}}\\) has two sulphur atoms, each going from \\(+2\\) to \\(+6\\). So the ion loses 8 electrons, not 4.",
        },
        {
          title: "Which letter is asked",
          body: "The pair 8;3 gives \\(a\\) and \\(b\\). The question asked for \\(a\\) and \\(y\\), which is 8;6.",
        },
        {
          title: "Uncrossed numbers",
          body: "Oxalate loses 2 and permanganate gains 5. The coefficient of oxalate is therefore 5, the other one's number.",
        },
      ],
    },
  ],
};
