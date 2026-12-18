import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_SULPHURIC_NOTE: SubtopicNote = {
  subtopicName: "Sulphuric Acid",
  title: "Sulphuric Acid: Contact Process, Dehydration and Oxidation",
  oneLineDefinition:
    "Sulphuric acid by the contact process, and its three faces: a strong acid, a dehydrating agent that chars sugar, and an oxidising agent when hot and concentrated.",
  whyItMatters:
    "3 questions, all from the 2023 UP Board paper: SO₃ passed into water, two dehydrating properties of sulphuric acid, and copper heated with concentrated sulphuric acid. The long answer on SO₂ on the Sulphur Dioxide page also asked its reactions with calcium fluoride and copper.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcpb-sulphuric",
      name: "Contact process and properties of sulphuric acid",
      intuition:
        "Concentrated sulphuric acid pulls water to itself so hard that it tears the elements of water out of sugar, leaving black carbon. Hot and concentrated, its sulphur at +6 also takes electrons, so it dissolves copper, which ordinary acids cannot touch.",
      definition:
        "- **Contact process:** sulphur or a sulphide ore is burnt to SO₂; SO₂ is oxidised by air over V₂O₅: \\(2\\text{SO}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{SO}_3\\) (exothermic, 2 bar, 720 K); SO₃ is absorbed in H₂SO₄ to give oleum, \\(\\text{SO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{H}_2\\text{S}_2\\text{O}_7\\), which is diluted to the acid.\n" +
        "- SO₃ with water: \\(\\text{SO}_3 + \\text{H}_2\\text{O} \\rightarrow \\text{H}_2\\text{SO}_4\\) (it is not absorbed in water directly in the plant because a fine mist forms).\n" +
        "- **Dehydrating agent:** chars sugar, \\(\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} \\rightarrow 12\\text{C} + 11\\text{H}_2\\text{O}\\); dehydrates formic acid to CO and oxalic acid to CO and CO₂; dries gases.\n" +
        "- **Oxidising agent** when hot and concentrated: \\(\\text{Cu} + 2\\text{H}_2\\text{SO}_4 \\rightarrow \\text{CuSO}_4 + \\text{SO}_2 + 2\\text{H}_2\\text{O}\\); \\(\\text{S} + 2\\text{H}_2\\text{SO}_4 \\rightarrow 3\\text{SO}_2 + 2\\text{H}_2\\text{O}\\).\n" +
        "- **Low volatility** lets it make more volatile acids from their salts: \\(\\text{CaF}_2 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{CaSO}_4 + 2\\text{HF}\\).",
      formula: {
        label: "Copper with hot concentrated sulphuric acid",
        latex: "\\text{Cu} + 2\\text{H}_2\\text{SO}_4 \\xrightarrow{\\Delta} \\text{CuSO}_4 + \\text{SO}_2 + 2\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Write the key step of the contact process and say why SO₃ is absorbed in sulphuric acid rather than water.",
        steps: [
          "\\(2\\text{SO}_2 + \\text{O}_2 \\xrightarrow{\\text{V}_2\\text{O}_5} 2\\text{SO}_3\\), at 2 bar and 720 K.",
          "SO₃ with water forms a fine mist of acid that is hard to condense, so it is absorbed in H₂SO₄ to give oleum, H₂S₂O₇, which is then diluted.",
        ],
        answer: "Catalytic oxidation of SO₂ over V₂O₅; absorption in acid avoids an acid mist",
      },
      selfCheckExample: {
        prompt: "What happens when hot concentrated sulphuric acid is poured on sulphur?",
        steps: ["The acid oxidises sulphur and is itself reduced.", "\\(\\text{S} + 2\\text{H}_2\\text{SO}_4 \\rightarrow 3\\text{SO}_2 + 2\\text{H}_2\\text{O}\\)."],
        answer: "Sulphur dioxide is given off",
      },
      practiceSet: [
        { prompt: "Name the catalyst in the contact process.", answer: "Vanadium pentoxide, V₂O₅" },
        { prompt: "What is formed when concentrated H₂SO₄ is added to cane sugar?", answer: "Black carbon (charring) and water" },
        { prompt: "Which gas is formed when concentrated H₂SO₄ is warmed with calcium fluoride?", answer: "Hydrogen fluoride, HF" },
      ],
      pyqExampleId: "ce2d2e81-be91-412d-aa24-cecebc1bc1d3",
      traps: [
        {
          title: "Hydrogen from copper",
          body: "Copper does not give hydrogen with sulphuric acid. Hot concentrated acid oxidises it, giving SO₂; dilute acid does not react at all.",
        },
        {
          title: "Dehydrating and drying",
          body: "A dehydrating agent removes the elements of water from a compound (sugar to carbon); drying only removes water that is already there. Give a charring example for dehydration.",
        },
      ],
    },
  ],
};
