import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_AB_CRYSTAL_NOTE: SubtopicNote = {
  subtopicName: "Water of Crystallisation",
  title: "Water of Crystallisation, Gypsum and Plaster of Paris",
  oneLineDefinition:
    "Many salt crystals hold a fixed number of water molecules in each formula unit; heating drives this water out, and gypsum heated at 373 K becomes plaster of Paris.",
  whyItMatters:
    "1 question: the 2026 paper asked what water of crystallisation is. A full answer is the definition plus one example with its formula.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsab-hydrate-water",
      name: "Water of crystallisation",
      intuition:
        "Crystals of some salts look and feel dry, yet they hold water locked inside them. Heat them and the water comes out as steam; the crystals often change colour as well. Add water back and the old colour returns.",
      definition:
        "- **Water of crystallisation:** the water molecules, always a fixed number, that are part of one formula unit of a salt crystal.\n" +
        "- **Examples:** copper sulphate CuSO₄·5H₂O (5 molecules, blue); washing soda Na₂CO₃·10H₂O (10 molecules); gypsum CaSO₄·2H₂O (2 molecules).\n" +
        "- Heated blue copper sulphate crystals lose their water and turn **white**; a few drops of water bring the blue colour back.\n" +
        "- **Plaster of Paris**, CaSO₄·½H₂O, is calcium sulphate hemihydrate. Hemi means half: there is one water molecule for every two units of CaSO₄. Gypsum heated at **373 K** gives it.\n" +
        "- Mixed with water, plaster of Paris sets into a hard solid mass of gypsum again.",
      formula: {
        label: "Gypsum heated at 373 K",
        latex: "\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O} \\xrightarrow{373\\ \\text{K}} \\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O} + \\tfrac{3}{2}\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "How many water molecules are lost when one formula unit of gypsum becomes plaster of Paris? Show it with the equation.",
        steps: [
          "Gypsum holds 2 water molecules: CaSO₄·2H₂O.",
          "Plaster of Paris holds half a water molecule: CaSO₄·½H₂O.",
          "Water lost = 2 − ½ = 1½ molecules: \\(\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O} \\rightarrow \\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O} + \\tfrac{3}{2}\\text{H}_2\\text{O}\\).",
        ],
        answer: "1½ water molecules for each formula unit of gypsum",
      },
      selfCheckExample: {
        prompt: "White powdered copper sulphate is kept in a dish and a few drops of water are added. What colour do you see, and why?",
        steps: [
          "White copper sulphate has lost its water of crystallisation.",
          "Water added back becomes water of crystallisation again, forming CuSO₄·5H₂O, which is blue.",
        ],
        answer: "It turns blue, because the salt takes back its water of crystallisation",
      },
      practiceSet: [
        { prompt: "Give the formula of gypsum and the number of water molecules in it.", answer: "CaSO₄·2H₂O; two water molecules" },
        { prompt: "Why should plaster of Paris be kept in a moisture-proof container?", answer: "It takes in moisture from the air and sets into hard gypsum" },
        { prompt: "What does 10H₂O in Na₂CO₃·10H₂O show?", answer: "Ten water molecules of crystallisation in each formula unit of washing soda" },
      ],
      pyqExampleId: "cdcf5547-7b6c-406d-b31a-e9aa65235771",
      traps: [
        {
          title: "Calling the crystals wet",
          body: "Water of crystallisation does not make a crystal wet. It is part of the crystal and is held in a fixed number.",
        },
        {
          title: "Gypsum and plaster of Paris swapped",
          body: "Gypsum is CaSO₄·2H₂O; plaster of Paris is CaSO₄·½H₂O. Plaster of Paris has less water because heating drove some out.",
        },
        {
          title: "A definition with no example",
          body: "Add one example with its formula, such as gypsum, CaSO₄·2H₂O, to complete the answer.",
        },
      ],
    },
  ],
};
