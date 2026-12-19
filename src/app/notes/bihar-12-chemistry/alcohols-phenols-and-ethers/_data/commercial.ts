import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_AP_COMMERCIAL_NOTE: SubtopicNote = {
  subtopicName: "Some Commercially Important Alcohols",
  title: "Methanol and Ethanol: Wood Spirit, Rectified Spirit, Power Alcohol",
  oneLineDefinition:
    "Methanol is wood spirit; ethanol from fermentation is distilled to rectified spirit (95.5% ethanol), which can be made absolute; power alcohol is ethanol blended with petrol for use as a fuel.",
  whyItMatters:
    "3 questions: one from 2023 and two from 2026. Short answers ask what power alcohol is (2023) and what rectified spirit is (2026), and a 2026 MCQ asks which alcohol is wood spirit.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcap-spirits",
      name: "Commercial forms of methanol and ethanol",
      intuition:
        "Each of these names is just a commercial grade of methanol or ethanol: where it came from, or how much water or petrol it carries.",
      definition:
        "- **Wood spirit:** methanol, first obtained by the destructive distillation of wood. Now made from CO and H₂ over ZnO-Cr₂O₃. Poisonous: small amounts cause blindness.\n" +
        "- **Ethanol** is made by fermenting sugars (molasses) with yeast enzymes: invertase and zymase.\n" +
        "- **Rectified spirit:** about 95.5% ethanol and 4.5% water, from fractional distillation of the fermented liquor; an azeotrope, so plain distillation cannot remove the last water.\n" +
        "- **Absolute alcohol:** 100% ethanol, made from rectified spirit (by quicklime or azeotropic distillation).\n" +
        "- **Denatured alcohol:** ethanol made unfit to drink by adding copper sulphate (for colour) and pyridine (for smell).\n" +
        "- **Power alcohol:** ethanol blended with petrol (about 20% alcohol) and used as engine fuel.",
      table: {
        columns: ["Name", "What it is", "Use"],
        rows: [
          { cells: ["Wood spirit", "Methanol", "Solvent, making formaldehyde"] },
          { cells: ["Rectified spirit", "95.5% ethanol, 4.5% water", "Solvent, medicines"] },
          { cells: ["Absolute alcohol", "100% ethanol", "Making power alcohol"] },
          { cells: ["Denatured alcohol", "Ethanol with CuSO₄ and pyridine", "Industrial solvent"] },
          { cells: ["Power alcohol", "Ethanol mixed with petrol", "Fuel for engines"] },
        ],
      },
      practiceSet: [
        { prompt: "Which alcohol is called wood spirit?", answer: "Methanol" },
        { prompt: "Why can ethanol not be made 100% pure by simple distillation?", answer: "95.5% ethanol forms an azeotrope that boils without change" },
        { prompt: "What is added to make denatured alcohol?", answer: "Copper sulphate and pyridine" },
      ],
      pyqExampleId: "5d0a7d8b-979e-4fdb-b23e-341e912c1e97",
      traps: [
        {
          title: "Wood spirit as ethanol",
          body: "Wood spirit is METHANOL. Ethanol comes from fermentation, and grain or rectified spirit are ethanol.",
        },
        {
          title: "Rectified spirit as pure ethanol",
          body: "Rectified spirit still has about 4.5% water. Pure ethanol is absolute alcohol.",
        },
      ],
    },
  ],
};
