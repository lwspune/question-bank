import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_FE_MEANING_NOTE: SubtopicNote = {
  subtopicName: "What is Federalism",
  title: "What Is Federalism: Meaning, Features and the Unitary System",
  oneLineDefinition:
    "Federalism is a system of government in which power is divided between a central authority and the constituent units of the country, and each level gets its powers from the constitution, not from the other.",
  whyItMatters:
    "5 questions, the most of any page in this chapter. The MP paper asked three features of a federal system in 2023, two features in 2026, and the difference between federal and unitary government in 2024. Two one-mark parts (2023 and 2025) asked the name of the government for the whole country and filled in the word federal.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxfe-features",
      name: "Federalism and its key features",
      intuition:
        "Think of a big school with a principal for the whole school and a class teacher for each class. Both look after the same students, but each has fixed duties written in the rule book, and neither can take away the other's duties alone. A federation shares power between governments in the same way.",
      definition:
        "- **Federalism:** power is divided between a **central authority** and the **constituent units** (provinces or States) of the country.\n" +
        "- A federation usually has **two levels**: the government for the **entire country**, which looks after a few subjects of common national interest, and the governments of the **provinces or States**, which look after much of the day-to-day work of their State.\n" +
        "- Both levels enjoy their power **independent of the other**, and each is answerable to the people.\n" +
        "- **Jurisdiction** means the area over which someone has legal authority: a place, or a set of subjects.\n" +
        "- The federal system has **dual objectives**: to safeguard and promote the **unity** of the country, and at the same time to accommodate **regional diversity**. It works best with **mutual trust** and an agreement to live together.",
      table: {
        columns: ["Feature", "What it means"],
        rows: [
          { cells: ["Two or more tiers", "There are two or more levels (tiers) of government."] },
          {
            cells: [
              "Same citizens, own jurisdiction",
              "Every tier governs the same citizens, but each has its own jurisdiction in **legislation, taxation and administration**.",
            ],
          },
          {
            cells: [
              "Written in the constitution",
              "The jurisdiction of each tier is specified in the constitution, so the existence and authority of each tier is **constitutionally guaranteed**.",
            ],
          },
          {
            cells: [
              "No one-sided change",
              "The fundamental provisions cannot be changed by one level alone. A change needs the **consent of both levels**.",
            ],
          },
          {
            cells: [
              "Courts as umpire",
              "Courts interpret the constitution and the powers of each level. The **highest court acts as umpire** in disputes between levels.",
            ],
          },
          {
            cells: [
              "Own sources of revenue",
              "The sources of revenue of each level are clearly specified, to ensure its **financial autonomy**.",
            ],
          },
        ],
        caption: "Write each feature as one full sentence: the name of the feature alone does not earn the mark.",
      },
      selfCheckExample: {
        prompt: "What are the two objectives of a federal system?",
        steps: [
          "The first objective is to safeguard and promote the unity of the country.",
          "The second is to accommodate regional diversity at the same time.",
        ],
        answer: "Unity of the country, and respect for regional diversity",
      },
      practiceSet: [
        { prompt: "How many levels of government does a federation usually have?", answer: "Two: one for the entire country and one for each province or State" },
        { prompt: "Who acts as umpire when the levels of a federation disagree over their powers?", answer: "The highest court of the country" },
        { prompt: "Why are the sources of revenue of each level fixed in a federation?", answer: "To give each level financial autonomy" },
        { prompt: "What is meant by jurisdiction?", answer: "The area over which someone has legal authority, in terms of a place or of subjects" },
      ],
      pyqExampleId: "dec09323-bc34-4dea-9fd0-cb623990e225",
      traps: [
        {
          title: "Features written as single words",
          body: "\"Levels, courts, revenue\" is a list, not an answer. Write each feature as a sentence: \"There are two or more levels of government, each with its own jurisdiction.\"",
        },
        {
          title: "Power given by the centre",
          body: "In a federation the States do not get their powers as a gift from the centre. The constitution gives powers to each level, and the centre cannot take them back on its own.",
        },
        {
          title: "Separation of powers mixed up with federalism",
          body: "Dividing power among the legislature, executive and judiciary is a different kind of power sharing. Federalism divides power between levels of government.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxfe-unitary",
      name: "Federal and unitary systems, and the two kinds of federation",
      intuition:
        "In a unitary country one government at the top holds all the power and can hand it out or take it back. In a federal country the State has powers of its own, and the centre cannot simply give it orders.",
      definition:
        "- **Unitary system:** there is only one level of government, or the sub-units are **subordinate** to the central government. Sri Lanka is, for all practical purposes, unitary.\n" +
        "- **Federal system:** each level has powers of its own and is separately answerable to the people. Belgium moved from a unitary to a federal form in **1993**, when its regional governments got constitutional powers.\n" +
        "- **Coming together federation:** independent States join on their own to form a bigger unit, to increase their security. All the States usually have **equal power** and are strong against the federal government. Examples: **USA, Switzerland, Australia**.\n" +
        "- **Holding together federation:** a large country divides its power between the States and the national government. The **central government is more powerful**, and units may have unequal powers. Examples: **India, Spain, Belgium**.",
      table: {
        columns: ["Point", "Federal system", "Unitary system"],
        rows: [
          {
            cells: [
              "Levels of government",
              "Two or more levels, each with its own powers.",
              "One level, or sub-units below the central government.",
            ],
          },
          {
            cells: [
              "Source of the States' power",
              "The constitution, so it cannot be taken away by the centre alone.",
              "The central government, which can give powers and take them back.",
            ],
          },
          {
            cells: [
              "Orders from the centre",
              "The centre cannot order a State government to do something.",
              "The centre can pass orders to the provincial or local government.",
            ],
          },
          {
            cells: [
              "Answerable to",
              "Each level is separately answerable to the people.",
              "Sub-units answer to the central government.",
            ],
          },
          {
            cells: ["Example", "India, USA, Belgium", "Sri Lanka"],
          },
        ],
        caption: "A distinguish answer pairs each point: write what the federal side does and what the unitary side does in the same row.",
      },
      selfCheckExample: {
        prompt: "Is the USA a coming together or a holding together federation? What does this mean for its States?",
        steps: [
          "Independent States came together on their own to form the USA.",
          "So it is a coming together federation.",
          "In such a federation the States usually have equal power and are strong against the federal government.",
        ],
        answer: "Coming together: its States have equal power and are strong",
      },
      practiceSet: [
        { prompt: "Name two holding together federations.", answer: "India and Spain (or Belgium)" },
        { prompt: "In which kind of system can the central government pass orders to the local government?", answer: "The unitary system" },
        { prompt: "Name a country that is, for all practical purposes, a unitary system.", answer: "Sri Lanka" },
      ],
      pyqExampleId: "d13747d4-7f42-48f4-8a06-5b827a0f5b8d",
      traps: [
        {
          title: "A difference with one side only",
          body: "Writing \"in a federal system power is divided\" earns half the point. Say what happens in the unitary system too: one level, or sub-units under the centre.",
        },
        {
          title: "India as coming together",
          body: "India did not form by independent States joining. A large country divided its power, so India is a holding together federation, with a stronger centre.",
        },
      ],
    },
  ],
};
