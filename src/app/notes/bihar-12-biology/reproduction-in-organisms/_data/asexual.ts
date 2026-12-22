import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_RO_ASEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Asexual Reproduction",
  title: "Asexual Reproduction: Fission, Budding, Spores and Vegetative Propagation",
  oneLineDefinition:
    "In asexual reproduction one parent gives rise to offspring that are exact copies of it, by binary fission, budding, spores or gemmules in simple organisms, and by vegetative propagules such as tubers, rhizomes, bulbs and offsets in plants.",
  whyItMatters:
    "5 questions on this page, all one-mark MCQs: the structure that is not a plant propagule and the plant called the Terror of Bengal (2024), and the plant that grows from a tuber, the way sugarcane is planted and the way Amoeba divides in good conditions (2025). Each one pairs an organism with its method, so learn the pairs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbro-fission",
      name: "Fission, budding and asexual spores",
      intuition:
        "A single cell can copy itself simply by splitting in two. Slightly bigger bodies grow a small outgrowth that breaks away, or release tiny spores that each grow into a new individual. No partner is needed, so every offspring carries the parent's genes unchanged.",
      definition:
        "- In **asexual reproduction** a **single individual** produces offspring. The offspring are identical to one another and to the parent, so they form a **clone** (individuals alike in form and in genes).\n" +
        "- In protists and monerans the **parent cell itself divides into two**, and each half grows into a new individual. This is **binary fission** (Amoeba, Paramecium).\n" +
        "- In unfavourable conditions **Amoeba** withdraws its pseudopodia and secretes a hard wall around itself (a **cyst**). Inside, it divides by **multiple fission** into many small amoebae, which are released when conditions improve and the wall bursts.\n" +
        "- In **yeast** the division is **unequal**: small **buds** form, stay attached at first, and later separate. **Hydra** also forms buds on its body.\n" +
        "- Many algae and fungi form special asexual structures: **zoospores** (tiny motile spores) in **Chlamydomonas**, **conidia** in **Penicillium**, and **gemmules** in **sponges**.\n" +
        "- Asexual reproduction is the common method in organisms of simple build, such as algae and fungi. Many of them shift to sexual reproduction just before conditions turn harsh.",
      table: {
        columns: ["Organism", "Method", "What forms"],
        rows: [
          {
            cells: ["Amoeba, in favourable conditions", "Binary fission", "Two daughter amoebae"],
            pyqExampleId: "cf57196b-d917-4bd7-9b00-1f68b750af24",
            noteAmber: "Board 2025 asked how Amoeba reproduces in favourable conditions.",
          },
          { cells: ["Amoeba, in unfavourable conditions", "Encystation, then multiple fission", "Many small amoebae, freed when the cyst wall bursts"] },
          { cells: ["Paramecium", "Binary fission", "Two daughter cells"] },
          { cells: ["Yeast", "Budding (unequal division)", "Small buds that stay attached, then separate"] },
          { cells: ["Hydra", "Budding", "A bud that grows on the body and breaks off"] },
          { cells: ["Sponge", "Gemmules", "Internal buds that grow into new sponges"] },
          { cells: ["Chlamydomonas", "Zoospores", "Motile spores with flagella"] },
          { cells: ["Penicillium", "Conidia", "Non-motile spores"] },
        ],
      },
      selfCheckExample: {
        prompt: "Yeast reproduces by budding and Paramecium by binary fission. How does the division of the parent differ in the two?",
        steps: [
          "In binary fission the parent cell splits into two daughter cells of about the same size.",
          "In yeast the division is unequal: a small bud forms, stays attached for a while, and then separates.",
        ],
        answer: "Binary fission gives two equal halves; budding in yeast gives a small bud from a larger parent",
      },
      practiceSet: [
        { prompt: "What is a clone?", answer: "A group of individuals alike in form and in genes, produced from one parent" },
        { prompt: "Name the asexual spores of Penicillium.", answer: "Conidia" },
        { prompt: "Which alga reproduces asexually by zoospores?", answer: "Chlamydomonas" },
      ],
      pyqExampleId: "cf57196b-d917-4bd7-9b00-1f68b750af24",
      traps: [
        {
          title: "Amoeba's two ways of dividing",
          body: "Binary fission is Amoeba's way in good conditions. Multiple fission happens only inside a cyst when conditions are poor. Read the condition in the question before you choose.",
        },
        {
          title: "Budding in yeast is not an equal split",
          body: "Calling yeast's budding \"division into two equal halves\" describes binary fission instead. In budding the bud is small and stays attached at first.",
        },
        {
          title: "Zoospores move, conidia do not",
          body: "Zoospores of Chlamydomonas swim with flagella. Conidia of Penicillium are non-motile. Swapping them is a common wrong option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbro-propagules",
      name: "Vegetative propagules of plants",
      intuition:
        "A plant does not always need a seed. A swollen underground stem, a creeping branch or a bud on a leaf can strike roots and grow into a whole new plant. These parts are called vegetative propagules, and each carries buds that can sprout.",
      definition:
        "- In plants, units such as the **runner, rhizome, sucker, tuber, offset and bulb** can each give rise to a new plant. They are **vegetative propagules**, and this is **vegetative propagation**.\n" +
        "- Only one parent takes part and no gametes fuse, so vegetative propagation is **asexual** and the new plants are a clone of the parent.\n" +
        "- Most propagules are **modified stems**: they carry **nodes with buds**. When a node touches damp soil or water, it forms roots and a new shoot.\n" +
        "- The **potato** is a **stem tuber**: its eyes are buds at the nodes. **Ginger** spreads by a **rhizome**, onion and garlic by **bulbs**, and **Amorphophallus** by a **corm**.\n" +
        "- **Agave** forms **bulbils**, and the leaf of **Bryophyllum** forms buds in the **notches along its margin**, each of which can grow into a plantlet.\n" +
        "- **Gemmules** are not plant structures: they are the internal buds of **sponges**.",
      table: {
        columns: ["Propagule", "What it is", "Example"],
        rows: [
          {
            cells: ["Tuber", "Swollen underground stem with buds (eyes) at its nodes", "Potato"],
            pyqExampleId: "6c0978de-28f7-4b28-a73f-8919e01415d6",
            noteAmber: "Board 2025 asked which plant propagates through a tuber.",
          },
          { cells: ["Rhizome", "Horizontal underground stem", "Ginger"] },
          { cells: ["Bulb", "Very short stem covered by fleshy leaf bases", "Onion, garlic"] },
          { cells: ["Corm", "Solid, swollen, upright underground stem", "Amorphophallus"] },
          { cells: ["Offset", "Short side branch with a rosette of leaves, in water plants", "Water hyacinth"] },
          { cells: ["Bulbil", "Small fleshy bud that drops off and grows", "Agave"] },
          { cells: ["Leaf bud", "Bud in a notch at the leaf margin", "Bryophyllum"] },
        ],
      },
      selfCheckExample: {
        prompt: "Ginger and potato both grow new plants from underground parts. Name the propagule in each and say what part of it sprouts.",
        steps: [
          "Ginger spreads by a rhizome, a horizontal underground stem.",
          "Potato spreads by a stem tuber.",
          "In both, the buds at the nodes sprout into new shoots, because both are stems.",
        ],
        answer: "Ginger: rhizome; potato: tuber; the buds at the nodes sprout",
      },
      practiceSet: [
        { prompt: "Name the propagule of Agave.", answer: "Bulbil" },
        { prompt: "From where do new plantlets arise on a Bryophyllum leaf?", answer: "From buds in the notches along the leaf margin" },
        { prompt: "Is vegetative propagation sexual or asexual?", answer: "Asexual: one parent, no fusion of gametes" },
      ],
      pyqExampleId: "6c0978de-28f7-4b28-a73f-8919e01415d6",
      traps: [
        {
          title: "A gemmule is an animal structure",
          body: "Offset, bulb and rhizome are plant propagules. A gemmule belongs to sponges, so it is the odd one out whenever it appears among plant parts.",
        },
        {
          title: "The potato is a stem, not a root",
          body: "The eyes of a potato are buds at nodes, and only a stem has nodes. So the potato is a stem tuber; write \"stem tuber\" when the marks ask for the kind.",
        },
        {
          title: "Bulb and corm are different",
          body: "Onion and garlic grow from bulbs (fleshy leaf bases round a short stem). Amorphophallus grows from a corm, a solid swollen stem. Do not give one name for both.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbro-cuttings",
      name: "Vegetative propagation in farming, and the Terror of Bengal",
      intuition:
        "Farmers use the plant's own power to regrow from a piece. A length of stem with buds, planted in moist soil, gives a crop just like the parent, and faster than seeds would. The same power, in a weed, lets one plant cover a whole pond.",
      definition:
        "- People raise many crops from **pieces of the parent plant**, so every new plant is like the parent and the crop is uniform.\n" +
        "- **Sugarcane** is planted from **stem cuttings** (setts): pieces of stem, each with **nodes carrying buds**. The buds give shoots and the nodes give roots.\n" +
        "- **Potato** is planted from pieces of tuber, each with at least one eye, and **banana** from **suckers**.\n" +
        "- **Water hyacinth** (Eichhornia) is one of the most invasive weeds, found wherever water stands still. It was brought to India for its beautiful flowers and the shape of its leaves.\n" +
        "- It spreads by vegetative propagation at a very fast rate, covers the whole water body in a short time, and **drains oxygen from the water**, so fish die. It is very hard to get rid of, and it is called the **Terror of Bengal**.",
      table: {
        columns: ["Plant", "How it spreads or is raised", "Why it matters"],
        rows: [
          { cells: ["Sugarcane", "Stem cuttings (setts) with nodes and buds", "The usual way the crop is planted"] },
          { cells: ["Potato", "Pieces of tuber, each with an eye", "Every new plant is like the parent"] },
          { cells: ["Banana", "Suckers from the base of the plant", "A new plant without seeds"] },
          {
            cells: ["Water hyacinth (Eichhornia)", "Offsets, at a very fast rate", "Chokes ponds and drains oxygen, so it is the Terror of Bengal"],
            pyqExampleId: "118d7c6b-d561-464c-b313-bec99c902e67",
            noteAmber: "Board 2024 asked which plant is called the Terror of Bengal.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why do farmers plant potato pieces that each carry an eye, rather than sowing potato seeds?",
        steps: [
          "Each eye is a bud, which sprouts into a new shoot.",
          "Only one parent is involved, so every new plant is a copy of the parent and the crop is uniform.",
          "A piece of tuber also gives a crop faster than a seed would.",
        ],
        answer: "The eye is a bud that sprouts; the crop comes up quickly and true to the parent",
      },
      practiceSet: [
        { prompt: "Which part of a banana plant is used to raise new plants?", answer: "Suckers" },
        {
          prompt: "Why do fish die in a pond overgrown with water hyacinth?",
          answer: "The weed drains oxygen from the water",
        },
        {
          prompt: "Why was water hyacinth brought to India?",
          answer: "For its beautiful flowers and the shape of its leaves",
        },
      ],
      pyqExampleId: "ba863bb2-7fa3-4418-a3c1-a6fab617453a",
      traps: [
        {
          title: "Sugarcane is not grown from seed",
          body: "Sugarcane is planted from stem cuttings with nodes and buds. Tubers and bulbs are wrong too: a sugarcane stem is neither.",
        },
        {
          title: "The Terror of Bengal is water hyacinth",
          body: "Lantana and Parthenium are weeds too, but the name Terror of Bengal belongs to water hyacinth, the floating weed that spreads by offsets.",
        },
      ],
    },
  ],
};
