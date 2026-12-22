import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PGS_STATES_NOTE: SubtopicNote = {
  subtopicName: "State Legislatures and Governors",
  title: "State Legislatures and Governors",
  oneLineDefinition:
    "How a State legislature is built (one House or two), how its presiding officers are chosen and how long it lasts, and the Governor's place as the formal head who acts on the Chief Minister's advice.",
  whyItMatters:
    "Eight questions in the bank, from eight different shifts, and seven of them are EASY. Most of them test the same idea from the Union pages moved one level down: each House picks its own presiding officer, and the Governor, like the President, acts on the advice of the ministers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupgsst-legislature",
      name: "The State legislature",
      intuition:
        "A State legislature copies Parliament on a smaller scale. The Vidhan Sabha is the State's Lok Sabha, and the Vidhan Parishad, where it exists, is its Rajya Sabha. Most States have only the first House.",
      definition:
        "The Articles in Part VI:\n" +
        "- **Art 168**: a State legislature is the Governor plus **one House or two**. **Unicameral**: only the **Legislative Assembly (Vidhan Sabha)**. **Bicameral**: the Assembly and a **Legislative Council (Vidhan Parishad)**.\n" +
        "- **Art 169**: **Parliament** can create or abolish a Council, but only after the State Assembly passes a resolution asking for it.\n" +
        "- **Six States** have a Council: Andhra Pradesh, Telangana, Karnataka, Maharashtra, Bihar and Uttar Pradesh.\n" +
        "- **Art 172**: the Assembly lasts **five years** from its first meeting unless dissolved earlier. The Council is never dissolved; one-third of its members retire every second year.\n" +
        "- **Art 178**: the Assembly's members choose its **Speaker** and Deputy Speaker from among themselves. **Art 182**: the Council's members choose its **Chairman** and Deputy Chairman in the same way.",
      table: {
        columns: ["Article", "Subject"],
        rows: [
          { cells: ["168", "One House or two in a State"] },
          { cells: ["169", "Parliament creates or abolishes a Council on the Assembly's resolution"] },
          { cells: ["172", "Assembly lasts five years"], pyqExampleId: "e92227fa-f5f6-41aa-8d1e-0b62c7092850" },
          { cells: ["178", "Speaker elected by the Assembly's members"], pyqExampleId: "7da68f97-ecb0-4018-b740-d9ad63d10b0c" },
          { cells: ["182", "Chairman elected by the Council's members"], pyqExampleId: "768c4fdd-51de-4855-b515-d85abd62ea8c" },
        ],
      },
      pyqExampleId: "162b8abf-ee8c-47c8-a997-eb126310033d",
      selfCheckExample: {
        prompt: "Rajasthan has only a Legislative Assembly and wants a Legislative Council too. Who passes the first resolution, and who finally creates the Council?",
        steps: [
          "Under Article 169 the process must start with a resolution of the State's Legislative Assembly.",
          "Parliament then creates the Council by law.",
        ],
        answer: "The Rajasthan Assembly passes the resolution; Parliament creates the Council.",
      },
      practiceSet: [
        { prompt: "What is the Vidhan Parishad called in English?", answer: "The Legislative Council" },
        { prompt: "Who elects the Chairman of a State Legislative Council?", answer: "The members of the Council" },
        { prompt: "How long does a State Legislative Assembly last if it is not dissolved early?", answer: "Five years from its first meeting" },
        { prompt: "How many States have a Legislative Council?", answer: "Six" },
        { prompt: "What share of a State Legislative Council's members retire every second year?", answer: "One-third" },
      ],
      traps: [
        {
          title: "The Speaker is not chosen by the Governor or the people",
          body: "A Vidhan Sabha **Speaker** is elected by the **members of the Vidhan Sabha**. The Governor does not appoint him and the public does not vote for him directly.",
        },
        {
          title: "Vidhan Sabha is the Assembly; Vidhan Parishad is the Council",
          body: "**Vidhan Sabha** = Legislative **Assembly** (the lower or only House). **Vidhan Parishad** = Legislative **Council**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupgsst-governor",
      name: "Governor and State Council of Ministers",
      intuition:
        "The Governor is to a State what the President is to India: the formal head in whose name the government runs. The real decisions come from the Chief Minister and his ministers, and the Governor acts on their advice.",
      definition:
        "The Articles:\n" +
        "- **Art 153**: a Governor for each State. **Art 154**: the State's executive power vests in him, so he is its **de jure (formal) head**; the **Chief Minister** is the **de facto (real)** head.\n" +
        "- **Art 155**: the **President** appoints the Governor. **Art 156**: he holds office during the President's pleasure, normally for five years.\n" +
        "- **Art 163**: a Council of Ministers headed by the Chief Minister aids and advises him. **Art 164**: the Governor appoints the Chief Minister.\n" +
        "- **Art 164(1A)** (91st Amendment, 2003): the State Council of Ministers, Chief Minister included, may not exceed **15%** of the Assembly's total strength, and may not be **fewer than 12**.\n" +
        "- **Art 174**: the Governor summons and prorogues the House and can **dissolve the Assembly**. An early dissolution comes on the **Chief Minister's advice**.",
      table: {
        columns: ["Article", "Subject"],
        rows: [
          { cells: ["154", "Executive power of the State vests in the Governor"], pyqExampleId: "c0767425-bf16-4082-8a52-2b4692fc2bed" },
          { cells: ["155", "Governor appointed by the President"] },
          { cells: ["163", "Council of Ministers advises the Governor"] },
          { cells: ["164(1A)", "State ministers: at most 15% of the Assembly, at least 12"], pyqExampleId: "7ae35936-d263-45c4-ab2b-970469cd4819" },
          { cells: ["174", "Summoning, prorogation and dissolution of the Assembly"] },
        ],
      },
      pyqExampleId: "e6b6ef79-6686-4734-8287-c62eb1209e11",
      selfCheckExample: {
        prompt: "A State Assembly has 60 members. What are the largest and the smallest number of ministers it may have, counting the Chief Minister?",
        steps: [
          "Article 164(1A) caps the Council at 15% of the Assembly: 15% of 60 is 9.",
          "The same clause sets a floor of 12 ministers.",
          "When 15% falls below 12, the floor of 12 applies, so small States such as Goa work with 12 ministers.",
        ],
        answer: "Exactly 12: the floor of 12 overrides the 15% figure of 9.",
      },
      practiceSet: [
        { prompt: "Who is the de facto (real) head of a State government?", answer: "The Chief Minister" },
        { prompt: "Who appoints the Governor of a State?", answer: "The President" },
        { prompt: "Under which Article does the President appoint a State's Governor?", answer: "Article 155" },
        { prompt: "What is the smallest Council of Ministers a State may have?", answer: "12, including the Chief Minister" },
      ],
      traps: [
        {
          title: "De jure is the Governor; de facto is the Chief Minister",
          body: "The **Governor** is the **formal** head of the State. The **Chief Minister** heads the government that really runs it.",
        },
        {
          title: "Early dissolution on the Chief Minister's advice",
          body: "The Governor dissolves the Assembly early on the advice of the **Chief Minister** and his Council, not on the advice of the President, the High Court or the Election Commission.",
        },
      ],
    },
  ],
};
