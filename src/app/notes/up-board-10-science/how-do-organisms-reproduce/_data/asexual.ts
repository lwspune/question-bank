import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_RP_ASEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Asexual Reproduction",
  title: "Asexual Reproduction",
  oneLineDefinition:
    "One parent, no gametes: single cells split by fission or bud off, simple organisms fragment, regenerate or make spores, and many plants grow from a stem, leaf or root.",
  whyItMatters:
    "16 questions, ten of them MCQs that pair an organism with its method (Amoeba with fission, Hydra with budding, Planaria with regeneration, Spirogyra with fragmentation, Bryophyllum with leaf buds). The written ones are notes on spore formation in Rhizopus (2025, twice) and Bryophyllum (2025), vegetative propagation with its advantages (2025), methods in unicellular organisms (2025), and regeneration and budding with a diagram (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utsrp-fission",
      name: "Reproduction in unicellular organisms",
      intuition:
        "A single cell has the simplest way to make two of itself: copy its nucleus and split down the middle. Some split into two, some into many at once, and some pinch off a small bud.",
      definition:
        "- In all these methods there is **one parent** and no gametes; the offspring are almost exact copies of the parent.\n" +
        "- **Binary fission:** the cell divides into two halves. In **Amoeba** it can happen in any plane; in **Leishmania** (kala-azar), which has a whip-like flagellum, it happens in a definite plane. Paramecium, Euglena and bacteria also divide this way.\n" +
        "- **Multiple fission:** the cell divides into many daughter cells at once. **Plasmodium** (malaria) forms a cyst; the nucleus divides many times inside and many cells are released.\n" +
        "- **Budding in yeast:** a small bud grows on the cell, gets a nucleus and separates (or stays as a chain).\n" +
        "- Diagrams show Amoeba splitting in two, a Plasmodium cyst releasing many cells, and a budding yeast cell.",
      table: {
        columns: ["Method", "Organism"],
        rows: [
          { cells: ["Binary fission", "Amoeba, Paramecium, Euglena, Leishmania, bacteria"] },
          { cells: ["Multiple fission", "Plasmodium"] },
          { cells: ["Budding", "Yeast"] },
        ],
      },
      practiceSet: [
        { prompt: "How does multiple fission differ from binary fission?", answer: "The cell divides into many daughter cells at once instead of two" },
        { prompt: "Name the organism that causes malaria and its method of reproduction.", answer: "Plasmodium; multiple fission" },
        { prompt: "In which organism does binary fission happen in a definite plane?", answer: "Leishmania" },
      ],
      pyqExampleId: "f578bce5-f3d5-415a-8e1c-673be9c8d7e3",
      traps: [
        {
          title: "Plasmodium in binary fission",
          body: "Plasmodium uses MULTIPLE fission. Amoeba and Paramecium use binary fission.",
        },
        {
          title: "No examples or diagrams",
          body: "\"Describe methods in unicellular organisms with examples\" wants each method with its organism, and simple diagrams if asked.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsrp-asexual-modes",
      name: "Budding, regeneration, fragmentation and spores",
      intuition:
        "Simple many-celled organisms have their own tricks: grow a small copy on the side (Hydra), regrow a whole body from a piece (Planaria), fall apart into pieces that each grow (Spirogyra), or scatter tiny tough cells into the air (bread mould).",
      definition:
        "- **Budding (Hydra):** repeated cell division at one spot makes a bud, which grows into a tiny Hydra and breaks off when mature.\n" +
        "- **Regeneration (Planaria, Hydra):** if the body is cut into pieces, many pieces grow into complete organisms. Specialised cells multiply and then turn into the various tissues in order.\n" +
        "- **Fragmentation (Spirogyra):** the filament breaks into pieces, each growing into a new individual.\n" +
        "- **Spore formation (Rhizopus, bread mould):** thread-like **hyphae** carry blob-like **sporangia** at their tips, full of **spores**. Thick walls protect the spores until they land on a moist surface, where each grows into a new Rhizopus.",
      table: {
        columns: ["Method", "Organism"],
        rows: [
          { cells: ["Budding", "Hydra (and yeast)"] },
          { cells: ["Regeneration", "Planaria, Hydra"] },
          { cells: ["Fragmentation", "Spirogyra"] },
          { cells: ["Spore formation", "Rhizopus (bread mould)"] },
        ],
      },
      practiceSet: [
        { prompt: "What protects the spores of Rhizopus?", answer: "Their thick walls" },
        { prompt: "Name an organism that reproduces by fragmentation.", answer: "Spirogyra" },
        { prompt: "What is regeneration?", answer: "The ability to grow a complete organism from a body part" },
      ],
      pyqExampleId: "b8e1d96f-e8fb-4b99-ae1e-06c09c6ef722",
      traps: [
        {
          title: "Pairing by guesswork",
          body: "The matching MCQs swap the pairs: Planaria is regeneration (not vegetative propagation), Spirogyra is fragmentation (not budding), Hydra is budding.",
        },
        {
          title: "Regeneration and fragmentation confused",
          body: "In fragmentation the organism breaks up ON ITS OWN when mature. Regeneration is regrowing from a piece after the body is cut.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsrp-vegetative",
      name: "Vegetative propagation and tissue culture",
      intuition:
        "Gardeners grow roses from a cut stem and potatoes from the eyes of a potato, not from seed. Any plant part with a bud can make a whole new plant, an exact copy of the parent.",
      definition:
        "- **Vegetative propagation:** new plants grow from a vegetative part of the parent (root, stem or leaf), without seeds.\n" +
        "- **Examples:** Bryophyllum (buds in the notches along the leaf margin grow into plants when the leaf falls on moist soil); potato (eyes of the tuber); sugarcane, rose and grapes (stem cutting, layering, grafting).\n" +
        "- **Tissue culture:** cells from the growing tip of one plant are grown in an artificial medium under **sterile, infection-free** conditions to give many plants. Used for ornamental plants.",
      table: {
        columns: ["Advantage", "Why"],
        rows: [
          { cells: ["Seedless plants can be grown", "Banana, orange, rose, jasmine have lost the power to make seeds"] },
          { cells: ["Flowers and fruits come earlier", "No waiting for a seedling to grow"] },
          { cells: ["Good characters are kept", "New plants are genetically like the parent"] },
          { cells: ["Quick and cheap", "Many plants from one parent"] },
        ],
      },
      practiceSet: [
        { prompt: "In which plant do buds grow along the margin of the leaf?", answer: "Bryophyllum" },
        { prompt: "How is rose usually grown?", answer: "By vegetative propagation (stem cuttings, layering, grafting)" },
        { prompt: "What is tissue culture?", answer: "Growing many plants from a few cells of one plant in a sterile nutrient medium" },
      ],
      pyqExampleId: "77c3bc6e-6f0b-4c61-a89d-56087456c7fc",
      traps: [
        {
          title: "Bryophyllum by fragmentation",
          body: "Bryophyllum grows new plants from LEAF BUDS: vegetative propagation, not fragmentation.",
        },
        {
          title: "Advantages without the definition",
          body: "\"What is vegetative propagation? Write its advantages\" needs the definition with an example first, then the advantages.",
        },
      ],
    },
  ],
};
