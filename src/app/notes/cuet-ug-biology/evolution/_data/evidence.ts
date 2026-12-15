import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_EV_EVIDENCE_NOTE: SubtopicNote = {
  subtopicName: "Evidence for Evolution and Adaptive Radiation",
  title: "Evidence for Evolution and Adaptive Radiation",
  oneLineDefinition:
    "Fossils in layered rocks, homologous organs from divergent evolution and analogous organs from convergent evolution, and adaptive radiation in Darwin's finches and the Australian marsupials.",
  whyItMatters:
    "This page has 7 of the chapter's 14 questions. Four are on homology and analogy (which evolution each shows, one plant example asked twice), one on where fossils are found, and two on the Australian marsupials and their placental counterparts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbev-fossils",
      name: "Fossils",
      intuition:
        "Rocks laid down layer on layer are a history book: the deeper the layer, the older it is, and each layer holds the life of its own time. Different layers hold different creatures, which tells us that life has changed over the ages.",
      definition:
        "- **Fossils** are remains of the hard parts of life forms found in rocks.\n" +
        "- They are found in **sedimentary rocks**, which form from sediments. A cross-section of the Earth's crust shows layers of sediment one over the other, which indicates the long history of the Earth.\n" +
        "- Rock sediments of different ages carry different life forms, which probably died during the formation of that particular sediment. Some fossils look like modern organisms; others are of extinct organisms (such as dinosaurs).\n" +
        "- The age of a fossil is found by **radioactive dating**, based on the decay of radioactive isotopes.\n" +
        "- Fossils are evidence from **palaeontology**; other evidence comes from comparative anatomy and morphology (homology and analogy) and from biochemical similarities.",
      table: {
        columns: ["Evidence", "What it shows"],
        rows: [
          { cells: ["Fossils (palaeontology)", "Life forms changed over time"] },
          { cells: ["Homologous organs", "Common ancestry"] },
          { cells: ["Analogous organs", "Similar needs, different ancestry"] },
          { cells: ["Biochemical similarities", "Shared proteins and genes"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two fossils are found in the same cliff, one in a deeper layer. Which is older?",
        steps: ["Sediment layers are laid one over another, so lower layers were laid first."],
        answer: "The one in the deeper layer",
      },
      practiceSet: [
        { prompt: "How is the age of a fossil found?", answer: "By radioactive dating" },
        { prompt: "What is the study of fossils called?", answer: "Palaeontology" },
        { prompt: "What parts of an organism usually form fossils?", answer: "The hard parts" },
      ],
      pyqExampleId: "9a6d6aa9-16f9-4dc1-bcf7-9916e1b990bf",
      traps: [
        {
          title: "Fossils are not always extinct species",
          body: "Some fossils resemble modern organisms; others belong to extinct ones such as dinosaurs.",
        },
        {
          title: "Radioactive dating, not counting layers",
          body: "Layers give a relative order; the actual age of a fossil comes from radioactive dating.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbev-homology",
      name: "Homology and analogy",
      intuition:
        "Ask two questions about a pair of organs: do they share the same basic plan, and do they do the same job? Same plan, different job: homologous, from a common ancestor whose organ was put to new uses. Different plan, same job: analogous, because unrelated organisms met the same need.",
      definition:
        "- **Homologous organs** have the same structure and origin but may do different jobs. They come from **divergent evolution** and indicate **common ancestry**.\n" +
        "- Examples: the forelimbs of **whales, bats, cheetahs and humans** share the same bones (humerus, radius, ulna, carpals, metacarpals, phalanges) though they swim, fly, run and grasp. The **vertebrate hearts** and **vertebrate brains** are also homologous.\n" +
        "- **Analogous organs** are not anatomically similar but do a similar job. They come from **convergent evolution**: different structures evolving for the same function because of a similar habitat.\n" +
        "- Examples: the **wings of a butterfly and of a bird**; the **eye of an octopus and of a mammal**; the **flippers of penguins and dolphins**; the **sweet potato** (a root modification) and the **potato** (a stem modification).",
      table: {
        columns: ["", "Homologous", "Analogous"],
        rows: [
          { cells: ["Structure", "Same", "Different"] },
          { cells: ["Function", "May differ", "Same"] },
          { cells: ["Evolution", "Divergent", "Convergent"] },
          { cells: ["Example", "Forelimbs of whale and human", "Wings of butterfly and bird"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sweet potato and potato both store food underground. Are they homologous or analogous?",
        steps: ["Sweet potato is a modified root; potato is a modified stem.", "Different structures, same function."],
        answer: "Analogous",
      },
      practiceSet: [
        { prompt: "What kind of evolution gives homologous organs?", answer: "Divergent evolution" },
        { prompt: "Are the eyes of an octopus and a mammal homologous or analogous?", answer: "Analogous" },
        { prompt: "What does homology indicate?", answer: "Common ancestry" },
      ],
      pyqExampleId: "81ae3bbb-1146-40aa-9279-5600baed30b9",
      traps: [
        {
          title: "Same job does not mean homologous",
          body: "Wings of a butterfly and a bird both fly, but they are built differently: analogous, from convergent evolution. Homology is about the same structure, not the same use.",
        },
        {
          title: "Divergent goes with homology",
          body: "Divergent evolution spreads one ancestral organ into many uses (homology). Convergent evolution brings unrelated organs to one use (analogy). Do not pair them the other way.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbev-radiation",
      name: "Adaptive radiation",
      intuition:
        "When one ancestral species reaches a new land with many empty ways of life, its descendants spread out to fill them, each becoming fitted to its own niche. When two such radiations happen in different places, they can produce look-alikes: animals that resemble each other only because they live the same way.",
      definition:
        "- **Adaptive radiation** is the evolution of different species in a given geographical area starting from one point and radiating to other areas of geography (habitats).\n" +
        "- **Darwin's finches** of the Galápagos Islands: from an original seed-eating form, finches with altered beaks arose, including insectivorous and vegetarian finches.\n" +
        "- **Australian marsupials**: a number of marsupials, each different from the other, evolved from an ancestral stock, all within the Australian island continent.\n" +
        "- When more than one adaptive radiation occurs in an isolated area (with different habitats), it can be called **convergent evolution**. Placental mammals in Australia show it: each looks like a matching marsupial.",
      table: {
        columns: ["Placental mammal", "Marsupial counterpart"],
        rows: [
          { cells: ["Anteater", "Numbat"] },
          { cells: ["Bobcat", "Tasmanian tiger cat"] },
          { cells: ["Lemur", "Spotted cuscus"] },
          { cells: ["Mole", "Marsupial mole"] },
          { cells: ["Mouse", "Marsupial mouse"] },
          { cells: ["Wolf", "Tasmanian wolf"] },
        ],
      },
      selfCheckExample: {
        prompt: "Where did Darwin study the finches that show adaptive radiation?",
        steps: ["He saw them on a voyage, on a group of Pacific islands."],
        answer: "The Galápagos Islands",
      },
      practiceSet: [
        { prompt: "What was the original feeding type of Darwin's finches?", answer: "Seed-eating" },
        { prompt: "Which marsupial matches the placental anteater?", answer: "The numbat" },
        { prompt: "What is it called when two radiations in one area give look-alikes?", answer: "Convergent evolution" },
      ],
      pyqExampleId: "2ca8c73d-133f-4966-97c3-81f87bd808df",
      traps: [
        {
          title: "Bobcat pairs with the Tasmanian tiger cat",
          body: "Not with the Tasmanian wolf: the placental wolf pairs with the Tasmanian wolf. Match cat with cat and wolf with wolf.",
        },
        {
          title: "Numbat is the marsupial, anteater the placental",
          body: "In a match list the anteater is the placental mammal and the numbat is its marsupial counterpart.",
        },
      ],
    },
  ],
};
