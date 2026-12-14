import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OE_ORGANIC_NOTE: SubtopicNote = {
  subtopicName: "Organic Evolution",
  title: "Organic Evolution: Lamarck, Weismann, Darwin and de Vries",
  oneLineDefinition:
    "What organic evolution means, and the four scientists whose theories the exercise asks you to match with their names.",
  whyItMatters:
    "One exercise question: match Weismann, de Vries, Darwin and Lamarck with their theories. The page sets out each theory in a line, with Weismann's rat-tail test.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscboe-theories",
      name: "Theories of evolution and their authors",
      intuition:
        "Four names, four ideas: Lamarck said use and disuse change bodies and the change is inherited; Weismann cut rat tails to show it is not; Darwin said nature selects; de Vries said sudden jumps make new species.",
      definition:
        "**Organic evolution** is the slow, gradual, continuous and irreversible change by which today's complex life developed from simpler forms. Darwin called it **descent with modification**.\n\n" +
        "- **Lamarck (1809):** theory of **inheritance of acquired characters**; traits gained by use and disuse are passed on.\n" +
        "- **August Weismann:** cut the tails of rats for **21 generations** with no change in tail length. Variations in body cells (somatoplasm) are not inherited; those in germ cells (germplasm) are: the **theory of continuity of germplasm**. This disproved Lamarck.\n" +
        "- **Charles Darwin (1859):** theory of **natural selection** (*On the Origin of Species*).\n" +
        "- **Hugo de Vries (1901):** **mutation theory**.",
      table: {
        columns: ["Scientist", "Theory"],
        rows: [
          { cells: ["Lamarck", "Inheritance of acquired characters"] },
          { cells: ["August Weismann", "Continuity of germplasm"] },
          { cells: ["Charles Darwin", "Natural selection"] },
          { cells: ["Hugo de Vries", "Mutation theory"] },
        ],
      },
      pyqExampleId: "8474921f-9451-4c4a-a81c-51bc06c3cb73",
      selfCheckExample: {
        prompt: "Why did cutting rats' tails for 21 generations disprove Lamarck?",
        steps: ["Lamarck predicted acquired changes are inherited.", "The rats were still born with full-length tails."],
        answer: "A change made to the body (somatoplasm) was never inherited, so acquired characters are not passed on.",
      },
      practiceSet: [
        { prompt: "Who proposed the germplasm theory?", answer: "August Weismann" },
        { prompt: "What did Darwin call evolution?", answer: "Descent with modification" },
      ],
      traps: [
        {
          title: "Weismann disproved, he did not propose, Lamarckism",
          body: "**Lamarck** proposed inheritance of acquired characters; **Weismann** disproved it and proposed the **germplasm** theory.",
        },
      ],
    },
  ],
};
