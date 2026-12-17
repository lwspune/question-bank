import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_PP_SYSTEMS_NOTE: SubtopicNote = {
  subtopicName: "Party Systems",
  title: "Party Systems: One, Two and Many Parties, and India's Changing System",
  oneLineDefinition:
    "A party system is one-party, two-party or multi-party by how many parties are influential; India moved from a single dominant party to coalition governments, which have proved stable.",
  whyItMatters:
    "Five questions, three of them from board papers: the multiparty system (2022) and a true or false on coalition politics and instability (2024, 2025). The exercise adds the changing nature of the party system. Learn the book's own verdict on coalitions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssppp-party-systems",
      name: "One-party, two-party and multi-party systems",
      intuition:
        "Count the parties that really matter. One that rules for long with no rival, two that take turns, or many that are roughly equal: that count names the party system.",
      definition:
        "**One party system:** power remains with **one political party for a long period** and **no other party is influential**.\n\n" +
        "**Two party system:** **two political parties are influential** and they enjoy power **alternately**.\n\n" +
        "**Multi-party system:** **many political parties compete** for political power and they are **more or less equally influential**.\n\n" +
        "India has **seven national parties** and **many regional parties in every state**, many of them influential, which is why coalition governments became common.",
      table: {
        columns: ["Party system", "How many influential parties", "How power works"],
        rows: [
          { cells: ["One party system", "One", "Power stays with one party for a long period"] },
          { cells: ["Two party system", "Two", "The two parties enjoy power alternately"] },
          { cells: ["Multi-party system", "Many, more or less equally influential", "Many parties compete for power"], pyqExampleId: "5255d939-3cb0-4cb6-82b5-e38a44b2bb57", noteAmber: "Board 2022 asked this as a concept to explain." },
        ],
      },
      pyqExampleId: "5255d939-3cb0-4cb6-82b5-e38a44b2bb57",
      selfCheckExample: {
        prompt: "In a country, two parties are influential and take turns in power. Which party system is this?",
        steps: [
          "Two influential parties that enjoy power alternately is the book's description of one system.",
        ],
        answer: "A two party system.",
      },
      practiceSet: [
        { prompt: "What is a party system called when power remains with one party for a long period and no other party is influential?", answer: "A one party system" },
        { prompt: "Coalition politics is one consequence of the growing influence of which parties in national politics?", answer: "Regional parties" },
        { prompt: "In a multi-party system, how influential are the competing parties?", answer: "More or less equally influential" },
      ],
      traps: [
        {
          title: "Multi-party means equally influential",
          body: "A multi-party system is not just \"many parties exist\". The book's definition is that many parties **compete for power** and are **more or less equally influential**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssppp-changing-nature",
      name: "Changing nature of India's party system",
      intuition:
        "India's party system went through three stages: one party ruled, then opposition parties joined hands, then no single party dominated and coalitions became the normal way to govern.",
      definition:
        "**Three stages of change:**\n" +
        "- **(1)** After independence, the **Congress** was a strong party with a majority at the Centre and in most States, and it controlled Indian politics. This was the era of the **'Single dominant party system'**.\n" +
        "- **(2)** In **1977**, the **non-Congress parties came together** and challenged the single dominant party system.\n" +
        "- **(3)** After the **1989** Lok Sabha elections, the system of one party emerging as dominant **came to an end**. Different parties began to form **coalition governments**; both the **BJP and the Congress** experimented with them (for example the **NDA** and the **UPA**).\n\n" +
        "**The book's verdict:** the belief that coalition government brings instability was **proved wrong** by India's party system. In fact, the **coalition government system has stabilised in India**.\n\n" +
        "Also: in modern days the **ideologies of all parties appear similar**, and coalition politics is one consequence of the **growing influence of regional parties** in national politics.",
      table: {
        columns: ["Stage", "Year", "What happened"],
        rows: [
          { cells: ["Single dominant party system", "After independence", "Congress held a majority at the Centre and in most States"] },
          { cells: ["Challenge to dominance", "1977", "Non-Congress parties came together"] },
          { cells: ["Coalition era", "After 1989", "No single dominant party; coalition governments, which have stabilised"], pyqExampleId: "30c6f75c-08c6-417d-a88a-fd8b3687511d" },
        ],
      },
      pyqExampleId: "2dc174d3-1410-4af1-a7eb-2c1c574f9af9",
      selfCheckExample: {
        prompt: "What name does the book give to the era when the Congress controlled Indian politics after independence?",
        steps: [
          "The Congress had a majority at the Centre and in most States.",
          "The book calls this the era of the single dominant party system.",
        ],
        answer: "The era of the 'Single dominant party system'.",
      },
      practiceSet: [
        { prompt: "In which year did the non-Congress parties come together to challenge the single dominant party system?", answer: "1977" },
        { prompt: "After which Lok Sabha elections did the system of one dominant party end?", answer: "The 1989 elections" },
        { prompt: "Name two leading coalitions the book asks you to study.", answer: "The National Democratic Alliance (NDA) and the United Progressive Alliance (UPA)" },
      ],
      traps: [
        {
          title: "Coalitions have stabilised, says the book",
          body: "On \"coalition politics leads to instability\", the book says this belief was **proved wrong** and the **coalition government system has stabilised in India**. Write the book's verdict and the reason: since 1989 both the BJP and the Congress have run coalition governments.",
        },
        {
          title: "Three stages, three markers",
          body: "Anchor each stage: **Congress dominance** after independence, **1977** for the challenge, **1989** for the end of one-party dominance. A list without the years reads as a guess.",
        },
      ],
    },
  ],
};
