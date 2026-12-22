import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PGS_COURTS_NOTE: SubtopicNote = {
  subtopicName: "Courts and Lok Adalats",
  title: "Courts and Lok Adalats",
  oneLineDefinition:
    "The Supreme Court's jurisdiction Articles, the High Courts and the courts of a district, and free legal aid through the Legal Services Authorities Act, NALSA and the Lok Adalats.",
  whyItMatters:
    "Eleven questions in the bank, five of them EASY. Seven test the courts, mostly by Article number, and four test legal services and Lok Adalats, three of them on the Legal Services Authorities Act of 1987.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbpgsco-supreme",
      name: "Supreme Court Articles",
      intuition:
        "The Supreme Court's Articles answer one question each: how the court is set up, which cases start in it, which come to it on appeal, and what force its word has. Sort a power into one of those and the Article is close by.",
      definition:
        "The Articles:\n" +
        "- **Art 124**: the Supreme Court is established; judges retire at **65**. **Art 129**: it is a **court of record**.\n" +
        "- **Art 131**: **original jurisdiction**, cases that start in the Supreme Court: disputes between the **Centre and one or more States**, or **between States**.\n" +
        "- **Art 136**: **special leave to appeal** from any court. **Art 137**: it may **review** its own judgments and orders.\n" +
        "- **Art 141**: the law it declares binds **all courts** in India. **Art 143**: the President may ask its **advisory opinion**. **Art 145**: it makes its own rules of procedure.\n" +
        "- **Art 32** (in Part III): it issues writs to enforce Fundamental Rights. With **Art 13**, this is the base of its power of **judicial review**, striking down laws that violate those rights.",
      table: {
        columns: ["Article", "Power"],
        rows: [
          { cells: ["32", "Writs for Fundamental Rights; base of judicial review"], pyqExampleId: "ba8f2157-ccd4-4040-a1cf-dcb18796fe98" },
          { cells: ["124", "Establishment of the Supreme Court"] },
          { cells: ["131", "Original jurisdiction: Centre and States"], pyqExampleId: "7b6c4c01-272d-4912-8037-721a570fa63d" },
          { cells: ["136", "Special leave to appeal"] },
          { cells: ["137", "Review of its own judgments"], pyqExampleId: "b48462f2-98de-4b9e-aeed-67806de0048d" },
          { cells: ["141", "Its law binds all courts"] },
          { cells: ["143", "Advisory opinion to the President"] },
        ],
      },
      pyqExampleId: "b48462f2-98de-4b9e-aeed-67806de0048d",
      selfCheckExample: {
        prompt: "The Centre and a State go to law over their legal rights against each other. Under which Article does the case begin directly in the Supreme Court?",
        steps: [
          "A case that starts in the Supreme Court is under its original jurisdiction.",
          "Disputes between the Centre and States are Article 131.",
        ],
        answer: "Article 131.",
      },
      practiceSet: [
        { prompt: "Which Article lets the President ask the Supreme Court for its opinion on a question of law?", answer: "Article 143" },
        { prompt: "Which Article makes the law declared by the Supreme Court binding on all courts?", answer: "Article 141" },
        { prompt: "Under which Article can the Supreme Court grant special leave to appeal?", answer: "Article 136" },
        { prompt: "Which Article makes the Supreme Court a court of record?", answer: "Article 129" },
        { prompt: "At what age does a Supreme Court judge retire?", answer: "65 years" },
      ],
      traps: [
        {
          title: "136 is leave to appeal, 137 is review",
          body: "**Article 136** lets the Supreme Court hear an appeal from any court by special leave. **Article 137** lets it **review its own** judgment. They sit side by side, so read the stem twice.",
        },
        {
          title: "Original means the case starts there",
          body: "**Article 131** covers cases that **begin** in the Supreme Court (Centre against States, State against State). An appeal from a High Court is **appellate**, not original.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpgsco-high",
      name: "High Courts and district courts",
      intuition:
        "Below the Supreme Court each State has a High Court, and below that each district has its own ladder of courts. Most people meet only the district courts, which is why they carry most cases.",
      definition:
        "High Courts:\n" +
        "- **Art 214**: a High Court for each State. **Art 231**: Parliament may set up **one High Court for two or more States** (Punjab and Haryana share one at Chandigarh). Judges retire at **62**.\n" +
        "- **Art 226**: a High Court may issue writs to enforce Fundamental Rights **and for any other purpose**, so its writ power is wider than the Supreme Court's under Art 32.\n" +
        "- **Art 227**: **superintendence** over all courts and tribunals in its area.\n" +
        "- **Art 241**: Parliament may by law set up a High Court for a **Union Territory**.\n\n" +
        "Subordinate courts:\n" +
        "- **Art 233**: the **Governor** appoints district judges in consultation with the High Court.\n" +
        "- The **District Court**, under the District Judge, is the highest court of a district. Below it sit civil judges (munsif courts) and magistrates; family courts also work at this level.\n" +
        "- These courts hear most cases first, close to where people live, which keeps justice **accessible and prompt**. They do not make laws and they are not mainly appeal courts.",
      table: {
        columns: ["Article or court", "Subject"],
        rows: [
          { cells: ["214", "A High Court for each State"] },
          { cells: ["226", "High Court writs for any purpose"], pyqExampleId: "24efc7c1-500f-4fe4-b279-afce706fbaa6" },
          { cells: ["227", "Superintendence over lower courts"] },
          { cells: ["231", "Common High Court for two or more States"] },
          { cells: ["233", "Appointment of district judges"] },
          { cells: ["District Court", "The highest court of a district"], pyqExampleId: "ac61ac2f-6cba-430e-8def-9c4c85f94324" },
          { cells: ["241", "High Court for a Union Territory"], pyqExampleId: "e1adf0d4-af7b-40df-8933-e8cb2b4b5681" },
        ],
      },
      pyqExampleId: "24efc7c1-500f-4fe4-b279-afce706fbaa6",
      selfCheckExample: {
        prompt: "Who appoints a district judge, and whom must that authority consult first?",
        steps: [
          "Article 233 deals with district judges.",
          "The Governor appoints them in consultation with the High Court of the State.",
        ],
        answer: "The Governor, after consulting the High Court.",
      },
      practiceSet: [
        { prompt: "At what age does a High Court judge retire?", answer: "62 years" },
        { prompt: "Which Article lets Parliament set up one High Court for two or more States?", answer: "Article 231" },
        { prompt: "Which Article gives a High Court superintendence over the courts below it?", answer: "Article 227" },
        { prompt: "Who heads the District Court?", answer: "The District Judge" },
        { prompt: "Which Article lets Parliament set up a High Court for a Union Territory?", answer: "Article 241" },
      ],
      traps: [
        {
          title: "Article 226 is wider than Article 32",
          body: "The **Supreme Court** issues writs under **Article 32** for **Fundamental Rights only**. A **High Court** under **Article 226** can issue them for Fundamental Rights **and any other legal right**.",
        },
        {
          title: "62 for High Courts, 65 for the Supreme Court",
          body: "A **High Court** judge retires at **62**; a **Supreme Court** judge at **65**.",
        },
        {
          title: "Article 241 builds the court, Article 239 runs the territory",
          body: "**Article 239** is the President's administration of a Union Territory. A **High Court** for a Union Territory comes from **Article 241**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpgsco-legal",
      name: "Legal services and Lok Adalats",
      intuition:
        "Courts cost money and time, so the State promises free legal help and quick settlements. The promise is in the Constitution; the machinery that delivers it comes from one Act of Parliament.",
      definition:
        "The facts:\n" +
        "- **Art 39A** (added by the **42nd Amendment, 1976**): a Directive Principle asking the State to give **equal justice and free legal aid**.\n" +
        "- The **Legal Services Authorities Act** was **passed in 1987** but came **into force on 9 November 1995**; that day is now **National Legal Services Day**.\n" +
        "- Under the Act: **NALSA** at the national level (the **Chief Justice of India** is its Patron-in-Chief), a State Legal Services Authority in each State, and District Legal Services Authorities.\n" +
        "- The same Act gives **Lok Adalats statutory status**. A Lok Adalat award counts as a **decree of a civil court**, is **final**, and **no appeal** lies against it. No court fee is charged.\n" +
        "- The first **E-Lok Adalat** was held online by the **Chhattisgarh** State Legal Services Authority in **June 2020**, during the COVID-19 lockdown.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["Article 39A", "Free legal aid, added in 1976"] },
          { cells: ["Legal Services Authorities Act", "Passed 1987, in force 9 November 1995"], pyqExampleId: "0e4e706c-ee49-425d-82f9-63683891676f" },
          { cells: ["NALSA", "Set up under the 1987 Act; the Chief Justice of India is Patron-in-Chief"], pyqExampleId: "ca5aa199-fa94-4017-9867-c699a84894fc" },
          { cells: ["Lok Adalat", "Statutory status from the 1987 Act; award is final"], pyqExampleId: "8785a910-497b-4c77-8305-0ae19283f552" },
          { cells: ["First E-Lok Adalat", "Chhattisgarh, June 2020"], pyqExampleId: "b14b56f9-e914-4d3f-bc31-f3a6c3d56a8f" },
        ],
      },
      pyqExampleId: "8785a910-497b-4c77-8305-0ae19283f552",
      selfCheckExample: {
        prompt: "A dispute is settled in a Lok Adalat and one side later regrets it. Can that side appeal against the award in a civil court?",
        steps: [
          "A Lok Adalat award counts as a decree of a civil court.",
          "It is final and binding, and no appeal lies against it.",
        ],
        answer: "No. The award is final.",
      },
      practiceSet: [
        { prompt: "On which date is National Legal Services Day observed?", answer: "9 November" },
        { prompt: "Which Article of the Constitution asks the State to provide free legal aid?", answer: "Article 39A" },
        { prompt: "Who is the Patron-in-Chief of NALSA?", answer: "The Chief Justice of India" },
        { prompt: "Which State held India's first E-Lok Adalat?", answer: "Chhattisgarh" },
        { prompt: "Is a court fee charged for a case taken to a Lok Adalat?", answer: "No" },
      ],
      traps: [
        {
          title: "Passed in 1987, in force in 1995",
          body: "The **Legal Services Authorities Act** is of **1987**, but it took effect only on **9 November 1995**. A question on when it came into force wants **1995**.",
        },
        {
          title: "Lok Adalats are statutory",
          body: "**Article 39A** asks for free legal aid, but the Constitution does not create Lok Adalats. Their legal status comes from the **Legal Services Authorities Act, 1987**.",
        },
      ],
    },
  ],
};
