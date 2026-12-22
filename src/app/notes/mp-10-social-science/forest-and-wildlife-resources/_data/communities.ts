import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_FW_COMMUNITIES_NOTE: SubtopicNote = {
  subtopicName: "Communities and Conservation",
  title: "How Communities Conserve Forests and Wildlife",
  oneLineDefinition:
    "Local people have long protected forests and wildlife in India, through movements such as Chipko, through Joint Forest Management, and through beliefs that make certain trees, groves and animals sacred.",
  whyItMatters:
    "3 questions. Two are objective parts: a 2023 fill in the blank on nature worship and a 2025 MCQ on the trees the Mundas and Santhals worship. The 2025 paper also asked for two movements for the conservation of forests (2 marks).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxfw-community-efforts",
      name: "Movements and community efforts",
      intuition:
        "Conservation in India is not only the work of the government. Forests are home to many traditional communities, and their own living depends on the forest. So villagers have often stepped in to guard it, sometimes against mining, sometimes against cutting.",
      definition:
        "- Conservation strategies are **not new** in India. Local communities, working with officials or on their own, protect habitats because their **long-term livelihood** depends on them.\n" +
        "- The **Chipko movement** in the **Himalayas** resisted deforestation in several areas and showed that **community afforestation with indigenous species** can succeed.\n" +
        "- The **Beej Bachao Andolan** in **Tehri** and **Navdanya** have shown that varied crops can be grown without synthetic chemicals and still pay.\n" +
        "- **Joint Forest Management (JFM)** involves local communities in managing and restoring **degraded forests**. It began formally in **1988**, when **Odisha** passed the first resolution. Village institutions protect degraded forest land of the Forest Department; in return members get **non-timber forest produce** and a **share in the timber** harvested.\n" +
        "- Lesson of the chapter: local communities everywhere must be part of managing natural resources.",
      table: {
        columns: ["Effort", "Where", "What the people did"],
        rows: [
          { cells: ["Fight against mining", "Sariska Tiger Reserve, Rajasthan", "Villagers fought mining by citing the Wildlife Protection Act"] },
          { cells: ["Bhairodev Dakav Sonchuri", "Five villages of Alwar district, Rajasthan", "Declared 1,200 hectares of forest with their own rules: no hunting, and wildlife guarded from outsiders"] },
          {
            cells: ["Chipko movement", "Himalayas", "Resisted deforestation and planted native trees as a community"],
            noteAmber: "Board 2025 asked for two movements: Chipko and Beej Bachao Andolan are the two to write.",
          },
          { cells: ["Beej Bachao Andolan", "Tehri", "Farmers grew varied crops without synthetic chemicals"] },
          { cells: ["Joint Forest Management", "First in Odisha, 1988", "Village bodies protect degraded forest land and share its produce"] },
        ],
      },
      selfCheckExample: {
        prompt: "Under Joint Forest Management, what do village members get in return for protecting the forest?",
        steps: [
          "They get intermediary benefits such as non-timber forest produce.",
          "They also get a share in the timber harvested by successful protection.",
        ],
        answer: "Non-timber forest produce and a share in the timber",
      },
      practiceSet: [
        { prompt: "Which state passed the first resolution for Joint Forest Management, and in which year?", answer: "Odisha, in 1988" },
        { prompt: "In which district are the five villages that declared the Bhairodev Dakav Sonchuri?", answer: "Alwar district, Rajasthan" },
        { prompt: "Which conservation step does NOT directly involve the community: Chipko movement or the demarcation of wildlife sanctuaries?", answer: "The demarcation of wildlife sanctuaries", method: "Sanctuaries are marked out by the government." },
      ],
      pyqExampleId: "20556af6-b032-4e1e-9bf5-61e3913f151e",
      traps: [
        {
          title: "Placing the movements wrongly",
          body: "The Chipko movement is in the Himalayas; the Beej Bachao Andolan is in Tehri. Write each with its own place.",
        },
        {
          title: "JFM on every forest",
          body: "Joint Forest Management works mostly on DEGRADED forest land managed by the Forest Department, not on all forests.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxfw-sacred-groves",
      name: "Nature worship and sacred groves",
      intuition:
        "If a tree is holy, nobody cuts it. Many Indian communities treat certain trees, groves, springs and animals as sacred, and that belief has quietly saved whole patches of forest for centuries.",
      definition:
        "- **Nature worship** is an **age-old tribal belief** that all creations of nature have to be protected.\n" +
        "- **Sacred groves** (the forests of gods and goddesses) are patches of forest left **untouched** by local people. Any interference with them is **banned**, so they keep virgin forest in its pristine form.\n" +
        "- Some societies worship a particular tree. Springs, mountain peaks, plants and animals are also given sacred qualities and are closely protected.",
      table: {
        columns: ["People or place", "What they protect"],
        rows: [
          {
            cells: ["Tribal belief", "Nature worship: all creations of nature must be protected"],
            noteAmber: "Board 2023 fill in the blank: \"Worship of ____ is an age old tribal belief.\" Write nature.",
            pyqExampleId: "439afcf7-f787-413a-81ed-c82c0da02c43",
          },
          { cells: ["Mundas and Santhals of the Chota Nagpur region", "Mahua and kadamba trees"] },
          { cells: ["Tribals of Odisha and Bihar", "Tamarind and mango trees, worshipped during weddings"] },
          { cells: ["Many people across India", "Peepal and banyan trees, thought sacred"] },
          { cells: ["Around many temples", "Troops of macaques and langurs, fed daily"] },
          { cells: ["Bishnoi villages, Rajasthan", "Blackbuck, nilgai and peacocks, which nobody harms"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which trees do the tribals of Odisha and Bihar worship during weddings?",
        steps: ["The tribals of Odisha and Bihar worship the tamarind and mango trees during weddings."],
        answer: "Tamarind and mango",
      },
      practiceSet: [
        { prompt: "What are sacred groves?", answer: "Patches of forest left untouched by local people as the forests of gods and goddesses" },
        { prompt: "Which animals are protected in and around Bishnoi villages of Rajasthan?", answer: "Blackbuck, nilgai and peacocks" },
        { prompt: "Name two trees that many people in India think sacred.", answer: "Peepal and banyan" },
      ],
      pyqExampleId: "c58e4998-7f33-4a1c-bca6-58d409eb25ca",
      traps: [
        {
          title: "Mahua and neem",
          body: "The Mundas and Santhals worship mahua and KADAMBA. An option that pairs mahua with neem looks close, but it is wrong.",
        },
        {
          title: "Swapping the tribes and trees",
          body: "Tamarind and mango belong to the tribals of Odisha and Bihar. Mahua and kadamba belong to the Mundas and Santhals of Chota Nagpur.",
        },
      ],
    },
  ],
};
