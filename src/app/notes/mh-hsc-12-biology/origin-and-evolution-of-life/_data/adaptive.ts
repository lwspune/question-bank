import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OE_ADAPTIVE_NOTE: SubtopicNote = {
  subtopicName: "Adaptive Radiation",
  title: "Adaptive Radiation: Darwin's Finches and Australian Marsupials",
  oneLineDefinition:
    "Evolution of one ancestral species into many forms, each suited to a different habitat, shown by Darwin's finches and the marsupials of Australia.",
  whyItMatters:
    "Two exercise questions, both asking what adaptive radiation is; one wants an example. Darwin's finches is the example to give.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscboe-adaptive",
      name: "Adaptive radiation",
      intuition:
        "One kind of finch reached a group of islands. On each island the food was different, so over time beaks changed to suit it, and one species became many.",
      definition:
        "**Adaptive radiation** is the evolution of an original species into **many different varieties**, each adapted to a **different environment**. It leads to **divergent evolution**.\n\n" +
        "- **Darwin's finches:** on the **Galapagos Islands**, finches from the American mainland spread to different islands and adapted to each; from seed-eating ancestors, forms with altered beaks evolved, including **insectivorous** ones. There are **14 species**.\n" +
        "- **Australian marsupials:** many marsupials evolved from a common ancestor and filled different habitats, surviving for lack of competition.\n" +
        "- The different forelimbs of vertebrates (homologous organs) are another result of adaptive radiation.",
      table: {
        columns: ["Example", "Ancestor", "Result"],
        rows: [
          { cells: ["Darwin's finches", "Seed-eating mainland finch", "14 species with varied beaks"] },
          { cells: ["Australian marsupials", "A common marsupial ancestor", "Many forms in different habitats"], pyqExampleId: "14557965-1ca7-4926-b120-28700770e9eb" },
        ],
      },
      pyqExampleId: "0dac31fd-234b-4901-81f0-d014b07c6129",
      selfCheckExample: {
        prompt: "Does adaptive radiation lead to divergent or convergent evolution?",
        steps: ["One ancestor gives rise to many different forms.", "The forms move apart from each other."],
        answer: "Divergent evolution.",
      },
      practiceSet: [
        { prompt: "Give the best example of adaptive radiation.", answer: "Darwin's finches of the Galapagos Islands" },
        { prompt: "How many species of Darwin's finches are there?", answer: "14" },
      ],
      traps: [
        {
          title: "Divergent, not convergent",
          body: "Adaptive radiation is **divergent**: one ancestor, many forms. **Convergent** evolution gives unrelated forms a similar look (analogous organs).",
        },
      ],
    },
  ],
};
