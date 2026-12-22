import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_IB_CONSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Constitutional Development",
  title: "Constitutional Development under British Rule",
  oneLineDefinition:
    "A chain of Acts passed by the British Parliament, from the Regulating Act to the Government of India Act of 1935, shaped how India was governed and laid parts of the base of its later constitution.",
  whyItMatters:
    "2 questions, both on the Indian Councils Act of 1909: a 2025 MCQ on which Act created separate electorates for Muslims, and a 2023 Justify question on how the British used it to divide and rule.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxib-british-acts",
      name: "The main Acts and what each did",
      intuition:
        "Each Act was a step. The early ones put the Company under Parliament's control, the middle ones moved India under the Crown, and the later ones let a few Indians into councils, always in a way that kept power British.",
      definition:
        "- **Regulating Act, 1773:** the first step by Parliament to control the Company; it set up a Supreme Court at Calcutta.\n" +
        "- **Pitt's India Act, 1784:** set up a **Board of Control** in Britain over the Company's affairs.\n" +
        "- **Charter Act, 1833:** the Governor General of Bengal became the **Governor General of India**.\n" +
        "- **Act of 1858:** after the revolt of 1857, rule passed from the Company to the **British Crown**.\n" +
        "- **Indian Councils Act, 1892:** enlarged the councils and allowed **indirect election** of some members.\n" +
        "- **Indian Councils Act, 1909 (Minto-Morley Reforms):** gave **separate electorates to Muslims**.\n" +
        "- **Government of India Act, 1919 (Montagu-Chelmsford Reforms):** brought **dyarchy** in the provinces.\n" +
        "- **Government of India Act, 1935:** gave **provincial autonomy** and planned a federation.",
      table: {
        columns: ["Act", "Year", "Key change"],
        rows: [
          { cells: ["Regulating Act", "1773", "Supreme Court at Calcutta; Parliament's first control"] },
          { cells: ["Pitt's India Act", "1784", "Board of Control"] },
          { cells: ["Charter Act", "1833", "Governor General of India"] },
          { cells: ["Act for the Better Government of India", "1858", "Rule passed to the British Crown"] },
          { cells: ["Indian Councils Act", "1892", "Indirect election of some council members"] },
          { cells: ["Indian Councils Act (Minto-Morley)", "1909", "Separate electorates for Muslims"], noteAmber: "Board 2025 asked which Act created separate electorates for Muslims." },
          { cells: ["Government of India Act (Montagu-Chelmsford)", "1919", "Dyarchy in the provinces"] },
          { cells: ["Government of India Act", "1935", "Provincial autonomy"] },
        ],
      },
      practiceSet: [
        { prompt: "Which Act set up the Board of Control?", answer: "Pitt's India Act of 1784" },
        { prompt: "Which Act brought dyarchy in the provinces?", answer: "The Government of India Act of 1919 (Montagu-Chelmsford Reforms)" },
        { prompt: "By which Act did rule pass from the Company to the British Crown?", answer: "The Act of 1858" },
      ],
      pyqExampleId: "6c7393e3-2660-4147-9c55-607e0b056db1",
      traps: [
        {
          title: "Confusing the two reform pairs",
          body: "Minto-Morley Reforms brought separate electorates for Muslims. Montagu-Chelmsford Reforms are the later Act that brought dyarchy.",
        },
        {
          title: "Mixing the Regulating Act and Pitt's India Act",
          body: "The Regulating Act set up the Supreme Court at Calcutta. Pitt's India Act set up the Board of Control.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxib-divide-rule",
      name: "Separate electorates as divide and rule",
      intuition:
        "If voters are split by religion, each candidate speaks only to his own community. The British knew that a people divided this way would find it harder to stand together against them.",
      definition:
        "Points for a Justify answer:\n" +
        "- The **Minto-Morley Reforms** gave Muslims **separate electorates**: seats kept for Muslims, for which **only Muslims could vote**.\n" +
        "- This made Hindus and Muslims see themselves as separate political groups.\n" +
        "- It sowed the seeds of **communal politics**.\n" +
        "- A divided people **weakened the united national movement**, which helped the British stay in power. This is **divide and rule**.\n" +
        "- The **Government of India Act of 1919** carried the idea further by extending separate electorates to Sikhs, Indian Christians, Anglo-Indians and Europeans.",
      formula: {
        label: "Divide and rule",
        latex: "\\text{Separate electorates} \\rightarrow \\text{Communal politics} \\rightarrow \\text{Weaker national movement}",
      },
      authoredExample: {
        prompt: "How did the Government of India Act of 1919 carry the policy of divide and rule further?",
        steps: [
          "Separate electorates had first been given to Muslims by the Minto-Morley Reforms.",
          "The Montagu-Chelmsford Reforms extended them to Sikhs, Indian Christians, Anglo-Indians and Europeans.",
          "More communities now voted apart, which deepened the divisions among Indians.",
        ],
        answer: "It extended separate electorates to more communities, dividing Indians further",
      },
      selfCheckExample: {
        prompt: "What does a separate electorate mean?",
        steps: [
          "Some seats are kept for one community.",
          "Only voters of that community vote for those seats.",
        ],
        answer: "Seats reserved for a community, for which only members of that community vote",
      },
      practiceSet: [
        { prompt: "By what other name is the Indian Councils Act that gave separate electorates known?", answer: "The Minto-Morley Reforms" },
        { prompt: "What kind of politics did separate electorates encourage?", answer: "Communal politics" },
        { prompt: "How did separate electorates help the British?", answer: "They divided Indians and weakened the united national movement" },
      ],
      pyqExampleId: "25a9a15b-c351-406d-b053-e94948e485fb",
      traps: [
        {
          title: "Saying the Act gave Indians self-rule",
          body: "The Act only enlarged the councils. Real power stayed with the British, and its best-known effect was dividing voters by religion.",
        },
        {
          title: "Stopping at what the Act did",
          body: "Justify means show how it divided India: separate electorates, communal politics, and a weaker freedom movement, each as a point.",
        },
      ],
    },
  ],
};
