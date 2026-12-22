import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_SR_FLOWER_NOTE: SubtopicNote = {
  subtopicName: "The Flower",
  title: "The Flower: Essential Whorls, Perianth and Tepals",
  oneLineDefinition:
    "The flower as the seat of sexual reproduction: the androecium of stamens, the gynoecium of pistils, and the outer whorls, including the perianth of tepals seen when sepals and petals look alike.",
  whyItMatters:
    "2 questions, both Section A MCQs of the 2025 Bihar Board paper: which member belongs to the perianth (the tepal), and which unit builds the androecium (the stamen). Each is one quick mark if the names of the whorls are clear.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbsr-whorls",
      name: "Androecium and gynoecium: the two working whorls",
      intuition:
        "Think of a flower as a small factory with two departments. The androecium is the male department, and every worker in it is a stamen. The gynoecium is the female department, and every worker in it is a pistil. The outer whorls only guard and advertise. When a question asks what a whorl is made of, name the worker (stamen or pistil), not what the worker makes (pollen or ovules).",
      definition:
        "- The **androecium** is a whorl of **stamens**, the male reproductive organ of the flower.\n" +
        "- A stamen has a long slender stalk, the **filament**, and a usually bilobed tip, the **anther**. The lower end of the filament is fixed to the **thalamus** or to a **petal**.\n" +
        "- The **gynoecium** is the female reproductive part. It may have one pistil (**monocarpellary**) or more than one (**multicarpellary**). Several pistils may be fused (**syncarpous**, as in *Papaver*) or free (**apocarpous**, as in *Michelia*).\n" +
        "- Each pistil has a **stigma** (the landing platform for pollen), a **style** (the slender part below it) and an **ovary** (the swollen base), which holds the **ovules** on the placenta.",
      table: {
        columns: ["Whorl", "Unit it is made of", "Parts of one unit", "What forms inside"],
        rows: [
          {
            cells: ["Androecium (male)", "Stamens", "Filament and anther", "Pollen grains (male gametophytes) in the pollen sacs of the anther"],
          },
          {
            cells: ["Gynoecium (female)", "Pistils (carpels)", "Stigma, style and ovary", "Ovules, each holding an embryo sac (female gametophyte)"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A papaya tree bears only female flowers. Which whorl is missing from its flowers, and what can these flowers never make?",
        steps: [
          "Papaya is dioecious: each plant is either male or female, so a female flower has no stamens.",
          "The whorl of stamens is the androecium, and pollen grains form only in the anthers of stamens.",
        ],
        answer: "The androecium is missing, so the flowers can never make pollen grains; they still form ovules in the gynoecium",
      },
      practiceSet: [
        { prompt: "Name the two parts of a stamen.", answer: "The filament and the anther" },
        { prompt: "Which part of the pistil serves as the landing platform for pollen grains?", answer: "The stigma" },
        { prompt: "What is a syncarpous pistil? Name the plant the NCERT book shows for it.", answer: "A pistil whose carpels are fused together, as in Papaver" },
        { prompt: "To which two parts of a flower may the lower end of a filament be attached?", answer: "The thalamus or a petal" },
      ],
      pyqExampleId: "968e1540-d0ca-404b-8dec-14d287be375d",
      traps: [
        {
          title: "Naming the product instead of the unit",
          body: "The androecium is made of stamens. Pollen and pollen sacs are only parts or products of a stamen, so they are the wrong answer to \"what forms the androecium\".",
        },
        {
          title: "Putting the style in the androecium",
          body: "The style belongs to the pistil, the female side. The male unit has only a filament and an anther.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsr-perianth",
      name: "Sepals, petals, perianth and tepals",
      intuition:
        "In a rose you can tell the green sepals from the coloured petals at a glance. In a lily or a tulip the outer two rings look the same, so botanists stop calling them sepals and petals. The whole outer covering is then the perianth, and each piece of it is a tepal. A tepal is simply a sepal or petal you cannot tell apart.",
      definition:
        "- The outer, non-reproductive whorls of a flower are the **calyx** (made of **sepals**) and the **corolla** (made of **petals**).\n" +
        "- When the calyx and corolla are **not distinct** from each other, as in **lily**, the outer whorls together are called the **perianth**.\n" +
        "- Each member of the perianth is a **tepal**.\n" +
        "- All the whorls sit on the **thalamus**, the swollen end of the flower stalk. The thalamus is not a whorl; in apple, strawberry and cashew it even grows into part of the fruit.",
      table: {
        columns: ["Term", "What it means", "Example"],
        rows: [
          { cells: ["Calyx", "The outermost whorl, made of sepals", "The green sepals of a rose"] },
          { cells: ["Corolla", "The whorl inside the calyx, made of petals", "The coloured petals of a rose"] },
          {
            cells: ["Perianth", "Calyx and corolla together, when the two cannot be told apart", "The outer whorls of lily"],
          },
          {
            cells: ["Tepal", "One member of the perianth", "Each of the six coloured pieces of a lily flower"],
          },
          { cells: ["Thalamus", "The flower stalk's swollen end that bears all the whorls", "Grows into the fleshy part of apple and strawberry"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a tulip flower the outer whorls are all coloured alike, so no green sepal can be picked out. What is the outer covering called, and what is each of its pieces called?",
        steps: [
          "When calyx and corolla cannot be told apart, the two outer whorls together are the perianth.",
          "Each member of a perianth is a tepal.",
        ],
        answer: "The covering is the perianth and each piece is a tepal",
      },
      practiceSet: [
        { prompt: "Which whorl of a flower is made of petals?", answer: "The corolla" },
        { prompt: "Name two fruits in which the thalamus also forms part of the fruit.", answer: "Apple and strawberry (cashew too)" },
        { prompt: "Is a tepal a reproductive part of the flower?", answer: "No. It is a member of the perianth, an outer non-reproductive whorl" },
      ],
      pyqExampleId: "5eda9821-74b3-4996-9c40-9a6f7c26cc1a",
      traps: [
        {
          title: "Calling a petal a perianth member",
          body: "A petal belongs to the corolla. The word perianth is used only when sepals and petals cannot be told apart, and its members are then called tepals.",
        },
        {
          title: "Counting the thalamus as a whorl",
          body: "The thalamus is the base on which the whorls are borne. It is not part of the perianth, the androecium or the gynoecium.",
        },
      ],
    },
  ],
};
