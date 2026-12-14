import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BR_EXPANSION_NOTE: SubtopicNote = {
  subtopicName: "Expansion of Company Rule and the Governors-General",
  title: "Expansion of Company Rule and the Governors-General",
  oneLineDefinition:
    "How the Company spread its rule through the subsidiary alliance, wars and the doctrine of lapse, and the one line MPSC asks about each Governor-General and Viceroy.",
  whyItMatters:
    "Eleven questions in the bank. Most are one-line who-did-it questions about a Governor-General or Viceroy: who started local self-government, who moved the capital to Delhi, who was killed in the Andamans. A one-line table of the rulers in order answers nearly all of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbrex-expansion",
      name: "Subsidiary alliance, wars and lapse",
      intuition:
        "The Company took India in three ways: it tied rulers down with treaties, it fought those who resisted, and it took over states whose rulers died without a natural heir. MPSC asks which ruler fell to which method.",
      definition:
        "- **Subsidiary alliance** (तैनाती फौज), **Lord Wellesley**, from **1798**: a ruler kept a British force at his own cost, accepted a British Resident and could make no treaty without the Company. The **Nizam of Hyderabad** was the **first** to sign (1798); the Peshwa **Baji Rao II** signed at **Bassein (1802)**.\n" +
        "- Wars: under **Lord Hardinge (1844 to 1848)** the **First Anglo-Sikh War (1845 to 1846)**; under **Dalhousie** the Second Anglo-Sikh War and the annexation of **Punjab (1849)**, and the Second Burma War (1852).\n" +
        "- **Doctrine of lapse**, **Lord Dalhousie**: a state whose ruler died without a natural son passed to the Company; an adopted son could not inherit. **Satara (1848)**, **Jhansi** and **Nagpur (1854)** were taken this way. Nagpur lapsed after **Raja Raghuji III** died in 1853 without an heir.\n" +
        "- **Awadh (1856)** was annexed on the charge of misrule, not by lapse.",
      table: {
        columns: ["Method", "Governor-General", "Example"],
        rows: [
          { cells: ["Subsidiary alliance", "Wellesley", "Nizam of Hyderabad, first, 1798"], pyqExampleId: "9802d411-697f-47ab-9cc5-821fc18c5b85" },
          { cells: ["War", "Hardinge", "First Anglo-Sikh War, 1845 to 1846"], pyqExampleId: "504cf027-e23b-44e8-9912-3d27a58b3fe0" },
          { cells: ["Doctrine of lapse", "Dalhousie", "Satara 1848; Nagpur 1854"], pyqExampleId: "6decc018-2f00-446b-b8ea-969f42bc87a2" },
          { cells: ["Annexation for misrule", "Dalhousie", "Awadh, 1856"] },
        ],
      },
      pyqExampleId: "6decc018-2f00-446b-b8ea-969f42bc87a2",
      selfCheckExample: {
        prompt: "Which Indian ruler was the first to accept the subsidiary alliance, and under which Governor-General?",
        steps: [
          "Lord Wellesley began the subsidiary alliance system in 1798.",
          "The Nizam of Hyderabad signed first, in the same year.",
        ],
        answer: "The Nizam of Hyderabad, under Lord Wellesley (1798).",
      },
      practiceSet: [
        { prompt: "Which Governor-General is linked with the doctrine of lapse?", answer: "Lord Dalhousie" },
        { prompt: "Which was the first war fought during Lord Hardinge's term (1844 to 1848)?", answer: "The First Anglo-Sikh War (1845 to 1846)" },
        { prompt: "By which treaty did Peshwa Baji Rao II accept the subsidiary alliance in 1802?", answer: "The Treaty of Bassein" },
        { prompt: "On what ground was Awadh annexed in 1856?", answer: "Misrule (not the doctrine of lapse)" },
      ],
      traps: [
        {
          title: "The Nizam signed first, not Tipu or the Peshwa",
          body: "The **first** ruler to accept the subsidiary alliance was the **Nizam (1798)**. **Tipu Sultan** refused and was killed in 1799; the Peshwa signed only in **1802**.",
        },
        {
          title: "Awadh was not taken by lapse",
          body: "**Awadh** had a ruler with heirs; Dalhousie annexed it in **1856** for **misrule**. Satara, Jhansi and Nagpur are the lapse cases.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbrex-rulers",
      name: "Governors-General and Viceroys: one line each",
      intuition:
        "Learn the rulers in order, each with the one thing MPSC remembers him for. After 1858 the Governor-General also carried the title Viceroy.",
      definition:
        "- **Mountstuart Elphinstone** was not a Governor-General: he was Commissioner of the Deccan after 1818 and **Governor of Bombay (1819 to 1827)**. In a letter to the **Court of Directors** he warned that educated Indians would one day ask for the whole government.\n" +
        "- **Lord Canning** was Governor-General during the **revolt of 1857** and became the **first Viceroy** in 1858.\n" +
        "- **Lord Mayo** took the first census (1872) and was **assassinated in 1872** at Port Blair in the **Andaman Islands** by a Pathan prisoner, **Sher Ali Afridi**.\n" +
        "- **Lord Lytton** passed the **Vernacular Press Act (1878)**.\n" +
        "- **Lord Ripon** started **local self-government** with his resolution of **1882**; **District Local Boards** were set up in his time.\n" +
        "- **Lord Curzon** partitioned Bengal (1905).\n" +
        "- **Lord Hardinge II** announced in **1911** that the capital would move from **Calcutta to Delhi**.",
      table: {
        columns: ["Ruler", "Remember for"],
        rows: [
          { cells: ["Lord Canning", "Revolt of 1857; first Viceroy"] },
          { cells: ["Lord Mayo", "Assassinated at Port Blair, 1872"], pyqExampleId: "6877239b-abaa-4b49-a375-b45c06d65e96" },
          { cells: ["Lord Lytton", "Vernacular Press Act, 1878"] },
          { cells: ["Lord Ripon", "Local self-government, 1882; District Local Boards"], pyqExampleId: "3d4993cf-50d0-4f95-a589-824bc256a7ca" },
          { cells: ["Lord Hardinge II", "Capital moved from Calcutta to Delhi, 1911"], pyqExampleId: "dd8e8b7c-acf8-42fc-8d7b-ef20f9e88714" },
          { cells: ["Mountstuart Elphinstone", "Governor of Bombay, 1819 to 1827"], pyqExampleId: "ea97c254-34af-4bc4-9c59-396a6d1110e0" },
        ],
      },
      pyqExampleId: "65db1af9-ed63-4674-8b05-7bbbd940f970",
      selfCheckExample: {
        prompt: "Which Viceroy announced the transfer of India's capital, and from where to where?",
        steps: [
          "The announcement was made at the Delhi Durbar of 1911.",
          "The Viceroy then was Lord Hardinge II, and the capital moved from Calcutta to Delhi.",
        ],
        answer: "Lord Hardinge II, from Calcutta to Delhi (1911).",
      },
      practiceSet: [
        { prompt: "Which Viceroy was assassinated in the Andaman Islands in 1872?", answer: "Lord Mayo" },
        { prompt: "Who was Governor-General during the revolt of 1857?", answer: "Lord Canning" },
        { prompt: "Which Viceroy passed the Vernacular Press Act of 1878?", answer: "Lord Lytton" },
        { prompt: "Which office did Mountstuart Elphinstone hold from 1819 to 1827?", answer: "Governor of Bombay" },
      ],
      traps: [
        {
          title: "Ripon started local self-government, not Mayo",
          body: "**Lord Ripon's** resolution of **1882** is the start of local self-government, and District Local Boards came in his time. Mayo's resolution of 1870 was about decentralising finance.",
        },
        {
          title: "Hardinge II moved the capital",
          body: "The capital went to Delhi under **Hardinge II (1911)**. The earlier **Hardinge (1844 to 1848)** is the one of the First Anglo-Sikh War.",
        },
      ],
    },
  ],
};
