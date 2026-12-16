import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CG_COURTS_NOTE: SubtopicNote = {
  subtopicName: "Courts and Criminal Justice",
  title: "Courts and Criminal Justice",
  oneLineDefinition:
    "India's courts run from the Supreme Court down to local courts, they can strike down unconstitutional laws and hear public interest cases, and a crime is first reported to the police in an FIR.",
  whyItMatters:
    "Six questions are on this page. Four are on the courts (which court cannot send anyone to jail, judicial review, the full form of PIL, and what civil law covers) and two on the criminal justice system (where an FIR is filed, and the D.K. Basu guidelines for arrest).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9cgcu-courts",
      name: "The courts and their powers",
      intuition:
        "Think of the courts as a ladder. A case starts at the bottom; if a person is not satisfied, they can climb to a higher court, right up to the Supreme Court, whose word is final.",
      definition:
        "- **Supreme Court** (New Delhi, headed by the **Chief Justice of India**) at the top, then a **High Court** in the states, then **District and subordinate courts**.\n" +
        "- A **Nyaya Panchayat** settles small disputes at the village level. It can fine, but it **cannot send a person to jail**.\n" +
        "- **Judicial review**: the power of the courts to **strike down a law** passed by Parliament that goes against the basic structure of the Constitution.\n" +
        "- **PIL** (**Public Interest Litigation**) lets any person or group go to the High Court or Supreme Court for people whose rights are violated. The Supreme Court began it in the early 1980s.\n" +
        "- **Civil law** deals with harm to a person's rights (property, rent, divorce, money matters). **Criminal law** deals with crimes (theft, robbery, murder).",
      table: {
        columns: ["Civil law", "Criminal law"],
        rows: [
          { cells: ["Harm to a person's rights", "An act the law calls a crime"] },
          { cells: ["Land, rent, divorce, money disputes", "Theft, robbery, murder, harassment"] },
          { cells: ["Starts with a petition in court", "Starts with an FIR at a police station"] },
          { cells: ["Court gives relief, such as money or the property", "Court can send the guilty to jail or fine them"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two brothers quarrel over who owns a plot of land. Is this a civil case or a criminal case?",
        steps: ["A dispute over property is harm to a person's rights, which civil law handles."],
        answer: "A civil case",
      },
      practiceSet: [
        { prompt: "Who heads the Supreme Court of India?", answer: "The Chief Justice of India" },
        { prompt: "Is a case of theft dealt with under civil law or criminal law?", answer: "Criminal law" },
        { prompt: "Name the three levels of courts in India, from the top.", answer: "The Supreme Court, the High Courts, and the district and subordinate courts" },
        { prompt: "Which kind of case lets a person go to court on behalf of others whose rights are violated?", answer: "Public Interest Litigation (PIL)" },
      ],
      pyqExampleId: "a52f0c76-9c7c-4f3d-b92e-8ed10d06aa9e",
      traps: [
        {
          title: "Review is not activism",
          body: "Striking down a law that breaks the Constitution is judicial review. Judicial activism is a looser word for courts taking an active role.",
        },
        {
          title: "Theft and robbery are crimes too",
          body: "Murder is not the only criminal case. Theft and robbery are also crimes; property and rent disputes are civil.",
        },
        {
          title: "Public Interest, not Public Information",
          body: "PIL stands for Public Interest Litigation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9cgcu-criminal",
      name: "Police, FIR and arrest",
      intuition:
        "When a crime happens, the police write it down first and then investigate. Because the police have great power over an arrested person, the Supreme Court has laid down rules they must follow.",
      definition:
        "- An **FIR** (**First Information Report**) is the first written record of a crime. It is filed with the **police** at a police station, and it starts the investigation.\n" +
        "- The **D.K. Basu guidelines** were laid down by the Supreme Court (1997) for the police to follow during **arrest, detention and questioning**. For example, the police must carry clear identification and prepare a memo of arrest.\n" +
        "- Under **Article 22**, an arrested person must be told why, must be produced before a magistrate **within 24 hours**, and may consult a lawyer.\n" +
        "- In court, the **Public Prosecutor** presents the case for the State, and the **judge** decides.",
      table: {
        columns: ["Person", "Role in a criminal case"],
        rows: [
          { cells: ["Police", "Register the FIR and investigate the crime"] },
          { cells: ["Public Prosecutor", "Presents the case for the State in court"] },
          { cells: ["Defence lawyer", "Speaks for the accused"] },
          { cells: ["Judge", "Hears both sides and decides guilt and punishment"] },
        ],
      },
      selfCheckExample: {
        prompt: "Within how many hours must an arrested person be produced before a magistrate?",
        steps: ["Article 22 says within 24 hours of arrest."],
        answer: "24 hours",
      },
      practiceSet: [
        { prompt: "What does FIR stand for?", answer: "First Information Report" },
        { prompt: "Who presents the case for the State in a criminal court?", answer: "The Public Prosecutor" },
        { prompt: "Which Article of the Constitution protects a person who has been arrested?", answer: "Article 22" },
        { prompt: "Who decides in a criminal trial whether the accused is guilty?", answer: "The judge" },
      ],
      pyqExampleId: "7ba44c0a-83aa-449f-8bae-1554752836c0",
      traps: [
        {
          title: "D.K. Basu, not M.M. Basu",
          body: "The arrest guidelines come from the case D.K. Basu vs State of West Bengal.",
        },
        {
          title: "The FIR goes to the police",
          body: "An FIR is registered at a police station, not in a court.",
        },
      ],
    },
  ],
};
