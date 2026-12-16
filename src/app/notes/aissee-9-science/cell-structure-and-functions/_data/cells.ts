import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CE_CELLS_NOTE: SubtopicNote = {
  subtopicName: "Plant and Animal Cells",
  title: "Plant and Animal Cells",
  oneLineDefinition:
    "Every cell has a cell membrane, cytoplasm and a nucleus; plant cells also have a cell wall and chloroplasts; and the tiny parts inside a cell, the organelles, each do a job.",
  whyItMatters:
    "All five questions of the chapter are on this page: 3 EASY and 2 HARD. Three ask how a plant cell differs from an animal cell (the cell wall, and chloroplasts), and two ask about organelles (where they are found, and which ones have DNA).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9cece-parts",
      name: "Parts of a cell, plant and animal",
      intuition:
        "Peel a thin layer from an onion and look at it under a microscope: you see neat boxes with firm walls. Scrape the inside of your cheek and look again: the cells are rounder, with no firm wall. The onion cell is a plant cell, the cheek cell an animal cell.",
      definition:
        "- The **cell** is the basic unit of life. Robert Hooke first saw cells, in a slice of cork, in 1665.\n" +
        "- Every cell has three main parts: the **cell membrane** (a thin covering that lets some substances in and out), the **cytoplasm** (the jelly-like fluid inside), and the **nucleus** (controls the cell's work and holds the **chromosomes**).\n" +
        "- The nucleus is wrapped in a **nuclear membrane**. Cells without one, such as **bacteria**, are **prokaryotic**; cells with one are **eukaryotic**.\n" +
        "- **Only in plant cells:** a **cell wall** outside the cell membrane, and **chloroplasts** (plastids with green chlorophyll). Plant cells also have a **large vacuole**; animal cells have small ones or none.\n" +
        "- Both kinds have a cell membrane, cytoplasm, nucleus, nuclear membrane and mitochondria.",
      table: {
        columns: ["Part", "Plant cell", "Animal cell"],
        rows: [
          { cells: ["Cell membrane", "present", "present"] },
          { cells: ["Nucleus and nuclear membrane", "present", "present"] },
          { cells: ["Cell wall", "present", "absent"] },
          { cells: ["Chloroplasts", "present", "absent"] },
          { cells: ["Vacuole", "one large vacuole", "small or absent"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which part of a plant cell makes it green and lets it make food?",
        steps: ["Chloroplasts hold the green chlorophyll that traps sunlight for photosynthesis."],
        answer: "The chloroplasts",
      },
      practiceSet: [
        { prompt: "Which part of the cell controls all its activities?", answer: "The nucleus" },
        { prompt: "Name two parts present in a plant cell but not in an animal cell.", answer: "The cell wall and chloroplasts" },
        { prompt: "Who first saw cells, and in what?", answer: "Robert Hooke, in a slice of cork" },
        { prompt: "What are cells without a nuclear membrane, such as bacteria, called?", answer: "Prokaryotic cells" },
      ],
      pyqExampleId: "1db5d490-59a0-417f-866f-0430698c994e",
      traps: [
        {
          title: "Every cell has a membrane",
          body: "Both plant and animal cells have a cell membrane. The cell wall is the extra covering found only in plant cells.",
        },
        {
          title: "A nucleus does not separate plant from animal",
          body: "Both kinds of cell have a nucleus, a nuclear membrane and mitochondria. Only the cell wall and chloroplasts tell a plant cell apart.",
        },
        {
          title: "Cell wall is outside the membrane",
          body: "In a plant cell the cell wall lies outside the cell membrane; it does not replace it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9cece-organelles",
      name: "Organelles and what they do",
      intuition:
        "A cell is like a small factory. The nucleus is the office giving orders, mitochondria are the power plant, chloroplasts are the kitchen of a plant cell, and lysosomes are the clean-up crew. Each of these small working parts is an organelle.",
      definition:
        "- **Organelles** are small parts inside a cell, each with a job. They work together to keep the cell alive and to make new cells.\n" +
        "- They are found in **all eukaryotic cells**, including **single-celled** organisms such as **Amoeba** and **Paramecium**, not only in multicellular ones.\n" +
        "- **Mitochondria** release energy from food. **Chloroplasts** make food in plant cells. **Vacuoles** store water and other substances. **Lysosomes** hold juices that break down waste.\n" +
        "- **DNA**, the material of genes, is in the **nucleus**. **Mitochondria and chloroplasts** also have a little **DNA of their own**. **Lysosomes and vacuoles** have **no DNA**.",
      table: {
        columns: ["Organelle", "Job", "Own DNA"],
        rows: [
          { cells: ["Nucleus", "controls the cell; holds the chromosomes", "yes"] },
          { cells: ["Mitochondria", "release energy from food", "yes"] },
          { cells: ["Chloroplasts", "make food (plant cells only)", "yes"] },
          { cells: ["Vacuole", "stores water and substances", "no"] },
          { cells: ["Lysosomes", "break down waste", "no"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which organelle releases energy from food in a cell?",
        steps: ["The power plant of the cell is the mitochondrion."],
        answer: "Mitochondria",
      },
      practiceSet: [
        { prompt: "Do single-celled organisms such as Amoeba have organelles?", answer: "Yes" },
        { prompt: "Name two organelles, other than the nucleus, that have their own DNA.", answer: "Mitochondria and chloroplasts" },
        { prompt: "Which organelle stores water in a plant cell?", answer: "The vacuole" },
        { prompt: "Where in the cell are most of its genes kept?", answer: "In the nucleus" },
      ],
      pyqExampleId: "cf1c5a28-a098-44bd-a9de-b30d585a49e7",
      traps: [
        {
          title: "Organelles are not only in many-celled organisms",
          body: "Amoeba and Paramecium are single cells, and they still have a nucleus, mitochondria and other organelles.",
        },
        {
          title: "Not every organelle has DNA",
          body: "Only the nucleus, mitochondria and chloroplasts carry DNA. Lysosomes and vacuoles do not.",
        },
      ],
    },
  ],
};
