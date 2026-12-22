import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OE_GEOLOGICAL_NOTE: SubtopicNote = {
  subtopicName: "Geological Time Scale",
  title: "Geological Time Scale",
  oneLineDefinition:
    "The Earth's history in eras, periods and epochs: which era was the age of reptiles, which period the age of trilobites, and the Cenozoic epochs in order.",
  whyItMatters:
    "4 questions, all from 2026 and all EASY. Two name an era or a period by its nickname, the age of reptiles and the age of trilobites. Two are on the Cenozoic epochs: their order from oldest to newest, and the epoch when modern birds spread.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetboege-eras",
      name: "Eras and the periods the papers name",
      intuition:
        "Read the time scale like a family history, oldest page first. The early pages have no animals at all, then come the shelled sea creatures, then fishes and amphibians, then the reptiles, and only on the last page the mammals and man.",
      definition:
        "The **geological time scale** lays out the events of the Earth's history in order. It is divided into **eras**, each ended by a great change in the environment that wiped out some species and let new ones rise. Eras are divided into **periods**, and the periods of the last era into **epochs**.\n\n" +
        "From **oldest to newest**:\n" +
        "- **Azoic and Archaeozoic:** no fossils; formation of the Earth, chemical evolution and the origin of life.\n" +
        "- **Proterozoic:** primitive worms, sponges and other simple many celled animals; scanty fossils.\n" +
        "- **Palaeozoic:** periods **Cambrian** (the **age of trilobites**), **Ordovician** (first vertebrates, the jawless fishes), **Silurian** (first land animals and jawed fishes), **Devonian** (fishes diversify, amphibians evolve), **Carboniferous** (the **age of amphibians**; first reptiles and winged insects) and **Permian**.\n" +
        "- **Mesozoic:** the **age of reptiles**. Periods **Triassic** (rise of the dinosaurs), **Jurassic** (dinosaurs dominant; toothed birds such as Archaeopteryx) and **Cretaceous** (dinosaurs and toothed birds die out, about **65 million years ago**).\n" +
        "- **Cenozoic:** the **age of mammals**, ending with modern man.",
      table: {
        columns: ["Name in the question", "Era or period"],
        rows: [
          { cells: ["Age of trilobites", "Cambrian period (Palaeozoic era)"], pyqExampleId: "956e8a81-9a4c-443c-b59a-e1201aced675" },
          { cells: ["Age of amphibians", "Carboniferous period (Palaeozoic era)"] },
          { cells: ["Age of reptiles", "Mesozoic era"] },
          { cells: ["Archaeopteryx appears", "Jurassic period (Mesozoic era)"] },
          { cells: ["Age of mammals", "Cenozoic era"] },
        ],
      },
      pyqExampleId: "783de30b-fcd9-4a02-bde5-bfa5ba8d8bb3",
      selfCheckExample: {
        prompt: "Put these periods in order from oldest to newest: Jurassic, Cambrian, Carboniferous, Cretaceous.",
        steps: [
          "Cambrian and Carboniferous belong to the Palaeozoic era, which is older than the Mesozoic.",
          "Inside the Palaeozoic, the Cambrian (trilobites) comes before the Carboniferous (amphibians).",
          "Jurassic and Cretaceous are Mesozoic, with the Jurassic first and the Cretaceous last.",
        ],
        answer: "Cambrian, Carboniferous, Jurassic, Cretaceous.",
      },
      practiceSet: [
        { prompt: "Which era is called the age of mammals?", answer: "The Cenozoic era" },
        { prompt: "Which period is known as the age of amphibians?", answer: "The Carboniferous period" },
        { prompt: "About when did the dinosaurs die out?", answer: "About 65 million years ago, at the end of the Cretaceous" },
        { prompt: "In which period did the first vertebrates, the jawless fishes, appear?", answer: "The Ordovician period" },
      ],
      traps: [
        {
          title: "An era is not a period",
          body: "The **age of reptiles** is an **era**, the **Mesozoic**. Its periods are Triassic, Jurassic and Cretaceous. If the options are eras, do not look for Jurassic; pick Mesozoic.",
        },
        {
          title: "Trilobites come first",
          body: "The **Cambrian** is the **first period** of the Palaeozoic and the age of trilobites. Ordovician, Silurian and Devonian are the periods that follow it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboege-epochs",
      name: "The epochs of the Cenozoic era",
      intuition:
        "The Cenozoic epochs have Greek names, and most end in -cene, meaning recent. Learn them as one string, oldest first, and an order question becomes a check of which option keeps the string.",
      definition:
        "The epochs of the **Cenozoic era**, from **oldest to newest**:\n" +
        "- **Palaeocene:** the first primates arrive; placental mammals rise.\n" +
        "- **Eocene:** **placental mammals and modern birds diversify**.\n" +
        "- **Oligocene:** archaic mammals die out; **apes and monkeys appear**.\n" +
        "- **Miocene:** Dryopithecus, the ape like ancestor of man, lived about 20 to 25 million years ago.\n" +
        "- **Pliocene:** the epoch between the Miocene and the Pleistocene.\n" +
        "- **Pleistocene:** great mammals die out; **primitive man appears**.\n" +
        "- **Holocene (Recent):** modern man and the growth of human culture.\n\n" +
        "Human evolution itself began in the **Palaeocene** with a tree dwelling, shrew like animal.",
      table: {
        columns: ["Epoch", "Landmark"],
        rows: [
          { cells: ["Palaeocene", "First primates; placental mammals rise"] },
          { cells: ["Eocene", "Placental mammals and modern birds diversify"], pyqExampleId: "de22310a-9d93-47e6-b984-253920015373" },
          { cells: ["Oligocene", "Apes and monkeys appear"] },
          { cells: ["Pleistocene", "Primitive man appears; great mammals die out"] },
          { cells: ["Holocene (Recent)", "Modern man"] },
        ],
      },
      pyqExampleId: "a7cdf697-290a-4751-a132-4549273307bc",
      selfCheckExample: {
        prompt: "Which of these is in order from oldest to newest: (a) Eocene, Palaeocene, Miocene, Pliocene; (b) Palaeocene, Eocene, Miocene, Pliocene?",
        steps: [
          "The string runs Palaeocene, Eocene, Oligocene, Miocene, Pliocene, Pleistocene, Holocene.",
          "Option (a) puts the Eocene before the Palaeocene, which breaks the string.",
          "Option (b) keeps the string, with the Oligocene simply left out.",
        ],
        answer: "Option (b).",
      },
      practiceSet: [
        { prompt: "Which is the first epoch of the Cenozoic era?", answer: "The Palaeocene" },
        { prompt: "In which epoch did apes and monkeys appear?", answer: "The Oligocene" },
        { prompt: "Which epoch comes just before the Holocene?", answer: "The Pleistocene" },
        { prompt: "In which epoch did primitive man appear?", answer: "The Pleistocene" },
      ],
      traps: [
        {
          title: "First primates is the Palaeocene",
          body: "The Eocene answer goes with **modern birds**; the Palaeocene goes with the **first primates**. Both epochs see placental mammals spread, so learn the bird and the primate as the deciders.",
        },
        {
          title: "Pliocene before Pleistocene",
          body: "The two names look alike. The **Pliocene** comes **first**, then the **Pleistocene**, then the Holocene.",
        },
      ],
    },
  ],
};
