import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CR_COMBINATION_NOTE: SubtopicNote = {
  subtopicName: "Combination and Decomposition Reactions",
  title: "Combination and Decomposition Reactions",
  oneLineDefinition:
    "In a combination reaction two or more reactants form a single product; in a decomposition reaction a single reactant breaks into simpler products, using heat, light or electricity.",
  whyItMatters:
    "1 question: in 2023 the paper asked the balanced equation for heating calcium carbonate and the type of reaction. Quicklime with water, a combination reaction, was asked in 2025 within a displacement question.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktscr-join-break",
      name: "Joining and breaking: combination and decomposition",
      intuition:
        "Pour water on quicklime and the beaker gets hot as the two join into one substance. Heat a different solid and it falls apart into a solid and a gas. Joining into one is combination; one breaking into many is decomposition.",
      definition:
        "- **Combination:** two or more reactants give **a single product**. Example: quicklime with water gives slaked lime, with a lot of heat; its solution is used for whitewashing.\n" +
        "- **Decomposition:** **one reactant** gives two or more simpler products. It needs energy:\n" +
        "- **Thermal** (by heat): limestone gives quicklime and carbon dioxide; ferrous sulphate gives ferric oxide, sulphur dioxide and sulphur trioxide; lead nitrate gives lead oxide, nitrogen dioxide (brown fumes) and oxygen.\n" +
        "- **Electrolytic** (by electricity): water gives hydrogen and oxygen, in the volume ratio 2 : 1.\n" +
        "- **Photolytic** (by light): white silver chloride turns grey in sunlight as it breaks into silver and chlorine; silver bromide behaves the same way. These are used in black and white photography.\n" +
        "- **Exothermic** reactions give out heat (burning, respiration, quicklime with water). **Endothermic** reactions take in energy (most decompositions).",
      formula: {
        label: "Combination and decomposition in symbols",
        latex: "\\text{A} + \\text{B} \\rightarrow \\text{AB} \\qquad \\text{AB} \\rightarrow \\text{A} + \\text{B}",
      },
      authoredExample: {
        prompt: "An electric current is passed through water with a few drops of acid. Write the balanced equation and name the type of reaction.",
        steps: [
          "Electricity breaks water into hydrogen and oxygen.",
          "Skeleton: \\(\\text{H}_2\\text{O} \\rightarrow \\text{H}_2 + \\text{O}_2\\). Two O on the right, so take \\(2\\text{H}_2\\text{O}\\); then 4 H needs \\(2\\text{H}_2\\).",
          "\\(2\\text{H}_2\\text{O}(l) \\xrightarrow{\\text{electricity}} 2\\text{H}_2(g) + \\text{O}_2(g)\\). Check: H 4 = 4, O 2 = 2.",
          "One reactant breaks into two products using electric energy: electrolytic decomposition.",
        ],
        answer: "2H₂O → 2H₂ + O₂; decomposition by electricity",
      },
      selfCheckExample: {
        prompt: "Silver bromide on a photographic film is exposed to sunlight. Write the balanced equation and name the type of reaction.",
        steps: [
          "Light breaks silver bromide into silver and bromine.",
          "\\(2\\text{AgBr}(s) \\xrightarrow{\\text{sunlight}} 2\\text{Ag}(s) + \\text{Br}_2(g)\\). Check: Ag 2 = 2, Br 2 = 2.",
          "One reactant breaks down using light: a decomposition (photolytic) reaction.",
        ],
        answer: "2AgBr → 2Ag + Br₂; decomposition by light",
      },
      practiceSet: [
        { prompt: "Write the balanced equation for quicklime reacting with water and name the product.", answer: "\\(\\text{CaO} + \\text{H}_2\\text{O} \\rightarrow \\text{Ca(OH)}_2\\); slaked lime (calcium hydroxide)" },
        { prompt: "Name the brown fumes given off when lead nitrate is heated.", answer: "Nitrogen dioxide, NO₂" },
        { prompt: "What colour does white silver chloride turn in sunlight?", answer: "Grey, as silver metal forms" },
      ],
      pyqExampleId: "91665479-0e3a-4cd1-8d3e-d576d5ae50e1",
      traps: [
        {
          title: "Type named without the reason",
          body: "\"Mention the type\" is safer with a reason: decomposition, because ONE substance breaks into two or more simpler ones. Naming the type alone can lose the half mark.",
        },
        {
          title: "The heat condition left off",
          body: "A thermal decomposition is written with heat over the arrow. Without it the equation does not show what drives the reaction.",
        },
        {
          title: "Every reaction with heat called decomposition",
          body: "Quicklime with water also involves heat, but it GIVES OUT heat and two substances make one: that is combination (and exothermic).",
        },
      ],
    },
  ],
};
