import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_RP_ASEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Asexual Reproduction",
  title: "Asexual Reproduction",
  oneLineDefinition:
    "A single parent makes new individuals with no gametes: a cell splits by fission, a bud grows and breaks away, a cut piece regrows the whole body, or a plant part grows into a new plant.",
  whyItMatters:
    "9 questions. Three are one-mark parts: the way Amoeba reproduces (2023 MCQ), regeneration in Hydra as true or false (2024) and a budding blank (2025). The written ones define vegetative propagation and regeneration (2023, a question and its OR), give the reason vegetative propagation is used (2024), define tissue culture (2024), name two modes used by single-celled organisms (2025) and describe how a plant is grown by tissue culture (2026, 3 marks).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsrp-single-cell",
      name: "Fission and budding in single cells",
      intuition:
        "A one-celled organism has no organs to share out. It simply copies its DNA and divides, into two cells or into many, or it pushes out a small bud that becomes a new cell.",
      definition:
        "- **Asexual reproduction:** a new generation comes from **one parent**, with no gametes. The young are very like the parent.\n" +
        "- **Binary fission:** the cell divides into **two** daughter cells. **Amoeba** can split in any plane. **Leishmania** (the cause of kala-azar) has a whip-like structure at one end and splits in a fixed direction set by that structure.\n" +
        "- **Multiple fission:** the cell divides into **many** daughter cells at the same time. The malarial parasite **Plasmodium** does this.\n" +
        "- **Budding in yeast:** a small bud grows out of the cell, separates and grows further.\n" +
        "- In a \"name any two modes\" answer, give the mode with one organism each.",
      table: {
        columns: ["Mode", "How the cell divides", "Example"],
        rows: [
          { cells: ["Binary fission", "Into two equal cells", "Amoeba, Leishmania"] },
          { cells: ["Multiple fission", "Into many cells at once", "Plasmodium"] },
          { cells: ["Budding", "A small bud grows out and separates", "Yeast"] },
        ],
      },
      practiceSet: [
        { prompt: "Which organism splits into many daughter cells at the same time?", answer: "Plasmodium, the malarial parasite (multiple fission)" },
        { prompt: "Which disease is caused by Leishmania?", answer: "Kala-azar" },
        { prompt: "In which plane can Amoeba divide during binary fission?", answer: "In any plane" },
      ],
      pyqExampleId: "6e160c0c-62b5-4ce5-aeab-3f41c1128fab",
      traps: [
        {
          title: "Amoeba by multiple fission",
          body: "Amoeba and Leishmania divide into TWO (binary fission). Plasmodium is the example of dividing into many at once.",
        },
        {
          title: "Mode named without an organism",
          body: "Writing only \"fission\" and \"budding\" is half an answer. Add one organism to each: binary fission in Amoeba, budding in yeast.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsrp-regeneration",
      name: "Regeneration and budding in Hydra",
      intuition:
        "Some simple animals can rebuild a whole body from a small piece. Hydra can also grow a small copy of itself on its side, which falls off when it is ready.",
      definition:
        "- **Regeneration:** the ability of a fully grown organism to give rise to new individuals from its body parts. Cut **Hydra** or **Planaria** into many pieces and each piece grows into a complete organism.\n" +
        "- It is done by **specialised cells**. They multiply into a mass of cells, and these cells then change into the different cell types and tissues in an orderly way, called **development**.\n" +
        "- Regeneration is not the usual way these animals reproduce: they do not depend on being cut up.\n" +
        "- **Budding in Hydra:** repeated cell division at one spot makes an outgrowth, the **bud**. It grows into a tiny Hydra and, when fully mature, detaches and lives on its own.",
      table: {
        columns: ["Process", "What happens", "Example"],
        rows: [
          { cells: ["Regeneration", "A cut piece grows into a whole organism", "Planaria, Hydra"] },
          { cells: ["Budding", "An outgrowth grows into a new individual and detaches", "Hydra, yeast"] },
        ],
      },
      practiceSet: [
        { prompt: "Which cells carry out regeneration?", answer: "Specialised cells, which multiply and then change into the different tissues" },
        { prompt: "Name a flatworm that can regrow its whole body from a piece.", answer: "Planaria" },
        { prompt: "What does a bud on Hydra form from?", answer: "Repeated cell division at one particular spot on the body" },
      ],
      pyqExampleId: "8b1d8f23-29fa-4ce1-bcc4-c590f46092d9",
      traps: [
        {
          title: "Regeneration as the main way to reproduce",
          body: "Hydra and Planaria CAN regenerate, but most organisms do not wait to be cut up to reproduce. Hydra normally reproduces by budding.",
        },
        {
          title: "A definition with no example",
          body: "A 2-mark definition of regeneration needs an example too: Planaria or Hydra cut into pieces, each piece forming a full animal.",
        },
        {
          title: "Budding only in yeast",
          body: "Both yeast (one cell) and Hydra (many cells) reproduce by budding. A blank on budding accepts either.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsrp-vegetative",
      name: "Vegetative propagation",
      intuition:
        "A farmer does not wait for sugarcane seeds: a piece of stem planted in the field grows into a new plant. Roots, stems and leaves can all do this under the right conditions.",
      definition:
        "- **Vegetative propagation:** new plants grow from a **root, stem or leaf** of the parent plant, without seeds. It is a kind of asexual reproduction.\n" +
        "- Farmers use **layering** and **grafting** to grow sugarcane, roses and grapes.\n" +
        "- **Bryophyllum:** buds form in the notches along the edge of the leaf. They fall on the soil and grow into new plants.\n" +
        "- **Why it is used:** see the table. A \"write the reason\" answer gives at least two of these, each with its why.",
      table: {
        columns: ["Reason", "Explanation"],
        rows: [
          { cells: ["Seedless plants can still be grown", "Banana, orange, rose and jasmine have lost the capacity to produce seeds"] },
          { cells: ["Flowers and fruits come sooner", "The new plant does not start from a tiny seedling"] },
          { cells: ["The parent's qualities are kept", "Every new plant is genetically almost the same as the parent"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two methods farmers use to grow roses or grapes from the parent plant.", answer: "Layering and grafting" },
        { prompt: "Where do new buds form on a Bryophyllum leaf?", answer: "In the notches along the leaf margin" },
        { prompt: "Name two plants that have lost the capacity to produce seeds.", answer: "Any two of banana, orange, rose and jasmine" },
      ],
      pyqExampleId: "10d6c4a9-1124-4780-9c1e-0d073347d2bd",
      traps: [
        {
          title: "Calling it sexual reproduction",
          body: "No gametes and no seeds are involved, so vegetative propagation is ASEXUAL, even though it happens in flowering plants.",
        },
        {
          title: "Bryophyllum buds on the stem",
          body: "Bryophyllum's buds sit in the notches of the LEAF MARGIN, not on the stem or the root.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsrp-tissue-culture",
      name: "Tissue culture",
      intuition:
        "A few cells from the tip of one plant are enough to raise hundreds of plants in a laboratory, all free of disease. The trick is a clean nutrient medium and the right hormones.",
      definition:
        "- **Tissue culture:** new plants are grown from tissue or cells taken from the **growing tip** of a plant.\n" +
        "- The cells are placed in an **artificial medium**, where they divide quickly into a small group of cells, the **callus**.\n" +
        "- The callus goes into another medium with **hormones** for growth and differentiation, and forms **plantlets**.\n" +
        "- The plantlets are planted in **soil** and grow into mature plants.\n" +
        "- Many plants come from one parent in disease-free conditions. It is commonly used for **ornamental plants**.\n" +
        "- A 3-mark \"how\" answer writes these steps in order, one a line.",
      table: {
        columns: ["Step", "What is done", "Result"],
        rows: [
          { cells: ["1", "Cells taken from the growing tip", "Starting tissue"] },
          { cells: ["2", "Placed in an artificial medium", "A callus forms"] },
          { cells: ["3", "Callus moved to a medium with hormones", "Plantlets form"] },
          { cells: ["4", "Plantlets planted in soil", "Mature plants"] },
        ],
      },
      practiceSet: [
        { prompt: "From which part of a plant are cells taken for tissue culture?", answer: "From the growing tip" },
        { prompt: "What is a callus?", answer: "A small mass of cells formed when the cells divide in the artificial medium" },
        { prompt: "What is added to the second medium so the callus forms plantlets?", answer: "Hormones for growth and differentiation" },
      ],
      pyqExampleId: "6a7a2966-d273-4938-a938-835ea2f4aaf2",
      traps: [
        {
          title: "Plantlets straight from the cells",
          body: "The cells first form a CALLUS. Only after the callus gets hormones do plantlets appear. Skipping the callus loses a step mark.",
        },
        {
          title: "Tissue culture uses seeds",
          body: "No seeds are used. Tissue culture starts from cells of the growing tip, so it is a form of asexual reproduction.",
        },
      ],
    },
  ],
};
