import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_SEED_NOTE: SubtopicNote = {
  subtopicName: "Seed and Fruit Development",
  title: "Seed and Fruit Development",
  oneLineDefinition:
    "What each part of the fertilized ovule and ovary becomes, the seed coats, the parts of a bean seed, and where a seed keeps its food: endosperm, cotyledons or perisperm.",
  whyItMatters:
    "4 questions, all from the 2026 shifts and all EASY: what the two integuments become, the labels of a bean seed figure, the way water and oxygen enter a germinating seed, and the second job of cotyledons in non-endospermic seeds. A single before-and-after list of ovule parts answers most of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-ovule-becomes-seed",
      name: "From ovule to seed, from ovary to fruit",
      intuition:
        "After fertilization every part of the flower's female side takes a new job. The ovule turns into the seed, and its two wrappings harden into the seed coats. The ovary around it swells into the fruit, which feeds and shields the seeds until they are ready to go.",
      definition:
        "- **Seed development** starts with **fertilization**. The integuments persist and become the **seed coat**.\n" +
        "- A seed may have two coverings: the outer **testa** and the thin, membranous inner **tegmen**.\n" +
        "- **Fruit development** is triggered by **hormones** from the developing seeds. The **ovary** becomes the **fruit**, and the **ovary wall** becomes the **pericarp**, which is three-layered in fleshy fruits such as mango and coconut.\n" +
        "- A **bean seed** (dicot) shows the seed coat, two cotyledons, and the embryo axis with plumule, hypocotyl and radicle.\n" +
        "- **Why fruits and seeds matter:** fruits nourish and protect the young seeds; seeds are the propagating units; both carry devices for dispersal.",
      table: {
        columns: ["Before fertilization", "After fertilization"],
        rows: [
          { cells: ["Ovule", "Seed"] },
          { cells: ["Outer integument", "Testa (outer seed coat)"] },
          { cells: ["Inner integument", "Tegmen (inner seed coat)"] },
          { cells: ["Zygote", "Embryo"] },
          { cells: ["Primary endosperm nucleus", "Endosperm"] },
          { cells: ["Funicle", "Stalk of the seed"] },
          { cells: ["Point where the funicle joins", "Hilum, a scar on the seed"] },
          { cells: ["Ovary and its wall", "Fruit and its pericarp"] },
          {
            cells: ["Young embryo in the ovule", "Bean seed: radicle, plumule, hypocotyl and two cotyledons inside the seed coat"],
            noteAmber: "MHT-CET 2026, 10 May Shift I: X and Y on the bean seed figure were radicle and seed coat.",
            pyqExampleId: "8e01731b-e3a0-4a18-afc8-a07d3ed81477",
          },
        ],
      },
      pyqExampleId: "cb2404b1-7866-4c59-9d55-91bdb9fe7276",
      selfCheckExample: {
        prompt: "After fertilization, what does the ovary wall become, and what does the zygote become?",
        steps: [
          "The ovary turns into the fruit, and its wall into the pericarp.",
          "The zygote divides and grows into the embryo.",
        ],
        answer: "The ovary wall becomes the pericarp; the zygote becomes the embryo.",
      },
      practiceSet: [
        { prompt: "What starts seed development?", answer: "Fertilization" },
        { prompt: "Which part of the ovule becomes the stalk of the seed?", answer: "The funicle" },
        { prompt: "What triggers fruit development?", answer: "Hormones made by the developing seeds" },
        { prompt: "Name the thin, membranous inner seed coat.", answer: "The tegmen" },
      ],
      traps: [
        {
          title: "Outer is testa, inner is tegmen",
          body: "The option with the two names swapped sits right next to the right one. **Outer** integument, **testa**; **inner** integument, **tegmen**. Read \"respectively\" and keep the order.",
        },
        {
          title: "Pericarp is from the ovary, not the ovule",
          body: "Seed coats come from the **integuments of the ovule**. The **pericarp** comes from the **ovary wall**. An option giving the integuments mesocarp and endocarp mixes the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbre-seed-food",
      name: "Endospermic and non-endospermic seeds, and the micropyle",
      intuition:
        "A seed is a packed lunch for the embryo. Some seeds keep the lunch in a separate box, the endosperm. In others the embryo eats the endosperm while it grows and stores the food in its own cotyledons. A few keep leftover nucellus as a thin extra layer.",
      definition:
        "- **Endospermic (albuminous) seeds:** the endosperm is only partly used up, so it fills much of the mature seed. Examples: **castor, coconut, maize**.\n" +
        "- **Non-endospermic (exalbuminous) seeds:** the embryo absorbs all the endosperm while it develops. Examples: **pea, bean**.\n" +
        "- In some non-endospermic seeds the **cotyledons store food**; in others they are the **first photosynthetic organs** of the seedling.\n" +
        "- **Perisperm:** in some genera such as **black pepper and beet**, the nucellus persists as a thin, papery layer.\n" +
        "- The **micropyle** remains as a **small pore** in the seed coat. Through it **water and oxygen enter** when the seed is soaked.\n" +
        "- **Dormancy** is a temporary state of metabolic arrest; a viable seed germinates only after it ends. Some seeds last very long (*Lupinus arcticus* about 10,000 years, *Phoenix dactylifera* about 2,000 years); *Citrus* seeds are short lived.",
      table: {
        columns: ["Seed type", "Food store in the mature seed", "Examples"],
        rows: [
          { cells: ["Endospermic (albuminous)", "Endosperm, still large", "Castor, coconut, maize"] },
          {
            cells: ["Non-endospermic (exalbuminous)", "Cotyledons; the endosperm is used up", "Pea, bean"],
            noteAmber: "MHT-CET 2026, 22 April Shift I: in some non-endospermic seeds cotyledons store food, and in others they act as photosynthetic organs.",
            pyqExampleId: "06b396ff-482e-4937-be74-1006ce237c57",
          },
          { cells: ["Perispermic", "Perisperm, a leftover of the nucellus", "Black pepper, beet"] },
        ],
      },
      pyqExampleId: "66d7444f-3a17-42b5-8a60-8993b11a54ad",
      selfCheckExample: {
        prompt: "A seed is cut open and has no endosperm left; its two thick cotyledons hold all the food. Is it albuminous or exalbuminous, and which book example fits?",
        steps: [
          "No endosperm in the mature seed means the embryo used it all up.",
          "Such a seed is non-endospermic, also called exalbuminous.",
          "Pea and bean are the book's examples.",
        ],
        answer: "Exalbuminous (non-endospermic), like pea or bean.",
      },
      practiceSet: [
        { prompt: "What is the persistent nucellus in a seed called?", answer: "Perisperm" },
        { prompt: "Name two plants whose seeds have perisperm.", answer: "Black pepper and beet" },
        { prompt: "Is castor seed endospermic or non-endospermic?", answer: "Endospermic (albuminous)" },
        { prompt: "What is the temporary metabolic arrest of a seed called?", answer: "Dormancy" },
      ],
      traps: [
        {
          title: "Micropyle, not hilum, lets water in",
          body: "The **hilum** is only the scar where the seed was attached, so it is the hurried pick. The **micropyle** stays as a pore and admits **water and oxygen** during soaking.",
        },
        {
          title: "Perisperm is nucellus, pericarp is ovary wall",
          body: "The two words look alike. **Perisperm** = leftover **nucellus** inside the seed. **Pericarp** = the **fruit wall**. Neither is the second job of cotyledons, which is **photosynthesis**.",
        },
      ],
    },
  ],
};
