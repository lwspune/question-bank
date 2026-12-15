import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BC_SPECIES_NOTE: SubtopicNote = {
  subtopicName: "Species and Their Status",
  title: "Species and Their Status",
  oneLineDefinition:
    "Species India has lost, the IUCN threat categories, which animals are critically endangered, and India's species projects and state animals.",
  whyItMatters:
    "Eight questions in the bank, three of them on the cheetah and the other species lost from India.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbcsp-lost",
      name: "Extinct and threatened species",
      intuition:
        "A few species are already gone from India, and the rest are ranked by how close they are to going.",
      definition:
        "- The **Asiatic cheetah** (चित्ता) was declared **extinct in India in 1952**. The **two-horned (Sumatran) rhinoceros** is also gone from India.\n" +
        "- The tiger, the gibbon and the **Great Indian Bustard** (माळढोक) are threatened, not extinct.\n" +
        "- The IUCN Red List ranks the risk: **critically endangered**, **endangered**, **vulnerable**, and lower categories down to least concern.\n" +
        "- The **Bengal florican** is a critically endangered **bird**, so it is the odd one out in a list of reptiles such as the **gharial** and river turtles.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Extinct species from a list of six", "Indian cheetah and two-horned rhinoceros"], pyqExampleId: "893ecbcd-b062-46cd-b8a3-2f713c90b728" },
          { cells: ["Species declared extinct in India in 1952", "Asiatic cheetah"], pyqExampleId: "2fe46e0f-bc28-4581-88a2-573633d431a0" },
          { cells: ["Not a critically endangered reptile or amphibian", "Bengal florican, a bird"], pyqExampleId: "c771f3ea-095c-45ba-a5e1-d68dee46c190" },
        ],
      },
      pyqExampleId: "2fe46e0f-bc28-4581-88a2-573633d431a0",
      selfCheckExample: {
        prompt: "Cheetahs brought from Namibia in 2022 were released in which national park?",
        steps: [
          "The cheetahs were flown to Madhya Pradesh.",
          "They were released in the park in Sheopur district.",
        ],
        answer: "Kuno National Park.",
      },
      practiceSet: [{ prompt: "Is the Great Indian Bustard extinct in India?", answer: "No. It is critically endangered." }],
      traps: [
        {
          title: "A bird among reptiles",
          body: "Read the class in the stem. The **Bengal florican** is a bird, so it cannot be a critically endangered reptile.",
        },
        {
          title: "The cheetah, not the lion",
          body: "India's lost big cat is the **cheetah** (1952). Lions survive in Gir, and tigers across India.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbcsp-projects",
      name: "Projects and species facts",
      intuition: "India protected its big animals one project at a time, starting in the early 1970s.",
      definition:
        "- Order of launch: the **Lion Project** (1972), **Project Tiger** (1973), the **Crocodile Breeding Project** (1975), then the **rhino** project.\n" +
        "- The **Indian elephant** is the state animal of **Kerala**, **Karnataka** and **Jharkhand**. Tamil Nadu's is the **Nilgiri tahr**.\n" +
        "- The **bonnethead shark** eats a large share of **seagrass**. It lives off the Americas, not in the Indian Ocean.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Order of launch: lion, tiger, crocodile, rhino projects", "Lion, tiger, crocodile, rhino"], pyqExampleId: "9cabb381-5b96-4488-b47a-8860f1c9f1fc" },
          { cells: ["State that has not declared the elephant its state animal", "Tamil Nadu"], pyqExampleId: "bbbb2ff8-4c22-4575-8c53-661159d0eb47" },
          { cells: ["Bonnethead shark: eats seagrass; found in the Indian Ocean", "Only the seagrass statement"], pyqExampleId: "39cf8f8f-5701-4b9e-b0bb-81d714ccdb52" },
        ],
      },
      pyqExampleId: "9cabb381-5b96-4488-b47a-8860f1c9f1fc",
      selfCheckExample: {
        prompt: "Which began first: Project Elephant or Project Tiger?",
        steps: ["Project Tiger began in 1973.", "Project Elephant began in 1992."],
        answer: "Project Tiger.",
      },
      practiceSet: [{ prompt: "What is Tamil Nadu's state animal?", answer: "The Nilgiri tahr" }],
      traps: [
        {
          title: "The tiger was not first",
          body: "Project Tiger (1973) is the best known, but the **Lion Project** (1972) came a year earlier.",
        },
      ],
    },
  ],
};
