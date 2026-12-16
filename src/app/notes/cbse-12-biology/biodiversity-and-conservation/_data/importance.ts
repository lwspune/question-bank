import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_BC_IMPORTANCE_NOTE: SubtopicNote = {
  subtopicName: "Importance of Species Diversity",
  title: "Importance of Species Diversity",
  oneLineDefinition:
    "Communities with more species tend to be more stable and productive, as Tilman's plots suggest, and Ehrlich's rivet popper analogy shows why losing species, especially key ones, weakens an ecosystem.",
  whyItMatters:
    "8 questions, 7 of them from board papers: four in 2022, one in 2024 and two in 2025. The board asks what Tilman's experiments showed and what Ehrlich's rivet popper hypothesis means.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbbc-stability",
      name: "Species richness, stability and the rivet popper",
      intuition:
        "An aircraft can lose a few rivets and still fly, but not too many, and never the ones holding the wings.",
      definition:
        "- For decades ecologists believed that communities with **more species** tend to be **more stable**. A **stable community** should not vary too much in productivity from year to year; it must be **resistant or resilient** to occasional disturbances; and it must resist **invasions by alien species**.\n" +
        "- **David Tilman's** long-term experiments with **outdoor plots** found that plots with **more species showed less year-to-year variation in total biomass**, and that increased diversity contributed to **higher productivity**.\n" +
        "- Rich biodiversity is essential for ecosystem health and for the survival of the human race.\n" +
        "- The Stanford ecologist **Paul Ehrlich's** **'rivet popper hypothesis'**: in an airplane (ecosystem), all parts are joined by thousands of rivets (species). Passengers popping rivets (species going extinct) may not affect flight safety at first, but as more go the plane becomes dangerously weak. Which rivet is lost also matters: rivets on the **wings** (**key species** driving major ecosystem functions) matter more than those on seats or windows.",
      table: {
        columns: ["In Ehrlich's analogy", "Stands for"],
        rows: [
          { cells: ["The airplane", "The ecosystem"] },
          {
            cells: ["Each rivet", "A species"],
            pyqExampleId: "3f96e726-a559-4853-92e2-21cc9635c4d8",
            noteAmber: "Board 2022: the message of the rivet popper hypothesis.",
          },
          { cells: ["Popping a rivet", "A species becoming extinct"] },
          {
            cells: ["Rivets on the wings", "Key species that drive major ecosystem functions"],
            pyqExampleId: "7e99ec42-7ef7-4581-91a4-3af1c2b2c2d4",
            noteAmber: "Board 2022: why some species matter more to ecosystem services.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A forest loses three species of rare moths and nothing obvious changes. Then it loses the one tree species most of its animals depend on, and the forest declines. How does Ehrlich's analogy explain the difference?",
        steps: [
          "Losing a few rivets on seats or windows does not bring the plane down: the moths were not key species.",
          "Losing rivets on the wings is critical: a key species drives major ecosystem functions.",
        ],
        answer: "The moths were like seat rivets; the tree was a wing rivet, a key species",
      },
      practiceSet: [
        { prompt: "Name the three features of a stable community.", answer: "Little year-to-year variation in productivity; resistant or resilient to disturbances; resistant to invasion by alien species" },
        { prompt: "Besides stability, what else did Tilman find greater diversity gave?", answer: "Higher productivity" },
      ],
      pyqExampleId: "d27b979a-6083-43f8-80b2-67b8e2470bd3",
      traps: [
        {
          title: "Tilman measured biomass variation",
          body: "Tilman's plots with more species showed less year-to-year variation in total biomass, and higher productivity.",
        },
        {
          title: "Not every species is equal",
          body: "In the rivet popper analogy, the loss of key species (wing rivets) is far more serious than the loss of others.",
        },
      ],
    },
  ],
};
