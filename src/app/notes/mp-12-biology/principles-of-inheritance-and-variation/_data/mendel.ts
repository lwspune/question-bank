import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_PI_MENDEL_NOTE: SubtopicNote = {
  subtopicName: "Mendel's Laws of Inheritance",
  title: "Mendel's Laws of Inheritance",
  oneLineDefinition:
    "Gregor Mendel crossed true-breeding garden pea plants that differed in one clear trait, counted the offspring over generations, and used mathematics to find the rules by which traits pass from parents to young.",
  whyItMatters:
    "1 question, a fill in the blank of the 2023 MP Board paper asking who carried out hybridisation experiments on garden peas for seven years. Learn the man, the years, why the pea suited him and the seven pairs of traits, because the crosses on the next pages all start here.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbpi-pea",
      name: "Mendel, the pea plant and its seven pairs of traits",
      intuition:
        "Mendel chose a plant that breeds true and shows traits in two sharp forms, tall or dwarf, round or wrinkled. With no in-between forms to argue over, he could simply count, and the counts revealed the rules.",
      definition:
        "- **Gregor Mendel** carried out **hybridisation experiments on garden peas for seven years (1856 to 1863)** and proposed the **laws of inheritance**.\n" +
        "- He was the first to apply **statistical analysis and mathematical logic** to a problem in biology. His **large sample size** made his data more credible, and he confirmed his inferences over **successive generations**.\n" +
        "- He used **true-breeding lines**: lines that, after continuous self-pollination, show the same trait generation after generation.\n" +
        "- He picked **14 true-breeding varieties** as pairs that were alike except for **one character with contrasting traits**.\n" +
        "- He published his work in **1865**; it was ignored until **1900**, when **de Vries, Correns and von Tschermak** rediscovered it independently.",
      table: {
        columns: ["Character", "Contrasting traits (dominant first)"],
        rows: [
          { cells: ["Stem height", "Tall / dwarf"] },
          { cells: ["Flower colour", "Violet / white"] },
          { cells: ["Flower position", "Axial / terminal"] },
          { cells: ["Pod shape", "Inflated / constricted"] },
          { cells: ["Pod colour", "Green / yellow"] },
          { cells: ["Seed shape", "Round / wrinkled"] },
          { cells: ["Seed colour", "Yellow / green"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Give two reasons why Mendel's conclusions were accepted as general rules of inheritance and not as mere guesses.",
        steps: [
          "He grew a very large number of plants, and a large sample size makes the data credible.",
          "He checked his inferences again in the next generations of his test plants, and he analysed the counts with statistics and mathematical logic.",
        ],
        answer: "A large sample size, and confirmation over successive generations using statistical analysis",
      },
      practiceSet: [
        { prompt: "What is a true-breeding line?", answer: "A line that, after continuous self-pollination, shows the same trait for several generations" },
        { prompt: "Which pod colour is dominant in the pea?", answer: "Green (over yellow)" },
        { prompt: "Name the three scientists who rediscovered Mendel's work in 1900.", answer: "de Vries, Correns and von Tschermak" },
        { prompt: "Which flower position is dominant in the pea?", answer: "Axial (over terminal)" },
      ],
      pyqExampleId: "2b47d89c-d636-401d-83ac-c839d5431cac",
      traps: [
        {
          title: "Green pods but yellow seeds",
          body: "In the pea, green is dominant for POD colour, while yellow is dominant for SEED colour. Read which organ the question names before you answer.",
        },
        {
          title: "Rediscovery is not discovery",
          body: "Mendel did the work and published it; de Vries, Correns and von Tschermak only rediscovered it later. A blank asking who did the pea experiments wants Mendel.",
        },
      ],
    },
  ],
};
