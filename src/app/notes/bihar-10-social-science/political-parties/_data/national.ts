import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_PP_NATIONAL_NOTE: SubtopicNote = {
  subtopicName: "National Parties",
  title: "National Parties",
  oneLineDefinition:
    "A national party is a party recognised by the Election Commission for its share of votes and seats across several states; recognised parties get their own election symbol from the Commission.",
  whyItMatters:
    "1 question. A 2025 MCQ asked who allots election symbols to political parties. Learn the Election Commission's role, the rule for recognising a national party and the six national parties with their founding years.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxpp-recognition",
      name: "Recognition, symbols and the six national parties",
      intuition:
        "Many voters cannot read a long ballot, but they know a hand, a lotus or an elephant at a glance. That is why a symbol matters, and why only the Election Commission may give one, so that no two parties fight under the same picture.",
      definition:
        "- Every party must **register with the Election Commission**. The Commission treats all parties equally but gives large, established parties some special facilities.\n" +
        "- Such parties are **recognised** and get a **unique election symbol**: only the official candidates of that party may use it.\n" +
        "- **State party:** at least **six per cent** of the votes in a State Assembly election and at least **two seats**.\n" +
        "- **National party:** at least **six per cent** of the votes in Lok Sabha or Assembly elections in **four States** and at least **four seats** in the Lok Sabha.\n" +
        "- By the Election Commission's notification of **2023**, India has **six** recognised national parties.",
      table: {
        columns: ["National party", "Founded", "One fact"],
        rows: [
          { cells: ["Indian National Congress (INC)", "1885", "One of the oldest parties of the world"] },
          { cells: ["Communist Party of India (Marxist)", "1964", "Believes in Marxism-Leninism"] },
          { cells: ["Bharatiya Janata Party (BJP)", "1980", "Revived the Bharatiya Jana Sangh of 1951"] },
          { cells: ["Bahujan Samaj Party (BSP)", "1984", "Formed under Kanshi Ram for dalits, adivasis, OBCs and minorities"] },
          { cells: ["Aam Aadmi Party (AAP)", "2012", "Grew out of the 2011 anti-corruption movement"] },
          { cells: ["National People's Party (NPP)", "2013", "First party from the North East to become a national party"] },
        ],
      },
      pyqExampleId: "0effaf5e-58b9-44b8-b146-157ddd14b177",
      practiceSet: [
        { prompt: "How many recognised national parties did India have by the Election Commission's 2023 notification?", answer: "Six" },
        {
          prompt: "What share of votes and how many seats must a party win in a State Assembly election to be recognised as a State party?",
          answer: "At least six per cent of the votes and at least two seats.",
        },
        { prompt: "Under whose leadership was the Bahujan Samaj Party formed?", answer: "Kanshi Ram" },
      ],
      traps: [
        {
          title: "The President or the government gives symbols",
          body: "Symbols are allotted by the Election Commission, which registers and recognises parties. The President and the government play no part, and the Constitution does not list party symbols.",
        },
        {
          title: "Every registered party is a national party",
          body: "Registration is only the first step. A party becomes national only by winning the share of votes and seats the Commission lays down across several states.",
        },
      ],
    },
  ],
};
