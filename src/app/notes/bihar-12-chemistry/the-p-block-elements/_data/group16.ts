import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_GROUP16_NOTE: SubtopicNote = {
  subtopicName: "Group 16 Elements",
  title: "Group 16: Bond Energy, Bond Angle and Oxidation States",
  oneLineDefinition:
    "Group 16 (O, S, Se, Te, Po) has ns²np⁴; oxygen is the odd one out: its small size weakens the O-O single bond (so S-S is strongest), lets it form O=O (so O₂ is a gas), and gives H₂O the largest bond angle; oxygen is +2 only in OF₂.",
  whyItMatters:
    "7 questions: one from 2023, two from 2024, one from 2025 and three from 2026. The highest single-bond energy is an MCQ in both 2024 and 2026 (S-S both times). A 2026 short answer asks why dioxygen is a gas and sulphur a solid. The other MCQs ask where oxygen is +2, the smallest bond angle among the hydrides, the hybridisation in SO₃, and which oxide cannot be a reducing agent.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-g16-trends",
      name: "Oxygen's anomalies and group trends",
      intuition:
        "Oxygen is tiny, so its lone pairs crowd each other. That crowding weakens an O-O single bond, but the same small size lets oxygen form a strong double bond with itself, which sulphur cannot.",
      definition:
        "- **Single-bond energy:** S-S is the strongest; O-O is unusually weak (about 142 kJ/mol) because the lone pairs on the small O atoms repel; then S-S > Se-Se > Te-Te.\n" +
        "- **Bond angle of hydrides** falls down the group: H₂O 104.5° > H₂S 92° > H₂Se 91° > H₂Te 90°.\n" +
        "- **O₂ is a gas, sulphur a solid:** O forms pπ-pπ double bonds, giving small O₂ molecules with weak forces between them; S prefers single bonds and forms large S₈ rings, held by stronger van der Waals forces.\n" +
        "- Acidity of hydrides rises down the group (H₂O < H₂S < H₂Se < H₂Te); thermal stability falls.",
      table: {
        columns: ["Hydride", "Bond angle", "Acid strength"],
        rows: [
          { cells: ["H₂O", "104.5°", "Weakest"] },
          { cells: ["H₂S", "92°", "Stronger"] },
          { cells: ["H₂Se", "91°", "Stronger still"] },
          { cells: ["H₂Te", "90°", "Strongest"] },
        ],
      },
      practiceSet: [
        { prompt: "Which group 16 hydride is the strongest acid?", answer: "H₂Te" },
        { prompt: "Why is the O-O single bond weaker than the S-S bond?", answer: "The lone pairs on the small O atoms repel strongly" },
        { prompt: "Which group 16 hydride is a liquid at room temperature, and why?", answer: "H₂O: its molecules are hydrogen bonded" },
      ],
      pyqExampleId: "45f2a589-57e3-4bbd-8a01-6881b3874265",
      traps: [
        {
          title: "O-O as the strongest single bond",
          body: "The O-O single bond is the WEAKEST of the group's early members because of lone-pair repulsion. S-S is the strongest.",
        },
        {
          title: "Bond angle rising down the group",
          body: "The angle FALLS from H₂O (104.5°) to H₂Te (90°), so H₂Te has the smallest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcpb-g16-oxidation",
      name: "Oxidation states and oxides",
      intuition:
        "Oxygen is almost always -2 because only fluorine pulls electrons harder. An element at its highest oxidation state cannot give up any more electrons, so it can never be a reducing agent.",
      definition:
        "- Oxygen: -2 normally, -1 in peroxides (Na₂O₂, H₂O₂), **+2 in OF₂** (F is more electronegative).\n" +
        "- S, Se, Te show -2, +2, +4, +6.\n" +
        "- **SO₃:** planar triangle, S has three σ bonds and no lone pair: **sp²**.\n" +
        "- **SO₂:** bent, sp² with one lone pair; S is +4, so it can be oxidised (reducing agent) or reduced.\n" +
        "- A reducing agent must be able to go to a higher state: CO₂ (C at +4, its highest) cannot; NO₂, SO₂ and ClO₂ can.",
      table: {
        columns: ["Compound", "Oxidation state of O"],
        rows: [
          { cells: ["Na₂O, Cl₂O, H₂O", "-2"] },
          { cells: ["Na₂O₂, H₂O₂", "-1"] },
          { cells: ["OF₂", "+2"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the oxidation state of oxygen in H₂O₂?", answer: "-1" },
        { prompt: "What is the hybridisation of S in SO₂?", answer: "sp²" },
        { prompt: "What is the highest oxidation state shown by sulphur?", answer: "+6" },
      ],
      pyqExampleId: "258356e9-545b-414c-a7b7-13222a2e37ac",
      traps: [
        {
          title: "Oxygen positive in Cl₂O",
          body: "Oxygen is more electronegative than chlorine, so it is -2 in Cl₂O. It is positive only with fluorine (OF₂).",
        },
        {
          title: "Counting π bonds in the hybridisation",
          body: "Hybridisation counts σ bonds and lone pairs only. SO₃ has three σ bonds and no lone pair: sp², not sp³.",
        },
      ],
    },
  ],
};
