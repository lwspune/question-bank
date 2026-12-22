import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PGS_COURTS_NOTE: SubtopicNote = {
  subtopicName: "Supreme Court and High Courts",
  title: "Supreme Court and High Courts",
  oneLineDefinition:
    "The Supreme Court's Articles from the acting Chief Justice to the binding force of its rulings, the High Court's writs and its control over the courts below it, and judicial review, judicial activism and Public Interest Litigation.",
  whyItMatters:
    "Thirteen questions in the bank, from 12 different shifts: seven EASY and six MODERATE. Four want an Article number, four are about the district and subordinate courts, and five are about judicial activism and PIL, where the case names and the decade are the marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupgsco-articles",
      name: "Supreme Court and High Court Articles",
      intuition:
        "The Supreme Court's Articles sit together in Part V, from 124 onward, and they follow the way a case travels: who heads the court, which cases start there, which come up on appeal, and how far its word reaches. The High Court's writ power is in Part VI.",
      definition:
        "The Articles RRB asks:\n" +
        "- **Art 124**: the Supreme Court is established. **Art 126**: the President appoints an **acting Chief Justice** when the office is vacant or the Chief Justice cannot act.\n" +
        "- **Art 131**: **original** jurisdiction (disputes between the Union and States). Appeals from High Courts: **Art 132** in constitutional cases, **Art 133** in **civil** cases, **Art 134** in **criminal** cases. **Art 136**: special leave to appeal.\n" +
        "- **Art 141**: the law the Supreme Court declares **binds all courts** in India.\n" +
        "- **Art 32**: the Supreme Court's writs, for Fundamental Rights only. **Art 226**: a **High Court's** writs, to **any person, authority or government** in its area, for Fundamental Rights **and any other purpose**.",
      table: {
        columns: ["Article", "Subject"],
        rows: [
          { cells: ["126", "Acting Chief Justice of India"], pyqExampleId: "44ae7d0c-6238-4157-ac36-cffe8fa2c24a" },
          { cells: ["131", "Original jurisdiction"] },
          { cells: ["132", "Appeals in constitutional cases"] },
          { cells: ["133", "Appeals from High Courts in civil matters"] },
          { cells: ["134", "Appeals in criminal matters"] },
          { cells: ["141", "Supreme Court's law binds all courts in India"], pyqExampleId: "08bc445c-dd19-4459-8d58-f28d83a0c905" },
          { cells: ["226", "High Court writs, for any purpose"], pyqExampleId: "77c224ba-1928-4c40-9aba-9dd24fecbc17" },
        ],
      },
      pyqExampleId: "8a28f2d0-d82a-4818-b4f1-c28334f08808",
      selfCheckExample: {
        prompt: "A tax law of the Centre is challenged by a State government, and the case goes straight to the Supreme Court without passing through any High Court. Under which jurisdiction, and which Article, is it heard?",
        steps: [
          "A case that starts in the Supreme Court is under its original jurisdiction.",
          "A dispute between the Union and a State is the classic original-jurisdiction case, in Article 131.",
        ],
        answer: "Original jurisdiction, Article 131.",
      },
      practiceSet: [
        { prompt: "Which Article establishes the Supreme Court of India?", answer: "Article 124" },
        { prompt: "Who appoints an acting Chief Justice of India?", answer: "The President" },
        { prompt: "Under which Article can a High Court issue writs for any purpose, not only for Fundamental Rights?", answer: "Article 226" },
        { prompt: "Which Article provides for special leave to appeal to the Supreme Court?", answer: "Article 136" },
      ],
      traps: [
        {
          title: "132, 133, 134: constitutional, civil, criminal",
          body: "The three appeal Articles run in that order. **Civil** appeals are **Article 133**; **criminal** appeals are **Article 134**. Original jurisdiction is **131**.",
        },
        {
          title: "A High Court's writ reaches further than the Supreme Court's",
          body: "**Article 32** writs are for Fundamental Rights only. **Article 226** lets a High Court issue writs for Fundamental Rights **and any other purpose**, to any person or government in its area.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupgsco-subordinate",
      name: "District and subordinate courts",
      intuition:
        "Below each High Court sit the district courts and the smaller courts under them. The Constitution gives the High Court the day-to-day charge of these judges, so that ministers cannot move a judge who rules against them.",
      definition:
        "The rules:\n" +
        "- **Art 233**: **district judges** are appointed by the **Governor** in consultation with the High Court.\n" +
        "- **Art 235**: **control** over district and subordinate courts, including the **posting, promotion and leave** of their judges, **vests in the High Court**.\n" +
        "- In each district, the **District Judge** hears civil cases and the same officer sitting as **Sessions Judge** hears criminal cases.\n" +
        "- The **Sessions Court** is the highest criminal court in a district. It can pass **any sentence the law allows, including death**, but a death sentence needs the **High Court's confirmation**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Appointment of district judges", "Governor, consulting the High Court (Art 233)"] },
          { cells: ["Control over subordinate courts", "The High Court (Art 235)"], pyqExampleId: "78b33840-440e-4e2f-b6eb-3c72b461ed4d" },
          { cells: ["Highest criminal court in a district", "Sessions Court"], pyqExampleId: "a32c9b85-63ee-42de-9df4-66ff0e126c06" },
          { cells: ["Death sentence by a Sessions Court", "Needs High Court confirmation"] },
        ],
      },
      pyqExampleId: "4c5b58dc-7e49-4b46-85af-c4d5b376287e",
      selfCheckExample: {
        prompt: "A Sessions Court in Nagpur sentences a convict to death. Can the sentence be carried out on the court's order alone?",
        steps: [
          "The Sessions Court is the highest criminal court in the district and may pass a death sentence.",
          "A death sentence from a Sessions Court must first be confirmed by the High Court, here the Bombay High Court.",
        ],
        answer: "No. The High Court must confirm it first.",
      },
      practiceSet: [
        { prompt: "Who appoints district judges in a State?", answer: "The Governor, in consultation with the High Court" },
        { prompt: "Which Article gives the High Court control over the courts below it?", answer: "Article 235" },
        { prompt: "Which court in a district can pass a death sentence?", answer: "The Sessions Court" },
        { prompt: "Which judge hears criminal cases in a district when sitting as Sessions Judge?", answer: "The District Judge" },
      ],
      traps: [
        {
          title: "Control is with the High Court, not the Law Ministry",
          body: "Posting, promotion and leave of subordinate judges are under the **High Court** (Article 235). The Law Ministry, the President and Parliament have no part in it.",
        },
        {
          title: "Article 235, not 225 or 245",
          body: "**Article 235** is control over subordinate courts. **Article 225** is the jurisdiction of existing High Courts and **Article 245** is the reach of laws made by legislatures.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupgsco-activism",
      name: "Judicial review, activism and PIL",
      intuition:
        "Judicial review is a power the courts have; judicial activism is a way of using it boldly. Public Interest Litigation is the clearest example of that boldness: the court let any honest citizen speak for people who could not reach it themselves.",
      definition:
        "The terms:\n" +
        "- **Judicial review**: the power to strike down laws and executive acts that break the Constitution. It is what makes the judiciary the **guardian of the Constitution**.\n" +
        "- **Judicial activism**: the court reading the Constitution creatively and widening its own review. In India it began in the **mid-1970s**, led by Justices **V.R. Krishna Iyer** and **P.N. Bhagwati**.\n" +
        "- **Public Interest Litigation (PIL)**: the leading example of judicial activism. **S.P. Gupta vs Union of India (1981)** relaxed the rule of **locus standi** (that only the person harmed may sue) and laid PIL's foundation. PIL grew fast in the **1980s**.\n" +
        "- **Judicial restraint** is the opposite habit: leaving policy to the legislature. **Judicial overreach** is a criticism of activism gone too far, not a power.",
      table: {
        columns: ["Term", "What it means", "Remember"],
        rows: [
          { cells: ["Judicial review", "Striking down unconstitutional laws", "Makes courts guardians of the Constitution"], pyqExampleId: "37d39044-ed43-4999-ba54-bb6b4f4dd889" },
          { cells: ["Judicial activism", "Bold, creative use of review", "Began in the mid-1970s"], pyqExampleId: "bf8a6a92-f82c-4a02-b1bc-4f95a3a75909" },
          { cells: ["Public Interest Litigation", "Any public-spirited person may sue for others", "S.P. Gupta case, 1981"], pyqExampleId: "7f7be41a-ee7a-40be-9b59-bc0b1934fe34" },
          { cells: ["Judicial restraint", "Courts leave policy to the legislature", "The opposite of activism"] },
        ],
      },
      pyqExampleId: "04baa3bb-70dc-4e6d-9ff4-6bd86f0287fb",
      selfCheckExample: {
        prompt: "A journalist with no case of her own writes to the Supreme Court about bonded labourers in a quarry, and the court treats the letter as a petition. Which rule has the court relaxed, and what is this kind of case called?",
        steps: [
          "Normally only the person harmed may approach the court. That is the rule of locus standi.",
          "Letting a public-spirited person sue for others relaxes locus standi.",
          "Such a case is Public Interest Litigation, a form of judicial activism.",
        ],
        answer: "The rule of locus standi; it is Public Interest Litigation.",
      },
      practiceSet: [
        { prompt: "Which power of the courts makes the judiciary the guardian of the Constitution?", answer: "Judicial review" },
        { prompt: "In which period did judicial activism begin in India?", answer: "The mid-1970s" },
        { prompt: "What does the rule of locus standi say?", answer: "Only the person who has been harmed may approach the court" },
        { prompt: "Name the two judges who led judicial activism in India from the 1970s.", answer: "V.R. Krishna Iyer and P.N. Bhagwati" },
        { prompt: "What is the opposite of judicial activism called?", answer: "Judicial restraint" },
      ],
      traps: [
        {
          title: "PIL shows activism, not review",
          body: "PIL is the standard example of **judicial activism**. Judicial review is the power behind it, but a question on PIL wants **activism**.",
        },
        {
          title: "Activism started in the 1970s; PIL boomed in the 1980s",
          body: "Asked when judicial activism **began**, answer the **mid-1970s**. The 1980s is when PIL spread widely.",
        },
        {
          title: "Golaknath and Minerva Mills are not PIL cases",
          body: "**Golaknath (1967)** and **Minerva Mills (1980)** are about Parliament's power to amend the Constitution. **Maneka Gandhi (1978)** widened Article 21. The PIL foundation case is **S.P. Gupta (1981)**.",
        },
      ],
    },
  ],
};
