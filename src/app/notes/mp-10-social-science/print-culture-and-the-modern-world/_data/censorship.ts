import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PC_CENSORSHIP_NOTE: SubtopicNote = {
  subtopicName: "Print and Censorship",
  title: "Print and Censorship",
  oneLineDefinition:
    "The British government in India passed laws to control the press, most of all the Vernacular Press Act of 1878 against nationalist papers, yet nationalist newspapers kept growing.",
  whyItMatters:
    "2 questions: the Vernacular Press Act and nationalist newspapers (2024, two marks) and a 2024 fill in the blank on the body that certifies films in India.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxpc-press-laws",
      name: "Press laws and the Vernacular Press Act",
      intuition:
        "A newspaper in the people's own language could reach every town, and it could make them angry with the rulers. That is why the British feared the Indian-language press after 1857.",
      definition:
        "- Before **1798** the East India Company was not much worried about censorship. Its early controls were aimed at **Englishmen** in India who criticised Company misrule.\n" +
        "- In **1835** Governor-General **Bentinck** agreed to revise the press laws, and **Thomas Macaulay** made new rules that gave back the earlier freedoms.\n" +
        "- After the **revolt of 1857** the British demanded a clamp down on the \"native\" press, as Indian-language papers became nationalist.\n" +
        "- **Vernacular Press Act, 1878:** modelled on the **Irish Press Laws**, it gave the government wide rights to **censor reports and editorials** in the vernacular press. The government kept regular track of these papers.\n" +
        "- **How it worked:** if a report was judged **seditious**, the paper was **warned**; if it ignored the warning, its **press could be seized and its printing machinery confiscated**.\n" +
        "- **Nationalist papers still grew.** When **Tilak** wrote with sympathy about deported Punjab revolutionaries in his **Kesari**, he was jailed in **1908**, which set off protests all over India.",
      table: {
        columns: ["When", "Control on the press"],
        rows: [
          { cells: ["1820s", "The Calcutta Supreme Court made rules to control press freedom"] },
          { cells: ["1835", "Bentinck revised the press laws; Macaulay's rules restored the earlier freedoms"] },
          { cells: ["1878", "Vernacular Press Act passed, modelled on the Irish Press Laws"], pyqExampleId: "a13d8333-0de4-4853-a867-bfe7f28fe011", noteAmber: "Board 2024 asked how this Act suppressed nationalist newspapers." },
          { cells: ["First World War", "Under the Defence of India Rules, 22 newspapers had to give securities; 18 shut down instead"] },
          { cells: ["1919", "The Sedition Committee Report under Rowlatt made the controls stronger"] },
          { cells: ["August 1942", "About 90 newspapers suppressed during the Quit India movement"] },
        ],
      },
      practiceSet: [
        { prompt: "On which laws was the Vernacular Press Act modelled?", answer: "The Irish Press Laws" },
        { prompt: "Which Governor-General agreed to revise the press laws in 1835?", answer: "Bentinck" },
        { prompt: "In which newspaper did Tilak write about the deported Punjab revolutionaries?", answer: "Kesari" },
      ],
      pyqExampleId: "a13d8333-0de4-4853-a867-bfe7f28fe011",
      traps: [
        {
          title: "The Act aimed at English papers",
          body: "The 1878 Act targeted the VERNACULAR (Indian-language) press, which had become nationalist. Early Company controls, before this, were aimed at critical Englishmen.",
        },
        {
          title: "Seizing the press at once",
          body: "The Act worked in steps: a seditious report brought a WARNING first; only if the warning was ignored could the press be seized. Write both steps for two marks.",
        },
        {
          title: "Macaulay as the one who tightened control",
          body: "Macaulay's rules of 1835 RESTORED press freedoms. The strict control came after 1857, with the Act of 1878.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxpc-film-board",
      name: "Who certifies films today",
      intuition:
        "Print was not the last medium a government wanted to check. Today films are checked too: no film is shown in Indian cinemas without a certificate.",
      definition:
        "- The **Central Board of Film Certification (CBFC)**, often called the **Censor Board**, is the authority that certifies both Indian and foreign films for public showing in India.\n" +
        "- It works under the **Ministry of Information and Broadcasting**.\n" +
        "- The 2024 MP Board paper asked for its name as a fill in the blank. The NCERT chapter does not cover film certification, so learn the name and give it little more time.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Body that certifies Indian and foreign films", "Central Board of Film Certification (CBFC)"] },
          { cells: ["Its common name", "The Censor Board"] },
          { cells: ["Ministry it works under", "Ministry of Information and Broadcasting"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the common name of the Central Board of Film Certification?", answer: "The Censor Board" },
        { prompt: "Under which ministry does the CBFC work?", answer: "The Ministry of Information and Broadcasting" },
      ],
      pyqExampleId: "993af4e0-470a-488d-9a88-4be627a681e2",
      traps: [
        {
          title: "Writing only \"Censor Board\"",
          body: "Write the full name, Central Board of Film Certification, in the blank. Add \"Censor Board\" in brackets if you like.",
        },
        {
          title: "Mixing up the press laws with films",
          body: "The Vernacular Press Act of 1878 was about NEWSPAPERS under British rule. Film certification today is the CBFC's job.",
        },
      ],
    },
  ],
};
