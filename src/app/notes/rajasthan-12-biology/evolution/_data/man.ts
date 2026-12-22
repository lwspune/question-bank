import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_EV_MAN_NOTE: SubtopicNote = {
  subtopicName: "Origin and Evolution of Man",
  title: "Origin and Evolution of Man",
  oneLineDefinition:
    "Starting with Dryopithecus and Ramapithecus some 15 mya, the human line passed through the Australopithecines, Homo habilis, Homo erectus and Neanderthal man to reach Homo sapiens, its brain enlarging step by step.",
  whyItMatters:
    "3 questions, all from board papers: a short answer in 2023 on the brain and way of life of Neanderthal man, and in 2026 a fill in the blank on the brain of Homo habilis and a match the columns on diet and on which primate was ape-like.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbev-hominids",
      name: "From Dryopithecus to Homo erectus",
      intuition:
        "Follow posture, brain size and diet as you move along the line. Posture turned upright, the brain passed 900 cc, and meat appeared in the diet only with Homo erectus.",
      definition:
        "- Some **15 mya** two primates existed, **Dryopithecus** and **Ramapithecus**. Both were covered in hair and moved the way gorillas and chimpanzees do. Of the two, **Ramapithecus** was closer to **man** and **Dryopithecus** closer to the **apes**.\n" +
        "- Bones with man-like features from **Ethiopia** and **Tanzania** suggest that by **3 to 4 mya**, primates resembling man already stood and walked **upright** in eastern Africa, at a height of probably 4 feet or less.\n" +
        "- Around **2 mya** the **Australopithecines** probably lived on the **grasslands of East Africa**. Their weapons were of **stone** and they hunted, yet **fruit** was their main food.\n" +
        "- The first human-like being, called the **hominid**, was **Homo habilis**. Its brain capacity was **650 to 800 cc**, and it probably **did not eat meat**.\n" +
        "- **Homo erectus** came next, about **1.5 mya**; its fossils were dug up in **Java in 1891**. Its brain was about **900 cc**, and it probably **ate meat**.\n" +
        "- The skull of a **baby chimpanzee** is more like an adult human skull than like an adult chimpanzee skull.",
      table: {
        columns: ["Primate or hominid", "Time", "What to remember"],
        rows: [
          { cells: ["Dryopithecus and Ramapithecus", "About 15 mya", "Hairy, walked like gorillas; Dryopithecus ape-like, Ramapithecus man-like"] },
          { cells: ["Australopithecines", "About 2 mya, East Africa", "Hunted with stone weapons; mostly ate fruit"] },
          { cells: ["Homo habilis", "After the Australopithecines", "First hominid; 650 to 800 cc; probably no meat"] },
          { cells: ["Homo erectus", "About 1.5 mya, Java fossils", "About 900 cc; probably ate meat"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Fossils show a creature of the East African grasslands, about 2 mya, that hunted with stone weapons yet lived mainly on fruit. Name the group.",
        steps: [
          "The time and place point to the stage before Homo habilis.",
          "Stone weapons with a fruit diet is NCERT's description of that stage.",
        ],
        answer: "The Australopithecines",
      },
      practiceSet: [
        { prompt: "In which two countries were the man-like bones of 3 to 4 mya found?", answer: "Ethiopia and Tanzania" },
        { prompt: "Where and in which year were the fossils of Homo erectus found?", answer: "Java, 1891" },
        { prompt: "About how large was the brain of Homo erectus?", answer: "About 900 cc" },
      ],
      pyqExampleId: "a457c5dc-a20f-43b5-ada1-0b170942fda4",
      traps: [
        {
          title: "Ramapithecus is the man-like one",
          body: "Of the two primates of 15 mya, Ramapithecus was more like man and Dryopithecus more like an ape. A match the columns item turns on this.",
        },
        {
          title: "Homo habilis did not eat meat",
          body: "Meat is given for Homo erectus. Homo habilis, the first hominid, probably did not eat meat.",
        },
        {
          title: "Write the range NCERT prints",
          body: "The brain of Homo habilis is written as 650 to 800 cc. A single number such as 900 cc belongs to Homo erectus.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbev-neanderthal",
      name: "Neanderthal man and Homo sapiens",
      intuition:
        "The largest brains came with the first signs of culture: covering the body, burying the dead, painting caves and at last growing crops.",
      definition:
        "- **Neanderthal man** had a brain of about **1400 cc**. They lived in the **near east and central Asia** between **1,00,000 and 40,000 years** back.\n" +
        "- Their way of life: they used **hides to protect the body** and **buried their dead**.\n" +
        "- **Homo sapiens** first appeared in **Africa**, then spread over the continents and formed distinct races. **Modern Homo sapiens** arose during the **ice age**, between 75,000 and 10,000 years ago.\n" +
        "- **Cave art** began about 18,000 years ago; one place to see such paintings is the **Bhimbetka rock shelter** (Raisen district, Madhya Pradesh).\n" +
        "- **Agriculture** came about 10,000 years back, and human settlements began.\n" +
        "- The evolution of modern man seems to run parallel to the evolution of the human **brain** and **language**.",
      table: {
        columns: ["Stage or event", "When", "What to write"],
        rows: [
          { cells: ["Neanderthal man", "1,00,000 to 40,000 years back", "About 1400 cc; near east and central Asia; hides; buried the dead"] },
          { cells: ["Modern Homo sapiens", "Ice age, 75,000 to 10,000 years ago", "Arose in Africa, spread across continents"] },
          { cells: ["Cave art", "About 18,000 years ago", "Bhimbetka rock shelter, Madhya Pradesh"] },
          { cells: ["Agriculture", "About 10,000 years back", "Settlements began"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Where did Homo sapiens arise, and during which period did modern Homo sapiens appear?",
        steps: [
          "Homo sapiens first arose in Africa and then spread across the continents.",
          "Modern Homo sapiens arose in the ice age.",
        ],
        answer: "In Africa; modern Homo sapiens arose during the ice age, 75,000 to 10,000 years ago",
      },
      practiceSet: [
        { prompt: "Where in India can prehistoric cave paintings be seen?", answer: "The Bhimbetka rock shelter, Raisen district, Madhya Pradesh" },
        { prompt: "About how long ago did agriculture begin?", answer: "About 10,000 years back" },
      ],
      pyqExampleId: "516b8bf8-9f76-4489-8518-21d2cee6e6c0",
      traps: [
        {
          title: "Two characters means two separate points",
          body: "When the question asks for two characters of the way of life, write two different points, such as covering the body with hides and burying the dead. The place they lived can be a third.",
        },
        {
          title: "Africa belongs to Homo sapiens",
          body: "Neanderthal man lived in the near east and central Asia. It is Homo sapiens that arose in Africa.",
        },
      ],
    },
  ],
};
