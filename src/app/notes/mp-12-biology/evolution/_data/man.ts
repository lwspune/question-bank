import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_EV_MAN_NOTE: SubtopicNote = {
  subtopicName: "Origin and Evolution of Man",
  title: "Origin and Evolution of Man",
  oneLineDefinition:
    "Human evolution runs from Dryopithecus and Ramapithecus about 15 mya, through the Australopithecines, Homo habilis, Homo erectus and Neanderthal man, to Homo sapiens, which arose in Africa and spread across the continents.",
  whyItMatters:
    "1 question, a 2026 MP Board fill in the blank on where Homo sapiens arose. Blanks here want one exact word or number, so learn each stage with its place, time, brain size and food.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbev-stages",
      name: "The stages from Dryopithecus to Homo sapiens",
      intuition:
        "Walk along the line and watch four things change: how the creature stood, how big its brain was, what it ate, and what it made. Each stage adds one or two of these.",
      definition:
        "- About **15 mya**: **Dryopithecus** (more **ape-like**) and **Ramapithecus** (more **man-like**). Both were hairy and walked like gorillas and chimpanzees.\n" +
        "- Man-like bones from **Ethiopia** and **Tanzania** show that about **3 to 4 mya** man-like primates walked **upright** in eastern Africa, probably no taller than **4 feet**.\n" +
        "- About **2 mya**: the **Australopithecines** of the East African grasslands hunted with **stone weapons** but ate mainly **fruit**.\n" +
        "- **Homo habilis**, the first human-like being (the **hominid**), had a brain of **650 to 800 cc** and probably **did not eat meat**.\n" +
        "- **Homo erectus**, about **1.5 mya**, known from fossils found in **Java in 1891**, had a brain of about **900 cc** and probably **ate meat**.\n" +
        "- **Neanderthal man**, brain about **1400 cc**, lived in the **near east and central Asia** between **1,00,000 and 40,000** years ago. They used **hides** to cover the body and **buried their dead**.\n" +
        "- **Homo sapiens** arose in **Africa**, moved across the continents and developed into distinct **races**. Modern Homo sapiens arose during the **ice age**, between **75,000 and 10,000** years ago.\n" +
        "- **Cave art** began about **18,000** years ago; one example is the **Bhimbetka rock shelter** in **Raisen district of Madhya Pradesh**. **Agriculture** came about **10,000** years ago, and settlements began.",
      table: {
        columns: ["Stage", "When", "Brain or place", "Food or way of life"],
        rows: [
          { cells: ["Dryopithecus and Ramapithecus", "About 15 mya", "Hairy; walked like gorillas", "Dryopithecus ape-like, Ramapithecus man-like"] },
          { cells: ["Australopithecines", "About 2 mya", "East African grasslands", "Stone weapons; mainly fruit"] },
          { cells: ["Homo habilis", "After the Australopithecines", "650 to 800 cc", "Probably no meat"] },
          { cells: ["Homo erectus", "About 1.5 mya", "About 900 cc; Java fossils", "Probably ate meat"] },
          { cells: ["Neanderthal man", "1,00,000 to 40,000 years ago", "1400 cc; near east and central Asia", "Hides for the body; buried the dead"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A fossil human had a brain of about 1400 cc, wore hides and buried its dead. Name it and say where it lived.",
        steps: [
          "A brain of 1400 cc is larger than that of Homo erectus (about 900 cc).",
          "Hides and burial of the dead are NCERT's description of Neanderthal man.",
          "Neanderthal man lived in the near east and central Asia.",
        ],
        answer: "Neanderthal man, of the near east and central Asia",
      },
      practiceSet: [
        { prompt: "Which of the two primates of 15 mya was more man-like?", answer: "Ramapithecus" },
        { prompt: "What was the brain capacity of Homo habilis?", answer: "650 to 800 cc" },
        { prompt: "Where in Madhya Pradesh can pre-historic cave paintings be seen?", answer: "The Bhimbetka rock shelter, Raisen district" },
        { prompt: "About how long ago did agriculture begin?", answer: "About 10,000 years ago" },
      ],
      pyqExampleId: "5b1cfd2a-98be-432c-8047-5155b6e8c786",
      traps: [
        {
          title: "Meat came with Homo erectus",
          body: "Homo habilis probably did not eat meat; Homo erectus probably did. The Australopithecines hunted but ate mainly fruit.",
        },
        {
          title: "Homo habilis was the first hominid",
          body: "The first human-like being is Homo habilis, not Homo erectus or the Australopithecines. Write the exact name in a blank.",
        },
        {
          title: "Dryopithecus is the ape-like one",
          body: "Of the two primates of 15 mya, Dryopithecus was closer to the apes and Ramapithecus closer to man. Swapping them loses a match the column mark.",
        },
      ],
    },
  ],
};
