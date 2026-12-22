import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_EV_MAN_NOTE: SubtopicNote = {
  subtopicName: "Origin and Evolution of Man",
  title: "Origin and Evolution of Man",
  oneLineDefinition:
    "Human evolution runs from Dryopithecus and Ramapithecus (about 15 mya) through the Australopithecines, Homo habilis, Homo erectus and Neanderthal man to Homo sapiens, with the brain growing and diet, tools and culture changing.",
  whyItMatters:
    "3 questions, one each year: the characteristics of Neanderthal man (2024, 2 marks), naming Homo habilis and Homo erectus from their features (2025, 2 marks) and Homo erectus's brain size as a blank (2026). The board asks brain sizes and habits, so learn each stage's numbers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabev-hominid",
      name: "Dryopithecus to Homo erectus",
      intuition:
        "Track three things down the line: how they walked, how big the brain was and what they ate. Walking went upright first, the brain grew next, and meat came into the diet with Homo erectus.",
      definition:
        "- About **15 mya**, the primates **Dryopithecus** and **Ramapithecus** existed. They were hairy and walked like gorillas and chimpanzees. **Ramapithecus was more man-like**, Dryopithecus more ape-like.\n" +
        "- Man-like bones found in **Ethiopia and Tanzania** show hominid features: about **3 to 4 mya**, man-like primates walked upright in eastern Africa, probably not taller than 4 feet.\n" +
        "- About **2 mya**, the **Australopithecines** probably lived in **East African grasslands**. They hunted with **stone weapons** but essentially **ate fruit**.\n" +
        "- **Homo habilis** was the **first human-like being, the hominid**. Brain capacity **650 to 800 cc**. It probably **did not eat meat**.\n" +
        "- **Homo erectus**, known from fossils found in **Java in 1891**, lived about **1.5 mya**. It had a large brain of around **900 cc** and probably **ate meat**.",
      table: {
        columns: ["Stage", "When and where", "Brain and habits"],
        rows: [
          { cells: ["Dryopithecus and Ramapithecus", "About 15 mya", "Hairy, walked like apes; Ramapithecus more man-like"] },
          { cells: ["Man-like primates", "3 to 4 mya, Ethiopia and Tanzania", "Walked upright, under 4 feet tall"] },
          { cells: ["Australopithecines", "About 2 mya, East African grasslands", "Stone weapons; ate fruit"] },
          { cells: ["Homo habilis", "After the Australopithecines", "First hominid; 650 to 800 cc; no meat"] },
          { cells: ["Homo erectus", "About 1.5 mya; Java fossils of 1891", "About 900 cc; probably ate meat"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two hairy primates lived about 15 million years ago and walked like chimpanzees. Which one was closer to man?",
        steps: [
          "The two primates of that time were Dryopithecus and Ramapithecus.",
          "Dryopithecus was more ape-like; Ramapithecus was more man-like.",
        ],
        answer: "Ramapithecus",
      },
      practiceSet: [
        { prompt: "In which two African countries were the man-like bones of 3 to 4 mya found?", answer: "Ethiopia and Tanzania" },
        { prompt: "What did the Australopithecines essentially eat, though they hunted with stone weapons?", answer: "Fruit" },
        { prompt: "Where and in which year were the Homo erectus fossils found?", answer: "Java, 1891" },
      ],
      pyqExampleId: "29c52c43-1712-4120-9443-7e21a0f9fbb6",
      traps: [
        {
          title: "Two brain sizes in one word list",
          body: "The 2026 word list offered two brain sizes for the Homo erectus blank. The smaller one is the bottom of Homo habilis's range; pick the larger one for Homo erectus.",
        },
        {
          title: "Who ate meat",
          body: "Homo habilis probably did not eat meat and the Australopithecines essentially ate fruit. Homo erectus is the one that probably ate meat.",
        },
        {
          title: "First hominid is Homo habilis",
          body: "\"The first human-like being, the hominid\" is NCERT's phrase for Homo habilis, not for the Australopithecines or Homo erectus.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabev-neanderthal",
      name: "Neanderthal man to modern Homo sapiens",
      intuition:
        "The last steps are less about bones and more about behaviour: covering the body, burying the dead, painting caves, then farming and settling down.",
      definition:
        "- **Neanderthal man** had a brain size of about **1400 cc** and lived in the **near east and central Asian countries** between **1,00,000 and 40,000 years back**. They **used hides to protect their body** and **buried their dead**.\n" +
        "- **Homo sapiens arose in Africa**, moved across continents and developed into distinct races.\n" +
        "- During the **ice age between 75,000 and 10,000 years ago**, **modern Homo sapiens** arose.\n" +
        "- **Prehistoric cave art** developed about **18,000 years ago**. Such paintings can be seen at the **Bhimbetka rock shelter** in **Raisen district of Madhya Pradesh**.\n" +
        "- **Agriculture** came around **10,000 years back**, and human settlements started.\n" +
        "- For a \"list the characteristics\" answer of 2 marks, write four separate points: brain size, where and when, hides, burial.",
      table: {
        columns: ["Stage or event", "When", "Key facts"],
        rows: [
          { cells: ["Neanderthal man", "1,00,000 to 40,000 years back", "About 1400 cc; near east and central Asia; used hides; buried the dead"] },
          { cells: ["Homo sapiens", "Arose in Africa", "Moved across continents; formed distinct races"] },
          { cells: ["Modern Homo sapiens", "Ice age, 75,000 to 10,000 years ago", "Arose during this period"] },
          { cells: ["Cave art", "About 18,000 years ago", "Bhimbetka rock shelter, Raisen district, Madhya Pradesh"] },
          { cells: ["Agriculture", "About 10,000 years back", "Human settlements began"] },
        ],
      },
      selfCheckExample: {
        prompt: "Where in India can prehistoric cave paintings be seen, and about how old is such art?",
        steps: [
          "NCERT names the Bhimbetka rock shelter for prehistoric cave paintings.",
          "It lies in Raisen district of Madhya Pradesh, and cave art developed about 18,000 years ago.",
        ],
        answer: "Bhimbetka rock shelter, Raisen district, Madhya Pradesh; about 18,000 years old",
      },
      practiceSet: [
        { prompt: "In which continent did Homo sapiens arise?", answer: "Africa" },
        { prompt: "During which period did modern Homo sapiens arise?", answer: "The ice age, between 75,000 and 10,000 years ago" },
        { prompt: "About when did agriculture begin?", answer: "Around 10,000 years back" },
      ],
      pyqExampleId: "572447ae-19d1-4f53-beb7-61b921922421",
      traps: [
        {
          title: "Neanderthals were not in Africa",
          body: "Neanderthal man lived in the near east and central Asian countries. It is Homo sapiens that arose in Africa.",
        },
        {
          title: "Neanderthal brain is the biggest listed",
          body: "Neanderthal man's brain was far larger than Homo erectus's, the largest of the stages NCERT gives a size for. Do not swap the two figures.",
        },
      ],
    },
  ],
};
