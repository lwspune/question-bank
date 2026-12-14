import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_RP_ASEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Asexual Reproduction",
  title: "Asexual Reproduction",
  oneLineDefinition:
    "One parent makes offspring without gametes: by fission in single cells, fragmentation in Spirogyra, regeneration in Planaria and Hydra, budding in Hydra and yeast, spores in Rhizopus, and vegetative propagation from roots, stems and leaves in plants.",
  whyItMatters:
    "58 questions, fifty-two of them from the board papers, the most of any page in this chapter. Fission, the other asexual modes and vegetative propagation were each asked every year from 2022 to 2026: matching each organism to its mode, Hydra budding and Rhizopus as labelled diagrams, Leishmania against Plasmodium, Bryophyllum's leaf buds, and the advantages of vegetative propagation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsrp-fission",
      name: "Fission: binary and multiple",
      intuition:
        "A single cell reproduces by simply splitting. Split once into two and it is binary fission; shut itself in a cyst and split into many at once and it is multiple fission.",
      definition:
        "- **Fission** is the division of a single-celled organism to form new individuals.\n" +
        "- **Binary fission**: the cell splits into **two equal halves**. In ***Amoeba*** the split can be in **any plane**; in ***Leishmania*** (which causes **kala-azar**) it is in a **definite orientation**, along a whip-like structure at one end of the cell.\n" +
        "- **Multiple fission**: the cell divides into **many daughter cells** at once. ***Plasmodium*** (the malarial parasite) does this, often inside a protective **cyst**, where the nucleus divides repeatedly before the cell divides.",
      table: {
        columns: ["Organism", "Mode", "Note"],
        rows: [
          { cells: ["Amoeba", "Binary fission", "In any plane"] },
          {
            cells: ["Leishmania", "Binary fission", "Definite orientation; causes kala-azar"],
            pyqExampleId: "e1769a40-1761-4be9-909c-dba0810a155b",
          },
          {
            cells: ["Plasmodium", "Multiple fission", "Malarial parasite; many cells at once"],
            noteAmber: "Board 2024: yeast buds, Leishmania and Paramoecium split in two; only Plasmodium shows multiple fission.",
          },
        ],
      },
      practiceSet: [
        { prompt: "How does binary fission differ from multiple fission?", answer: "Binary fission gives two daughter cells; multiple fission gives many at once" },
        { prompt: "Name the organism that divides by binary fission in a definite orientation.", answer: "Leishmania" },
        { prompt: "How does the malarial parasite reproduce?", answer: "By multiple fission" },
      ],
      pyqExampleId: "46620f15-bf55-4973-a906-7e6ee11c6a9c",
      traps: [
        {
          title: "Amoeba and Leishmania divide the same way",
          body: "Both use binary fission, but only Leishmania's split has a definite orientation.",
        },
        {
          title: "Yeast by fission",
          body: "Yeast reproduces by budding (board 2026).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsrp-asexual-modes",
      name: "Fragmentation, regeneration, budding and spore formation",
      intuition:
        "Each mode fits the body: a simple filament just breaks into pieces, a flatworm can regrow from a piece, a Hydra grows a small copy on its side, and a mould throws out light spores that wait for a damp slice of bread.",
      definition:
        "- **Fragmentation**: a mature ***Spirogyra*** filament breaks into **smaller pieces**, and each grows into a new individual.\n" +
        "- **Regeneration**: if ***Planaria*** or ***Hydra*** is cut into pieces, many pieces grow into **complete organisms**. Specialised cells **proliferate**, and from this mass of cells different cells change to become different tissues (**development**). Complex organisms cannot do this, because their cells are too specialised.\n" +
        "- **Budding**: in ***Hydra***, a **bud** grows out by repeated cell division at one site, becomes a tiny individual and **detaches** when mature. **Yeast** also buds.\n" +
        "- **Spore formation**: ***Rhizopus*** (bread mould) has thread-like **hyphae** (non-reproductive) and blob-like **sporangia** on stalks (reproductive). The sporangia hold **spores** with **thick walls** that protect them until they meet a **moist** surface, so the mould does not grow on dry bread.",
      table: {
        columns: ["Mode", "Example", "Key point"],
        rows: [
          { cells: ["Fragmentation", "Spirogyra", "Mature filament breaks into pieces"] },
          { cells: ["Regeneration", "Planaria, Hydra", "Each cut piece grows into a whole organism"] },
          {
            cells: ["Budding", "Hydra, yeast", "Outgrowth detaches as a new individual"],
            pyqExampleId: "5abdec8f-b450-4d59-86bc-af1386dd6cb4",
          },
          {
            cells: ["Spore formation", "Rhizopus", "Thick-walled spores in sporangia; need moisture"],
            noteAmber: "Board 2024: many spores plus moisture and nutrients spread bread mould fast; low temperature does not.",
            pyqExampleId: "c90fafdd-954d-46a0-87f4-4e50c53bb8d4",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name the two modes of asexual reproduction in Hydra.", answer: "Budding and regeneration" },
        { prompt: "Why does Rhizopus not grow on a dry slice of bread?", answer: "Its spores need moisture to germinate" },
        { prompt: "Why can complex organisms not reproduce by regeneration?", answer: "Their cells are highly specialised, so a body part cannot form a whole organism" },
        { prompt: "Name the thread-like structures of Rhizopus on bread.", answer: "Hyphae" },
      ],
      pyqExampleId: "714563ad-bdbf-47fc-89cc-6d395f4039e8",
      traps: [
        {
          title: "Spirogyra by regeneration",
          body: "Spirogyra fragments; Planaria regenerates (boards 2022 and 2025).",
        },
        {
          title: "Calling them all unicellular",
          body: "Hydra and Spirogyra are multicellular, Amoeba and Leishmania single cells. What such sets share is asexual reproduction (boards 2024 and 2026).",
        },
        {
          title: "Sporangia for the threads",
          body: "The threads are hyphae; sporangia are the blobs at their tips (board 2023).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsrp-vegetative",
      name: "Vegetative propagation",
      intuition:
        "A farmer who wants exactly the same banana again does not plant seeds; there are none worth planting. He grows the new plant from a piece of the old one, so it is a copy of its parent.",
      definition:
        "- In **vegetative propagation**, new plants grow from **roots, stems or leaves** under suitable conditions. **Layering** and **grafting** are used in agriculture (sugarcane, roses, grapes).\n" +
        "- ***Bryophyllum*** has **buds in the notches** along its leaf margins; when a leaf falls on moist soil, the buds grow into new plants.\n" +
        "- **Advantages**: plants bear **flowers and fruits earlier** than those grown from seeds; plants that have **lost the capacity to produce seeds** (banana, orange, rose, jasmine) can still be grown; all the new plants are **genetically similar** to the parent, so good qualities are kept.\n" +
        "- **Disadvantage**: there is little variation, so the plants cannot adapt to a change.",
      table: {
        columns: ["Plant", "Part used"],
        rows: [
          { cells: ["Bryophyllum", "Leaf (buds in its notches)"] },
          { cells: ["Potato", "Stem (tuber)"] },
          { cells: ["Money plant", "Stem"] },
          {
            cells: ["Sugarcane, rose, grapes", "Stem (layering, grafting)"],
            noteAmber: "Board 2023: rose with root is the wrong match.",
            pyqExampleId: "8d344f4b-98a3-4a7e-aa56-c1f9a5e99869",
          },
          {
            cells: ["Banana, orange, rose, jasmine", "Have lost the capacity to make seeds"],
            pyqExampleId: "88b6cf6e-6325-4ae6-9b7f-351041092f25",
          },
        ],
      },
      practiceSet: [
        { prompt: "Why is vegetative propagation practised for some plants?", answer: "They flower and fruit earlier, seedless plants can be grown, and the plants keep the parent's qualities" },
        { prompt: "Sugarcane does not produce seeds. How is it grown?", answer: "By vegetative propagation from stem cuttings" },
        { prompt: "How does Bryophyllum produce new plants?", answer: "Buds in the notches of its leaf grow into new plants" },
      ],
      pyqExampleId: "6c2340f0-1cda-4d37-bba9-7627199b4ea2",
      traps: [
        {
          title: "More variation from vegetative propagation",
          body: "The new plants are genetically similar to the parent; claiming more variation is the false statement (board 2025).",
        },
        {
          title: "Mustard or papaya by cuttings",
          body: "These are grown from seeds; sugarcane, roses and grapes are the vegetative examples (board 2024).",
        },
      ],
    },
  ],
};
