import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PS_COUNTRIES_NOTE: SubtopicNote = {
  subtopicName: "Belgium and Sri Lanka",
  title: "Belgium and Sri Lanka: Two Countries, Two Choices",
  oneLineDefinition:
    "Both countries had more than one language community, and each chose a different way to share or hold power.",
  whyItMatters:
    "11 questions. Ten came from board papers: four in 2023, one in 2024, two in 2025 and three in 2026. The board asked the percentages of the language groups, the meaning of ethnic, who was richer in Belgium, and a comparison of the Belgian and Sri Lankan models.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxps-belgium-makeup",
      name: "Who lives in Belgium",
      intuition:
        "Belgium is tiny but mixed. Three language communities live in it, and the group that is biggest in the whole country is the smaller one in the capital.",
      definition:
        "- **Ethnic** means a social division based on shared culture. People of one ethnic group believe they have a common descent because of similar physical type, similar culture or both. They need not share a religion or a nationality.\n" +
        "- **Where it is:** a small European country, smaller in area than Haryana, with about half of Haryana's population. It borders France, the Netherlands, Germany and Luxembourg.\n" +
        "- **The problem of Brussels:** the Dutch speakers are a majority in the country but a minority in the capital.\n" +
        "- **The tension:** the French speakers, a minority, were relatively rich and powerful. The Dutch speakers got economic development and education much later and resented this. Trouble grew in the 1950s and 1960s, sharpest in Brussels.",
      table: {
        columns: ["Group or place", "Share of people", "Language"],
        rows: [
          { cells: ["Flemish region", "59 per cent of the country", "Dutch"], pyqExampleId: "e29891ea-870a-48eb-8aa3-11a2a13ba407", noteAmber: "Board 2023 asked this share as an MCQ." },
          { cells: ["Wallonia region", "40 per cent of the country", "French"] },
          { cells: ["Small third group", "1 per cent of the country", "German"] },
          { cells: ["Brussels, the capital", "80 per cent of the city", "French"] },
          { cells: ["Brussels, the capital", "20 per cent of the city", "Dutch"] },
        ],
      },
      pyqExampleId: "fbc8fec4-bf17-4865-826f-406a6b123125",
      selfCheckExample: {
        prompt: "Why did Brussels make the quarrel between the two main communities of Belgium harder to settle?",
        steps: [
          "Dutch speakers are the majority in the country as a whole.",
          "In the capital it is the other way round: French speakers are far more numerous.",
          "So each side had a claim to the city, and a split of the country would have meant a fight over it.",
        ],
        answer: "The national majority was a minority in the capital, so both communities had a stake in Brussels",
      },
      practiceSet: [
        { prompt: "Which four countries share a border with Belgium?", answer: "France, the Netherlands, Germany and Luxembourg" },
        { prompt: "Which language do the people of Wallonia speak?", answer: "French" },
        { prompt: "Which community in Belgium got development and education late?", answer: "The Dutch speaking community" },
        { prompt: "Name the Indian state that the book uses to show how small Belgium is.", answer: "Haryana" },
      ],
      traps: [
        {
          title: "Mixing up the country and the capital",
          body: "In the country the majority speaks Dutch. In Brussels the majority speaks French. Read the stem to see which of the two is asked.",
        },
        {
          title: "Thinking the majority was the richer group",
          body: "In Belgium the minority French speakers were richer and stronger. The Dutch speaking majority caught up much later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxps-lanka-makeup",
      name: "Who lives in Sri Lanka",
      intuition:
        "Sri Lanka also has two main language groups, but here one group is far bigger than the other, so it could act alone if it wished.",
      definition:
        "- **Where it is:** an island a few kilometres off the southern coast of Tamil Nadu, with about two crore people, about the same as Haryana.\n" +
        "- **Sri Lankan Tamils** are natives of the island and live mostly in the north and east. **Indian Tamils** descend from plantation workers who came from India in colonial times.\n" +
        "- **Religion:** most Sinhala speakers are Buddhists. Most Tamils are Hindus or Muslims. Christians, about 7 per cent, are found among both.",
      table: {
        columns: ["Community", "Share of people", "Main religion"],
        rows: [
          { cells: ["Sinhala speakers", "74 per cent", "Buddhism"], pyqExampleId: "1a565243-f277-4698-929d-6befd5d42cbc", noteAmber: "Board 2025 asked which group is in the majority." },
          { cells: ["Tamil speakers, all", "18 per cent", "Hinduism or Islam"] },
          { cells: ["Sri Lankan Tamils", "13 per cent", "Hinduism or Islam"] },
          { cells: ["Indian Tamils", "The rest of the 18 per cent", "Hinduism or Islam"] },
        ],
        caption: "Christians, about 7 per cent, are both Tamil and Sinhala.",
      },
      pyqExampleId: "c969c8c1-6c32-42de-b4f9-b7c6c1b6605d",
      selfCheckExample: {
        prompt: "What separates a Sri Lankan Tamil from an Indian Tamil, when both speak Tamil?",
        steps: [
          "The Sri Lankan Tamils are natives of the island.",
          "The Indian Tamils come from families brought over from India to work on plantations during colonial rule.",
        ],
        answer: "Their origin: one group is native to Sri Lanka, the other descends from plantation workers from India",
      },
      practiceSet: [
        { prompt: "In which parts of Sri Lanka do the Sri Lankan Tamils mostly live?", answer: "The north and the east" },
        { prompt: "What share of Sri Lanka's people are Christians?", answer: "About 7 per cent" },
        { prompt: "About how many people did Sri Lanka have, going by the book?", answer: "About two crore" },
      ],
      traps: [
        {
          title: "Giving 13 per cent for all Tamils",
          body: "All Tamil speakers together are 18 per cent. The 13 per cent is only the Sri Lankan Tamils.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxps-compare",
      name: "Comparing the two models",
      intuition:
        "A comparison answer goes point against point. Take one heading, say what Belgium did, then say what Sri Lanka did, and only then move on.",
      definition:
        "Use the same headings for both sides:\n" +
        "- **Approach:** Belgium accommodated its communities. Sri Lanka followed majoritarianism.\n" +
        "- **Central government:** Belgium gave Dutch and French speakers equal numbers of ministers. Sri Lanka gave Tamils no fair share.\n" +
        "- **Regions:** Belgium handed powers to regional governments. Sri Lanka refused Tamil demands for regional autonomy.\n" +
        "- **Language:** Belgium gave each language community its own community government. Sri Lanka made Sinhala the only official language.\n" +
        "- **Result:** Belgium avoided civil strife and a split. Sri Lanka slid into a civil war.\n" +
        "- **Assertion and Reason:** judge each sentence on its own first. In the usual code, (C) means the assertion is true and the reason false, and (D) means the assertion is false and the reason true.",
      formula: {
        label: "Shape of a comparison answer",
        latex: "\\text{Heading} \\rightarrow \\text{Belgium} \\rightarrow \\text{Sri Lanka} \\quad (\\text{repeat, then give the result})",
      },
      authoredExample: {
        prompt: "Belgium and Sri Lanka are both democracies. Show with three points that they treated their language communities differently. (3 marks)",
        steps: [
          "Official place for language: Belgium gave power over language matters to community governments of each group, while Sri Lanka recognised only Sinhala as the official language in 1956.",
          "Share in the centre: in Belgium no single community can decide alone, because ministers are equal in number. In Sri Lanka the Sinhala majority controlled the government.",
          "Regional powers: Belgium's regional governments are not subordinate to the centre. Sri Lanka turned down the Tamil demand for autonomy again and again.",
        ],
        answer: "Belgium chose sharing and stayed united, while Sri Lanka chose majority rule and faced civil war",
      },
      pyqExampleId: "45066a85-b979-4c58-9c60-b01895634a02",
      selfCheckExample: {
        prompt: "Assertion: The majority community in each country behaved in the same way. Reason: Both countries are democracies. Which code fits?",
        steps: [
          "The Sinhala majority tried to dominate, but the Dutch speaking majority in Belgium accepted equal representation at the centre. The assertion is false.",
          "Both countries are democracies, so the reason is true.",
        ],
        answer: "(D): the assertion is false and the reason is true",
      },
      practiceSet: [
        { prompt: "Which of the two countries turned a unitary system into a federal one?", answer: "Belgium" },
        { prompt: "Which of the two shows that a majority which refuses to share power can weaken national unity?", answer: "Sri Lanka" },
        { prompt: "Name one thing the two countries had in common before they chose their paths.", answer: "Each had more than one language community in a democracy" },
      ],
      traps: [
        {
          title: "Writing two separate essays",
          body: "A paragraph on Belgium followed by a paragraph on Sri Lanka does not show the contrast clearly. Pair the points under one heading.",
        },
        {
          title: "Saying the Dutch speakers dominated Belgium",
          body: "The statement that they tried to impose their rule on French speakers is wrong. The leaders worked out an arrangement acceptable to all.",
        },
      ],
    },
  ],
};
