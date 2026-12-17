import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_EP_COMMISSION_NOTE: SubtopicNote = {
  subtopicName: "Election Commission",
  title: "Election Commission: An Independent Body for Free and Fair Elections",
  oneLineDefinition:
    "The Election Commission, set up by Article 324, is an autonomous body of one Chief Election Commissioner and two other commissioners that controls the whole election process.",
  whyItMatters:
    "Nine questions, six of them from board papers: who appoints the Election Commissioner (2024), additional information on the post (2025 and 2026), the functions chart (2025), and a true or false on whether the state government fixes the election stages (2022 and 2026). The post of the Election Commissioner is asked almost every year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspep-commission-structure",
      name: "The post of the Election Commissioner",
      intuition:
        "If the government in power could appoint and remove the people who run elections at will, it could bend elections in its favour. So the Constitution makes the Commission independent and protects its chief from easy removal.",
      definition:
        "**Why elections matter:** people's representatives are selected through elections, and elections bring a **change in power through peaceful means**. The electoral process should be **free, fair and reliable**, so the Constitution has made provision for an **independent Election Commission**.\n\n" +
        "**Structure and independence:**\n" +
        "- **Art. 324** of the Constitution established the Election Commission as an **autonomous body**.\n" +
        "- It consists of **one Chief Election Commissioner** and **two other commissioners**.\n" +
        "- The **President appoints** the election commissioners.\n" +
        "- The Chief Election Commissioner **cannot be removed from his post easily** or on account of any political reasons. This preserves the **independence** of the Commission.\n" +
        "- There is a **separate provision for the expenses** of the Commission.\n" +
        "- It has **no separate staff**: government officers, teachers and other employees help it to conduct elections.\n\n" +
        "**Sukumar Sen** was the **first Chief Election Commissioner** after independence. Selected for the Indian Civil Services in **1921**, he was given charge after the Election Commission was established in **1950**, and handled it efficiently in extremely adverse conditions.\n\n" +
        "The Election Commission of India and the **State Election Commissions** conduct all important elections. The entire process, from declaring the date of elections to the declaration of results, is carried out under the Commission's **direction and control**.",
      table: {
        columns: ["Point about the post", "Fact from the book"],
        rows: [
          { cells: ["Established by", "Art. 324 of the Constitution"] },
          { cells: ["Members", "One Chief Election Commissioner and two other commissioners"] },
          { cells: ["Appointed by", "The President"], pyqExampleId: "41e4f634-d629-40de-95bf-f7fcefbfbe73", noteAmber: "Board 2024 asked this as a fill in the blank." },
          { cells: ["Removal", "Not easily, nor on political grounds; keeps the Commission independent"], pyqExampleId: "41b6e150-b41c-4893-8108-d248ece3b318", noteAmber: "Board 2025 and 2026 asked for additional information on the post." },
          { cells: ["Expenses", "A separate provision is made"] },
          { cells: ["Staff", "None of its own; government officers, teachers and other employees help"] },
          { cells: ["First Chief Election Commissioner", "Sukumar Sen"], pyqExampleId: "f6e65f31-f551-4cae-9f34-d517d77a4063" },
        ],
      },
      pyqExampleId: "41e4f634-d629-40de-95bf-f7fcefbfbe73",
      selfCheckExample: {
        prompt: "The Election Commission has no staff of its own. Who helps it to conduct elections?",
        steps: [
          "The book says the Commission does not have a separate staff.",
          "Government officers, teachers and other employees help it execute the process of elections.",
        ],
        answer: "Government officers, teachers and other employees.",
      },
      practiceSet: [
        { prompt: "Which article of the Constitution established the Election Commission?", answer: "Art. 324" },
        { prompt: "How many members does the Election Commission have, and who are they?", answer: "Three: one Chief Election Commissioner and two other commissioners" },
        { prompt: "Who was the first Chief Election Commissioner of independent India?", answer: "Sukumar Sen" },
        { prompt: "Why can the Chief Election Commissioner not be removed easily?", answer: "To preserve the independence of the Election Commission" },
      ],
      traps: [
        {
          title: "The President appoints, not the Prime Minister",
          body: "The election commissioners are appointed by the **President**. The Prime Minister leads the party in power, which is exactly why the appointment does not rest with him.",
        },
        {
          title: "Additional information needs five or six points",
          body: "For \"write additional information on the post\", give Art. 324, the three members, appointment by the President, protection from easy removal, separate expenses, no separate staff and Sukumar Sen. Two points earn little.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspep-commission-programme",
      name: "Who decides the election programme",
      intuition:
        "The party ruling a state would love to pick the polling dates that suit it best. That is why the Constitution keeps the whole programme in the hands of the independent Election Commission.",
      definition:
        "The **conduct of elections is entirely the responsibility of the Election Commission**.\n" +
        "- It decides **when** to conduct elections.\n" +
        "- It decides **in how many stages** to hold elections in **every state**.\n" +
        "- The state government has **no say** in this.\n\n" +
        "The Commission's main functions (taught in full on the next page) are: preparing the voters list, deciding the timetable and programme of elections, scrutinising candidates' applications, recognising political parties and allotting symbols, and resolving disputes relating to elections.",
      table: {
        columns: ["Decision", "Who takes it"],
        rows: [
          { cells: ["When elections are held", "The Election Commission"] },
          { cells: ["In how many stages a state votes", "The Election Commission"], pyqExampleId: "7283a407-b430-4d40-ac3a-97f6edeba06e", noteAmber: "Board 2022 and 2026 asked if the state government decides this (False)." },
          { cells: ["Recognition of parties and symbols", "The Election Commission"], pyqExampleId: "8696dc5c-fe14-4276-910c-ea656134bb36", noteAmber: "Board 2025 asked for four functions in a chart." },
          { cells: ["Appointment of election commissioners", "The President"] },
        ],
      },
      pyqExampleId: "7283a407-b430-4d40-ac3a-97f6edeba06e",
      selfCheckExample: {
        prompt: "A state's ruling party wants polling held in a single day. Can it decide this? Give the reason.",
        steps: [
          "The conduct of elections is entirely the responsibility of the Election Commission.",
          "The Commission decides when and in how many stages elections are held in every state.",
        ],
        answer: "No. Only the Election Commission decides when and in how many stages a state votes.",
      },
      practiceSet: [
        { prompt: "Whose responsibility is the conduct of elections, entirely?", answer: "The Election Commission's" },
        { prompt: "Name four functions of the Election Commission.", answer: "Any four: preparing the voters list, deciding the timetable and programme, scrutinising candidates' applications, recognising parties and allotting symbols, resolving election disputes" },
        { prompt: "Under whose direction and control is the whole process from the date of elections to the results carried out?", answer: "The Election Commission" },
      ],
      traps: [
        {
          title: "The state government does not fix the stages",
          body: "The statement that the state government decides when and in how many stages a state votes is **False**. Give the reason in the book's words: the conduct of elections is **entirely the responsibility of the Election Commission**.",
        },
      ],
    },
  ],
};
