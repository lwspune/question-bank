import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_AB_CRYSTAL_NOTE: SubtopicNote = {
  subtopicName: "Water of Crystallisation",
  title: "Water of Crystallisation and Plaster of Paris",
  oneLineDefinition:
    "Some salt crystals hold a fixed number of water molecules in each formula unit; heat drives this water out, and plaster of Paris takes water back to set hard as gypsum.",
  whyItMatters:
    "3 questions, all written answers. Plaster of Paris came in 2024 (its formula, and why it turns hard with water, with the equation) and again in 2026 (what mixing water does, with the equation). The 2026 OR asked how copper sulphate and washing soda crystals differ in their water of crystallisation, and what heating does to the water and colour of copper sulphate.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsab-locked-water",
      name: "Hydrated salts and what heating does",
      intuition:
        "Blue copper sulphate crystals feel dry, yet heat them in a dry boiling tube and drops of water collect on the cooler part of the tube. That water was locked inside the crystal in a fixed amount.",
      definition:
        "- **Water of crystallisation** is the fixed number of water molecules present in one formula unit of a salt.\n" +
        "- It does not make the salt wet. The crystals look and feel dry.\n" +
        "- **Heating copper sulphate:** the crystals lose their water of crystallisation and the blue colour turns **white**. A few drops of water bring the blue colour back.\n" +
        "- To compare two salts, write each formula and the number of water molecules it holds.",
      table: {
        columns: ["Salt", "Formula", "Water molecules", "Colour of the crystal"],
        rows: [
          { cells: ["Hydrated copper sulphate", "CuSO₄·5H₂O", "5", "Blue; white once the water is driven out"] },
          { cells: ["Washing soda", "Na₂CO₃·10H₂O", "10", "White"] },
          { cells: ["Gypsum", "CaSO₄·2H₂O", "2", "White"] },
          { cells: ["Plaster of Paris", "CaSO₄·½H₂O", "Half a molecule per unit of CaSO₄", "White powder"] },
        ],
      },
      practiceSet: [
        { prompt: "Define water of crystallisation.", answer: "The fixed number of water molecules present in one formula unit of a salt" },
        { prompt: "What colour do heated copper sulphate crystals turn, and what brings the first colour back?", answer: "White; adding a few drops of water turns them blue again" },
        { prompt: "How many molecules of water of crystallisation does gypsum have?", answer: "Two: CaSO₄·2H₂O" },
      ],
      pyqExampleId: "7a84a454-0a13-4fce-8d74-faa30ba50450",
      traps: [
        {
          title: "Thinking hydrated crystals are wet",
          body: "The water is part of the crystal, held in a fixed number. The crystals are dry to touch.",
        },
        {
          title: "Saying the colour turns black",
          body: "Heated copper sulphate becomes white, the anhydrous salt. It is not burnt, and water restores the blue.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsab-plaster-sets",
      name: "Plaster of Paris and how it sets",
      intuition:
        "Gypsum gives up most of its water when gently heated and becomes a fine white powder. Wet that powder and it takes the water back, turning into gypsum again, this time as a hard solid mass.",
      definition:
        "- **Plaster of Paris** is **calcium sulphate hemihydrate, CaSO₄·½H₂O**: one water molecule shared by two units of CaSO₄.\n" +
        "- It is made by heating **gypsum, CaSO₄·2H₂O, at 373 K**.\n" +
        "- **With water** it changes back into gypsum and sets into a **hard solid mass**.\n" +
        "- **Uses:** doctors use it to support fractured bones in the right position; it is also used for toys, decoration materials and making surfaces smooth.\n" +
        "- It must be kept in a moisture-proof container, or the moisture in air sets it.",
      formula: {
        label: "Plaster of Paris with water",
        latex: "\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O} + 1\\tfrac{1}{2}\\text{H}_2\\text{O} \\rightarrow \\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "How is plaster of Paris made from gypsum? Give the temperature and the equation.",
        steps: [
          "Gypsum, CaSO₄·2H₂O, is heated at 373 K.",
          "It keeps only half a water molecule per unit of CaSO₄: \\(\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O} \\xrightarrow{373\\ \\text{K}} \\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O} + 1\\tfrac{1}{2}\\text{H}_2\\text{O}\\).",
          "Water lost per unit: 2 minus ½ = 1½ molecules.",
        ],
        answer: "Heat gypsum at 373 K; CaSO₄·2H₂O → CaSO₄·½H₂O + 1½H₂O",
      },
      selfCheckExample: {
        prompt: "Why is plaster of Paris stored in a moisture-proof container?",
        steps: [
          "Plaster of Paris takes up water and turns into hard gypsum.",
          "Moisture in the air would set it before use.",
        ],
        answer: "Moist air would change it into hard gypsum",
      },
      practiceSet: [
        { prompt: "Give the chemical name of plaster of Paris.", answer: "Calcium sulphate hemihydrate" },
        { prompt: "At what temperature is gypsum heated to make plaster of Paris?", answer: "373 K" },
        { prompt: "Give two uses of plaster of Paris.", answer: "Supporting fractured bones in the right position, and making toys or decoration materials" },
      ],
      pyqExampleId: "0549c730-be76-4c7f-8e3e-d75894afb343",
      traps: [
        {
          title: "Gypsum and plaster of Paris swapped",
          body: "Gypsum has two water molecules, CaSO₄·2H₂O. Plaster of Paris has half a molecule, CaSO₄·½H₂O. Setting turns plaster of Paris into gypsum, not the other way round.",
        },
        {
          title: "Setting without the equation",
          body: "When a question says \"explain with a chemical equation\", the word answer alone loses marks. Write the setting equation too.",
        },
      ],
    },
  ],
};
