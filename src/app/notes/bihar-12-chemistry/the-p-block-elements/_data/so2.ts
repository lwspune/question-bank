import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_SO2_NOTE: SubtopicNote = {
  subtopicName: "Sulphur Dioxide",
  title: "Sulphur Dioxide: Shape, Polarity and Solubility",
  oneLineDefinition:
    "SO₂ is a bent molecule (sp², one lone pair on S), so it is polar; it dissolves readily in water to give sulphurous acid, so it cannot be collected over water; it acts as a reducing agent.",
  whyItMatters:
    "2 questions, both MCQs: a 2023 one asks which of four molecules is polar (SO₂), and a 2026 one asks which gas cannot be collected over water (SO₂ again).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-so2",
      name: "Structure and properties of SO₂",
      intuition:
        "The lone pair on sulphur bends the molecule, so its two S=O dipoles point partly the same way and do not cancel. CO₂ and SO₃ are symmetric, and their dipoles cancel.",
      definition:
        "- **Bent** (angular), O-S-O about 119°; S is **sp²** with one lone pair; **polar**.\n" +
        "- Highly soluble in water: \\(\\text{SO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{SO}_3\\); so it is collected by upward displacement of air, never over water.\n" +
        "- **Reducing agent** (moist): turns acidified KMnO₄ colourless and K₂Cr₂O₇ green.\n" +
        "- Made by burning sulphur: \\(\\text{S} + \\text{O}_2 \\rightarrow \\text{SO}_2\\).",
      table: {
        columns: ["Molecule", "Shape", "Polar?"],
        rows: [
          { cells: ["SO₂", "Bent", "Yes"] },
          { cells: ["SO₃", "Trigonal planar", "No"] },
          { cells: ["BF₃", "Trigonal planar", "No"] },
          { cells: ["CO₂", "Linear", "No"] },
        ],
      },
      practiceSet: [
        { prompt: "What does SO₂ do to acidified potassium permanganate?", answer: "Decolourises it (SO₂ is a reducing agent)" },
        { prompt: "What acid forms when SO₂ dissolves in water?", answer: "Sulphurous acid, H₂SO₃" },
        { prompt: "Why is CO₂ non-polar though its C=O bonds are polar?", answer: "It is linear, so the bond dipoles cancel" },
      ],
      pyqExampleId: "020e6223-392f-4e5c-9cf5-f8719a68766c",
      traps: [
        {
          title: "SO₃ as polar",
          body: "SO₃ is a flat, symmetric triangle with no lone pair on S, so its dipoles cancel. SO₂, bent by a lone pair, is the polar one.",
        },
        {
          title: "Collecting SO₂ over water",
          body: "Only nearly insoluble gases (H₂, O₂, CH₄) are collected over water. SO₂ dissolves in it.",
        },
      ],
    },
  ],
};
