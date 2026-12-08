import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_CE_CELL_NOTE: SubtopicNote = {
  subtopicName: "Cell Structure",
  title: "Cell Structure",
  oneLineDefinition:
    "A cell is the smallest unit of life: a membrane around cytoplasm and a nucleus, with small parts called organelles; plant cells add a cellulose wall, plastids and a large vacuole.",
  whyItMatters:
    "All 10 questions of the chapter are on this page: seven compare plant and animal cells (the cell wall, the large vacuole, plastids, centrioles), and three are about what an organelle does or holds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9cece-plantanimal",
      name: "Plant cells and animal cells",
      intuition:
        "A plant cell is like a box with a stiff outer wall and a big water tank inside, so plants stand up without bones. An animal cell has no wall and only small vacuoles, so it can change shape.",
      definition:
        "- **Cell wall**: outside the membrane, made of **cellulose**, only in **plant cells** (bacteria and fungi have walls of other materials).\n" +
        "- **Vacuole**: one **large central vacuole** in a mature plant cell, filling most of it; animal cells have small vacuoles or none.\n" +
        "- **Plastids** are the coloured bodies of plant cells: **chloroplasts** (green, chlorophyll), chromoplasts (red, yellow), leucoplasts (colourless, store food).\n" +
        "- **Centrioles** help in cell division in animal cells; higher plants lack them.",
      table: {
        columns: ["Part", "Plant cell", "Animal cell"],
        rows: [
          { cells: ["Cell wall", "Present (cellulose)", "Absent"] },
          { cells: ["Vacuole", "One large", "Small or none"] },
          { cells: ["Plastids", "Present", "Absent"] },
          { cells: ["Centrioles", "Absent", "Present"] },
          { cells: ["Cell membrane, nucleus, mitochondria", "Present", "Present"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is found in plant cells but not in animal cells: mitochondria or plastids?",
        steps: ["Mitochondria are in both."],
        answer: "Plastids",
      },
      practiceSet: [
        { prompt: "What is the plant cell wall made of?", answer: "Cellulose" },
        { prompt: "Name the green plastid.", answer: "Chloroplast" },
        { prompt: "Which cell part helps an animal cell divide?", answer: "Centriole" },
        { prompt: "Which cell would you expect to keep its shape better, a leaf cell or a cheek cell?", answer: "A leaf cell, because of its cell wall" },
      ],
      pyqExampleId: "30b4f030-2755-4e07-956f-b64123c3da35",
      traps: [
        {
          title: "Cell wall and cell membrane",
          body: "Every cell has a membrane. Only plant cells (and bacteria and fungi) add a wall outside it.",
        },
        {
          title: "Assuming every wall is cellulose",
          body: "Plant walls are cellulose; a bacterium's wall is made of a different material, and a fungus's of chitin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9cece-organelles",
      name: "What each organelle does",
      intuition:
        "A cell runs like a small factory: the nucleus is the office holding the plans (chromosomes), mitochondria are the power plant, ribosomes are the machines that build proteins, and the membrane is the gate deciding what comes in.",
      definition:
        "- **Cell membrane** (also called the **plasma membrane**): lets some substances in and out.\n" +
        "- **Nucleus**: holds the **chromosomes** (DNA, the genes); a cell with no nucleus, like a red blood cell, has no chromosomes.\n" +
        "- **Mitochondria** and **plastids** have their **own DNA** and ribosomes.\n" +
        "- **Lysosomes** digest waste; **Golgi bodies** pack and send materials; **ribosomes** make proteins.",
      table: {
        columns: ["Organelle", "Job"],
        rows: [
          { cells: ["Nucleus", "Controls the cell; holds chromosomes"] },
          { cells: ["Mitochondria", "Release energy (the powerhouse); own DNA"] },
          { cells: ["Chloroplast", "Photosynthesis; own DNA"] },
          { cells: ["Ribosome", "Makes proteins"] },
          { cells: ["Golgi body", "Packs and sends materials"] },
          { cells: ["Lysosome", "Breaks down waste (suicide bag)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which organelle is called the powerhouse of the cell?",
        steps: ["Read the table."],
        answer: "Mitochondria",
      },
      practiceSet: [
        { prompt: "Which organelle makes proteins?", answer: "Ribosome" },
        { prompt: "Which organelle is called the suicide bag?", answer: "Lysosome" },
        { prompt: "Where in the cell are the genes?", answer: "On the chromosomes in the nucleus" },
        { prompt: "Name a human cell with no nucleus.", answer: "A mature red blood cell" },
      ],
      pyqExampleId: "eecbd73d-a8fa-4df3-b268-4bea25731c81",
      traps: [
        {
          title: "Nuclear membrane for the cell's outer skin",
          body: "The nuclear membrane wraps only the nucleus. The membrane around the whole cell is a different one.",
        },
        {
          title: "Thinking only the nucleus has DNA",
          body: "Most DNA is in the nucleus, but mitochondria and chloroplasts carry a little of their own.",
        },
      ],
    },
  ],
};
