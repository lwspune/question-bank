import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_AB_CRYSTAL_NOTE: SubtopicNote = {
  subtopicName: "Water of Crystallisation",
  title: "Water of Crystallisation and Plaster of Paris",
  oneLineDefinition:
    "Some salt crystals hold a fixed number of water molecules; heating gypsum drives most of its water off and gives plaster of Paris, which sets hard again with water.",
  whyItMatters:
    "2 questions: a short note on plaster of Paris (2025) and its formula in an MCQ (2026). The papers ask plaster of Paris on the common salt page too: its formula and use, its setting with water, and why that setting is an exothermic chemical change.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsab-crystallisation",
      name: "Water of crystallisation and plaster of Paris",
      intuition:
        "Blue copper sulphate crystals feel dry, yet heating them drives off water and leaves a white powder. The water was locked inside the crystal in a fixed number of molecules per formula unit. Add water back and the blue colour returns.",
      definition:
        "- **Water of crystallisation:** the fixed number of water molecules present in one formula unit of a salt.\n" +
        "- Copper sulphate, CuSO₄·5H₂O, has 5; washing soda, Na₂CO₃·10H₂O, has 10; gypsum, CaSO₄·2H₂O, has 2.\n" +
        "- **Plaster of Paris** is calcium sulphate hemihydrate, CaSO₄·½H₂O: two formula units of CaSO₄ share one water molecule.\n" +
        "- It is made by heating gypsum at **373 K**. On mixing with water it sets into a hard solid mass of gypsum.\n" +
        "- **Uses:** plaster for supporting fractured bones in the right position, toys, materials for decoration, and making surfaces smooth.",
      formula: {
        label: "Gypsum to plaster of Paris at 373 K",
        latex: "\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O} \\xrightarrow{373\\ \\text{K}} \\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O} + 1\\tfrac{1}{2}\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Blue crystals of copper sulphate are heated in a dry test tube. What do you see? What happens when a few drops of water are added to the residue?",
        steps: [
          "The crystals lose their water of crystallisation: \\(\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O} \\rightarrow \\text{CuSO}_4 + 5\\text{H}_2\\text{O}\\).",
          "Water drops collect at the cooler mouth of the tube, and the blue crystals turn white.",
          "Adding water back restores the water of crystallisation, so the white powder turns blue again.",
        ],
        answer: "Blue crystals turn white as water is lost; blue again when water is added",
      },
      practiceSet: [
        { prompt: "Write the equation for the setting of plaster of Paris.", answer: "CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O" },
        { prompt: "Why must plaster of Paris be stored in a moisture-proof container?", answer: "It takes up water from moist air and sets into hard gypsum" },
        { prompt: "How many water molecules does one formula unit of gypsum hold?", answer: "Two" },
      ],
      pyqExampleId: "7f2b9496-de6a-4994-ae9a-9ecbbb2a162f",
      traps: [
        {
          title: "Writing gypsum's formula for plaster of Paris",
          body: "Gypsum is CaSO₄·2H₂O; plaster of Paris is CaSO₄·½H₂O. An MCQ offers both, and CaSO₄·H₂O as a third trap.",
        },
        {
          title: "Heating gypsum too strongly",
          body: "Plaster of Paris is made at 373 K. A short note must give this temperature with the equation.",
        },
      ],
    },
  ],
};
