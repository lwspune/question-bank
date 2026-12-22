import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_AB_CRYSTAL_NOTE: SubtopicNote = {
  subtopicName: "Water of Crystallisation",
  title: "Water of Crystallisation and Plaster of Paris",
  oneLineDefinition:
    "Some salt crystals hold a fixed number of water molecules; gypsum heated at 373 K loses part of its water and becomes plaster of Paris, which sets hard with water.",
  whyItMatters:
    "2 questions, both MCQs from 2024: the chemical name of plaster of Paris, and the substance used as a cast for broken bones. Both turn on the same compound, so learn its name, formula and uses together.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsab-gypsum-to-plaster",
      name: "Water of crystallisation, gypsum and plaster of Paris",
      intuition:
        "A salt crystal can be bone dry to the touch and still carry water built into it. Heating gypsum gently drives out most of that water. What is left is plaster of Paris, a white powder that grabs water again and turns back into hard gypsum.",
      definition:
        "- **Water of crystallisation** is the fixed number of water molecules present in one formula unit of a salt.\n" +
        "- Blue copper sulphate crystals, CuSO₄·5H₂O, hold 5 water molecules. Heated, they lose this water and turn white.\n" +
        "- **Gypsum** is calcium sulphate dihydrate, CaSO₄·2H₂O.\n" +
        "- **Plaster of Paris** is calcium sulphate **hemihydrate**, CaSO₄·½H₂O. \"Hemi\" means half: two formula units of CaSO₄ share one water molecule.\n" +
        "- Gypsum heated at **373 K** gives plaster of Paris.\n" +
        "- Plaster of Paris mixed with water changes back into gypsum, a hard solid mass.",
      formula: {
        label: "Plaster of Paris with water",
        latex: "\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O} + 1\\tfrac{1}{2}\\text{H}_2\\text{O} \\rightarrow \\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "How many molecules of water must one formula unit of plaster of Paris take up to become gypsum? Show it with the equation.",
        steps: [
          "Plaster of Paris: CaSO₄·½H₂O, half a water molecule.",
          "Gypsum: CaSO₄·2H₂O, two water molecules.",
          "Water taken up = 2 − ½ = 1½ molecules: \\(\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O} + 1\\tfrac{1}{2}\\text{H}_2\\text{O} \\rightarrow \\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}\\).",
        ],
        answer: "1½ molecules of water for each formula unit",
      },
      selfCheckExample: {
        prompt: "Blue copper sulphate crystals are heated in a dry test tube. What two changes do you see, and why?",
        steps: [
          "Water drops appear on the cooler part of the tube: the crystals lose their water of crystallisation.",
          "The blue crystals turn white, because the salt without its water is white.",
        ],
        answer: "Water drops form and the crystals turn from blue to white, as the water of crystallisation is lost",
      },
      practiceSet: [
        { prompt: "How many water molecules of crystallisation are there in one formula unit of gypsum?", answer: "Two" },
        { prompt: "At what temperature is gypsum heated to make plaster of Paris?", answer: "373 K" },
        { prompt: "What is the chemical name of gypsum?", answer: "Calcium sulphate dihydrate, CaSO₄·2H₂O" },
      ],
      pyqExampleId: "0c2becb9-f628-49d6-9a56-4cc04d6dcdfa",
      traps: [
        {
          title: "Hemihydrate read as monohydrate",
          body: "Hemi means half. Plaster of Paris is calcium sulphate HEMIhydrate, with half a water molecule per formula unit, not one.",
        },
        {
          title: "Plaster of Paris and gypsum swapped",
          body: "Gypsum, CaSO₄·2H₂O, has more water. Plaster of Paris, CaSO₄·½H₂O, has less, because heating drove water out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsab-plaster-uses",
      name: "Uses of plaster of Paris",
      intuition:
        "Plaster of Paris is useful because it starts as a soft paste and sets into a hard mass within minutes. Anything that needs to be shaped wet and then hold firm, a broken arm or a toy, can use it.",
      definition:
        "- Doctors use plaster of Paris as a **cast to support fractured bones** in the right position.\n" +
        "- It is used for making toys and materials for decoration, and for making surfaces smooth.\n" +
        "- It must be stored in a moisture-proof container, because moisture in the air makes it set.",
      table: {
        columns: ["Use", "Why plaster of Paris works"],
        rows: [
          { cells: ["Cast for broken bones", "Sets into a hard mass and holds the bone in place"], pyqExampleId: "72ed0ae2-a6c5-4d65-86fd-03283f429575", noteAmber: "Board 2024 asked which substance is used as a cast in surgery." },
          { cells: ["Toys and decorative items", "The paste takes any shape before it sets"] },
          { cells: ["Smoothing surfaces", "The paste spreads evenly and then sets hard"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is plaster of Paris kept in an air-tight, moisture-proof container?", answer: "Moisture in the air would make it set into hard gypsum" },
        { prompt: "Name two uses of plaster of Paris other than a cast for bones.", answer: "Making toys and decorative items; making surfaces smooth" },
      ],
      pyqExampleId: "72ed0ae2-a6c5-4d65-86fd-03283f429575",
      traps: [
        {
          title: "Gypsum as the bone cast",
          body: "The doctor applies plaster of Paris. It becomes gypsum only after setting. In the MCQ, \"gypsum\" is the trap option.",
        },
        {
          title: "Washing soda or quick lime for a cast",
          body: "Neither sets into a hard mass with water. Washing soda is a cleaning agent and quick lime reacts with water giving heat.",
        },
      ],
    },
  ],
};
