import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_RP_ASEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Asexual Reproduction",
  title: "Asexual Reproduction",
  oneLineDefinition:
    "One parent gives rise to new individuals without gametes: single cells split by fission or grow buds, some simple animals and algae regrow from pieces, fungi make spores, and plants grow new plants from a root, stem or leaf.",
  whyItMatters:
    "4 questions, all MCQs. Three ask which organism shows binary fission (2024 twice, 2026), with yeast and Hydra as the wrong-looking options, and one asks for vegetative propagation by leaves (2025, Bryophyllum). Learn each mode with its own organism.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsrp-modes",
      name: "Modes of asexual reproduction and their organisms",
      intuition:
        "Every MCQ here is a matching game: a mode on one side, an organism on the other. Learn the pairs and the options sort themselves.",
      definition:
        "- **Binary fission:** a single cell divides into **two** equal halves. Many **bacteria** and protozoa do this: **Amoeba** (any plane), **Paramoecium**, **Euglena** and **Leishmania** (a fixed direction).\n" +
        "- **Multiple fission:** one cell splits into **many** cells at once, as in the malaria parasite **Plasmodium**.\n" +
        "- **Budding:** a small outgrowth grows into a new individual. **Yeast** (one cell) and **Hydra** (many cells) bud.\n" +
        "- **Fragmentation:** a mature filament breaks into pieces, each growing into a new one, as in **Spirogyra**.\n" +
        "- **Regeneration:** a cut piece grows into a whole animal, as in **Planaria** and Hydra.\n" +
        "- **Spore formation:** a fungus such as **Rhizopus** (bread mould) makes spores in a sporangium; each spore grows into a new mould.",
      table: {
        columns: ["Mode", "What happens", "Organism to write"],
        rows: [
          { cells: ["Binary fission", "One cell splits into two", "Bacteria, Amoeba, Paramoecium, Euglena"] },
          { cells: ["Multiple fission", "One cell splits into many", "Plasmodium"] },
          { cells: ["Budding", "An outgrowth becomes a new individual", "Yeast, Hydra"] },
          { cells: ["Fragmentation", "A filament breaks into pieces", "Spirogyra"] },
          { cells: ["Regeneration", "A cut piece regrows the whole body", "Planaria"] },
          { cells: ["Spore formation", "Spores form in a sporangium", "Rhizopus"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the mode of asexual reproduction in Spirogyra.", answer: "Fragmentation" },
        { prompt: "Which fungus on stale bread reproduces by spores?", answer: "Rhizopus (bread mould)" },
        { prompt: "Name one organism that shows multiple fission.", answer: "Plasmodium, the malaria parasite" },
      ],
      pyqExampleId: "a6c2ac7e-8344-4eeb-96cd-f5d559502605",
      traps: [
        {
          title: "Yeast by binary fission",
          body: "Yeast is one-celled but it BUDS. In a \"binary fission does not occur in\" MCQ, yeast is the odd one out.",
        },
        {
          title: "Hydra by fission",
          body: "Hydra reproduces by BUDDING (and can regenerate). Bacteria and Amoeba are the binary fission examples.",
        },
        {
          title: "Missing \"all of these\"",
          body: "Amoeba, Paramoecium and Euglena ALL split into two. When each listed organism fits, the answer is \"all of these\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsrp-plant-parts",
      name: "Vegetative propagation",
      intuition:
        "A plant does not always need a seed. A piece of its stem, root or even a leaf can grow into a whole new plant if it lands on moist soil.",
      definition:
        "- **Vegetative propagation:** a new plant grows from a **root, stem or leaf** of the parent, with no seed. It is asexual.\n" +
        "- **By leaf:** **Bryophyllum** has buds in the **notches of its leaf margin**; they drop on the soil and grow.\n" +
        "- **By stem:** sugarcane, rose and grapes are grown by **layering** or **grafting**; potato grows from its stem tuber (the \"eyes\" are buds).\n" +
        "- **Why farmers use it:** plants that have lost the power to make seeds (banana, orange, rose, jasmine) can still be grown; the plants flower and fruit sooner; all new plants are almost the same as the parent.\n" +
        "- **Tissue culture** is a laboratory method: cells from a growing tip form a callus in a nutrient medium, hormones turn it into plantlets, and these are planted in soil.",
      table: {
        columns: ["Plant part", "Example to write"],
        rows: [
          { cells: ["Leaf", "Bryophyllum"] },
          { cells: ["Stem", "Sugarcane, rose, grapes, potato tuber"] },
          { cells: ["Growing tip cells (tissue culture)", "Ornamental plants"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the mass of cells formed first in tissue culture called?", answer: "Callus" },
        { prompt: "Give two reasons why gardeners grow jasmine by vegetative propagation.", answer: "Jasmine has lost the power to make seeds, and the new plants are just like the parent and flower sooner" },
        { prompt: "Name two methods used to grow grapes from a parent plant.", answer: "Layering and grafting" },
      ],
      pyqExampleId: "dbce9c2f-9d15-4e52-95df-e6e51f18a025",
      traps: [
        {
          title: "Potato as a leaf example",
          body: "Potato grows from a STEM tuber and onion from a bulb. The leaf example is Bryophyllum.",
        },
        {
          title: "Calling it sexual because it is a flowering plant",
          body: "No gametes and no seeds take part, so vegetative propagation is ASEXUAL.",
        },
      ],
    },
  ],
};
