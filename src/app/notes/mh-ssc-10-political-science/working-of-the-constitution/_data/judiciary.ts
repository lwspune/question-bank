import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_WC_JUDICIARY_NOTE: SubtopicNote = {
  subtopicName: "Role of Judiciary",
  title: "Role of Judiciary: Basic Structure and Significant Judicial Decisions",
  oneLineDefinition:
    "The judiciary strengthened democracy by guarding the basic structure of a living Constitution and by decisions that made fundamental rights more meaningful.",
  whyItMatters:
    "Six questions, four of them from board papers: the Constitution as a living document (2024), who may amend it without altering its basic structure (2026), and the court's decisions on the honour and dignity of women and on political maturity (2022). Learn the basic structure list and the five subjects of judgements.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspwc-basic-structure",
      name: "Living document and basic structure",
      intuition:
        "A Constitution that could never change would grow old, and one that could change in any way could be destroyed. The judiciary settled the middle path: Parliament may amend it, but not its basic structure.",
      definition:
        "The judiciary has played an important role in **strengthening democracy** and in moving towards **social justice and equality**. While interpreting the Constitution it has always considered the **fundamental objectives of the Constitution** and the **intentions of the Constitution makers**.\n\n" +
        "**The basic framework of the Constitution:**\n" +
        "- The Constitution is **dynamic**. It is a **living document**.\n" +
        "- It has to **change according to changing conditions**, and the **Parliament** has the power to make those changes.\n" +
        "- The judiciary has **accepted** this power of the Parliament but has also **specified limitations** on it.\n" +
        "- The judiciary's stand: while amending the Constitution, the Parliament **cannot alter the basic structure** of the Constitution.\n\n" +
        "**The basic structure generally includes:**\n" +
        "- Republican and democratic form of government\n" +
        "- Federal structure of the Constitution\n" +
        "- Promotion of unity and integrity of the nation\n" +
        "- Sovereignty of the nation\n" +
        "- Secularism and supremacy of the Constitution",
      table: {
        columns: ["Question", "Answer from the book"],
        rows: [
          { cells: ["Why a living document", "It is dynamic and changes according to changing conditions"], pyqExampleId: "f38aec0b-1d61-4ce5-9258-7627faabcb7d", noteAmber: "Board 2024 asked this as a true or false item (True)." },
          { cells: ["Who may amend it", "The Parliament"], pyqExampleId: "42bf7972-592a-4751-9785-0624eb7247f1", noteAmber: "Board 2026 asked this as a fill in the blank." },
          { cells: ["Limit on amending", "The basic structure cannot be altered"] },
          { cells: ["Who set the limit", "The judiciary"] },
        ],
      },
      pyqExampleId: "f38aec0b-1d61-4ce5-9258-7627faabcb7d",
      selfCheckExample: {
        prompt: "Name any three provisions that the basic structure of the Constitution generally includes.",
        steps: [
          "The book lists five items under the basic structure.",
          "Any three of them answer the question.",
        ],
        answer: "Any three of: republican and democratic form of government; federal structure; promotion of unity and integrity of the nation; sovereignty of the nation; secularism and supremacy of the Constitution.",
      },
      practiceSet: [
        { prompt: "What has the judiciary always considered while interpreting the Constitution?", answer: "The fundamental objectives of the Constitution and the intentions of its makers" },
        { prompt: "What did the judiciary do about Parliament's power to amend the Constitution?", answer: "It accepted the power but specified limitations on it" },
        { prompt: "Which one word does the book use for the nature of the Constitution, meaning it can change with conditions?", answer: "Dynamic" },
      ],
      traps: [
        {
          title: "Parliament amends, the judiciary limits",
          body: "The power to amend lies with the **Parliament**, not with citizens, the President or the judiciary. The judiciary only laid down the **limit**: no change to the basic structure.",
        },
        {
          title: "Living document needs both halves",
          body: "For the true or false item, write that the Constitution **changes with conditions** through Parliament, and that its **basic structure stays protected**. Only one half is a thin reason.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspwc-judicial-decisions",
      name: "Significant judicial decisions",
      intuition:
        "A right written in the Constitution matters only if it is enforced. Court judgements turned fundamental rights into real protection for children, women, tribal people and every individual.",
      definition:
        "The protection given to citizens by **fundamental rights** has been made **more meaningful** through various decisions of the judiciary.\n\n" +
        "**Important subjects of the court's judgements:**\n" +
        "- Rights of **children**\n" +
        "- Protection of **human rights**\n" +
        "- Protection of the **honour and dignity of women**\n" +
        "- **Individual freedom**\n" +
        "- **Tribal empowerment**\n\n" +
        "These efforts have made the **political process in India more mature**.",
      table: {
        columns: ["Subject of judgements", "Whom it protects"],
        rows: [
          { cells: ["Rights of children", "Children"] },
          { cells: ["Protection of human rights", "Every person"] },
          { cells: ["Honour and dignity of women", "Women"], pyqExampleId: "8f39535b-ea5c-4ed6-86c7-7bc99a1531b4", noteAmber: "Board 2022 asked which decisions protected the honour and dignity of women." },
          { cells: ["Individual freedom", "Every individual"] },
          { cells: ["Tribal empowerment", "Tribal people"] },
        ],
      },
      pyqExampleId: "ede10ba1-f736-4533-b050-881381a89fe3",
      selfCheckExample: {
        prompt: "How have decisions of the judiciary affected the fundamental rights of citizens, according to the book?",
        steps: [
          "Fundamental rights in the Constitution protect citizens.",
          "Court decisions on subjects such as children's rights and individual freedom have made that protection more meaningful.",
        ],
        answer: "They have made the protection given by fundamental rights more meaningful, and so made the political process more mature.",
      },
      practiceSet: [
        { prompt: "Name any three subjects on which the court has given important judgements.", answer: "Any three: rights of children, protection of human rights, honour and dignity of women, individual freedom, tribal empowerment" },
        { prompt: "What have judicial decisions made the political process in India, according to the book?", answer: "More mature" },
        { prompt: "Which group's empowerment is one of the subjects of the court's judgements?", answer: "Tribal people (tribal empowerment)" },
      ],
      traps: [
        {
          title: "Tie the decisions to maturity",
          body: "For \"judgements of the court have made the political process more mature\", write **True**, name the subjects of judgements, and end with the book's link: they made **fundamental rights more meaningful**.",
        },
      ],
    },
  ],
};
