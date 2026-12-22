import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EV_MAN_NOTE: SubtopicNote = {
  subtopicName: "Origin and Evolution of Man",
  title: "Origin and Evolution of Man",
  oneLineDefinition:
    "Human evolution ran from the ape-like Dryopithecus and man-like Ramapithecus through Australopithecines, Homo habilis and Homo erectus to Neanderthal man and Homo sapiens, as posture, brain and culture changed.",
  whyItMatters:
    "3 questions, all one-mark MCQs from Bihar Board papers, one each in 2024, 2025 and 2026: when cave art began, the trends of human evolution, and which early primate was more ape-like. Learn each stage with its time, brain size and one habit.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbev-primates",
      name: "Early primates to Homo erectus",
      intuition:
        "Track three things down the human line: how the body stood, how big the brain was, and what was eaten. The line goes from knuckle-walking primates to upright walkers, from small brains to larger ones, and from fruit to meat.",
      definition:
        "- About **15 mya** lived **Dryopithecus** and **Ramapithecus**. Both were **hairy** and walked like gorillas and chimpanzees. **Dryopithecus** was more **ape-like**; **Ramapithecus** more **man-like**.\n" +
        "- Fossils of man-like bones from **Ethiopia and Tanzania** suggest that **3-4 mya** man-like primates walked **upright** in eastern Africa; they were probably no taller than **4 feet**.\n" +
        "- About **2 mya**, **Australopithecines** lived in the **grasslands of East Africa**. They hunted with **stone weapons** but mainly **ate fruit**.\n" +
        "- **Homo habilis**, the **first human-like being** (hominid): brain **650-800 cc**; probably **did not eat meat**.\n" +
        "- **Homo erectus**: fossils found in **Java in 1891**; about **1.5 mya**; brain about **900 cc**; probably **ate meat**.\n" +
        "- The main **trends** along the line: **upright (bipedal) posture**, **binocular vision**, and a steadily **larger cranial capacity**.",
      table: {
        columns: ["Stage", "Time", "Feature to remember"],
        rows: [
          { cells: ["Dryopithecus", "About 15 mya", "More ape-like"] },
          { cells: ["Ramapithecus", "About 15 mya", "More man-like"] },
          { cells: ["Australopithecines", "About 2 mya", "Stone weapons, fruit diet"] },
          { cells: ["Homo habilis", "After Australopithecines", "First hominid; 650-800 cc"] },
          { cells: ["Homo erectus", "About 1.5 mya", "Java fossils; about 900 cc; ate meat"] },
        ],
      },
      selfCheckExample: {
        prompt: "What do the man-like fossil bones from Ethiopia and Tanzania tell us about primates of 3-4 mya?",
        steps: [
          "The bones show hominid features, including a body built for walking upright.",
          "The primates were small, probably not taller than 4 feet.",
        ],
        answer: "Man-like primates walked upright in eastern Africa, and stood no more than about 4 feet tall",
      },
      practiceSet: [
        { prompt: "What was the brain capacity of Homo habilis?", answer: "650 to 800 cc" },
        { prompt: "Where and in which year were fossils of Homo erectus found?", answer: "Java, 1891" },
        { prompt: "Which early humans hunted with stone weapons but mainly ate fruit?", answer: "The Australopithecines" },
      ],
      pyqExampleId: "27d48d9a-2f31-4695-b738-df06e4b891d1",
      traps: [
        {
          title: "Rama is the man-like one",
          body: "Of the two primates of 15 mya, Ramapithecus was the more man-like. A hurried student swaps the two names.",
        },
        {
          title: "Pick all three trends",
          body: "Upright posture, binocular vision and a bigger brain are all trends of human evolution. When each option is true, the answer is all of these.",
        },
        {
          title: "Homo habilis ate no meat",
          body: "Meat eating is given for Homo erectus. Homo habilis, the first hominid, probably did not eat meat.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbev-culture",
      name: "Neanderthal man, Homo sapiens and early culture",
      intuition:
        "Once the brain reached its present size, change moved from the body to the way people lived: covering the body with skins, burying the dead, painting on cave walls and, at last, growing food and settling in one place.",
      definition:
        "- **Neanderthal man**: brain about **1400 cc**; lived in the **near east and central Asia** between **1,00,000 and 40,000 years** ago; used **hides** to cover the body and **buried their dead**.\n" +
        "- **Homo sapiens** arose in **Africa**, spread across the continents and formed distinct races. Modern Homo sapiens arose during the **ice age**, between **75,000 and 10,000 years** ago.\n" +
        "- **Pre-historic cave art** began about **18,000 years** ago. Cave paintings can be seen at the **Bhimbetka rock shelter**, Raisen district, **Madhya Pradesh**.\n" +
        "- **Agriculture** began about **10,000 years** ago, and people started to live in settlements.\n" +
        "- The evolution of modern man runs alongside the evolution of the **brain** and of **language**.",
      table: {
        columns: ["Event", "About when", "Note"],
        rows: [
          { cells: ["Neanderthal man", "1,00,000 to 40,000 years ago", "Hides, burial of the dead, 1400 cc"] },
          { cells: ["Modern Homo sapiens", "75,000 to 10,000 years ago", "Arose in Africa during the ice age"] },
          { cells: ["Cave art", "18,000 years ago", "Bhimbetka, Madhya Pradesh"] },
          { cells: ["Agriculture", "10,000 years ago", "Settlements begin"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which group of early humans covered the body with animal hides and buried its dead, and in which region did it live?",
        steps: [
          "Hides and burial are the habits given for the stage with a brain of about 1400 cc.",
          "That stage lived in the near east and central Asia.",
        ],
        answer: "Neanderthal man, in the near east and central Asia",
      },
      practiceSet: [
        { prompt: "In which continent did Homo sapiens arise?", answer: "Africa" },
        { prompt: "In which state of India is the Bhimbetka rock shelter?", answer: "Madhya Pradesh (Raisen district)" },
        { prompt: "What was the brain size of Neanderthal man?", answer: "About 1400 cc" },
      ],
      pyqExampleId: "e3787e4c-1c27-45f3-ba2b-e6fa20970f35",
      traps: [
        {
          title: "Art came before farming",
          body: "Cave painting is older than agriculture. Options swap the two dates, so learn which event is the older one.",
        },
        {
          title: "Burial is a Neanderthal habit",
          body: "Covering the body with hides and burying the dead are given for Neanderthal man, not for Homo erectus.",
        },
      ],
    },
  ],
};
