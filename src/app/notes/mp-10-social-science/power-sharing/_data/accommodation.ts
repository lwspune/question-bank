import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PS_ACCOMMODATION_NOTE: SubtopicNote = {
  subtopicName: "Accommodation in Belgium",
  title: "Accommodation in Belgium",
  oneLineDefinition:
    "Belgium changed its constitution so that every language community shares power, and this kept the country together.",
  whyItMatters:
    "1 question: a one-sentence answer in 2024 on who elects the community government. The Belgian model has several parts, and an objective item can pick any one of them, so learn each part with its exact words.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxps-belgian-model",
      name: "The elements of the Belgian model",
      intuition:
        "Belgium's leaders accepted that their country has different regions and cultures. Instead of letting one group win, they built a set of rules in which no group can decide alone.",
      definition:
        "- The leaders recognised **regional differences and cultural diversities**.\n" +
        "- Between **1970 and 1993** they **amended the constitution four times** so that everyone could live together in one country. The book calls the result very innovative.\n" +
        "- The arrangement is complicated, even for Belgians, but it has worked. It avoided civic strife between the two major communities and a possible division of the country on linguistic lines.\n" +
        "- When many countries of Europe formed the **European Union**, **Brussels** was chosen as its headquarters.",
      table: {
        columns: ["Part of the model", "What the rule says"],
        rows: [
          { cells: ["Central government ministers", "The number of Dutch and French-speaking ministers shall be equal"] },
          { cells: ["Special laws", "Need the support of a majority of members from each language group, so no community can decide alone"] },
          { cells: ["State governments", "Many powers of the Central Government were given to the State Governments of the two regions; they are not subordinate to the Central Government"] },
          { cells: ["Brussels government", "A separate government in which both communities have equal representation"] },
          {
            cells: ["Community government", "Elected by the people of one language community (Dutch, French or German-speaking) wherever they live; it decides cultural, educational and language matters"],
            noteAmber: "Board 2024 asked who elects it. The answer is a language community, not the people of a region.",
            pyqExampleId: "80374c61-d8a2-4b76-a7c2-934df8f1a4cd",
          },
        ],
        caption: "The French speakers accepted equal representation in Brussels because the Dutch speakers accepted equal representation in the Central Government.",
      },
      practiceSet: [
        { prompt: "How many times did Belgium amend its constitution between 1970 and 1993?", answer: "Four times" },
        { prompt: "Which city was chosen as the headquarters of the European Union?", answer: "Brussels" },
        { prompt: "Which matters does the community government of Belgium deal with?", answer: "Cultural, educational and language-related matters" },
        { prompt: "Are the State Governments of Belgium subordinate to the Central Government?", answer: "No, they are not subordinate to it" },
      ],
      selfCheckExample: {
        prompt: "Why did the French speakers accept equal representation in Brussels, where they are the majority?",
        steps: [
          "In Brussels most people speak French, so equal seats was a give-up for them.",
          "In the Central Government the Dutch speakers are the majority.",
          "The Dutch speakers had accepted equal representation there.",
        ],
        answer: "Because the Dutch-speaking community had accepted equal representation in the Central Government; each side gave up something",
      },
      pyqExampleId: "80374c61-d8a2-4b76-a7c2-934df8f1a4cd",
      traps: [
        {
          title: "The community government is elected by region",
          body: "It is not elected by the people of a region. It is elected by the members of one language community, no matter where in Belgium they live.",
        },
        {
          title: "Calling the State Governments junior",
          body: "Belgium's State Governments are NOT subordinate to the Central Government. A true or false item that says they are is false.",
        },
        {
          title: "Equal ministers for all three languages",
          body: "The equal-number rule is for Dutch and French-speaking ministers in the central government. German speakers are not part of that rule.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxps-two-paths",
      name: "Distinguish: Belgium's path and Sri Lanka's path",
      intuition:
        "Both countries are democracies, yet they went opposite ways. A 'distinguish' answer gives each point for both countries, side by side.",
      definition:
        "Match each point for both countries:\n" +
        "- **Attitude of the leaders:** Belgium respected the feelings and interests of every community; Sri Lanka's leaders sought Sinhala dominance.\n" +
        "- **Language:** Belgium gave each language community its own government; Sri Lanka made Sinhala the only official language.\n" +
        "- **Power to regions:** Belgium gave many central powers to the State Governments; Sri Lanka refused autonomy to Tamil areas.\n" +
        "- **Result:** Belgium stayed united; Sri Lanka had a civil war.\n" +
        "- **Lesson:** unity is kept by respecting every community; a majority that forces its will and refuses to share power can undermine the unity of the country.",
      authoredExample: {
        prompt: "Distinguish between the way Belgium and Sri Lanka dealt with their communities. Give three points.",
        steps: [
          "Belgium: the constitution gave equal numbers of Dutch and French-speaking ministers. Sri Lanka: the government worked for Sinhala supremacy.",
          "Belgium: State Governments got many powers and are not under the centre. Sri Lanka: Tamil demands for autonomy were repeatedly denied.",
          "Belgium: civic strife and a split on language lines were avoided. Sri Lanka: distrust grew into a civil war.",
        ],
        answer: "Belgium chose accommodation and stayed united; Sri Lanka chose majoritarianism and suffered a civil war",
      },
      selfCheckExample: {
        prompt: "What lesson does the story of Sri Lanka teach about majority rule?",
        steps: [
          "The Sinhala majority forced its dominance and refused to share power.",
          "The Tamil minority felt alienated, and the conflict grew.",
        ],
        answer: "If a majority community forces its dominance and refuses to share power, it can undermine the unity of the country",
      },
      practiceSet: [
        { prompt: "Which country, Belgium or Sri Lanka, chose a path of accommodation?", answer: "Belgium" },
        { prompt: "Is it true that both Belgium and Sri Lanka are democracies?", answer: "Yes, both are democracies" },
      ],
      traps: [
        {
          title: "A one-sided distinguish answer",
          body: "Each point must name what Belgium did AND what Sri Lanka did. A point about one country alone does not distinguish anything and loses marks.",
        },
        {
          title: "Thinking Sri Lanka was not a democracy",
          body: "Sri Lanka's government was democratically elected. The book's point is that a democracy can still be majoritarian.",
        },
      ],
    },
  ],
};
