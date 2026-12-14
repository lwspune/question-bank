import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_UNION_NOTE: SubtopicNote = {
  subtopicName: "Union, States and Citizenship",
  title: "Union, States and Citizenship",
  oneLineDefinition:
    "How Parliament makes or changes a state, the four kinds of state in 1950, when some states were formed, and how Indian citizenship is gained and lost.",
  whyItMatters:
    "Six questions in the bank, three on states and three on citizenship. The years states were formed and the grounds for losing citizenship are the facts to learn.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicun-states",
      name: "The Union and its states",
      intuition: "Parliament alone can redraw the map, with the President's nod and only the views of the state.",
      definition:
        "- **Article 3**: Parliament can form a new state by separating territory, and alter a state's area, boundaries or name.\n" +
        "- Such a bill needs the **President's prior recommendation**; he refers it to the state legislature for its **views, which are not binding**.\n" +
        "- **1950**: Part A were the **Governor's provinces**, Part B the **princely states**, Part C the **Chief Commissioner's provinces**, Part D the **Andaman and Nicobar Islands**.\n" +
        "- Statehood: **Nagaland 1963**, **Manipur 1972**, **Goa 1987**, **Jharkhand 2000**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Nagaland, Manipur, Goa, Jharkhand", "1963, 1972, 1987, 2000"], pyqExampleId: "53f2bd90-a5f1-45aa-8ba4-3e1fd3311673" },
          { cells: ["Article 3: new state, boundaries and names, President's recommendation, state's view binding", "First three correct"], pyqExampleId: "d0f35c41-e61d-420f-9ee9-72690778a51a" },
          { cells: ["1950 classes correctly paired", "Part C and Part D"], pyqExampleId: "48c5f4a2-b217-4e6d-9678-d04d2507ff78" },
        ],
      },
      pyqExampleId: "d0f35c41-e61d-420f-9ee9-72690778a51a",
      selfCheckExample: {
        prompt: "In 1950, which Part of the First Schedule listed the princely states?",
        steps: ["Part A held the former Governor's provinces.", "The princely states came next."],
        answer: "Part B.",
      },
      practiceSet: [{ prompt: "In which year did Goa become a state?", answer: "1987" }],
      traps: [
        {
          title: "The state's view is not binding",
          body: "Parliament must ask the state, but it need not follow its view. 'Obligatory to accept' is false.",
        },
        {
          title: "A and B swapped",
          body: "Part A were the **Governor's provinces** and Part B the **princely states**. The paper reversed them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicun-citizenship",
      name: "Citizenship",
      intuition: "Citizenship (नागरिकत्व) in the Constitution covers 1950 only; the Citizenship Act, 1955 covers everyone after.",
      definition:
        "- **Articles 5 to 11**: Article 6 covers migrants **from** Pakistan, Article 7 migrants **to** Pakistan, **Article 8 persons of Indian origin living outside India**, Article 11 lets Parliament regulate citizenship by law.\n" +
        "- **By birth**: born in India between 26 January 1950 and 1 July 1987, a citizen whatever the parents; after 1 July 1987, if a parent was a citizen at the birth.\n" +
        "- **Renunciation**: every minor child of that person also loses citizenship.\n" +
        "- **Deprivation** by the government: citizenship got by **fraud**, **disloyalty** to the Constitution, **ordinarily resident outside India for seven years** continuously, or **imprisoned for two years** within five years of registration.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Does not lead to compulsory loss of citizenship", "Imprisoned abroad for a year within five years of registration"], pyqExampleId: "6d9c38f9-d328-470d-83fa-30c0381e0f3d" },
          { cells: ["Born 1950 to 1987; born after 1987 to a citizen parent; minor children lose it on renunciation: incorrect one", "None of them"], pyqExampleId: "43e89d94-f1c5-452e-a32a-38edf8085ca4" },
          { cells: ["Subject of Article 8", "Indian-origin persons living outside India"], pyqExampleId: "12128d9d-b1a6-4b7d-97aa-f98a5981eebc" },
        ],
      },
      pyqExampleId: "12128d9d-b1a6-4b7d-97aa-f98a5981eebc",
      selfCheckExample: {
        prompt: "Which article covers people who migrated to India from Pakistan?",
        steps: ["Articles 5 to 8 each cover one group in 1950.", "Migrants to India from Pakistan come straight after the general rule of Article 5."],
        answer: "Article 6.",
      },
      practiceSet: [{ prompt: "Which article lets Parliament regulate citizenship by law?", answer: "Article 11" }],
      traps: [
        {
          title: "Two years, not one",
          body: "Deprivation needs **two years** of prison within five years of registration. One year is not a ground.",
        },
        {
          title: "Children go too",
          body: "When a person **renounces** citizenship, each **minor child** also loses it. The statement is true.",
        },
      ],
    },
  ],
};
