import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PP_NATIONAL_NOTE: SubtopicNote = {
  subtopicName: "National Parties",
  title: "National Parties",
  oneLineDefinition:
    "The Election Commission registers every party and recognises the larger ones as national or State parties by their share of votes and seats; six parties were national parties in its 2023 notification.",
  whyItMatters:
    "2 questions, both MCQs of Section A. The 2025 paper asked which body gives recognition to political parties, and the 2026 paper asked which party Kanshi Ram formed.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxpp-recognised",
      name: "Recognition by the Election Commission",
      intuition:
        "Registration is like getting a name on a school roll: every party must do it. Recognition is like being made a house captain: only parties that win enough votes and seats get it, along with a symbol of their own.",
      definition:
        "- In a federal country there are two kinds of parties: those present in only one federal unit and those present in several or all units. Country-wide parties are **national parties**. Their units in the states follow policies decided at the national level.\n" +
        "- **Every party must register with the Election Commission.** The Commission treats all parties equally but gives some special facilities to large, established parties.\n" +
        "- Such a party gets a **unique election symbol** that only its official candidates may use. Parties with this privilege are called **recognised political parties**.\n" +
        "- Most other major parties are classed by the Commission as **State parties**, commonly called regional parties, though some of them are all-India parties that have won only in some states.",
      table: {
        columns: ["Status", "Share of votes needed", "Seats needed"],
        rows: [
          {
            cells: ["State party", "At least 6 per cent of the votes in a State Legislative Assembly election", "At least 2 seats in that Assembly"],
          },
          {
            cells: ["National party", "At least 6 per cent of the votes in Lok Sabha elections or in Assembly elections in four States", "At least 4 seats in the Lok Sabha"],
            noteAmber: "Board 2025 asked which body gives recognition to political parties.",
            pyqExampleId: "061c39f7-df3d-4112-87cc-94a103f50c04",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What special facility does a recognised party get that an ordinary registered party does not?",
        steps: [
          "All parties register with the Election Commission.",
          "Large, established parties are recognised and given a unique symbol that only their official candidates may use.",
        ],
        answer: "A unique election symbol for its official candidates, along with some other special facilities.",
      },
      practiceSet: [
        { prompt: "With which body must every political party in India register?", answer: "The Election Commission" },
        {
          prompt: "Why do State parties need not be regional in outlook?",
          answer: "Some of them are all-India parties that have succeeded only in some states, like the Samajwadi Party and the Rashtriya Janata Dal, which have units in several states.",
        },
        {
          prompt: "Since which year has nearly every State party had a chance to be part of a national coalition government?",
          answer: "1996",
        },
      ],
      pyqExampleId: "061c39f7-df3d-4112-87cc-94a103f50c04",
      traps: [
        {
          title: "A court or another commission gives recognition",
          body: "Recognition is the work of the Election Commission alone. A Law Commission or a commission for minorities or women has nothing to do with it.",
        },
        {
          title: "Mixing up the State and national rules",
          body: "Both rules start from 6 per cent of the votes. The State party also needs 2 Assembly seats; the national party needs the votes in Lok Sabha polls or in four States, plus 4 Lok Sabha seats.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxpp-six-national",
      name: "The six national parties and their founders",
      intuition:
        "An MCQ on national parties nearly always hangs on a year or a founder. Learn each party with one year and one name, and most options can be struck out at once.",
      definition:
        "- The Election Commission's **2023 notification** lists **six** recognised national parties.\n" +
        "- The **BSP** seeks power for the **bahujan samaj**: dalits, adivasis, OBCs and religious minorities. It draws on the ideas of Sahu Maharaj, Mahatma Phule, Periyar Ramaswami Naicker and Babasaheb Ambedkar, and its main base is Uttar Pradesh.\n" +
        "- The **BJP** revived the **Bharatiya Jana Sangh**, which Syama Prasad Mukherjee formed in **1951**.\n" +
        "- The **CPI(M)** believes in Marxism-Leninism and was in power in West Bengal without a break for **34 years**.\n" +
        "- The **NPP** is the first party from North East India to become a national party.",
      table: {
        columns: ["Party", "Formed", "Leader or idea at its start"],
        rows: [
          { cells: ["Indian National Congress (INC)", "1885", "One of the oldest parties of the world"] },
          { cells: ["Communist Party of India (Marxist)", "1964", "Marxism-Leninism"] },
          { cells: ["Bharatiya Janata Party (BJP)", "1980", "Revived the Bharatiya Jana Sangh"] },
          {
            cells: ["Bahujan Samaj Party (BSP)", "1984", "Kanshi Ram"],
            noteAmber: "Board 2026 asked which party Kanshi Ram formed.",
            pyqExampleId: "620f9129-e418-474e-b8c1-0de3c1def35c",
          },
          { cells: ["Aam Aadmi Party (AAP)", "26 November 2012", "The 2011 anti-corruption movement"] },
          { cells: ["National People's Party (NPP)", "July 2013", "P.A. Sangma"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which national party was formed under the leadership of P.A. Sangma, and what makes it special?",
        steps: ["The NPP was formed in July 2013 under P.A. Sangma.", "It is the first party from North East India to become a national party."],
        answer: "The National People's Party, the first party from North East India to win national party status.",
      },
      practiceSet: [
        { prompt: "In which year was the Indian National Congress founded?", answer: "1885" },
        { prompt: "Which movement led to the formation of the Aam Aadmi Party?", answer: "The 2011 anti-corruption movement" },
        { prompt: "Who formed the Bharatiya Jana Sangh, and in which year?", answer: "Syama Prasad Mukherjee, in 1951" },
      ],
      pyqExampleId: "620f9129-e418-474e-b8c1-0de3c1def35c",
      traps: [
        {
          title: "Picking a party that is not on the list",
          body: "The Samajwadi Party, the Lok Dal and the Janata Dal are not among the six national parties. The party with dalit, adivasi, OBC and minority voters at its heart is the BSP.",
        },
        {
          title: "The BJP's two dates",
          body: "1951 is the year the Bharatiya Jana Sangh was formed; 1980 is the year the BJP was founded by reviving it. Read which party the question names.",
        },
      ],
    },
  ],
};
