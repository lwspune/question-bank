import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_AB_CRYSTAL_NOTE: SubtopicNote = {
  subtopicName: "Water of Crystallisation",
  title: "Water of Crystallisation and Plaster of Paris",
  oneLineDefinition:
    "Crystals of many salts carry a fixed number of water molecules; heating drives it off, and gypsum heated at 373 K becomes Plaster of Paris, which sets back into gypsum with water.",
  whyItMatters:
    "12 questions, ten of them from the board papers. The board asks how many molecules of water of crystallisation each salt carries (four times in 2025), what you see when blue copper sulphate or green ferrous sulphate crystals are heated, and how Plaster of Paris is made from gypsum and what it is used for.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsab-water-crystallisation",
      name: "Water of crystallisation",
      intuition:
        "Crystals that look perfectly dry can hold water locked inside them. Heat blue copper sulphate and droplets appear in the tube while the crystals turn white; add a few drops of water and the blue comes back.",
      definition:
        "- **Water of crystallisation** is the fixed number of water molecules present in one formula unit of a salt.\n" +
        "- Heating removes it: \\(\\text{CuSO}_4 \\cdot 5\\text{H}_2\\text{O} \\xrightarrow{\\text{Heat}} \\text{CuSO}_4 + 5\\text{H}_2\\text{O}\\). Blue crystals turn **white**, and water droplets form on the cooler part of the tube.\n" +
        "- Adding water to the white powder brings the **blue colour back**.\n" +
        "- Such crystals are not wet: the water is part of the crystal.",
      table: {
        columns: ["Salt", "Formula", "Water molecules", "Note"],
        rows: [
          { cells: ["Copper sulphate (blue vitriol)", "CuSO₄·5H₂O", "5", "Blue; white when heated"] },
          {
            cells: ["Ferrous sulphate (green vitriol)", "FeSO₄·7H₂O", "7", "Green; loses its water on heating"],
            pyqExampleId: "edaddc86-2e90-48df-8a31-996fef0e7f08",
          },
          {
            cells: ["Washing soda", "Na₂CO₃·10H₂O", "10", "The most among these"],
            pyqExampleId: "429ac7b0-5158-45b7-8b13-e663e01fc698",
          },
          { cells: ["Gypsum", "CaSO₄·2H₂O", "2", "Gives Plaster of Paris at 373 K"] },
          { cells: ["Plaster of Paris", "CaSO₄·½H₂O", "Half", "Two formula units share one water molecule"] },
          {
            cells: ["Baking soda, bleaching powder", "NaHCO₃, CaOCl₂", "None", "No water of crystallisation"],
            noteAmber: "Board 2025: of bleaching powder, Plaster of Paris, washing soda and baking soda, only the middle two carry water of crystallisation.",
            pyqExampleId: "8e00030a-49c1-4516-acc0-9efdc95737a3",
          },
        ],
      },
      practiceSet: [
        { prompt: "Define water of crystallisation and give two examples.", answer: "The fixed number of water molecules in one formula unit of a salt: CuSO₄·5H₂O, Na₂CO₃·10H₂O" },
        { prompt: "Why do blue copper sulphate crystals turn white on heating?", answer: "They lose their water of crystallisation" },
        { prompt: "Which salt has seven molecules of water of crystallisation?", answer: "Ferrous sulphate, FeSO₄·7H₂O" },
      ],
      pyqExampleId: "9ae9e7d7-6d1a-4b7e-9745-15cf2a9b3dea",
      traps: [
        {
          title: "Saying the droplets came from the air",
          body: "The water droplets come out of the crystals themselves: it is their water of crystallisation, driven off by the heat.",
        },
        {
          title: "Mixing up the numbers",
          body: "Copper sulphate 5, ferrous sulphate 7, washing soda 10, gypsum 2, Plaster of Paris one half.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsab-plaster",
      name: "Plaster of Paris",
      intuition:
        "Gently heat gypsum and it gives up most of its water, leaving a white powder. Mix that powder with water and it takes the water back and sets into hard gypsum again. That setting is what holds a broken bone in place.",
      definition:
        "- On heating **gypsum at 373 K**, it loses water molecules and becomes **calcium sulphate hemihydrate, CaSO₄·½H₂O**: Plaster of Paris.\n" +
        "- Plaster of Paris is a white powder. On mixing with water it changes back to **gypsum**, giving a hard solid mass.\n" +
        "- Only half a water molecule is shown because **two formula units of CaSO₄ share one molecule of water**.\n" +
        "- Uses: by doctors for **supporting fractured bones** in the right position; for making **toys** and **materials for decoration**; for **making surfaces smooth**.\n" +
        "- It must be stored in a **moisture-proof container**, or moisture in the air sets it into gypsum.",
      formula: {
        label: "Gypsum to Plaster of Paris",
        latex: "\\text{CaSO}_4 \\cdot 2\\text{H}_2\\text{O} \\xrightarrow{373\\ \\text{K}} \\text{CaSO}_4 \\cdot \\tfrac{1}{2}\\text{H}_2\\text{O} + 1\\tfrac{1}{2}\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Give the common name and chemical name of CaSO₄·½H₂O, describe how it is made, and write the equation for its reaction with water.",
        steps: [
          "Common name Plaster of Paris; chemical name calcium sulphate hemihydrate.",
          "It is made by heating gypsum at 373 K: \\(\\text{CaSO}_4 \\cdot 2\\text{H}_2\\text{O} \\xrightarrow{373\\ \\text{K}} \\text{CaSO}_4 \\cdot \\tfrac{1}{2}\\text{H}_2\\text{O} + 1\\tfrac{1}{2}\\text{H}_2\\text{O}\\).",
          "With water it sets back to gypsum: \\(\\text{CaSO}_4 \\cdot \\tfrac{1}{2}\\text{H}_2\\text{O} + 1\\tfrac{1}{2}\\text{H}_2\\text{O} \\rightarrow \\text{CaSO}_4 \\cdot 2\\text{H}_2\\text{O}\\).",
        ],
        answer: "Plaster of Paris, calcium sulphate hemihydrate",
      },
      practiceSet: [
        { prompt: "At what temperature is gypsum heated to make Plaster of Paris?", answer: "373 K (100 °C)" },
        { prompt: "Why should Plaster of Paris be stored in a moisture-proof container?", answer: "Moisture would make it set into hard gypsum" },
        { prompt: "Give two uses of Plaster of Paris.", answer: "Supporting fractured bones; making toys and decorative materials (also making surfaces smooth)" },
      ],
      pyqExampleId: "8b508a1a-4197-49a9-8d29-742a2470141a",
      traps: [
        {
          title: "Setting into Plaster of Paris",
          body: "Plaster of Paris with water becomes gypsum, CaSO₄·2H₂O. It is gypsum that is the hard solid mass.",
        },
        {
          title: "Unbalanced water in the equation",
          body: "Gypsum has 2 water molecules and Plaster of Paris one half, so 1½ (or 3/2) molecules come off, and the same 1½ go back on setting.",
        },
      ],
    },
  ],
};
