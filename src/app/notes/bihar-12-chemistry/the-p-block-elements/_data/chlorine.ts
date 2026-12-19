import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_CHLORINE_NOTE: SubtopicNote = {
  subtopicName: "Chlorine",
  title: "Chlorine: Bleaching by Oxidation",
  oneLineDefinition:
    "Moist chlorine bleaches by oxidation: Cl₂ + H₂O gives HCl and nascent oxygen, which oxidises the dye to a colourless product, so the bleaching is permanent.",
  whyItMatters:
    "1 question, a 2026 MCQ: what property of chlorine its bleaching action is due to.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-chlorine",
      name: "Bleaching action and preparation",
      intuition:
        "Chlorine needs water to bleach: with water it sets free oxygen atoms, and those burn up the coloured matter. Because the dye is destroyed, the colour never comes back.",
      definition:
        "- \\(\\text{Cl}_2 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HCl} + [\\text{O}]\\); coloured substance + [O] → colourless substance.\n" +
        "- Bleaching by chlorine is by **oxidation** and is **permanent**; SO₂ bleaches by reduction and the colour returns.\n" +
        "- Dry chlorine does not bleach.\n" +
        "- Preparation: \\(\\text{MnO}_2 + 4\\text{HCl} \\rightarrow \\text{MnCl}_2 + \\text{Cl}_2 + 2\\text{H}_2\\text{O}\\); industrially by Deacon's process or electrolysis of brine.",
      table: {
        columns: ["Bleach", "How it bleaches", "Permanent?"],
        rows: [
          { cells: ["Moist Cl₂", "Oxidation", "Yes"] },
          { cells: ["Moist SO₂", "Reduction", "No, colour returns in air"] },
        ],
      },
      practiceSet: [
        { prompt: "Does dry chlorine bleach?", answer: "No: it needs moisture" },
        { prompt: "How does SO₂ bleaching differ from chlorine bleaching?", answer: "SO₂ bleaches by reduction and is temporary" },
        { prompt: "What does MnO₂ give with conc. HCl?", answer: "Chlorine gas (with MnCl₂ and water)" },
      ],
      pyqExampleId: "8442864c-c79b-41bf-8fc8-fa5a33df1f35",
      traps: [
        {
          title: "Chlorine bleaching by reduction",
          body: "Chlorine bleaches by OXIDATION (nascent oxygen). It is SO₂ that bleaches by reduction.",
        },
      ],
    },
  ],
};
