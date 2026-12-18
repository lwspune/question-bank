import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_GROUP16_NOTE: SubtopicNote = {
  subtopicName: "Group 16 Elements",
  title: "Group 16 Elements: Water and Hydrogen Sulphide",
  oneLineDefinition:
    "The group 16 elements and their hydrides, and why water is a liquid while hydrogen sulphide, a heavier molecule, is a gas.",
  whyItMatters:
    "1 question, from the 2023 UP Board paper: why H₂O is a liquid while H₂S is a gas. The answer is hydrogen bonding, and it needs both halves: why oxygen forms hydrogen bonds and why sulphur does not.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcpb-hydrides16",
      name: "Hydrides of group 16 and hydrogen bonding",
      intuition:
        "H₂S is almost twice as heavy as H₂O, so by weight alone water should boil lower. It boils far higher because water molecules stick to each other by hydrogen bonds. Oxygen is small and very electronegative; sulphur is bigger and much less so, and its hydride's molecules are held only by weak van der Waals forces.",
      definition:
        "- **Group 16:** O, S, Se, Te, Po; valence configuration ns² np⁴. Hydrides H₂O, H₂S, H₂Se, H₂Te.\n" +
        "- **Water is a liquid:** oxygen is small and highly electronegative, so the O-H bond is very polar and water molecules are joined by strong intermolecular hydrogen bonds; they are associated.\n" +
        "- **H₂S is a gas:** sulphur is larger and much less electronegative, so H₂S forms no hydrogen bonds; its molecules are held by weak van der Waals forces.\n" +
        "- Acid strength of the hydrides rises down the group (H₂O < H₂S < H₂Se < H₂Te) as the H-E bond gets weaker; thermal stability falls.",
      table: {
        columns: ["Point", "H₂O", "H₂S"],
        rows: [
          { cells: ["Size and electronegativity of the central atom", "O small, very electronegative", "S larger, much less electronegative"], pyqExampleId: "b52cdfc1-7985-4789-b5b0-589971f962a9" },
          { cells: ["Intermolecular force", "Strong hydrogen bonds", "Weak van der Waals forces"] },
          { cells: ["State at room temperature", "Liquid (b.p. 373 K)", "Gas (b.p. 213 K)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which is the strongest acid among H₂O, H₂S, H₂Se and H₂Te?", answer: "H₂Te" },
        { prompt: "Why does H₂O have a higher boiling point than H₂S though it is lighter?", answer: "Water molecules are held by hydrogen bonds; H₂S molecules are not" },
        { prompt: "What is the valence configuration of group 16 elements?", answer: "ns² np⁴" },
      ],
      pyqExampleId: "b52cdfc1-7985-4789-b5b0-589971f962a9",
      traps: [
        {
          title: "Intramolecular bonds",
          body: "The question is about forces BETWEEN molecules. The O-H covalent bonds inside a water molecule do not decide whether water is a liquid.",
        },
        {
          title: "Half an answer",
          body: "Say why oxygen forms hydrogen bonds (small, electronegative) AND why sulphur does not (large, less electronegative).",
        },
      ],
    },
  ],
};
