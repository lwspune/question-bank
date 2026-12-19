import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_PE_HUNTING_NOTE: SubtopicNote = {
  subtopicName: "Hunting and Gathering",
  title: "Hunting and Gathering",
  oneLineDefinition:
    "The oldest primary activities: why commercial hunting is banned, which tribes still hunt, and what is gathered from forests and where.",
  whyItMatters:
    "Four questions, one from a board paper: a note on hunting and loss of ecosystem (2025), which the textbook exercise also asks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgpe-hunting-gathering",
      name: "Hunting and gathering",
      intuition:
        "Before farming, people lived by killing animals and collecting what the forest gave. A few tribes still do; the rest of the world now protects the animals.",
      definition:
        "**Hunting** was a primitive activity of man to obtain food.\n\n" +
        "- A large number of animal species have become **extinct** or are on the verge of extinction because of large-scale hunting.\n" +
        "- **Commercial hunting is banned** all over the world, and laws are passed to conserve and protect animals.\n" +
        "- Some tribes still hunt for **subsistence**: Bushmen of the **Kalahari** desert, **Pygmies** of the equatorial Selvas, Boras, **Eskimos** of the Tundra, and the Sentinels, Jarawas and Onges of the **Andaman** islands.\n\n" +
        "**Gathering** depends on forest products: fruits, roots and tubers, leaves, flowers, **medicinal plants**, and products like **gum, lac, honey, wax and rubber**. **Kath** is collected from **Khair** trees in monsoon forests. Some products are in high demand, so gathering is also done on a large **commercial** scale, in all the forest-covered regions of the world.\n\n" +
        "In **equatorial forests** gathering is **not** done on a large scale: the forests are dense and evergreen, the climate is humid and unhealthy, and reptiles and insects disturb the work.",
      table: {
        columns: ["Basis", "Hunting", "Gathering"],
        rows: [
          { cells: ["What is obtained", "Animals for food", "Fruits, roots, gum, lac, honey, medicinal plants"] },
          { cells: ["Where today", "Tribes of the Kalahari, Tundra, equatorial Selvas, Andaman", "All forest regions, as in the monsoon forests"], pyqExampleId: "0637a8ee-3fe3-472a-85c6-5e909e6179ef" },
          { cells: ["Status", "Commercial hunting banned worldwide", "Also carried on commercially"], pyqExampleId: "3ca431c1-8f50-47d4-a2fd-eefb449e5985" },
        ],
      },
      pyqExampleId: "439690c1-0798-4198-a398-bbf6d99815e9",
      selfCheckExample: {
        prompt: "Why is forest produce not collected on a large scale in equatorial forests?",
        steps: ["Think of the forest, the climate and the animals."],
        answer: "The forests are dense, the climate is humid and unhealthy, and reptiles and insects make the work difficult.",
      },
      practiceSet: [
        { prompt: "Which product is collected from Khair trees?", answer: "Kath" },
        { prompt: "Name two tribes that hunt for their livelihood.", answer: "Any two of the Bushmen, Pygmies, Boras, Eskimos, Sentinels, Jarawas and Onges" },
        { prompt: "Name three forest products other than fruits that are gathered.", answer: "Any three of gum, lac, honey, wax and rubber" },
      ],
      traps: [
        {
          title: "The ban is on commercial hunting",
          body: "Write that **commercial** hunting is banned. Some tribes still hunt for **subsistence**, so \"all hunting has stopped\" is wrong.",
        },
      ],
    },
  ],
};
