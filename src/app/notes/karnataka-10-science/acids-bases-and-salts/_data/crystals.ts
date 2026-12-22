import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_AB_CRYSTALS_NOTE: SubtopicNote = {
  subtopicName: "Water of Crystallisation",
  title: "Water of Crystallisation and Plaster of Paris",
  oneLineDefinition:
    "Crystals that look dry hold a fixed number of water molecules in each formula unit, their water of crystallisation; heating drives it off and changes the colour, and heating gypsum this way gives Plaster of Paris.",
  whyItMatters:
    "2 questions. A 2024 MCQ asked why ferrous sulphate crystals lose their green colour on heating. In 2026 the paper asked the meaning of water of crystallisation, with the salts used in fire extinguishers and for bleaching wood pulp.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsab-crystal-water",
      name: "Hydrated salts and their water",
      intuition:
        "A blue copper sulphate crystal feels dry, yet it is holding water locked inside its structure. Heat it and the water comes out as droplets, the crystal turns white, and a few drops of water bring the blue back.",
      definition:
        "- **Water of crystallisation** is the fixed number of water molecules present in one formula unit of a salt.\n" +
        "- **Copper sulphate:** CuSO₄·5H₂O is **blue**. Heated, it loses its water and turns **white**; water droplets appear in the tube. Adding a few drops of water makes it blue again.\n" +
        "- **Ferrous sulphate:** FeSO₄·7H₂O is **green**. On heating it loses its water and the green colour fades.\n" +
        "- **Washing soda** Na₂CO₃·10H₂O and **gypsum** CaSO₄·2H₂O also carry water of crystallisation.\n" +
        "- The dot in a formula such as CuSO₄·5H₂O means the water is part of the crystal, not that it is wet.",
      table: {
        columns: ["Hydrated salt", "Formula", "Water molecules", "On heating"],
        rows: [
          { cells: ["Copper sulphate", "CuSO₄·5H₂O", "5", "Blue turns white"] },
          { cells: ["Ferrous sulphate", "FeSO₄·7H₂O", "7", "Green colour fades"] },
          { cells: ["Washing soda", "Na₂CO₃·10H₂O", "10", "Loses its water"] },
          { cells: ["Gypsum", "CaSO₄·2H₂O", "2", "At 373 K gives Plaster of Paris"] },
        ],
      },
      practiceSet: [
        { prompt: "What colour is copper sulphate after its water of crystallisation is removed?", answer: "White" },
        { prompt: "How many molecules of water of crystallisation does gypsum have?", answer: "Two" },
        { prompt: "How can the blue colour of heated copper sulphate be brought back?", answer: "By adding a few drops of water to it" },
      ],
      pyqExampleId: "e75ec415-3aa8-4460-bbcc-37f5b33b1de7",
      traps: [
        {
          title: "Colour loss blamed on the salt breaking down",
          body: "The first change on heating is the loss of the water of crystallisation, and that is what removes the blue of copper sulphate or the green of ferrous sulphate. Ferrous sulphate breaks down into new products only on stronger heating, a separate change in Chemical Reactions and Equations.",
        },
        {
          title: "Water of crystallisation called moisture",
          body: "It is a fixed number of molecules in each formula unit, part of the crystal. Moisture is loose water on the surface.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsab-pop",
      name: "Gypsum and Plaster of Paris",
      intuition:
        "Plaster of Paris is gypsum with most of its water taken out. Give the water back and it sets hard as gypsum again, which is exactly what a plaster cast does on a broken arm.",
      definition:
        "- **Gypsum**, CaSO₄·2H₂O, heated at **373 K** loses water and becomes **calcium sulphate hemihydrate**, CaSO₄·½H₂O: **Plaster of Paris**.\n" +
        "- It is a **white powder**. Mixed with water it changes back to gypsum and sets as a **hard solid mass**.\n" +
        "- Half a water molecule per formula unit means **two formula units of CaSO₄ share one water molecule**.\n" +
        "- Uses: supporting fractured bones in the right position, making toys and decorative materials, and making surfaces smooth.\n" +
        "- Store it away from moisture, or it sets in the bag.",
      formula: {
        label: "Making and setting Plaster of Paris",
        latex: "\\text{CaSO}_4 \\cdot 2\\text{H}_2\\text{O} \\xrightarrow{373\\ \\text{K}} \\text{CaSO}_4 \\cdot \\tfrac{1}{2}\\text{H}_2\\text{O} + 1\\tfrac{1}{2}\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "How many water molecules does one formula unit of gypsum lose when it changes into Plaster of Paris? Write the equation for the setting of Plaster of Paris.",
        steps: [
          "Gypsum has 2 water molecules per formula unit; Plaster of Paris has \\(\\tfrac{1}{2}\\).",
          "Water lost: \\(2 - \\tfrac{1}{2} = 1\\tfrac{1}{2}\\) molecules per formula unit.",
          "Setting is the reverse: Plaster of Paris takes up \\(1\\tfrac{1}{2}\\) water molecules.",
          "\\(\\text{CaSO}_4 \\cdot \\tfrac{1}{2}\\text{H}_2\\text{O} + 1\\tfrac{1}{2}\\text{H}_2\\text{O} \\rightarrow \\text{CaSO}_4 \\cdot 2\\text{H}_2\\text{O}\\)",
        ],
        answer: "One and a half water molecules are lost; on setting the same amount is taken back to give gypsum",
      },
      practiceSet: [
        { prompt: "At what temperature is gypsum heated to make Plaster of Paris?", answer: "373 K" },
        { prompt: "What is the chemical name of Plaster of Paris?", answer: "Calcium sulphate hemihydrate" },
        { prompt: "What happens when Plaster of Paris is mixed with water?", answer: "It changes back to gypsum and sets as a hard solid mass" },
      ],
      traps: [
        {
          title: "Plaster of Paris heated too far in the answer",
          body: "Plaster of Paris is made at 373 K and keeps half a water molecule. Do not write it as anhydrous CaSO₄.",
        },
      ],
    },
  ],
};
