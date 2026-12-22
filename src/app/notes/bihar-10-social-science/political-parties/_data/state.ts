import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_PP_STATE_NOTE: SubtopicNote = {
  subtopicName: "State Parties",
  title: "State Parties",
  oneLineDefinition:
    "State parties, often called regional parties, are parties the Election Commission recognises in one or a few states; since 1996 they have joined national coalition governments, which has made Indian federalism stronger.",
  whyItMatters:
    "2 questions, both 2025 MCQs: who formed the Lok Janshakti Party, and which state the Biju Janata Dal belongs to. Learn each state party with its state and its founder or leader.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxpp-stateparties",
      name: "State parties: their states and their founders",
      intuition:
        "A state party wins votes where people share a language, a region or a local issue. Tie each party to its state and to the leader whose name it carries, and these MCQs become easy.",
      definition:
        "- Apart from the national parties, most major parties are classed by the Election Commission as **State parties**, commonly called **regional parties**.\n" +
        "- They need not be regional in ideas: the **Samajwadi Party** and the **Rashtriya Janata Dal** have units in several states.\n" +
        "- Some, like the **Biju Janata Dal**, the **Sikkim Democratic Front** and the **Mizo National Front**, are conscious of their State identity.\n" +
        "- For many years before 2014 no national party won a Lok Sabha majority on its own, so national parties had to form alliances with State parties. Since **1996** nearly every State party has shared power in a national coalition, which has **strengthened federalism and democracy**.",
      table: {
        columns: ["State party", "State", "Founder or leader"],
        rows: [
          {
            cells: ["Lok Janshakti Party (LJP)", "Bihar", "Founded by Ram Vilas Paswan in 2000"],
            noteAmber: "Board 2025 asked who formed the Lok Janshakti Party.",
          },
          { cells: ["Rashtriya Janata Dal (RJD)", "Bihar", "Founded by Lalu Prasad Yadav"] },
          { cells: ["Janata Dal (United)", "Bihar", "Led by Nitish Kumar"] },
          { cells: ["Samajwadi Party (SP)", "Uttar Pradesh", "Founded by Mulayam Singh Yadav"] },
          {
            cells: ["Biju Janata Dal (BJD)", "Odisha", "Named after Biju Patnaik"],
            noteAmber: "Board 2025 asked which state the Biju Janata Dal belongs to.",
          },
        ],
      },
      pyqExampleId: "7ceb3b82-12ef-4e9d-b79d-98376c69e767",
      practiceSet: [
        { prompt: "Which state party of Bihar was founded by Lalu Prasad Yadav?", answer: "The Rashtriya Janata Dal (RJD)" },
        { prompt: "What are State parties commonly called?", answer: "Regional parties" },
        {
          prompt: "How have State parties strengthened federalism in India?",
          answer: "Since 1996 nearly every State party has had a chance to be part of a national coalition government, so the states have a voice at the Centre.",
        },
      ],
      traps: [
        {
          title: "Kanshi Ram or Mulayam Singh for the LJP",
          body: "Kanshi Ram formed the Bahujan Samaj Party and Mulayam Singh Yadav the Samajwadi Party. The Lok Janshakti Party was formed by Ram Vilas Paswan.",
        },
        {
          title: "Every Janata Dal is from Bihar",
          body: "The Janata Dal (United) and the Rashtriya Janata Dal are Bihar parties, but the Biju Janata Dal is Odisha's. Read the first word of the name.",
        },
        {
          title: "Regional parties think only of one region",
          body: "A State party is recognised in a few states only, but some, like the Samajwadi Party and the RJD, have units in several states and national aims.",
        },
      ],
    },
  ],
};
