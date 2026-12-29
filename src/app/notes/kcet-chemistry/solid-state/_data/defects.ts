import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_SS_DEFECTS_NOTE: SubtopicNote = {
  subtopicName: "Defects and Magnetism",
  title: "Defects and Magnetism",
  oneLineDefinition:
    "What is missing or out of place in a crystal, and how solids behave in a magnet.",
  whyItMatters:
    "2 questions, both EASY.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccss-defects",
      name: "Point defects and magnetic order",
      intuition:
        "A small ion can slip into a gap between the others. If both ions are large, there is no gap that fits, so ions go missing in pairs instead.",
      definition:
        "- **Schottky**: equal numbers of both ions missing. Density **falls**. Ions of **similar size**: NaCl, KCl, CsCl, AgBr.\n" +
        "- **Frenkel** (dislocation): the small ion moves to a gap. Density **same**. Ions of **very different size**: ZnS, AgCl, AgBr, AgI.\n" +
        "- **AgBr** shows both.\n" +
        "- **F-centre**: an electron in place of a missing anion. It gives colour: NaCl yellow, LiCl pink, KCl violet.\n" +
        "- **Ferromagnetic**: Fe, Co, Ni, \\(\\mathrm{CrO_2}\\). **Antiferromagnetic**: MnO. **Ferrimagnetic**: \\(\\mathrm{Fe_3O_4}\\).",
      formula: {
        label: "Two defects",
        latex: "\\text{Schottky: density falls}\\qquad\\text{Frenkel: density same}",
      },
      authoredExample: {
        prompt: "A crystal of AB loses some A and an equal number of B ions. What happens to its density, and what is the defect?",
        steps: [
          "Mass goes down while the volume stays nearly the same.",
        ],
        answer: "Density falls, Schottky defect",
      },
      selfCheckExample: {
        prompt: "Why does zinc sulphide show the Frenkel defect?",
        steps: [
          "The zinc ion is much smaller than the sulphide ion, so it fits into a gap.",
        ],
        answer: "Large difference in ion size",
      },
      practiceSet: [
        { prompt: "Defect in NaCl?", answer: "Schottky" },
        { prompt: "Salt that shows both defects?", answer: "AgBr" },
        { prompt: "Colour of NaCl heated in sodium vapour?", answer: "yellow" },
        { prompt: "Magnetic behaviour of MnO?", answer: "antiferromagnetic" },
      ],
      pyqExampleId: "1125aa37-d952-45e2-a178-6497b70db309",
      traps: [
        {
          title: "Reason turned round",
          body: "\"Large difference in size\" is the reason why a Frenkel defect does occur. Alkali halides lack it because the sizes are close.",
        },
        {
          title: "Dislocation is Frenkel",
          body: "The question used the name dislocation defect. It is the Frenkel defect, where an ion leaves its place but stays in the crystal.",
        },
        {
          title: "Anti and ferri",
          body: "In both, neighbours point in opposite ways. In MnO they cancel fully; in \\(\\mathrm{Fe_3O_4}\\) the two sets are unequal, so some magnetism is left.",
        },
      ],
    },
  ],
};
