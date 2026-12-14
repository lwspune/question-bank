import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IC_AMENDMENTS_NOTE: SubtopicNote = {
  subtopicName: "Amendments, Schedules and Languages",
  title: "Amendments, Schedules and Languages",
  oneLineDefinition:
    "How Article 368 works and what changes by simple majority, the basic structure, other countries' procedures, the amendments MPSC names, three Schedules and the language articles 350 to 351.",
  whyItMatters:
    "Fourteen questions in the bank, the most on any page of this chapter: five on procedure, five on particular amendments, four on Schedules and languages.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsicam-procedure",
      name: "How the Constitution is amended",
      intuition: "Three routes: simple majority, special majority, special majority plus half the states.",
      definition:
        "- **Article 368**: a bill may start in either House, from a **minister or a private member**, with **no prior permission of the President**; there is **no time limit** for states to ratify.\n" +
        "- **Simple majority**, outside Article 368: **new states** (Article 4), the **President's emoluments**, **delimitation**, and the **Fifth and Sixth Schedules**. The **Directive Principles** need a special majority.\n" +
        "- **Basic structure** (Kesavananda Bharati, 1973): some features are so essential they cannot be amended away.\n" +
        "- Elsewhere: the **USA** needs **three-fourths** of the states; **Switzerland** a **referendum**; **Australia** an absolute majority in both Houses, then the people.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["The basic structure theory means", "Essential features cannot be abrogated"], pyqExampleId: "930d384c-2a9e-4538-bd46-60823b524a7d" },
          { cells: ["Not correct: minister or private member without permission; no time limit for states", "Neither"], pyqExampleId: "35fd2595-ec3a-43ef-9733-4cc9fd112411" },
          { cells: ["India permission; USA two-thirds; Switzerland referendum; Australia absolute majority", "Only Switzerland and Australia"], pyqExampleId: "a5975dda-acfc-433b-a03f-765429be04af" },
          { cells: ["By simple majority: new states, President's pay, Directive Principles, delimitation", "All but Directive Principles"], pyqExampleId: "8de06ae7-e8a2-4457-8928-c435ff7831e8" },
          { cells: ["Fifth Schedule may be altered by", "Parliament by ordinary law"], pyqExampleId: "533bd4fa-222e-413c-9498-87db5f82d681" },
        ],
      },
      pyqExampleId: "8de06ae7-e8a2-4457-8928-c435ff7831e8",
      selfCheckExample: {
        prompt: "Which case laid down the basic structure doctrine?",
        steps: ["A 13-judge bench decided it.", "It was decided in 1973."],
        answer: "Kesavananda Bharati.",
      },
      practiceSet: [{ prompt: "Does an amendment bill need the President's prior permission?", answer: "No" }],
      traps: [
        {
          title: "Three-fourths in the USA",
          body: "An American amendment needs ratification by **three-fourths** of the states, not two-thirds.",
        },
        {
          title: "Directive Principles are not simple",
          body: "Part IV can be changed only under Article 368 by a **special majority**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsicam-acts",
      name: "Amendments by number",
      intuition: "Learn each amendment (घटनादुरुस्ती) as a number and one change.",
      definition:
        "- **10th**: Dadra and Nagar Haveli. **12th**: Goa, Daman and Diu. **14th**: legislatures for Union Territories. **22nd**: Meghalaya.\n" +
        "- **52nd** (1985): **anti-defection** (Tenth Schedule).\n" +
        "- **97th** (2011): **co-operative societies**, a right under **Article 19(1)(c)**; India's first co-operative law came in **1904** under **Lord Curzon**.\n" +
        "- **105th** (2021): restored states' power to list backward classes, amending **three** articles (338B, 342A, 366).\n" +
        "- **108th Bill**: one-third of Lok Sabha and Assembly seats for women; the **Rajya Sabha passed it on 9 March 2010**, the Lok Sabha never voted, and it **lapsed** with the 15th Lok Sabha.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Amendment to curb political defections", "52nd"], pyqExampleId: "a95ced94-78e6-47f1-a76e-6b8814ddae4c" },
          { cells: ["108th Bill: women's seats; RS 9 March 2010; LS never voted; lapsed", "All four"], pyqExampleId: "54b5b6fa-9b0d-4709-a8a9-860eb87675cc" },
          { cells: ["Articles amended by the 105th Amendment", "Three"], pyqExampleId: "cda1a022-0cf6-4c54-b556-fe4815bae282" },
          { cells: ["Co-operatives: 97th in 2011; Article 19(1)(c); first law under Curzon", "All three"], pyqExampleId: "05def5c1-3b62-405c-acd2-3eba56946bcb" },
          { cells: ["10th Dadra; 11th Goa; 15th UT legislatures; 22nd Meghalaya", "First and last"], pyqExampleId: "a0add0d8-5657-4c21-844d-aff87191bde7" },
        ],
      },
      pyqExampleId: "a0add0d8-5657-4c21-844d-aff87191bde7",
      selfCheckExample: {
        prompt: "Which amendment brought Goa, Daman and Diu into India?",
        steps: ["Dadra and Nagar Haveli was the 10th.", "Goa came two amendments later."],
        answer: "The 12th.",
      },
      practiceSet: [{ prompt: "Which amendment made forming co-operative societies a Fundamental Right?", answer: "The 97th" }],
      traps: [
        {
          title: "12th, not 11th",
          body: "Goa, Daman and Diu came with the **12th**. The 11th changed the Vice-President's election.",
        },
        {
          title: "14th for UT legislatures",
          body: "Legislatures for Union Territories came with the **14th**, not the 15th.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsicam-schedules",
      name: "Schedules and languages",
      intuition: "Each Schedule (परिशिष्ट) holds one list; each language article one duty.",
      definition:
        "- **Second Schedule**: pay of the President, Governors, Speakers and Deputy Speakers, Chairmen and Deputy Chairmen, judges and the **CAG**; the **Attorney General** is not in it.\n" +
        "- **Third Schedule**: **oaths and affirmations**.\n" +
        "- **Article 350**: language of **grievance petitions**. **350A**: **mother tongue** at the primary stage. **350B**: a **special officer for linguistic minorities**. **351**: duty to **develop Hindi** as the expression of India's composite culture.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not among the Second Schedule officials", "Attorney General"], pyqExampleId: "f63fb196-9112-4a30-8c40-74f2c419236d" },
          { cells: ["Schedule with forms of oaths", "Third"], pyqExampleId: "004e7b25-4aad-49d3-868a-1fd1f5aa7bf6" },
          { cells: ["Article on the Union's duty to spread Hindi", "Article 351"], pyqExampleId: "15291c0b-160c-4b8c-ad87-70cd5c9e9ff4" },
          { cells: ["Grievances, mother tongue, linguistic minorities officer, Hindi", "350, 350A, 350B, 351"], pyqExampleId: "059c82ef-a043-4edf-a90a-c8bfcb12588c" },
        ],
      },
      pyqExampleId: "059c82ef-a043-4edf-a90a-c8bfcb12588c",
      selfCheckExample: {
        prompt: "Who fixes the Attorney General's pay?",
        steps: ["It is not in the Second Schedule.", "The officer serves at the pleasure of the one who appoints."],
        answer: "The President.",
      },
      practiceSet: [{ prompt: "Which article provides a special officer for linguistic minorities?", answer: "Article 350B" }],
      traps: [
        {
          title: "AG out, CAG in",
          body: "The **CAG**'s pay is in the Second Schedule; the **Attorney General**'s is fixed by the President.",
        },
        {
          title: "350 is grievances",
          body: "350 alone is the language of **petitions**; the letters A and B add education and the minorities officer.",
        },
      ],
    },
  ],
};
