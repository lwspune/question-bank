import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_TRANSPORTATION_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Living Organisms",
  title: "Transportation in Living Organisms: From Cyclosis to Circulation",
  oneLineDefinition:
    "How simple organisms move materials by diffusion and cyclosis, and why larger animals need a circulating fluid.",
  whyItMatters:
    "One exercise question: the movement of cytoplasm in unicellular organisms (cyclosis).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-transport",
      name: "Transport in simple organisms",
      intuition:
        "In a tiny organism every cell is close to the outside, so diffusion is enough. A big body needs a pump and pipes.",
      definition:
        "All organisms exchange materials with their surroundings and between their parts. Where the body is small and parts are close together, **diffusion** and **active transport** between cells are enough.\n\n" +
        "- **Cyclosis:** the streaming movement of **cytoplasm** within a cell (intracellular transport), seen in *Amoeba*, *Paramoecium*, root hair cells and WBCs.\n" +
        "- **Sponges and coelenterates** circulate the surrounding water through body cavities.\n" +
        "- **Flatworms** show parenchymal circulation; **roundworms** have no blood vessels, and body-wall muscles move the body fluid.\n" +
        "- Higher animals use special fluids, **blood and lymph**, pumped by a heart.",
      table: {
        columns: ["Organism", "How materials move"],
        rows: [
          { cells: ["Amoeba, Paramoecium", "Cyclosis (cytoplasmic streaming)"] },
          { cells: ["Sponges, coelenterates", "Water circulated through body cavities"] },
          { cells: ["Flatworms", "Parenchymal circulation"] },
          { cells: ["Annelids to chordates", "Blood pumped by a heart"] },
        ],
      },
      pyqExampleId: "a367da5f-3362-49c8-a091-4e13ae0270cd",
      selfCheckExample: {
        prompt: "Why can a flatworm manage without a heart and blood?",
        steps: ["It is thin and flat, so every cell is close to the surface.", "Diffusion over short distances is enough."],
        answer: "Its cells are close enough to the surface for diffusion to supply them.",
      },
      practiceSet: [
        { prompt: "Movement of cytoplasm in unicellular organisms is called ...", answer: "Cyclosis" },
      ],
      traps: [
        {
          title: "Cyclosis is inside a cell",
          body: "**Cyclosis** moves materials **within one cell**. Circulation moves them **between** cells and organs.",
        },
      ],
    },
  ],
};
