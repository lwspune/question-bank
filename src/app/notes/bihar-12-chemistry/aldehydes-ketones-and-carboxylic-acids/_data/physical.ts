import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AK_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties of Aldehydes and Ketones",
  title: "Physical Properties of Aldehydes and Ketones",
  oneLineDefinition:
    "Methanal is a gas, ethanal a volatile liquid; aldehydes and ketones boil above alkanes (polar C=O) but below alcohols (no hydrogen bonding between their own molecules), and the lower ones dissolve in water.",
  whyItMatters:
    "1 question, a 2025 MCQ: the state of formaldehyde at room temperature. The same facts explain boiling point order, which a short answer can ask.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcak-physical",
      name: "State, boiling point and solubility",
      intuition:
        "The C=O bond is polar, so aldehyde molecules attract each other more than alkane molecules do. But they have no O-H, so they cannot hydrogen bond with each other the way alcohols do.",
      definition:
        "- **State:** methanal is a gas (boiling point about -21 °C); ethanal boils at about 21 °C; higher members are liquids or solids.\n" +
        "- **Boiling point:** alkane < aldehyde or ketone < alcohol, for similar molar mass. Dipole-dipole forces, but no hydrogen bonds between carbonyl molecules.\n" +
        "- **Solubility:** methanal, ethanal and propanone mix with water because their C=O oxygen hydrogen bonds with water. Solubility falls as the chain grows.\n" +
        "- Formalin (about 40% methanal in water) is how the gas is handled.",
      table: {
        columns: ["Compound (molar mass about 58 to 60)", "Main attraction", "Boiling point"],
        rows: [
          { cells: ["Butane", "Weak dispersion forces", "About 273 K"] },
          { cells: ["Propanal", "Dipole-dipole", "About 322 K"] },
          { cells: ["Propan-1-ol", "Hydrogen bonding", "About 370 K"] },
        ],
      },
      practiceSet: [
        { prompt: "Arrange butane, propanal and propan-1-ol in order of rising boiling point.", answer: "Butane < propanal < propan-1-ol" },
        { prompt: "Why does acetone dissolve in water?", answer: "Its C=O oxygen forms hydrogen bonds with water" },
        { prompt: "Why do aldehydes boil lower than alcohols of similar mass?", answer: "They cannot hydrogen bond with each other" },
      ],
      pyqExampleId: "a277fe4c-ab6d-4e18-a468-82f73f25740b",
      traps: [
        {
          title: "Formaldehyde as a liquid",
          body: "Formaldehyde itself is a GAS. The liquid sold as formalin is its 40% solution in water.",
        },
        {
          title: "Hydrogen bonding between aldehyde molecules",
          body: "An aldehyde has no O-H, so its molecules cannot hydrogen bond with each other; they can hydrogen bond only with water.",
        },
      ],
    },
  ],
};
