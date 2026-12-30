import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PP_NATIONAL_NOTE: SubtopicNote = {
  subtopicName: "National Parties",
  title: "National Parties",
  oneLineDefinition:
    "National parties are country-wide parties that the Election Commission recognises on the basis of their share of votes and seats.",
  whyItMatters:
    "9 questions, six of them from board papers. The board asked about the Election Commission's role in registration and recognition (2022, 2023, 2025) and set odd-one-out pairs of parties (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxpp-recognition",
      name: "Registration and recognition by the Election Commission",
      intuition:
        "Every party has to enter its name with the Commission. Only those that poll enough votes and win enough seats move up to recognised status.",
      definition:
        "- **Every party must register** with the Election Commission, which treats all parties equally.\n" +
        "- It gives some special facilities to large and established parties. Each gets a **unique symbol** that only its official candidates may use. These are **recognised** parties.\n" +
        "- **State party:** at least 6 per cent of the total votes in a State Legislative Assembly election and at least 2 seats.\n" +
        "- **National party:** at least 6 per cent of the total votes in Lok Sabha elections, or in Assembly elections in four States, and at least 4 seats in the Lok Sabha.\n" +
        "- Federal countries tend to have both kinds. The units of a national party in different states follow a line decided at the national level.",
      formula: {
        label: "Test for recognition",
        latex: "\\text{Vote share} \\ge 6\\% \\ \\text{and the required number of seats}",
      },
      authoredExample: {
        prompt: "A party polls 8 per cent of the votes in one State's Assembly election and wins 5 seats there. It has no Lok Sabha seat. What recognition can it get?",
        steps: [
          "State party test: at least 6 per cent of votes and at least 2 Assembly seats. It has 8 per cent and 5 seats, so it passes.",
          "National party test: it also needs at least 4 Lok Sabha seats. It has none, so it fails.",
        ],
        answer: "It can be recognised as a State party, not as a national party.",
      },
      selfCheckExample: {
        prompt: "Who allots a reserved election symbol to a recognised party, the Government or the Election Commission?",
        steps: ["Recognition and symbols are handled by the Election Commission.", "The Government of the day has no part in it."],
        answer: "The Election Commission.",
      },
      practiceSet: [
        { prompt: "How many Lok Sabha seats, at the least, must a national party win under this rule?", answer: "4" },
        { prompt: "Do all registered parties get a symbol reserved for them alone?", answer: "No. Only recognised parties get one." },
      ],
      pyqExampleId: "9b9c2f43-dbe9-4402-aed0-2d40b2483231",
      traps: [
        {
          title: "Registered is not the same as recognised",
          body: "All parties register. Recognition, with a reserved symbol, comes only after the vote and seat test is met.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxpp-six-parties",
      name: "The six national parties",
      intuition:
        "Odd-one-out questions are easy if the six names are fixed in your head. Any party outside the list is the clue.",
      definition:
        "According to the Election Commission's notification of 2023, there are **six** recognised national parties. Learn the list first, then one fact about each.",
      table: {
        columns: ["Party", "Formed", "What to remember"],
        rows: [
          {
            cells: ["Indian National Congress (INC)", "1885", "Centrist; secularism, welfare of weaker sections and minorities; led the UPA"],
            noteAmber: "Board 2026 set odd-one-out pairs: a pair of two national parties stood apart.",
            pyqExampleId: "785f5c05-10bf-408b-9141-62ba62738a7f",
          },
          { cells: ["Bharatiya Janata Party (BJP)", "1980", "Revived the Bharatiya Jana Sangh; integral humanism and Antyodaya; cultural nationalism; leads the NDA"] },
          { cells: ["Communist Party of India (Marxist)", "1964", "Marxism-Leninism, socialism, secularism; ruled West Bengal for 34 years without a break"] },
          { cells: ["Bahujan Samaj Party (BSP)", "1984", "Founded under Kanshi Ram; dalits, adivasis, OBCs and religious minorities; main base Uttar Pradesh"] },
          { cells: ["Aam Aadmi Party (AAP)", "2012", "Followed the 2011 anti-corruption movement; accountability and clean administration"] },
          { cells: ["National People's Party (NPP)", "2013", "Led by P.A. Sangma at its start; first party from North East India to become national"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which pair has two national parties: AAP and NPP, or Shiromani Akali Dal and Samajwadi Party?",
        steps: ["AAP and NPP are both on the list of six.", "The Akali Dal and the Samajwadi Party are not."],
        answer: "AAP and NPP.",
      },
      practiceSet: [
        { prompt: "Which national party draws on the ideas of Sahu Maharaj, Mahatma Phule, Periyar and Ambedkar?", answer: "The Bahujan Samaj Party." },
        { prompt: "Which national party ruled West Bengal for 34 years without a break?", answer: "The Communist Party of India (Marxist)." },
        { prompt: "What is the BJP's idea of Antyodaya and integral humanism drawn from?", answer: "The ideas of Deendayal Upadhyaya." },
      ],
      pyqExampleId: "785f5c05-10bf-408b-9141-62ba62738a7f",
      traps: [
        {
          title: "Treating a well-known State party as national",
          body: "Rashtriya Janata Dal, Samajwadi Party, Shiv Sena and Biju Janata Dal are well known but are not among the six.",
        },
        {
          title: "1951 and 1980",
          body: "The Bharatiya Jana Sangh was formed in 1951 by Syama Prasad Mukherjee. The BJP was founded in 1980 by reviving it.",
        },
      ],
    },
  ],
};
