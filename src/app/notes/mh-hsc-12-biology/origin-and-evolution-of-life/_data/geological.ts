import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OE_GEOLOGICAL_NOTE: SubtopicNote = {
  subtopicName: "Geological Time Scale",
  title: "Geological Time Scale: Eras and Their Dominant Animals",
  oneLineDefinition:
    "The calendar of the Earth's history in eras, periods and epochs, and which group of animals ruled each era.",
  whyItMatters:
    "Two exercise questions: which period is the age of reptiles, and a chart of eras with their dominant animals.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscboe-time-scale",
      name: "Eras and their dominant animals",
      intuition:
        "Fossils show that life millions of years ago was not like today's. The time scale lines up those changes: each era ended with a great change and a new group of animals took over.",
      definition:
        "The **geological time scale** shows the sequence of events on Earth over time. It is divided into six major **eras**, each ending with major environmental change, extinction of some species and the rise of others; eras are divided into **periods** and **epochs**.\n\n" +
        "- **Cenozoic:** age of **mammals**; appearance of apes and primitive man.\n" +
        "- **Mesozoic:** age of **reptiles**; the **Jurassic** period is the age of reptiles, with dinosaurs dominant; *Archaeopteryx* appears.\n" +
        "- **Palaeozoic:** **fishes and amphibians**; first land animals and the first reptiles.\n" +
        "- **Proterozoic:** **invertebrates**.\n" +
        "- **Archaeozoic and Azoic:** no fossil record.\n\n" +
        "Dinosaurs became extinct about **65 million years ago**, and the decline of giant reptiles began the dominance of mammals.",
      table: {
        columns: ["Era", "Dominant animals"],
        rows: [
          { cells: ["Cenozoic", "Mammals"] },
          { cells: ["Mesozoic", "Reptiles"], pyqExampleId: "103f0fe9-eeb9-498c-b3b8-7157551ce260" },
          { cells: ["Palaeozoic", "Fishes and amphibians"] },
          { cells: ["Proterozoic", "Invertebrates"] },
        ],
      },
      pyqExampleId: "276f2c16-e6de-4da7-bf7e-2f8eb63c65e4",
      selfCheckExample: {
        prompt: "Arrange Mesozoic, Proterozoic, Cenozoic and Palaeozoic from oldest to newest.",
        steps: ["Invertebrates came first, then fishes and amphibians, then reptiles, then mammals."],
        answer: "Proterozoic, Palaeozoic, Mesozoic, Cenozoic.",
      },
      practiceSet: [
        { prompt: "Which era is the age of mammals?", answer: "Cenozoic" },
        { prompt: "Which period is known as the age of reptiles?", answer: "The Jurassic period of the Mesozoic era" },
        { prompt: "About when did the dinosaurs become extinct?", answer: "About 65 million years ago" },
      ],
      traps: [
        {
          title: "Era or period",
          body: "**Mesozoic** is the **era** of reptiles; **Jurassic** is the **period** within it. Read whether the question asks for an era or a period.",
        },
      ],
    },
  ],
};
