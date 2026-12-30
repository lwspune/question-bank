import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PC_CENSORSHIP_NOTE: SubtopicNote = {
  subtopicName: "Print and Censorship",
  title: "Print and Censorship",
  oneLineDefinition:
    "The colonial government moved from easy control to strict censorship of the Indian press, and nationalist papers grew despite it.",
  whyItMatters:
    "18 questions, 15 of them from board papers of 2024, 2025 and 2026. Source passages on the Vernacular Press Act and on wartime curbs are common, with short parts on censorship, Tilak's Kesari and the Irish Press Laws. A 5 mark answer asked how censorship affected the national movement.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxpc-censorship-steps",
      name: "Censorship from the Company to the world wars",
      intuition:
        "To censor means to check and stop writing that the rulers dislike. The curbs tightened whenever the government felt threatened.",
      definition:
        "- Before **1798** the Company cared little; early curbs hit Englishmen who criticised its officials.\n" +
        "- By the **1820s** the Calcutta Supreme Court passed regulations; the Company backed papers praising British rule.\n" +
        "- **1835:** Bentinck agreed to revise laws; **Macaulay** restored earlier freedoms.\n" +
        "- **First World War:** under Defence of India Rules, **22 newspapers** had to give securities and **18** closed.\n" +
        "- **1919:** Sedition Committee report under **Rowlatt** tightened control.\n" +
        "- **Second World War:** Defence of India Act; about **90 newspapers** suppressed in **August 1942**.",
      table: {
        columns: ["When", "Step"],
        rows: [
          {
            cells: ["1820s", "Regulations on the press; Company favoured friendly newspapers"],
            noteAmber: "Board 2025 asked, as an MCQ, how the Company used print.",
            pyqExampleId: "928555e1-9118-401e-876f-c63979a55f95",
          },
          {
            cells: ["1919", "Sedition Committee under Rowlatt; penalties on newspapers"],
            noteAmber: "Board 2024 asked about its effect.",
            pyqExampleId: "8a914fc0-3d6d-48d7-9ab3-34b225711b69",
          },
          { cells: ["First World War", "Securities demanded; 18 of 22 papers shut"] },
          { cells: ["August 1942", "About 90 newspapers suppressed during Quit India"] },
        ],
      },
      practiceSet: [
        { prompt: "What did Bentinck agree to in 1835?", answer: "To revise the press laws after petitions from editors" },
        { prompt: "Which reports came under the censor in the Second World War under the Defence of India Act?", answer: "War related reports, including all on the Quit India movement" },
      ],
      pyqExampleId: "8a914fc0-3d6d-48d7-9ab3-34b225711b69",
      traps: [
        {
          title: "Censorship said to start in 1878",
          body: "Curbs existed before, for example the 1820s regulations. 1878 is the Vernacular Press Act.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpc-vpa",
      name: "The Vernacular Press Act of 1878",
      intuition:
        "After 1857 the British watched Indian language papers closely. A warned paper that did not obey could lose its press.",
      definition:
        "- After the **Revolt of 1857**, angry Englishmen demanded a clamp down on the native press; vernacular papers were turning nationalist.\n" +
        "- The **Vernacular Press Act (1878)** was modelled on the **Irish Press Laws**.\n" +
        "- It let the government **censor reports and editorials** in the vernacular press.\n" +
        "- The government kept **regular track** of these papers; a seditious report drew a **warning**, then **seizure** of the press and **confiscation** of machinery.",
      formula: {
        label: "How the Act worked",
        latex: "\\text{watch papers} \\rightarrow \\text{report judged seditious} \\rightarrow \\text{warning} \\rightarrow \\text{press seized}",
      },
      authoredExample: {
        prompt: "Under the Vernacular Press Act, what could the government do to a newspaper it did not like? (2 marks)",
        steps: [
          "It could censor the reports and editorials of the vernacular press.",
          "If a seditious report brought a warning and the paper ignored it, the press could be seized and its machinery confiscated.",
        ],
        answer: "Censor what it printed and, after a warning, take away its press",
      },
      selfCheckExample: {
        prompt: "What happened first to a newspaper whose report was judged seditious?",
        steps: ["It was given a warning."],
        answer: "It was warned",
      },
      practiceSet: [
        { prompt: "What does seditious mean?", answer: "Speech, action or writing that opposes the government" },
        { prompt: "Which laws of another country did the 1878 Act copy?", answer: "The Irish Press Laws" },
      ],
      pyqExampleId: "cfacb609-92b4-452c-898e-f9f2c8d1538a",
      traps: [
        {
          title: "Act said to cover English papers",
          body: "It was aimed at the vernacular (Indian language) press.",
        },
        {
          title: "1878 confused with 1857",
          body: "1857 is the revolt that changed attitudes. The Act came in 1878.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpc-nationalism",
      name: "Print and nationalism: Tilak and Gandhi",
      intuition:
        "Every attempt to silence papers gave people one more reason to protest.",
      definition:
        "- Print connected communities across India and helped create a **pan-Indian identity**.\n" +
        "- Despite repression, **nationalist papers grew**, reported misrule and encouraged action.\n" +
        "- Curbs led to militant protest, then more persecution.\n" +
        "- **Tilak's Kesari** wrote with sympathy about Punjab revolutionaries deported in 1907; he was jailed in **1908**, and protests followed.\n" +
        "- **Gandhi (1922):** the fight for Swaraj and Khilafat was first a fight for **liberty of speech, liberty of the press and freedom of association**.",
      formula: {
        label: "Repression and protest",
        latex: "\\text{censorship} \\rightarrow \\text{protest} \\rightarrow \\text{persecution} \\rightarrow \\text{wider protest}",
      },
      authoredExample: {
        prompt: "Why did Gandhi link Swaraj with liberty of the press? (3 marks)",
        steps: [
          "He said speech, press and association are the powerful means of building public opinion.",
          "The government was trying to crush all three.",
          "Without them people could not organise or speak against foreign rule, so winning them came before all else.",
        ],
        answer: "Free speech, press and association are the tools of a freedom struggle",
      },
      selfCheckExample: {
        prompt: "What happened when Tilak was imprisoned in 1908?",
        steps: ["Widespread protests broke out all over India."],
        answer: "Widespread protests",
      },
      practiceSet: [
        { prompt: "Which three freedoms did Gandhi name?", answer: "Speech, press and association" },
        { prompt: "In which language was Kesari published?", answer: "Marathi" },
      ],
      pyqExampleId: "c7abdfcf-19d8-4c29-8cbd-f33224a654e7",
      traps: [
        {
          title: "Kesari credited to another leader",
          body: "Kesari was Bal Gangadhar Tilak's newspaper.",
        },
      ],
    },
  ],
};
