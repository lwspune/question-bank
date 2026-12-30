import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PS_BELGIUM_NOTE: SubtopicNote = {
  subtopicName: "Accommodation in Belgium",
  title: "The Belgian Model of Accommodation",
  oneLineDefinition:
    "Belgium changed its constitution again and again so that its language communities could live together in one country.",
  whyItMatters:
    "13 questions. Twelve came from board papers: three in 2023, four in 2024, four in 2025 and one in 2026. The board asked for the parts of the Belgian model, the purpose behind it and the role of Brussels, mostly as statement MCQs and three-point answers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxps-model",
      name: "The parts of the Belgian model",
      intuition:
        "Belgium fixed the problem at four places: the centre, the regions, the capital and the language communities. Name the place and then the rule, and a three-mark answer writes itself.",
      definition:
        "Between **1970 and 1993** the leaders amended the constitution **four times**. They recognised regional differences and cultural diversities instead of crushing them.",
      table: {
        columns: ["Part of the model", "What it says", "Who it protects"],
        rows: [
          { cells: ["Central government", "Equal number of Dutch and French speaking ministers", "French speakers, the national minority"] },
          { cells: ["Special laws", "Need a majority of members from each linguistic group", "Both groups, since neither can decide alone"] },
          { cells: ["State governments of the two regions", "Given many central powers and not subordinate to the centre", "Each region"] },
          { cells: ["Brussels", "Separate government with equal representation of both", "Dutch speakers, the minority in the city"] },
          { cells: ["Community government", "Elected by one language community, wherever its members live", "Dutch, French and German speakers"] },
        ],
      },
      pyqExampleId: "f9f8efe9-8ce2-494b-896d-5c4de8bcc222",
      selfCheckExample: {
        prompt: "Why did the French speakers agree to give Dutch speakers equal seats in the government of Brussels, where the French speakers are more numerous?",
        steps: [
          "It was a give and take.",
          "The Dutch speakers, more numerous in the country, had accepted equal representation in the central government.",
        ],
        answer: "Because the Dutch speaking community had accepted equal representation in the central government",
      },
      practiceSet: [
        { prompt: "How many times was the Belgian constitution amended between 1970 and 1993?", answer: "Four times" },
        { prompt: "Are the state governments of Belgium's regions subordinate to the central government?", answer: "No" },
        { prompt: "What must a special law have, apart from being passed, to stop one community deciding alone?", answer: "The support of a majority of members from each linguistic group" },
      ],
      traps: [
        {
          title: "Adding majority rule to the Belgian list",
          body: "Statement questions often slip \"majoritarian measures\" into Belgium's list. That belongs to Sri Lanka.",
        },
        {
          title: "Saying French got more ministers",
          body: "The numbers are equal. Neither the richer group nor the bigger group gets extra seats.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxps-brussels-community",
      name: "Brussels and the community government",
      intuition:
        "A region government is about land. A community government is about people: it follows you because of the language you speak, not the place where you live.",
      definition:
        "Keep these two apart. The government of Brussels serves one **city**. A community government serves one **language community** across the whole country.",
      table: {
        columns: ["Body", "Chosen by or for", "What to remember"],
        rows: [
          { cells: ["Government of Brussels", "The capital city", "Both communities have equal representation"] },
          { cells: ["Community government", "People of one language community", "Looks after culture, education and language"] },
          { cells: ["European Union headquarters", "Countries of Europe", "Brussels was chosen for it"], pyqExampleId: "efc55ce3-972e-4f84-b9b6-1884cfaf8f59", noteAmber: "Board 2025 asked which body has its headquarters in Brussels." },
        ],
      },
      pyqExampleId: "93a521be-74f7-42f5-a480-0bf7954519c5",
      selfCheckExample: {
        prompt: "A German speaking family moves from the German speaking area to another part of Belgium. Can it still vote for its community government?",
        steps: [
          "A community government is elected by the people of one language community.",
          "It does not matter where those people live.",
        ],
        answer: "Yes, because the community government is tied to the language, not to the place",
      },
      practiceSet: [
        { prompt: "Which three language communities have community governments in Belgium?", answer: "Dutch, French and German speaking" },
        { prompt: "Which level of government in Belgium handles cultural, educational and language matters?", answer: "The community government" },
        { prompt: "Which city was chosen as the headquarters of the European Union?", answer: "Brussels" },
      ],
      traps: [
        {
          title: "Calling the community government a government of a region",
          body: "It is elected by a language community, whichever region its members live in.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxps-aim",
      name: "Why Belgium shared power, and what it gained",
      intuition:
        "The aim and the result are two halves of one story. The aim was to let everyone live together. The result was peace and one undivided country.",
      definition:
        "- **Aim:** to accommodate linguistic and regional differences, so that everyone could live together in the same country.\n" +
        "- **Method:** moving from a unitary system towards a federal one, with power passing to regional and community governments.\n" +
        "- **Gain:** civic strife between the two major communities was avoided, and so was a possible division of the country on linguistic lines.\n" +
        "- **Test for any new rule:** does it make room for a community, or does it force the will of one community on another? A rule of the second kind goes against the spirit of the model.",
      formula: {
        label: "The test of accommodation",
        latex: "\\text{Recognise the difference} \\rightarrow \\text{Give it a share} \\rightarrow \\text{Keep the country united}",
      },
      authoredExample: {
        prompt: "A town council in a French speaking area wants to remove every Dutch shop sign. Is this in keeping with the Belgian model? Give reasons. (3 marks)",
        steps: [
          "Decision: no, it is not.",
          "Reason one: the model accepts cultural diversity, and removing one language from signs tries to hide it.",
          "Reason two: the arrangement was built so that no community forces its will on another, and it gave language matters to community governments to be handled fairly.",
        ],
        answer: "No. It imposes one group's will, while the Belgian model was made to accommodate both",
      },
      pyqExampleId: "949dc3ac-eded-4b56-9abc-526253869b29",
      selfCheckExample: {
        prompt: "What could have happened to Belgium if the bigger community had used its numbers to force its will on the others?",
        steps: [
          "The conflict between the communities would have grown deeper.",
          "The country might have split, with both sides claiming Brussels.",
        ],
        answer: "Deeper conflict and perhaps a messy partition, with a quarrel over Brussels",
      },
      practiceSet: [
        { prompt: "Which word describes Belgium's path of making room for all communities?", answer: "Accommodation" },
        { prompt: "Name one danger the Belgian arrangements helped the country avoid.", answer: "Civic strife, or a division of the country on linguistic lines" },
        { prompt: "Which type of government did Belgium strengthen by giving powers to its regions?", answer: "Federal government" },
      ],
      traps: [
        {
          title: "Calling Belgium's aim a unitary state",
          body: "Power moved away from one centre. The aim was to share it, not to gather it.",
        },
      ],
    },
  ],
};
