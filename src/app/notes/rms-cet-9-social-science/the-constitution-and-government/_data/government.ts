import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_CG_GOVERNMENT_NOTE: SubtopicNote = {
  subtopicName: "Parliament and Courts",
  title: "Parliament, Government and Courts",
  oneLineDefinition:
    "In India's parliamentary system the people elect the Lok Sabha, the leader of its majority becomes Prime Minister, Parliament makes and amends laws, and the courts, headed by the Supreme Court, interpret them.",
  whyItMatters:
    "Fifteen of the chapter's 25 questions are on this page: ten on Parliament and the Prime Minister (the two Houses, their size, who leads, who amends the Constitution) and five on the courts (who interprets the Constitution, PIL, oaths, what acquit means).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9cggo-parliament",
      name: "Parliament and the Prime Minister",
      intuition:
        "In a representative democracy people do not vote on every law themselves; they choose representatives who do. Whoever can keep the support of most of those representatives in the Lok Sabha forms the government, and keeps it only as long as that support lasts.",
      definition:
        "- **Representative democracy**: people take part **indirectly**, through the representatives they elect.\n" +
        "- **Parliament** = the President + **Lok Sabha** (House of the People) + **Rajya Sabha** (Council of States).\n" +
        "- **Lok Sabha**: directly elected for **5 years**; **543** elected seats today; the Constitution allows at most **550** elected members (530 from states, 20 from union territories). It can be dissolved early.\n" +
        "- **Rajya Sabha**: members elected **indirectly** by state assemblies, plus 12 nominated by the President; at most 250. It is a **permanent House**: never dissolved, **one-third** of members retire every **2 years**, each serves 6 years.\n" +
        "- **Prime Minister**: the leader of the **majority party or coalition** in the Lok Sabha, appointed by the President. The Constitution fixes **no term**; the PM stays while the majority lasts.\n" +
        "- **Money bills** start only in the Lok Sabha. **Constitutional amendments** start only in **Parliament** (Article 368).\n" +
        "- Laws for women: the **Hindu Succession (Amendment) Act 2005** gave daughters an equal share in family property.",
      table: {
        columns: ["", "Lok Sabha", "Rajya Sabha"],
        rows: [
          { cells: ["Elected by", "The people, directly", "State assemblies"] },
          { cells: ["Term", "5 years, can be dissolved", "Permanent; each member 6 years"] },
          { cells: ["Presiding officer", "Speaker", "Vice-President (Chairman)"] },
          { cells: ["Money bills", "Start here", "Can only suggest changes"] },
        ],
      },
      selfCheckExample: {
        prompt: "A Prime Minister loses a vote of confidence in the Lok Sabha. What happens?",
        steps: ["The PM's office rests on the majority in the Lok Sabha."],
        answer: "The PM and the council of ministers must resign",
      },
      practiceSet: [
        { prompt: "Who presides over the Lok Sabha?", answer: "The Speaker" },
        { prompt: "How many members does the President nominate to the Rajya Sabha?", answer: "12" },
        { prompt: "In which House must a money bill be introduced?", answer: "Lok Sabha" },
        { prompt: "Who appoints the Prime Minister?", answer: "The President" },
      ],
      pyqExampleId: "c08712dd-3ec7-4085-83dc-8fc0d4f32499",
      traps: [
        {
          title: "Members today against the maximum",
          body: "The seats filled today, the old count with nominated members, and the largest number the Constitution allows are three different figures. Read which one the question wants.",
        },
        {
          title: "The people do not elect the PM",
          body: "Voters elect members of the Lok Sabha; the Prime Minister is chosen from among them by the majority. India has no direct election for the post.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9cggo-courts",
      name: "The courts and the justice system",
      intuition:
        "Laws are written in words, and words can be read more than one way. The courts settle what the words mean, and the Supreme Court has the last say. A court can also be asked to act for people too poor or weak to come to it themselves.",
      definition:
        "- The **Supreme Court** (Delhi) is the highest court: it **interprets the Constitution**, protects Fundamental Rights, hears appeals and settles disputes between states, or between the Centre and a state.\n" +
        "- **Elections** are not its work: they are run by the **Election Commission**.\n" +
        "- Oaths: the Chief Justice of India is sworn in by the **President**; a High Court judge (and its Chief Justice) by the **Governor** of the state.\n" +
        "- **Public Interest Litigation (PIL)**: **any person or organisation** may approach the High Court or Supreme Court for people whose rights are violated, even a letter can be taken as a petition.\n" +
        "- Words of the criminal justice system: **FIR** (first report of a crime to the police), **accused**, **acquit** (the court declares a person **not guilty**), **convict** (found guilty).",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["FIR", "The first information about a crime written by the police"] },
          { cells: ["Bail", "Release of an accused while the trial goes on"] },
          { cells: ["Convict", "To declare a person guilty"] },
          { cells: ["Appeal", "Asking a higher court to review a decision"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two states quarrel over a river's water. Which court can decide?",
        steps: ["Disputes between states go straight to the highest court."],
        answer: "The Supreme Court",
      },
      practiceSet: [
        { prompt: "Who administers the oath to the Chief Justice of India?", answer: "The President" },
        { prompt: "Which body conducts elections in India?", answer: "The Election Commission" },
        { prompt: "What is the first report of a crime to the police called?", answer: "FIR" },
        { prompt: "Which court is the guardian of Fundamental Rights?", answer: "The Supreme Court" },
      ],
      pyqExampleId: "2a24571a-ec8d-44c0-a64c-4b60da4d3fe1",
      traps: [
        {
          title: "Whose oath, which officer",
          body: "A judge of the Supreme Court and a judge of a High Court are sworn in by different officers. Tie each court to its own head of state or state.",
        },
        {
          title: "Acquit is not convict",
          body: "The two words sound formal and alike but mean opposite verdicts. Learn one and you know the other.",
        },
      ],
    },
  ],
};
