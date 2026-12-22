import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_SR_PISTIL_NOTE: SubtopicNote = {
  subtopicName: "Pistil, Megasporangium and Embryo Sac",
  title: "Pistil, Ovule and Embryo Sac",
  oneLineDefinition:
    "The parts of a pistil and of an anatropous ovule, the hilum where the ovule meets its stalk, megasporogenesis, and the 7-celled, 8-nucleate embryo sac that forms by three free nuclear divisions.",
  whyItMatters:
    "3 questions: a labelled diagram of an angiosperm ovule (2024), an MCQ on the part of the ovule joined to the funicle (2025), and a definition of megasporogenesis with a labelled mature embryo sac (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbsr-ovule-labels",
      name: "The pistil and the parts of an ovule",
      intuition:
        "An ovule is a seed in waiting, wrapped like a pea in two coats. A stalk ties it to the wall of the ovary, the coats leave a tiny door at one end for the pollen tube, and the opposite end is the base. Every label on the diagram is one of these: stalk, joint, coats, door, base, filling and the sac inside.",
      definition:
        "- The **gynoecium** may have one pistil (**monocarpellary**) or many (**multicarpellary**). Fused pistils are **syncarpous** (Papaver); free pistils are **apocarpous** (Michelia).\n" +
        "- Each pistil has a **stigma** (landing place for pollen), a **style** and a swollen **ovary** with an **ovarian cavity (locule)**, where the **placenta** bears the ovules.\n" +
        "- An ovary may hold one ovule (wheat, paddy, mango) or many (papaya, water melon, orchids).\n" +
        "- **Funicle:** the stalk that attaches the ovule to the placenta.\n" +
        "- **Hilum:** the region where the body of the ovule fuses with the funicle, the junction of the two.\n" +
        "- **Integuments:** one or two protective envelopes, covering all but a small opening, the **micropyle**.\n" +
        "- **Chalaza:** the basal part of the ovule, opposite the micropylar end.\n" +
        "- **Nucellus:** the mass of cells inside the integuments, with plenty of food. It holds the **embryo sac** (female gametophyte); an ovule usually has one embryo sac.\n" +
        "- **Draw:** an anatropous (bent) ovule with these labels, the embryo sac shown in the nucellus.",
      table: {
        columns: ["Label", "What it is"],
        rows: [
          { cells: ["Funicle", "Stalk joining the ovule to the placenta"] },
          {
            cells: ["Hilum", "Junction of the ovule body and the funicle"],
            noteAmber: "Board 2025 asked which part of the ovule is attached to the funicle.",
          },
          { cells: ["Integuments and micropyle", "Protective coats; the small opening they leave"] },
          { cells: ["Chalaza", "Base of the ovule, opposite the micropyle"] },
          {
            cells: ["Nucellus and embryo sac", "Food-rich tissue; the female gametophyte inside it"],
            noteAmber: "Board 2024 asked for a labelled diagram of a typical ovule.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A student labels the opening at the tip of the integuments as the chalaza. Correct the label and say where the chalaza really is.",
        steps: [
          "The small opening left by the integuments is the micropyle.",
          "The chalaza is the basal part, at the end opposite the micropyle.",
        ],
        answer: "The opening is the micropyle; the chalaza is the base opposite it",
      },
      practiceSet: [
        { prompt: "Name a plant with a syncarpous pistil.", answer: "Papaver" },
        { prompt: "What is the female gametophyte of an angiosperm called?", answer: "The embryo sac" },
        { prompt: "Name a plant whose ovary has many ovules.", answer: "Papaya (or water melon, or orchids)" },
      ],
      pyqExampleId: "61eac93c-0218-4812-bcbe-0e9c255a49e7",
      traps: [
        {
          title: "Hilum and funicle swapped",
          body: "The funicle is the stalk itself. The hilum is the point where the ovule body joins that stalk.",
        },
        {
          title: "An ovule diagram without the embryo sac",
          body: "The ovule diagram is marked on its labels. Show the embryo sac inside the nucellus, not only the outer coats.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbsr-embryo-sac",
      name: "Megasporogenesis and the mature embryo sac",
      intuition:
        "One surviving megaspore builds a whole house from a single nucleus. Its nucleus splits three times without building walls, giving eight nuclei. Only then are walls put up: three rooms at the door end, three at the far end, and one big central hall that keeps two nuclei.",
      definition:
        "- **Megasporogenesis:** the formation of megaspores from the **megaspore mother cell (MMC)**, a large diploid cell in the micropylar region of the nucellus. The MMC divides by **meiosis** into **four megaspores**.\n" +
        "- In most flowering plants only **one megaspore is functional**; the other three degenerate. Forming an embryo sac from one megaspore is **monosporic** development.\n" +
        "- The functional megaspore's nucleus divides by **mitosis** to form 2 nuclei, which move to opposite poles; two more mitoses give **4 and then 8 nuclei**. These divisions are **free nuclear** (no cell walls at once).\n" +
        "- After the 8-nucleate stage, cell walls form and the embryo sac is organised.\n" +
        "- **Micropylar end:** the **egg apparatus**: one **egg cell** and two **synergids**. The synergids have a **filiform apparatus** that guides the pollen tube into a synergid.\n" +
        "- **Chalazal end:** three **antipodal** cells.\n" +
        "- **Centre:** the large **central cell** with **two polar nuclei**.\n" +
        "- So a typical mature embryo sac is **8-nucleate but 7-celled**.",
      table: {
        columns: ["Position", "Cells", "Nuclei"],
        rows: [
          { cells: ["Micropylar end (egg apparatus)", "1 egg cell + 2 synergids", "3"] },
          { cells: ["Centre", "1 central cell", "2 polar nuclei"] },
          {
            cells: ["Chalazal end", "3 antipodals", "3"],
            noteAmber: "Board 2026 asked for megasporogenesis and a labelled mature embryo sac.",
          },
          { cells: ["Whole embryo sac", "7 cells", "8 nuclei"] },
        ],
      },
      selfCheckExample: {
        prompt: "An embryo sac shows 4 free nuclei and no cell walls yet. How many more mitotic divisions are needed before walls are laid down?",
        steps: [
          "The first mitosis gives 2 nuclei and the second gives 4.",
          "One more mitosis gives the 8 nuclei, after which cell walls form.",
        ],
        answer: "One more division",
      },
      practiceSet: [
        { prompt: "What is the role of the filiform apparatus?", answer: "It guides the pollen tube into the synergid" },
        { prompt: "How many antipodal cells does a typical embryo sac have, and at which end?", answer: "Three, at the chalazal end" },
        { prompt: "What is monosporic development of an embryo sac?", answer: "Formation of the embryo sac from a single megaspore" },
      ],
      pyqExampleId: "f5349dc2-bb0a-4ecc-be44-bbfd8521683f",
      traps: [
        {
          title: "Eight nuclei, so eight cells",
          body: "The central cell keeps two polar nuclei. So the embryo sac has 8 nuclei in only 7 cells.",
        },
        {
          title: "Antipodals at the micropyle",
          body: "The egg apparatus sits at the micropylar end, where the pollen tube enters. The antipodals are at the chalazal end.",
        },
      ],
    },
  ],
};
