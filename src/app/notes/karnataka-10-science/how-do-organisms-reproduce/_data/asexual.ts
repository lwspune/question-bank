import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_RP_ASEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Asexual Reproduction",
  title: "Asexual Reproduction: Fission to Vegetative Propagation",
  oneLineDefinition:
    "In asexual reproduction a single parent gives rise to new individuals: by splitting (fission), breaking (fragmentation), growing from a cut part (regeneration), a bud, spores, or a root, stem or leaf.",
  whyItMatters:
    "3 questions, all one-mark items: two examples of organisms that divide by binary fission (2023), an MCQ on the way spirogyra reproduces (2025) and, in 2026, picking the group of plants that are all grown by vegetative propagation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsrp-one-parent",
      name: "Modes of asexual reproduction and their examples",
      intuition:
        "Each mode is one way of making a new organism without a partner. The paper asks which organism uses which mode, so learn every mode with its book example.",
      definition:
        "- **Binary fission:** one cell splits into **two** equal halves. Amoeba can split in any plane; **Leishmania**, which has a whip-like structure at one end, splits in a definite plane.\n" +
        "- **Multiple fission:** one cell divides into **many** daughter cells at once, as in the malarial parasite **Plasmodium**.\n" +
        "- **Fragmentation:** a mature filament simply **breaks into pieces** and each piece grows into a new individual, as in **Spirogyra**.\n" +
        "- **Regeneration:** a cut piece grows into a whole organism, as in **Hydra** and **Planaria**. It is done by specialised cells. Regeneration is not the same as reproduction, since most organisms do not depend on being cut up.\n" +
        "- **Budding:** a bud grows out from the parent and detaches when mature, as in **Hydra** and **yeast**.\n" +
        "- **Spore formation:** sporangia make spores with thick protective walls, as in the bread mould **Rhizopus**.",
      table: {
        columns: ["Mode", "What happens", "Example"],
        rows: [
          { cells: ["Binary fission", "One cell splits into two", "Amoeba, Leishmania"], pyqExampleId: "15b8a9ef-efd2-41d2-9ae9-e0043829cc0a", noteAmber: "Two examples were asked in 2023" },
          { cells: ["Multiple fission", "One cell splits into many at once", "Plasmodium"] },
          { cells: ["Fragmentation", "A filament breaks into pieces", "Spirogyra"] },
          { cells: ["Regeneration", "A cut piece grows into a whole", "Hydra, Planaria"] },
          { cells: ["Budding", "A bud grows and then breaks away", "Hydra, yeast"] },
          { cells: ["Spore formation", "Spores grow on a moist surface", "Rhizopus (bread mould)"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the organism that reproduces by multiple fission.", answer: "Plasmodium, the malarial parasite" },
        { prompt: "How does yeast reproduce asexually?", answer: "By budding" },
        { prompt: "Why do spores of Rhizopus survive until they reach a moist surface?", answer: "They are covered by thick protective walls" },
      ],
      pyqExampleId: "2dc44f39-dd78-47c9-b5f6-9398eb03fcba",
      traps: [
        {
          title: "Spirogyra with binary fission",
          body: "Spirogyra is many-celled: its filament breaks into pieces, so it reproduces by FRAGMENTATION. Binary fission is for single-celled organisms such as Amoeba.",
        },
        {
          title: "Hydra in only one box",
          body: "Hydra shows two modes in the book: regeneration (a cut piece grows) and budding (a bud grows out). An MCQ may use either.",
        },
        {
          title: "Plasmodium as binary fission",
          body: "Plasmodium divides into MANY daughter cells at once: multiple fission. Leishmania and Amoeba split into two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsrp-plant-parts",
      name: "Vegetative propagation",
      intuition:
        "A gardener does not always plant a seed. A rose stem pushed into the soil, or a banana sucker, gives a new plant that flowers sooner and is just like its parent. This is reproduction from a root, stem or leaf.",
      definition:
        "- **Vegetative propagation:** a root, stem or leaf of a plant grows into a new plant under suitable conditions.\n" +
        "- Used in **layering** and **grafting** for sugarcane, roses and grapes.\n" +
        "- **Bryophyllum** leaves carry buds in the notches along their margin; the buds fall on soil and grow into new plants.\n" +
        "- **Banana, orange, rose and jasmine** have lost the capacity to make seeds, so they are grown only this way.\n" +
        "- Papaya, watermelon, mustard and jackfruit are grown from **seeds**.",
      table: {
        columns: ["Advantage", "Why it matters"],
        rows: [
          { cells: ["Flowers and fruits come earlier", "The new plant does not start from a seed"] },
          { cells: ["Seedless plants can be grown", "Banana, orange, rose and jasmine make no seeds"] },
          { cells: ["All new plants are like the parent", "Good characters of the parent are kept"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the plant whose leaf buds grow into new plants.", answer: "Bryophyllum" },
        { prompt: "Name two methods used by farmers to grow grapes and roses vegetatively.", answer: "Layering and grafting" },
        { prompt: "Give one advantage of vegetative propagation.", answer: "The plants flower and fruit earlier than plants grown from seed (or: seedless plants can be grown, or: all new plants are like the parent)" },
      ],
      pyqExampleId: "a7b4064d-fed1-4e06-9fed-6d28d90043b8",
      traps: [
        {
          title: "Seed crops in a vegetative group",
          body: "In a pick-the-group question, check every plant. One seed-grown plant such as mustard, papaya or watermelon in a group makes the whole group wrong.",
        },
        {
          title: "Bryophyllum's buds on the stem",
          body: "Bryophyllum's buds grow in the notches along the LEAF margin, not on the stem.",
        },
      ],
    },
  ],
};
