import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OE_ORGANIC_NOTE: SubtopicNote = {
  subtopicName: "Organic Evolution",
  title: "Organic Evolution",
  oneLineDefinition:
    "What organic evolution means, and the four theories that tried to explain it: Lamarck, Weismann, Darwin and Hugo de Vries, each with its key phrase.",
  whyItMatters:
    "2 questions, both from 2026. One matches Lamarck, Darwin, de Vries and Weismann with their theories; the other pairs two statements on how Weismann disproved Lamarck and which cells pass their changes on.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetboeog-theories",
      name: "Theories of evolution and their authors",
      intuition:
        "Lamarck thought a giraffe that stretched its neck would pass the longer neck to its calf. Weismann tested this kind of idea with a pair of scissors: he cut rats' tails for generation after generation, and the babies were still born with full tails. Changes to the body do not reach the next generation; changes in the sex cells do.",
      definition:
        "**Organic evolution** is the slow, gradual, continuous and irreversible change by which today's complex forms of life arose from simpler earlier forms. Darwin called it **descent with modification**.\n\n" +
        "- **Lamarck (1809):** **inheritance of acquired characters.** Traits gained through new needs and the **use and disuse of organs** are passed on, and over many generations give a new species.\n" +
        "- **August Weismann:** **disproved Lamarck.** He cut the tails of rats for **21 generations** and the tail size never changed. His **theory of continuity of germplasm**: changes in **somatic cells (somatoplasm) are NOT inherited**; changes in **germ cells (germplasm) ARE inherited**.\n" +
        "- **Charles Darwin:** **natural selection**, in his book On the Origin of Species (1859).\n" +
        "- **Hugo de Vries (1901):** **mutation theory**, from the evening primrose.\n" +
        "- **Modern synthetic theory:** joins mutation, recombination, natural selection and isolation; Stebbins, Dobzhansky, Mayr and others built it.",
      table: {
        columns: ["Scientist", "Theory", "Key phrase"],
        rows: [
          { cells: ["Lamarck", "Inheritance of acquired characters", "Use and disuse of organs"] },
          { cells: ["Weismann", "Continuity of germplasm", "Germ cell changes are inherited"], pyqExampleId: "9cf43ed5-b4f3-4253-a77e-46e9056fea69" },
          { cells: ["Darwin", "Natural selection", "Descent with modification"] },
          { cells: ["Hugo de Vries", "Mutation theory", "Sudden heritable changes"] },
        ],
      },
      pyqExampleId: "431f47c9-bc43-47f0-ad6e-7fc0c88f3b06",
      selfCheckExample: {
        prompt: "A blacksmith builds strong arm muscles by years of work. By Weismann's theory, will his son be born with those muscles?",
        steps: [
          "The muscles grew in his body cells, which are somatic cells.",
          "Weismann showed that changes in somatic cells are not passed on; only changes in germ cells are.",
          "The son receives only what the germ cells carry.",
        ],
        answer: "No. A change in the body (somatic) cells is not inherited.",
      },
      practiceSet: [
        { prompt: "Which scientist proposed the inheritance of acquired characters?", answer: "Lamarck" },
        { prompt: "For how many generations did Weismann cut the tails of rats?", answer: "21 generations" },
        { prompt: "Which theory says that only changes in the germ cells reach the next generation?", answer: "Weismann's theory of continuity of germplasm" },
        { prompt: "In which year did Darwin publish On the Origin of Species?", answer: "1859" },
      ],
      traps: [
        {
          title: "Weismann, the right way round",
          body: "The statement that **somatic** variations are inherited and **germinal** ones are not has Weismann **backwards**. By his germplasm theory, **germ cell** changes pass on and **body cell** changes do not.",
        },
        {
          title: "Two theories that sound alike",
          body: "**Lamarck** gave the inheritance of **acquired** characters; **Weismann** gave the **germplasm** theory that disproved it. In a match the column, do not put Lamarck against germplasm.",
        },
      ],
    },
  ],
};
