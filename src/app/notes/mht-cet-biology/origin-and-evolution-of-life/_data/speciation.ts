import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OE_SPECIATION_NOTE: SubtopicNote = {
  subtopicName: "Speciation",
  title: "Speciation",
  oneLineDefinition:
    "How a new species forms: allopatric, sympatric and interspecific speciation, geographical isolation, and the pre-mating and post-mating barriers that stop two groups breeding.",
  whyItMatters:
    "10 questions: one from 2025 and nine from 2026. Four name a reproductive barrier from its description, from separate habitats to the sterile mule. Three set geographical against reproductive isolation, two of them through Darwin's finches. Three test the modes of speciation, two of them through statement pairs on sympatric speciation and one on bread wheat.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetboesp-modes",
      name: "Allopatric, sympatric and interspecific speciation",
      intuition:
        "A new species is born when one group can no longer breed with its parent group. Either something keeps them apart in space (a river, a mountain), or they part ways while living side by side, or two different species cross and the hybrid becomes a species of its own.",
      definition:
        "**Speciation** is the formation of a new species from a pre-existing one. A **species** is a group of similar organisms that can interbreed in nature and produce **fertile** offspring.\n\n" +
        "**Intraspecific speciation** (within one species):\n" +
        "- **Allopatric speciation:** a part of the population is cut off by **distance or a geographical barrier**, such as creeping glaciers or rising mountains. **Migration** of individuals also causes it. Examples: the **14 species of finches** on the Galapagos islands and the marsupials of Australia; the mode of evolution here is adaptive radiation.\n" +
        "- **Sympatric speciation:** new species form **within a single population without geographical isolation**, through **reproductive isolation**. Example: the **cichlid fishes of Lake Victoria**. **Mutations** are helpful in it.\n\n" +
        "**Interspecific speciation (hybridisation):** two different species cross, and the hybrid, after **doubling of its chromosomes**, becomes a new species. Examples: **Triticum aestivum** (bread wheat, hexaploid) and **Gossypium herbaceum** (cotton, tetraploid).",
      table: {
        columns: ["Mode", "How it happens", "Example"],
        rows: [
          { cells: ["Allopatric", "Geographical barrier or migration separates a group", "Galapagos finches"] },
          { cells: ["Sympatric", "Within one population, no geographical isolation", "Cichlid fishes of Lake Victoria"] },
          { cells: ["Interspecific (hybridisation)", "Hybrid of two species doubles its chromosomes", "Triticum aestivum, Gossypium herbaceum"] },
        ],
      },
      pyqExampleId: "11a36b79-c05f-4c78-805c-14b01ce20e85",
      selfCheckExample: {
        prompt: "A lake holds one population of a fish. Some of its members start breeding only among themselves and in time form a new species, though no barrier ever divided the lake. Name the mode, and say whether migration played any part.",
        steps: [
          "The new species arose inside one population, with no geographical barrier.",
          "That is sympatric speciation, driven by reproductive isolation.",
          "Migration is linked with allopatric speciation, so it played no part here.",
        ],
        answer: "Sympatric speciation; migration had no part in it.",
      },
      practiceSet: [
        { prompt: "What must the offspring of members of one species be able to do?", answer: "Be fertile (able to reproduce)" },
        { prompt: "Which mode of speciation do creeping glaciers and rising mountains cause?", answer: "Allopatric speciation" },
        { prompt: "Name the fishes of Lake Victoria given as an example of sympatric speciation.", answer: "Cichlid fishes" },
        { prompt: "Is Gossypium herbaceum tetraploid or hexaploid?", answer: "Tetraploid" },
      ],
      traps: [
        {
          title: "Migration goes with allopatric",
          body: "**Migration** of individuals causes **allopatric** speciation. A statement that migration helps **sympatric** speciation is false; sympatric speciation happens with no separation at all.",
        },
        {
          title: "Bread wheat is never allopatric",
          body: "**Triticum aestivum** arose when a **hybrid of two species doubled its chromosomes**; the book lists it under **interspecific speciation (hybridisation)**. No geographical barrier was involved, so an option calling it **allopatric** is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboesp-geographical",
      name: "Geographical and reproductive isolation",
      intuition:
        "Two things can keep groups from mixing their genes. A wall outside the animals, such as a sea or a mountain, is geographical isolation. A wall inside them, such as different genes or different body parts for mating, is reproductive isolation.",
      definition:
        "**Isolation** splits a population of one species into smaller units that do not interbreed. A barrier that stops the exchange of genes is an **isolating mechanism**. There are two types:\n" +
        "- **Geographical (physical) isolation:** a population is divided by barriers such as a **river, ocean, mountain or glacier**. Each group meets a different environment, gains new traits by mutation and builds its own gene pool, until they become separate species. Example: **Darwin's finches** on the separate Galapagos islands.\n" +
        "- **Reproductive isolation:** caused by **changes in the genetic material, in the gene pool and in the structure of the genital organs**. It stops interbreeding even where the groups meet. Its mechanisms are on the next concept.",
      table: {
        columns: ["Point", "Geographical isolation", "Reproductive isolation"],
        rows: [
          { cells: ["Barrier", "River, ocean, mountain, glacier", "Genetic material, gene pool, genital organs"], pyqExampleId: "b1532e02-c34c-4983-aacb-4ca8b98a9cc0" },
          { cells: ["Other name", "Physical isolation", "Pre-mating and post-mating barriers"] },
          { cells: ["Book example", "Darwin's finches", "Mule (hybrid sterility)"], pyqExampleId: "cb055afd-7818-46f2-a1ac-1a97d3b87199" },
        ],
      },
      pyqExampleId: "b6973d3f-6261-4f67-95d1-af7852ebb086",
      selfCheckExample: {
        prompt: "A river changes course and splits a population of beetles into two banks. After many generations the two groups can no longer interbreed. Which isolation started this, and what finally kept them apart?",
        steps: [
          "The river is a physical barrier, so geographical isolation came first.",
          "Separated, each group gained different mutations and built its own gene pool.",
          "In the end their genes differed so much that they could not interbreed even if they met: reproductive isolation.",
        ],
        answer: "Geographical isolation started it; reproductive isolation finally kept them apart.",
      },
      practiceSet: [
        { prompt: "What is another name for geographical isolation?", answer: "Physical isolation" },
        { prompt: "What is a barrier that stops the exchange of genes between populations called?", answer: "An isolating mechanism" },
        { prompt: "Name three things whose change causes reproductive isolation.", answer: "The genetic material, the gene pool and the structure of the genital organs" },
        { prompt: "Name four geographical barriers.", answer: "A river, an ocean, a mountain and a glacier" },
      ],
      traps: [
        {
          title: "A glacier is a geographical barrier",
          body: "In 'reproductive isolation occurs due to all EXCEPT', changes in genes, the gene pool and the genital organs are causes. A **glacier** is a **geographical** barrier, so it is the exception.",
        },
        {
          title: "Darwin's finches show geographical isolation",
          body: "Asked for an **isolation**, Darwin's finches are **geographical** isolation, not habitat, seasonal or ethological isolation. A mule, the cichlids and the marsupials are the other options set beside them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboesp-reproductive",
      name: "Pre-mating and post-mating isolating mechanisms",
      intuition:
        "Breeding can fail before mating, if the two never meet, never time it right, never court the same way or cannot physically mate. Or it can fail after mating, if the gametes, the zygote or the hybrid do not make it. The papers describe one failure and ask its name.",
      definition:
        "**Pre-mating (pre-zygotic) mechanisms** stop fertilisation and zygote formation:\n" +
        "- **Habitat (ecological) isolation:** living in the **same region but in separate habitats**, so possible mates do not meet.\n" +
        "- **Seasonal (temporal) isolation:** in the same region but **sexually mature at different times** of the year, or in different years.\n" +
        "- **Ethological isolation:** a **specific mating behaviour** keeps the groups from mating.\n" +
        "- **Mechanical isolation:** a **difference in the structure of the reproductive organs**.\n\n" +
        "**Post-mating (post-zygotic) mechanisms** act after mating:\n" +
        "- **Gamete mortality:** gametes live only a short time and die if they do not unite in time.\n" +
        "- **Zygote mortality:** the egg is fertilised but the zygote dies.\n" +
        "- **Hybrid sterility:** the hybrid grows up but is **sterile** because **meiosis fails**. Example: the **mule**, an **intergeneric** hybrid.",
      table: {
        columns: ["Mechanism", "Clue in the question", "Stage"],
        rows: [
          { cells: ["Habitat (ecological)", "Same region, separate habitats", "Pre-mating"], pyqExampleId: "1a3b00a7-c442-4622-b4e1-59fb9884a684" },
          { cells: ["Temporal (seasonal)", "Mature at different seasons", "Pre-mating"], pyqExampleId: "43530477-7ea6-4d68-940e-470f89098643" },
          { cells: ["Ethological", "Different mating behaviour", "Pre-mating"] },
          { cells: ["Mechanical", "Different reproductive organs", "Pre-mating"] },
          { cells: ["Hybrid sterility", "Hybrid cannot form gametes; meiosis fails", "Post-mating"], pyqExampleId: "89a908db-d8ff-4578-8c4c-46c2ab74cd92" },
        ],
      },
      pyqExampleId: "70fb9088-fa2e-4a84-8bd9-9a96a3e0dd6f",
      selfCheckExample: {
        prompt: "Two kinds of firefly live in the same meadow, but the males of each flash in their own pattern and the females answer only their own pattern, so they never mate. Name the isolating mechanism and its stage.",
        steps: [
          "The groups share a region and a habitat, and they mature at the same time.",
          "What keeps them apart is a specific mating signal, which is behaviour.",
          "Isolation by mating behaviour is ethological isolation, which acts before mating.",
        ],
        answer: "Ethological isolation, a pre-mating mechanism.",
      },
      practiceSet: [
        { prompt: "Two frogs breed in the same pond but one in spring and the other in autumn. Which isolation is this?", answer: "Seasonal (temporal) isolation" },
        { prompt: "Two insects cannot mate because their genital organs do not fit. Which isolation is this?", answer: "Mechanical isolation" },
        { prompt: "An egg is fertilised but the zygote soon dies. Which mechanism is this?", answer: "Zygote mortality, a post-mating mechanism" },
        { prompt: "Is the mule an interspecific or an intergeneric hybrid, by the book?", answer: "Intergeneric" },
      ],
      traps: [
        {
          title: "Habitat is not temporal",
          body: "**Separate habitats** in one region is **ecological** isolation; **different breeding seasons** is **temporal** isolation. Read whether the question speaks of place or of time.",
        },
        {
          title: "The mule is hybrid sterility",
          body: "A mule is born and grows up, so it is **not** zygote mortality. It cannot breed because **meiosis fails**: that is **hybrid sterility**, a post-mating barrier.",
        },
      ],
    },
  ],
};
