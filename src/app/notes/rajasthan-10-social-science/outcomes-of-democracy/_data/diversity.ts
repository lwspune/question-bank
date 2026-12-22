import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_OD_DIVERSITY_NOTE: SubtopicNote = {
  subtopicName: "Accommodation of Social Diversity",
  title: "Accommodation of Social Diversity",
  oneLineDefinition:
    "Democracy handles social differences better than other systems, but only if the majority works with the minority and majority rule never becomes the rule of one community.",
  whyItMatters:
    "3 questions. The 2024 paper asked for two conditions democracy must meet to accommodate social diversity; one-line answers asked for two countries with a homogeneous society (2023) and whom the majority must respect (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxod-two-conditions",
      name: "The two conditions for accommodating diversity",
      intuition:
        "In a game where the same team wins every time because of the families its players were born into, the other team soon stops playing. Democracy works only while every group has a real chance to be on the winning side.",
      definition:
        "- Democracies usually develop a **procedure to conduct their competition**, which keeps social tensions from becoming explosive or violent. Belgium is the book's example of differences settled peacefully.\n" +
        "- No society can resolve all conflicts among groups for ever, but we can learn to **respect differences** and build ways to **negotiate** them. Non-democratic regimes often ignore or suppress internal differences.\n" +
        "- The example of **Sri Lanka** shows two conditions democracy must meet:\n" +
        "- **Condition 1:** democracy is **not simply rule by majority opinion**. The majority must **work with the minority**, so that governments stand for the general view. Majority and minority opinions are **not permanent**.\n" +
        "- **Condition 2:** rule by majority must **not become rule by a majority community** of one religion, race or language. In each decision and election, different persons and groups may form a majority, and **every citizen must have a chance of being in the majority** at some time.\n" +
        "- If someone is **barred from being in the majority by birth**, democracy stops being accommodative for that person or group.",
      authoredExample: {
        prompt: "In a country, the ruling party always comes from one language group, and people of another language can never hope to form a government. Is this democracy accommodating social diversity? Give a reason.",
        steps: [
          "One language group holds power in every election, so rule by majority has become rule by a majority community.",
          "People of the other language are shut out from ever being in the majority because of the group they were born into.",
          "So democracy has stopped being accommodative for them.",
        ],
        answer: "No. Majority rule has become rule by one language community, and the others can never be in the majority",
      },
      selfCheckExample: {
        prompt: "Why does the book say that majority and minority opinions are not permanent in a democracy?",
        steps: [
          "In each election and on each decision, different persons and groups can come together to form a majority.",
          "So today's minority may be tomorrow's majority.",
        ],
        answer: "Because different groups can form the majority on different decisions and in different elections",
      },
      practiceSet: [
        { prompt: "Which country does the book use as an example of a democracy that negotiated ethnic differences successfully?", answer: "Belgium" },
        { prompt: "What do non-democratic regimes often do about internal social differences?", answer: "They turn a blind eye to them or suppress them" },
        { prompt: "When does democratic rule stop being accommodative for a group?", answer: "When the group is barred from being in the majority on the basis of birth" },
        { prompt: "Whose example reminds us that a democracy must meet two conditions to accommodate diversity?", answer: "Sri Lanka's" },
      ],
      pyqExampleId: "46196e78-a235-432f-9f00-92ff77e881ce",
      traps: [
        {
          title: "Equating democracy with majority rule",
          body: "The book says democracy is not simply rule by majority opinion. The majority must work with, and respect, the minority.",
        },
        {
          title: "Giving one condition twice",
          body: "The two conditions are different: (1) the majority works with the minority; (2) majority rule never becomes the rule of one religious, racial or language community.",
        },
        {
          title: "Thinking democracy ends all conflict",
          body: "No society can resolve conflicts for ever. Democracy's strength is that it lets groups respect and negotiate their differences peacefully.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxod-homogeneous",
      name: "Homogeneous society and the minority",
      intuition:
        "A homogeneous society is one where most people share the same kind of background, with no big ethnic differences. A diverse society, like India, has many groups that must learn to live together.",
      definition:
        "- A **homogeneous society** is one with similar kinds of people, especially with **no significant ethnic differences**.\n" +
        "- The present NCERT book does not use this term, but the 2023 paper asked it, so learn the meaning and two examples.\n" +
        "- In a democracy the **majority must respect the minority**: it works with the minority, and opinions on each side are not fixed for ever.",
      table: {
        columns: ["Term", "Meaning or example"],
        rows: [
          {
            cells: ["Homogeneous society", "Similar people with no significant ethnic differences, such as Germany and Sweden"],
            noteAmber: "Board 2023 asked for two countries with a homogeneous society.",
            pyqExampleId: "7cfce893-e909-4dfb-96da-90df97465aca",
          },
          {
            cells: ["Whom the majority must respect", "The minority, its wishes and its needs"],
            noteAmber: "Board 2025 asked this as a one-line answer.",
            pyqExampleId: "9ec63ae8-8927-45e4-8a8b-002d81f61464",
          },
          { cells: ["Diverse society", "Many religious, language and ethnic groups, such as India or Belgium"] },
        ],
        caption: "A diverse democracy must accommodate its groups; a homogeneous one faces fewer such divisions.",
      },
      selfCheckExample: {
        prompt: "Is India a homogeneous society? Give a reason.",
        steps: [
          "A homogeneous society has similar people with no significant ethnic differences.",
          "India has many religions, languages and ethnic groups.",
        ],
        answer: "No. India has great religious, language and ethnic diversity",
      },
      practiceSet: [
        { prompt: "What is a homogeneous society?", answer: "A society of similar people, with no significant ethnic differences" },
        { prompt: "In a democracy, whose wishes and needs must the majority respect?", answer: "The minority's" },
      ],
      pyqExampleId: "7cfce893-e909-4dfb-96da-90df97465aca",
      traps: [
        {
          title: "Naming India or Belgium as homogeneous",
          body: "India and Belgium are diverse societies, with several language or religious groups. Germany and Sweden are the usual examples of homogeneous societies.",
        },
        {
          title: "Saying the minority must obey the majority",
          body: "The book puts the duty on the majority: it must work with and respect the minority.",
        },
      ],
    },
  ],
};
