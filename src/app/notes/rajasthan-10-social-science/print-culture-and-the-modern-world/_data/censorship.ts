import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PC_CENSORSHIP_NOTE: SubtopicNote = {
  subtopicName: "Print and Censorship",
  title: "Print and Censorship: The Vernacular Press Act",
  oneLineDefinition:
    "After 1857 the colonial government feared the nationalist Indian-language press, and in 1878 the Vernacular Press Act gave it wide powers to censor and seize newspapers.",
  whyItMatters:
    "2 questions, both one-mark parts on the Vernacular Press Act: a one-line answer on what it was in 2025, and an MCQ on its year in 2026 (1878).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxpc-press-control",
      name: "How the colonial government controlled the press",
      intuition:
        "At first the Company was more worried about English critics than Indian ones. After 1857, Indian newspapers became the target.",
      definition:
        "- **Before 1798** the East India Company was not too worried about censorship. Its early controls were aimed at **Englishmen in India** who criticised Company misrule.\n" +
        "- By the **1820s** the **Calcutta Supreme Court** passed regulations to control press freedom, and the Company encouraged newspapers that praised British rule.\n" +
        "- In **1835**, after petitions from editors, Governor-General **Bentinck** agreed to revise the press laws; **Thomas Macaulay** framed new rules that restored the earlier freedoms.\n" +
        "- **After the revolt of 1857**, Englishmen demanded a clampdown on the \"native\" press, as vernacular papers grew nationalist.\n" +
        "- Even so, nationalist newspapers grew. When Punjab revolutionaries were deported in **1907**, **Balgangadhar Tilak** wrote about them with sympathy in his **Kesari**, and was imprisoned in **1908**, which set off protests across India.",
      table: {
        columns: ["Year", "What happened"],
        rows: [
          { cells: ["1820s", "Calcutta Supreme Court regulations to control press freedom"] },
          { cells: ["1835", "Bentinck revised press laws; Macaulay's rules restored freedoms"] },
          { cells: ["1857", "After the revolt, demands to clamp down on the native press"] },
          {
            cells: ["1878", "The Vernacular Press Act, modelled on the Irish Press Laws"],
            noteAmber: "Board 2026 offered 1876, 1878, 1880 and 1882. The Act was passed in 1878.",
            pyqExampleId: "ff8b7c06-7f9f-4778-b8ba-87e08b41b8ea",
          },
          { cells: ["1908", "Tilak imprisoned for what he wrote in the Kesari"] },
        ],
      },
      practiceSet: [
        { prompt: "Which British official framed the 1835 rules that restored press freedom?", answer: "Thomas Macaulay" },
        { prompt: "In which newspaper did Tilak write sympathetically about the deported Punjab revolutionaries?", answer: "The Kesari" },
        { prompt: "Against whom were the Company's earliest press controls directed?", answer: "Englishmen in India who criticised Company misrule" },
      ],
      selfCheckExample: {
        prompt: "Why did the attitude of the colonial government to press freedom change after 1857?",
        steps: [
          "After the revolt, angry Englishmen demanded a clampdown on the native press.",
          "Vernacular newspapers were becoming assertively nationalist.",
          "So the government began to plan strict controls.",
        ],
        answer: "Because after the revolt the vernacular press grew nationalist, and the government wanted to control it",
      },
      pyqExampleId: "ff8b7c06-7f9f-4778-b8ba-87e08b41b8ea",
      traps: [
        {
          title: "1857 as the year of the Act",
          body: "1857 is the year of the revolt. The Vernacular Press Act came later, in 1878.",
        },
        {
          title: "Tilak's paper",
          body: "Tilak wrote in the Kesari. He was jailed in 1908, the year after the deportations of 1907.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxpc-vpa-meaning",
      name: "What the Vernacular Press Act did",
      intuition:
        "The Act is answered in three parts: when, on what model, and what power it gave. Say all three and the answer is complete.",
      definition:
        "- **When:** passed in **1878**.\n" +
        "- **Model:** the **Irish Press Laws**.\n" +
        "- **Power:** it gave the government **extensive rights to censor reports and editorials** in the **vernacular** (Indian-language) press.\n" +
        "- **How it worked:** the government kept regular track of vernacular newspapers in the provinces. A report judged **seditious** brought a **warning**; if the warning was ignored, the press could be **seized** and the printing machinery **confiscated**.\n" +
        "- **Seditious:** action, speech or writing seen as opposing the government.",
      formula: {
        label: "Three parts of the answer",
        latex: "\\text{1878} + \\text{Irish Press Laws model} + \\text{power to censor and seize}",
      },
      authoredExample: {
        prompt: "What happened to a vernacular newspaper under the Act of 1878 if it printed a report the government thought seditious?",
        steps: [
          "First the newspaper was warned.",
          "If it ignored the warning, the press was liable to be seized.",
          "Its printing machinery could be confiscated.",
        ],
        answer: "It was warned, and if it did not obey, its press could be seized and its machinery confiscated",
      },
      selfCheckExample: {
        prompt: "What does the word seditious mean?",
        steps: [
          "It describes something said, written or done.",
          "It is seen as opposing the government.",
        ],
        answer: "Action, speech or writing that is seen as opposing the government",
      },
      practiceSet: [
        { prompt: "On which laws was the Vernacular Press Act modelled?", answer: "The Irish Press Laws" },
        { prompt: "Which press did the Vernacular Press Act target?", answer: "The vernacular, or Indian-language, press" },
      ],
      pyqExampleId: "0f5ea387-1076-449e-8e60-a530a3fff028",
      traps: [
        {
          title: "An Act for all newspapers",
          body: "The Act was aimed at the vernacular (Indian-language) press, not at English newspapers.",
        },
        {
          title: "A definition with no power named",
          body: "Do not stop at \"a law about newspapers\". Say the power it gave: to censor reports and editorials, and to seize presses.",
        },
      ],
    },
  ],
};
