import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_EV_MAN_NOTE: SubtopicNote = {
  subtopicName: "Origin and Evolution of Man",
  title: "Origin and Evolution of Man",
  oneLineDefinition:
    "From Dryopithecus and Ramapithecus 15 mya through Australopithecines, Homo habilis, Homo erectus and Neanderthal man to Homo sapiens, brain size grew and diet, tools and culture changed.",
  whyItMatters:
    "14 questions, 13 of them from board papers: three in 2023, one in 2024, five in 2025 and four in 2026. The board asks you to put hominids in order, to match each with its time, place, brain size and diet, and to name the stage that buried its dead or the first human-like hominid.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbev-primates",
      name: "From Dryopithecus to Homo erectus",
      intuition:
        "Follow three things down the line: posture, brain and food. The early primates walked like apes, the later ones upright; the brain grew from about 650 cc to 900 cc; fruit gave way to meat.",
      definition:
        "- About **15 mya**: **Dryopithecus** and **Ramapithecus**, hairy, walked like gorillas and chimpanzees. **Ramapithecus** was more **man-like**; **Dryopithecus** more **ape-like**.\n" +
        "- Fossils of man-like bones in **Ethiopia and Tanzania** show that about **3-4 mya** man-like primates walked upright in eastern Africa, probably not taller than 4 feet.\n" +
        "- About **2 mya**: **Australopithecines** probably lived in **East African grasslands**; they **hunted with stone weapons** but essentially **ate fruit**.\n" +
        "- **Homo habilis**: the **first human-like being, the hominid**; brain capacity **650-800 cc**; probably did not eat meat.\n" +
        "- **Homo erectus**: fossils found in **Java in 1891**, about **1.5 mya**; brain about **900 cc**; probably **ate meat**.\n" +
        "- The skull of a baby chimpanzee is more like an adult human skull than an adult chimpanzee skull.",
      table: {
        columns: ["Hominid", "Time", "Feature"],
        rows: [
          {
            cells: ["Dryopithecus, Ramapithecus", "About 15 mya", "Hairy; walked like gorillas and chimpanzees"],
            pyqExampleId: "19b2da2b-bc70-4c2f-b1c4-974a0fe1524b",
            noteAmber: "Board 2025: the primates walking like gorillas 15 mya.",
          },
          { cells: ["Australopithecines", "About 2 mya, East Africa", "Stone weapons; ate fruit"] },
          { cells: ["Homo habilis", "After Australopithecines", "First hominid; 650-800 cc; no meat"] },
          { cells: ["Homo erectus", "About 1.5 mya, Java fossils", "About 900 cc; ate meat"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which hominid, known from Java fossils, had a brain of about 900 cc and probably ate meat?",
        steps: [
          "Java fossils of 1891 revealed the stage after Homo habilis.",
          "That stage had a brain near 900 cc and probably ate meat.",
        ],
        answer: "Homo erectus",
      },
      practiceSet: [
        { prompt: "Which of Dryopithecus and Ramapithecus was more man-like?", answer: "Ramapithecus" },
        { prompt: "What was the brain capacity of Homo habilis?", answer: "650 to 800 cc" },
        { prompt: "Which hominid is called the first human-like being?", answer: "Homo habilis" },
      ],
      pyqExampleId: "97782b88-467f-4cd9-8a7a-5175fcca4660",
      traps: [
        {
          title: "Ramapithecus is the man-like one",
          body: "Of the two 15 mya primates, Ramapithecus was more man-like and Dryopithecus more ape-like.",
        },
        {
          title: "Australopithecines hunted but ate fruit",
          body: "They used stone weapons yet essentially ate fruit. Homo erectus is the one that probably ate meat.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbev-sapiens",
      name: "Neanderthal man and Homo sapiens",
      intuition:
        "With the largest brains came culture: clothing of hides, burial of the dead, cave art and finally farming and settled villages.",
      definition:
        "- **Neanderthal man**, brain about **1400 cc**, lived in the **near east and central Asia** between **1,00,000 and 40,000** years back. They used **hides** to protect their body and **buried their dead**.\n" +
        "- **Homo sapiens** arose in **Africa** and moved across continents, developing into distinct races. During the **ice age**, between **75,000 and 10,000** years ago, modern Homo sapiens arose.\n" +
        "- **Pre-historic cave art** developed about **18,000** years ago, e.g., at **Bhimbetka** rock shelter, Raisen district, Madhya Pradesh.\n" +
        "- **Agriculture** came around **10,000** years back, and human settlements started.\n" +
        "- The evolution of modern man appears to parallel the evolution of the human **brain and language**.",
      table: {
        columns: ["Stage", "Time", "What they did"],
        rows: [
          { cells: ["Neanderthal man", "1,00,000 to 40,000 years back", "Hides for the body; buried the dead; 1400 cc"] },
          {
            cells: ["Modern Homo sapiens", "75,000 to 10,000 years ago (ice age)", "Arose in Africa; spread across continents"],
            pyqExampleId: "672fd9dc-ed78-4f15-b853-abc0277f6595",
            noteAmber: "Board 2025: a flowchart of stages with their times.",
          },
          { cells: ["Cave art", "About 18,000 years ago", "Bhimbetka rock shelter"] },
          { cells: ["Agriculture", "About 10,000 years back", "Settlements start"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange in order of appearance: Homo erectus, Neanderthal man, Australopithecines, Homo sapiens.",
        steps: [
          "Australopithecines about 2 mya, then Homo erectus about 1.5 mya.",
          "Neanderthal man 1,00,000 to 40,000 years back; modern Homo sapiens in the ice age.",
        ],
        answer: "Australopithecines, Homo erectus, Neanderthal man, Homo sapiens",
      },
      practiceSet: [
        { prompt: "Where did Neanderthal man live?", answer: "Near east and central Asia" },
        { prompt: "Where in India can prehistoric cave paintings be seen?", answer: "Bhimbetka rock shelter, Raisen district, Madhya Pradesh" },
      ],
      pyqExampleId: "053218e7-5446-456a-b143-dced1471b2e9",
      traps: [
        {
          title: "Burial belongs to Neanderthals",
          body: "Using hides and burying the dead are given for Neanderthal man, not for Homo erectus or Homo habilis.",
        },
        {
          title: "Brain sizes rise in order",
          body: "Homo habilis 650-800 cc, Homo erectus about 900 cc, Neanderthal about 1400 cc. Match the number to the stage.",
        },
      ],
    },
  ],
};
