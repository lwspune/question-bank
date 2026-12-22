import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PP_SYSTEMS_NOTE: SubtopicNote = {
  subtopicName: "How Many Parties Should We Have",
  title: "How Many Parties Should We Have",
  oneLineDefinition:
    "A country may have a one-party, two-party or multiparty system; India is multiparty, so parties often join in an alliance or front such as the NDA, the UPA or the Left Front.",
  whyItMatters:
    "3 questions, all one-mark parts of Section A. MCQs in 2025 and 2026 asked which party belongs to the National Democratic Alliance and which alliance the BJP leads, and a 2026 one-line answer asked what an alliance or front is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxpp-system-types",
      name: "Party systems, and what an alliance or front is",
      intuition:
        "Anyone can start a party, so the count that matters is how many parties have a real chance to form the government. One such party, two, or more than two: that number names the party system.",
      definition:
        "- More than **750 parties** are registered with the Election Commission of India, but only a handful are serious contenders in elections.\n" +
        "- A democracy must allow **at least two parties** to compete and give each a fair chance to come to power, so a one-party system is not a democratic option.\n" +
        "- In a multiparty system the government is often formed by several parties together in a **coalition**.\n" +
        "- **Alliance or front:** when several parties in a multiparty system join hands to contest elections and win power.\n" +
        "- A multiparty system can look messy and lead to political instability, but it lets many interests and opinions be represented.\n" +
        "- No country chooses its party system. It **evolves** from its society, its social and regional divisions, its political history and its election system.",
      table: {
        columns: ["System", "Meaning", "Book's example"],
        rows: [
          { cells: ["One-party", "Only one party is allowed to control and run the government", "China (the Communist Party)"] },
          { cells: ["Two-party", "Power usually changes between two main parties, though others may win a few seats", "The USA and the United Kingdom"] },
          {
            cells: ["Multiparty", "More than two parties have a fair chance of power, alone or in an alliance", "India"],
            noteAmber: "Board 2026 asked what an alliance or front means.",
            pyqExampleId: "d9fab342-b950-4b0b-97eb-669893940a78",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why has India developed a multiparty system rather than a two-party one?",
        steps: [
          "India is a very large country with great social and geographical diversity.",
          "Two or even three parties cannot easily absorb all of that diversity.",
        ],
        answer: "Because the social and geographical diversity of a country as large as India is not easily absorbed by two or three parties.",
      },
      practiceSet: [
        {
          prompt: "Why is a one-party system not a democratic option?",
          answer: "Because the electoral system does not allow free competition for power. A democracy must let at least two parties compete with a fair chance of winning.",
        },
        { prompt: "Name the two countries the book gives as examples of a two-party system.", answer: "The USA and the United Kingdom." },
        {
          prompt: "Write one merit and one demerit of a multiparty system.",
          answer: "Merit: many interests and opinions get political representation. Demerit: it often looks messy and can lead to political instability.",
        },
      ],
      pyqExampleId: "d9fab342-b950-4b0b-97eb-669893940a78",
      traps: [
        {
          title: "Alliance and coalition used loosely",
          body: "An alliance or front is a group of parties that join hands to contest elections and win power. A coalition government is the government such parties form together. Use the word the question asks for.",
        },
        {
          title: "Two-party means only two parties exist",
          body: "The USA and the UK have other parties too, and some win a few seats. Only two main parties have a serious chance of a majority, which is why the system is called two-party.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxpp-three-alliances",
      name: "The three alliances of 2004 and who led them",
      intuition:
        "An alliance is easiest to remember by the big national party at its centre. Link each alliance to that party and an MCQ on alliances takes a few seconds.",
      definition:
        "- In the **2004** parliamentary elections India had **three major alliances**: the National Democratic Alliance, the United Progressive Alliance and the Left Front.\n" +
        "- The **BJP** came to power in **1998** as the leader of the **NDA**, which included several regional parties, and it leads the ruling NDA government at the Centre.\n" +
        "- The **Congress** was the leader of the **UPA** government from **2004 to 2019**.\n" +
        "- The book's exercise pairs the **CPI(M)** with the **Left Front**.",
      table: {
        columns: ["Alliance", "Party at its head", "Fact to remember"],
        rows: [
          {
            cells: ["National Democratic Alliance (NDA)", "Bharatiya Janata Party", "Came to power under the BJP in 1998"],
            noteAmber: "Board 2025 and 2026 both asked an MCQ on the NDA and the BJP.",
            pyqExampleId: "6228e916-d8ad-4290-ac76-9b1bc2117b3a",
          },
          { cells: ["United Progressive Alliance (UPA)", "Indian National Congress", "Led the UPA government from 2004 to 2019"] },
          { cells: ["Left Front", "Communist Party of India (Marxist)", "Paired with the CPI(M) in the book's exercise"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which national party was the leader of the United Progressive Alliance government, and for which years?",
        steps: ["The UPA was the Congress-led alliance.", "The book says the Congress led the UPA government from 2004 to 2019."],
        answer: "The Indian National Congress, from 2004 to 2019.",
      },
      practiceSet: [
        { prompt: "In which year did the BJP first come to power as the leader of the NDA?", answer: "1998" },
        { prompt: "Name the three major alliances of the 2004 parliamentary elections.", answer: "The National Democratic Alliance, the United Progressive Alliance and the Left Front." },
        { prompt: "Which alliance does the book's exercise pair with the CPI(M)?", answer: "The Left Front" },
      ],
      pyqExampleId: "6228e916-d8ad-4290-ac76-9b1bc2117b3a",
      traps: [
        {
          title: "Swapping the NDA and the UPA",
          body: "The NDA is the BJP's alliance and the UPA is the Congress's. A hurried student who reads only 'national' or 'united' picks the wrong one. Tie each alliance to its leading party.",
        },
        {
          title: "Putting the Congress in the NDA",
          body: "The Congress is the oldest big party, so some students place it in every alliance. It heads the UPA. The NDA is the alliance the BJP leads, with several regional parties in it.",
        },
      ],
    },
  ],
};
