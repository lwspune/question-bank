import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PCO_AMENDMENTS_NOTE: SubtopicNote = {
  subtopicName: "Constitutional Amendments",
  title: "Constitutional Amendments",
  oneLineDefinition:
    "The amendments RRB asks by number, from the 1st of 1951 to the 106th of 2023: what each changed and in which year, learned in order so neighbouring numbers do not mix.",
  whyItMatters:
    "Sixteen questions in the bank, twelve of them from the June shifts. Eight are MODERATE and one is HARD, the chapter's only HARD question, because the options are close numbers and only the exact pairing of number and change scores.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupcoam-early",
      name: "Amendments from 1951 to 1992",
      intuition:
        "An amendment question names a change and asks the number, or names a number and asks the change. Learn them as pairs in order of number, and keep the year beside each: the year is how you strike out options that cannot fit.",
      definition:
        "- **Anchor numbers**: 42nd (1976), 44th (1978), 52nd (1985), 73rd and 74th (1992). Most other numbers sit between these.\n" +
        "- **Speed move**: check the year of the change against the anchors. A change of 1992 cannot be the 52nd, and one of 1960 must be below the 42nd.\n" +
        "- The **7th Amendment (1956)** followed the States Reorganisation Act. It also changed Article 171: a State Legislative Council may have up to **one-third** of the Assembly's strength, where the original text said one-fourth.",
      table: {
        columns: ["Amendment", "Year", "What it did"],
        rows: [
          { cells: ["1st", "1951", "Added the Ninth Schedule"] },
          { cells: ["7th", "1956", "Reorganised the States; raised the Legislative Council limit in Article 171 from one-fourth to one-third"] },
          { cells: ["9th", "1960", "Transferred the Berubari Union territory to Pakistan"] },
          { cells: ["29th", "1972", "Put two Kerala land reform Acts in the Ninth Schedule"] },
          { cells: ["52nd", "1985", "The anti-defection law (Tenth Schedule)"] },
          { cells: ["61st", "1988", "Lowered the voting age from 21 to 18"] },
          { cells: ["71st", "1992", "Added Konkani, Manipuri and Nepali to the Eighth Schedule"] },
          { cells: ["73rd", "1992", "Panchayats: Part IX and the Eleventh Schedule"] },
          { cells: ["74th", "1992", "Municipalities: Part IX-A and the Twelfth Schedule"] },
        ],
      },
      pyqExampleId: "63f7c79d-87fe-4322-b22e-76344c85974f",
      selfCheckExample: {
        prompt: "Which Amendment lowered the voting age in India from 21 years to 18?",
        steps: [
          "The change came in 1988, between the 52nd (1985) and the 73rd (1992).",
          "It is the 61st Amendment.",
        ],
        answer: "The 61st Amendment (1988).",
      },
      practiceSet: [
        { prompt: "Which Amendment of 1992 created the Eleventh Schedule?", answer: "The 73rd Amendment" },
        { prompt: "Which Amendment transferred the Berubari Union territory to Pakistan?", answer: "The 9th Amendment (1960)" },
        { prompt: "Since the 7th Amendment, a State Legislative Council may have up to what share of the Assembly's strength?", answer: "One-third" },
        { prompt: "Which three languages did the 71st Amendment add to the Eighth Schedule?", answer: "Konkani, Manipuri and Nepali" },
      ],
      traps: [
        {
          title: "73rd is villages, 74th is towns",
          body: "The **73rd** (Panchayats, 29 subjects) and the **74th** (Municipalities, 18 subjects) both came in **1992**. Their numbers are one apart, so they are offered for each other.",
        },
        {
          title: "Article 171's fraction went up",
          body: "The **7th Amendment** raised the Legislative Council's limit from **one-fourth** to **one-third** of the Assembly. An option that turns one-third into one-fourth has it backwards.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcoam-recent",
      name: "Amendments from 2002 to 2021",
      intuition:
        "The amendments of this century come close together, often two or three numbers a year. Each one did a single clear thing, so learn the thing with the number.",
      definition:
        "- The **91st (2003)** cap on the Council of Ministers counts the **Prime Minister** too, and the same share applies to a State's Council of Ministers against its Assembly.\n" +
        "- The **88th (2003)** brought **service tax** through Article 268A. The **101st (2016)** brought **GST** and later removed Article 268A.\n" +
        "- The **104th (2019)** extended SC and ST seat reservation by ten years but did **not** extend the nomination of Anglo-Indian members, which ended in January 2020.",
      table: {
        columns: ["Amendment", "Year", "What it did"],
        rows: [
          { cells: ["86th", "2002", "Made education a Fundamental Right for children of 6 to 14 (Article 21A)"] },
          { cells: ["88th", "2003", "Service tax (Article 268A)"] },
          { cells: ["89th", "2003", "Split the joint commission into a National Commission for Scheduled Castes and one for Scheduled Tribes (Article 338A)"] },
          { cells: ["91st", "2003", "Capped the Council of Ministers at 15% of the Lok Sabha's strength"] },
          { cells: ["92nd", "2003", "Added Bodo, Dogri, Maithili and Santhali to the Eighth Schedule"] },
          { cells: ["97th", "2011", "Co-operative societies (Part IX-B)"] },
          { cells: ["99th", "2014", "National Judicial Appointments Commission; struck down in 2015"] },
          { cells: ["101st", "2016", "Goods and Services Tax (Article 246A)"] },
          { cells: ["102nd", "2018", "Constitutional status for the National Commission for Backward Classes"] },
          { cells: ["103rd", "2019", "Up to 10% reservation for Economically Weaker Sections"] },
          { cells: ["104th", "2019", "Extended SC and ST seat reservation; ended Anglo-Indian nomination"] },
          { cells: ["105th", "2021", "Restored the States' power to identify OBCs"] },
        ],
      },
      pyqExampleId: "7e3841ea-dc74-49f4-9f90-c3f74b5463d3",
      selfCheckExample: {
        prompt: "Which Amendment created the National Judicial Appointments Commission, and what happened to the Commission?",
        steps: [
          "The NJAC came with the 99th Amendment in 2014.",
          "The Supreme Court struck it down in 2015.",
        ],
        answer: "The 99th Amendment (2014); the Supreme Court struck it down in 2015.",
      },
      practiceSet: [
        { prompt: "Which Amendment gave constitutional status to the National Commission for Backward Classes?", answer: "The 102nd Amendment (2018)" },
        { prompt: "Which Article did the 101st Amendment add so that both the Union and the States can levy GST?", answer: "Article 246A" },
        { prompt: "Which Amendment set up a separate National Commission for Scheduled Tribes?", answer: "The 89th Amendment (2003)" },
        { prompt: "Which Amendment made education a Fundamental Right?", answer: "The 86th Amendment (2002)" },
      ],
      traps: [
        {
          title: "88th is service tax, 101st is GST",
          body: "The **88th (2003)** inserted Article 268A for **service tax**. **GST** came thirteen years later with the **101st (2016)**.",
        },
        {
          title: "102nd, 103rd and 104th are a run",
          body: "**102nd**: the Backward Classes commission. **103rd**: the EWS quota. **104th**: SC and ST seats extended and Anglo-Indian nomination ended. Neighbouring numbers are the usual wrong options.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcoam-women",
      name: "The 106th Amendment: Women's Reservation",
      intuition:
        "The newest amendment is asked from every side: its number, its new Articles, how long it lasts and when it starts. One table holds all of it.",
      definition:
        "- A Bill's number and the Act's number differ: it passed as the **128th Amendment Bill** and became the **106th Amendment Act**, because many Bills never become Acts.\n" +
        "- **One-third** of the seats reserved for Scheduled Castes and Scheduled Tribes also go to women of those groups.\n" +
        "- It does not start at once: it waits for the **next census** and the **delimitation** that follows it.",
      table: {
        columns: ["Fact", "Answer"],
        rows: [
          { cells: ["Amendment", "106th Amendment Act, 2023 (Nari Shakti Vandan Adhiniyam)"] },
          { cells: ["Bill number when passed", "Constitution (One Hundred and Twenty-Eighth Amendment) Bill, 2023"] },
          { cells: ["Seats reserved", "One-third for women in the Lok Sabha, the State Assemblies and the Delhi Assembly"] },
          { cells: ["New Articles", "330A (Lok Sabha), 332A (State Assemblies), 334A (when it starts)"] },
          { cells: ["Period", "15 years from its start, and Parliament may extend it"] },
          { cells: ["When it starts", "After the next census and the delimitation that follows"] },
        ],
      },
      pyqExampleId: "b82d26c8-cc25-4dbd-8437-d532256508e5",
      selfCheckExample: {
        prompt: "For how many years from its start does the women's reservation of the 106th Amendment last?",
        steps: [
          "The Act fixes a period of 15 years from its commencement.",
          "Parliament may extend it by law.",
        ],
        answer: "15 years, which Parliament may extend.",
      },
      practiceSet: [
        { prompt: "What share of the seats in the Lok Sabha does the 106th Amendment reserve for women?", answer: "One-third" },
        { prompt: "By what name is the 106th Amendment Act also known?", answer: "Nari Shakti Vandan Adhiniyam" },
        { prompt: "After which two events does the women's reservation of the 106th Amendment take effect?", answer: "The next census and the delimitation after it" },
      ],
      traps: [
        {
          title: "Bill 128, Act 106",
          body: "The women's reservation passed as the **128th Amendment Bill** and is the **106th Amendment Act**. A question about the Act wants **106**.",
        },
        {
          title: "Not 103rd, not 104th",
          body: "The **103rd** is the EWS quota and the **104th** ended Anglo-Indian nomination. Only the **106th** reserves seats for women.",
        },
      ],
    },
  ],
};
