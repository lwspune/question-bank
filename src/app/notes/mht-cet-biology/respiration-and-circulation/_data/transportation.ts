import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_TRANSPORTATION_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Living Organisms",
  title: "Transportation in Living Organisms",
  oneLineDefinition:
    "How simple organisms move materials without blood: diffusion and active transport, cyclosis inside a cell, and water, parenchyma or body-wall movement in sponges, flatworms and roundworms.",
  whyItMatters:
    "1 question, MODERATE, from the 2026 shifts: a two-statement item that turns on one word, \"passive\" put in place of \"active\" transport. Read the book's sentence exactly; that is the whole page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-simple-transport",
      name: "Transport without a circulatory system",
      intuition:
        "If every cell is close to the outside, materials can simply spread or be pumped from cell to cell. A pump and pipes are needed only when the body is too thick for that.",
      definition:
        "- Every living thing exchanges materials with its surroundings and between its parts, and gives out its wastes.\n" +
        "- In simple organisms transport between cells is by **diffusion and active transport**. This works where the **body surface is large** and the **distances inside the body are extremely small**.\n" +
        "- **Cyclosis:** streaming of cytoplasm, for transport **within a cell** (intracellular), seen in Paramoecium, Amoeba, root hair cells and WBCs.\n" +
        "- **Extracellular transport:** in **sponges and coelenterates** the surrounding water circulates through the body cavities; **flatworms** have **parenchymal circulation**; **roundworms** have no blood vessels, and the body fluid is moved around the viscera by **contraction of the body wall muscles**.",
      table: {
        columns: ["Organism", "How materials move"],
        rows: [
          { cells: ["Amoeba, Paramoecium, root hair cells", "Cyclosis (cytoplasmic streaming), inside the cell"] },
          { cells: ["Simple multicellular organisms", "Diffusion and active transport between cells"], pyqExampleId: "d15d8140-a5f5-44fe-942f-1f1aab072854" },
          { cells: ["Sponges, coelenterates", "Surrounding water circulated through body cavities"] },
          { cells: ["Flatworms", "Parenchymal circulation"] },
          { cells: ["Roundworms", "Body fluid moved by body wall contraction; no blood vessels"] },
        ],
      },
      pyqExampleId: "d15d8140-a5f5-44fe-942f-1f1aab072854",
      selfCheckExample: {
        prompt: "A roundworm has no heart and no blood vessels. How does its body fluid reach its organs?",
        steps: [
          "Roundworms rely on extracellular transport without vessels.",
          "Contractions of the body wall and its muscles push the fluid around the viscera.",
        ],
        answer: "By contraction of the body wall muscles, which moves the fluid around the viscera.",
      },
      practiceSet: [
        { prompt: "What is the streaming movement of cytoplasm called?", answer: "Cyclosis" },
        { prompt: "Which kind of circulation do flatworms show?", answer: "Parenchymal circulation" },
        { prompt: "Is cyclosis transport within a cell or between cells?", answer: "Within a cell (intracellular transport)" },
        { prompt: "In sponges, what is circulated through the body cavities?", answer: "The surrounding water" },
      ],
      traps: [
        {
          title: "Active, not passive",
          body: "The book's words are **diffusion and active transport**. A statement saying **passive** transport is the false one, even though the rest of it reads correctly.",
        },
      ],
    },
  ],
};
