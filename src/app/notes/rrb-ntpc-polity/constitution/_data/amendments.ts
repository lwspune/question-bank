import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PCO_AMENDMENTS_NOTE: SubtopicNote = {
  subtopicName: "Constitutional Amendments",
  title: "Constitutional Amendments",
  oneLineDefinition:
    "How Article 368 changes the Constitution, and the amendments RRB names by number: the big changes of the 1970s, the reservation amendments, and the later ones on languages, co-operatives, territory and GST.",
  whyItMatters:
    "Twenty questions in the bank, the biggest page of the chapter. Nearly all of them give a number and ask what it did, or give a change and ask its number, so learn each amendment as a pair: number with effect.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbpcoam-procedure",
      name: "How Article 368 works",
      intuition:
        "An amendment is a Bill that needs more than a simple majority. The one question to ask is whether the change touches the federal balance: if it does, half the States must agree too.",
      definition:
        "**Article 368** (Part XX) sets the procedure:\n" +
        "1. The Bill can start **only in Parliament**, in **either House**, by a minister or a private member. A State legislature cannot start one.\n" +
        "2. Each House passes it by a **special majority**: a majority of its **total membership** and **two-thirds of the members present and voting**. There is **no joint sitting** if the Houses disagree.\n" +
        "3. If it changes a **federal provision**, **half the State legislatures** must also ratify it by a simple majority. Federal provisions include the election of the President, the Supreme Court and High Courts, the **Lists of the Seventh Schedule**, the **representation of States in Parliament** and Article 368 itself. Fundamental Rights and the Directive Principles are **not** on this list.\n" +
        "4. The **President must give assent**; the **24th Amendment, 1971** made this compulsory.\n\n" +
        "Limits: the **24th Amendment** confirmed that Parliament can amend **any part**, Fundamental Rights included. In **Kesavananda Bharati (1973)** the Supreme Court held that an amendment cannot destroy the **basic structure** of the Constitution.",
      authoredExample: {
        prompt: "A Bill to change the number of Rajya Sabha seats given to each State passes both Houses by a special majority. What must happen next, before it becomes law?",
        steps: [
          "Rajya Sabha seats for the States are in the Fourth Schedule: this is the representation of States in Parliament.",
          "That is a federal provision, so half the State legislatures must ratify the Bill.",
          "After ratification it goes to the President, who must give assent.",
        ],
        answer: "Ratification by half the State legislatures, then the President's assent.",
      },
      pyqExampleId: "606a9071-6198-4a55-9461-e6f8225c39f9",
      selfCheckExample: {
        prompt: "The Lok Sabha passes a Constitution Amendment Bill but the Rajya Sabha rejects it. Can the President call a joint sitting to pass it?",
        steps: [
          "A joint sitting is allowed for ordinary Bills.",
          "Article 368 needs each House to pass an amendment on its own, so there is no joint sitting for it.",
        ],
        answer: "No. The Bill fails unless each House passes it separately.",
      },
      practiceSet: [
        { prompt: "What majority does Article 368 need in each House of Parliament?", answer: "A majority of the total membership and two-thirds of the members present and voting" },
        { prompt: "Can a Constitution Amendment Bill be introduced in a State legislature?", answer: "No, only in either House of Parliament" },
        { prompt: "Which amendment made the President's assent to an amendment Bill compulsory?", answer: "The 24th Amendment, 1971" },
        { prompt: "In which 1973 case did the Supreme Court lay down the basic structure limit?", answer: "Kesavananda Bharati" },
        { prompt: "What share of the State legislatures must ratify an amendment to a federal provision?", answer: "Half of them" },
      ],
      traps: [
        {
          title: "Ratification only for federal provisions",
          body: "State ratification is needed only for the **federal** list (the President's election, the courts, the Lists, States in Parliament, Article 368). An amendment to the **Directive Principles** or the **Fundamental Rights** needs only Parliament and the President.",
        },
        {
          title: "Parliament can amend, not destroy",
          body: "The **24th Amendment** let Parliament amend **any part**, Fundamental Rights included. The limit came from the court: **Kesavananda Bharati** says the **basic structure** cannot be destroyed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpcoam-early",
      name: "Amendments of 1971 to 1985",
      intuition:
        "These amendments came in fifteen years and changed the Constitution most. The 42nd added and moved more than any other; the 44th undid some of it after the Emergency.",
      definition:
        "- **42nd (1976)**, often called the **mini-Constitution**: added **Socialist, Secular and Integrity** to the Preamble, the **Fundamental Duties** (Part IVA, **Article 51A**), Directive Principles such as **Articles 43A and 48A**, and moved **education and forests** to the Concurrent List.\n" +
        "- **44th (1978)**: took the **right to property** out of Part III and made it a **legal right** under **Article 300A** (Part XII); 'internal disturbance' became **armed rebellion**; National Emergency approval cut to **one month**.\n" +
        "- **52nd (1985)**: the **anti-defection law**, the **Tenth Schedule**. A member is disqualified for giving up his party or voting against its direction. An **independent** member is disqualified if he **joins a party** after the election, and a **nominated** member if he joins one after **six months**. The Speaker or Chairman decides.",
      table: {
        columns: ["Amendment", "Year", "What it did"],
        rows: [
          { cells: ["24th", "1971", "Parliament may amend any part, including Fundamental Rights"], pyqExampleId: "dce72a84-7491-44f9-88f4-f7f8ea0b2970" },
          { cells: ["31st", "1973", "Lok Sabha strength raised from 525 to 545"] },
          { cells: ["38th", "1975", "Declaration of emergency placed beyond the courts"] },
          { cells: ["42nd", "1976", "Socialist and Secular in the Preamble; Fundamental Duties"], pyqExampleId: "1235b782-ada8-47a8-abb2-4829c25000a5" },
          { cells: ["44th", "1978", "Property made a legal right under Article 300A"], pyqExampleId: "0b268a24-b99e-4a9b-9434-102f65a34722" },
          { cells: ["52nd", "1985", "Anti-defection law (Tenth Schedule)"], pyqExampleId: "b127c5ba-9850-4050-9126-fb5dc22703f6" },
        ],
      },
      pyqExampleId: "ab4d5130-9e3d-4058-aafd-716e58598b5d",
      selfCheckExample: {
        prompt: "A member nominated to the Rajya Sabha joins a political party eight months after taking his seat. Is he disqualified under the Tenth Schedule?",
        steps: [
          "A nominated member may join a party within six months of taking his seat.",
          "Joining after six months, here eight, disqualifies him.",
        ],
        answer: "Yes. A nominated member who joins a party after six months is disqualified.",
      },
      practiceSet: [
        { prompt: "Which amendment raised the strength of the Lok Sabha from 525 to 545?", answer: "The 31st Amendment (1973)" },
        { prompt: "Which Article now holds the right to property?", answer: "Article 300A, in Part XII" },
        { prompt: "Which amendment put the Tenth Schedule into the Constitution?", answer: "The 52nd Amendment (1985)" },
        { prompt: "Which amendment is often called the mini-Constitution?", answer: "The 42nd Amendment (1976)" },
        { prompt: "Which word did the 44th Amendment put in place of 'internal disturbance' as a ground for National Emergency?", answer: "Armed rebellion" },
      ],
      traps: [
        {
          title: "Property is still a right under Article 300A",
          body: "The **44th Amendment** did not abolish the right to property. It moved it out of the Fundamental Rights to **Article 300A** in **Part XII**, where it is a legal right.",
        },
        {
          title: "The 31st, not the 42nd, gave 545 seats",
          body: "The 42nd Amendment did many things, but raising the Lok Sabha to **545** was the **31st (1973)**. Read each option of a '42nd Amendment did which' question against the table.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpcoam-reservation",
      name: "Reservation and commission amendments",
      intuition:
        "Several amendments deal with reserved seats, reserved admissions and the national commissions for backward groups. They come in pairs that look alike, so tie each number to its Article.",
      definition:
        "- **65th (1990)**: the **National Commission for Scheduled Castes and Scheduled Tribes** got constitutional status (Article 338).\n" +
        "- **89th (2003)**: split it, creating a separate **National Commission for Scheduled Tribes** under **Article 338A**.\n" +
        "- **93rd (2005)**: **Article 15(5)**, special provisions for backward classes, SCs and STs in **admission to educational institutions**, private ones included. The **27% OBC** quota in central institutions rests on it.\n" +
        "- **95th (2009)**: extended the reservation of Lok Sabha and Assembly seats for SCs and STs (and the nomination of Anglo-Indians) by **ten years**, to **70 years** from 1950, that is till 2020.\n" +
        "- **102nd (2018)**: constitutional status for the **National Commission for Backward Classes** (Article 338B).\n" +
        "- **103rd (2019)**: up to **10%** reservation for the **Economically Weaker Sections**, through **Articles 15(6) and 16(6)**.\n" +
        "- **104th (2019)**: extended the SC and ST seats to **80 years** (till 2030) and ended the Anglo-Indian nominations.\n" +
        "- **106th (2023)**: **one-third** of the directly elected seats in the **Lok Sabha** (Article 330A), the State Assemblies (Article 332A) and the Delhi Assembly reserved for **women**.",
      table: {
        columns: ["Amendment", "Year", "What it did"],
        rows: [
          { cells: ["89th", "2003", "Separate National Commission for Scheduled Tribes (Article 338A)"], pyqExampleId: "cc2c3e4b-56cf-4dd4-9e2c-d62d8ff72c09" },
          { cells: ["93rd", "2005", "Article 15(5): reservation in admissions"], pyqExampleId: "dfb69524-2cd3-4eca-b4ef-dc4ea25dfd62" },
          { cells: ["95th", "2009", "SC and ST seats extended by ten years, to 2020"], pyqExampleId: "17200ee3-f837-4c36-8cbb-0f6441187a3c" },
          { cells: ["102nd", "2018", "National Commission for Backward Classes (Article 338B)"] },
          { cells: ["103rd", "2019", "EWS reservation, Articles 15(6) and 16(6)"] },
          { cells: ["106th", "2023", "One-third of seats for women"], pyqExampleId: "dfa2412c-4221-4eca-8498-b3100c43668b" },
        ],
      },
      pyqExampleId: "b593d997-33ff-4729-a802-ab940452f3ee",
      selfCheckExample: {
        prompt: "Which amendment gave constitutional status to the National Commission for Backward Classes, and under which Article?",
        steps: ["The backward classes commission came after the SC and ST commissions.", "It was the 102nd Amendment, 2018, under Article 338B."],
        answer: "The 102nd Amendment (2018), Article 338B.",
      },
      practiceSet: [
        { prompt: "What is the upper limit of reservation for the Economically Weaker Sections under the 103rd Amendment?", answer: "10%" },
        { prompt: "Which Article, added by the 106th Amendment, reserves seats for women in the Lok Sabha?", answer: "Article 330A" },
        { prompt: "Which amendment ended the nomination of Anglo-Indians to the Lok Sabha?", answer: "The 104th Amendment (2019)" },
        { prompt: "Which amendment first gave constitutional status to the National Commission for SCs and STs?", answer: "The 65th Amendment (1990)" },
        { prompt: "Till which year did the 104th Amendment extend the SC and ST seat reservation?", answer: "2030" },
      ],
      traps: [
        {
          title: "15(5) is the 93rd, 15(6) is the 103rd",
          body: "**Article 15(5)** (admissions for backward classes) came with the **93rd Amendment, 2005**. **Articles 15(6) and 16(6)** (EWS) came with the **103rd, 2019**. Articles 15(4) and 16(4) were older still.",
        },
        {
          title: "Each extension adds ten years",
          body: "Seat reservation for SCs and STs was first for ten years and is extended ten years at a time. The **95th** took it to **70 years** (2020) and the **104th** to **80 years** (2030).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpcoam-later",
      name: "Languages, co-operatives, territory and GST",
      intuition:
        "From 1991 on, many amendments did one specific job each. RRB names the job and asks the number, often offering the numbers just above and below, so keep the neighbours apart.",
      definition:
        "- **69th (1991)**: Delhi became the **National Capital Territory** with an assembly (Articles 239AA and 239AB).\n" +
        "- **71st (1992)**: **Konkani, Manipuri and Nepali** joined the Eighth Schedule. **92nd (2003)**: **Bodo, Dogri, Maithili and Santhali**, making 22. **96th (2011)**: **Oriya** renamed **Odia**.\n" +
        "- **97th (2011)**: constitutional status for **co-operative societies**: the right to form them in **Article 19(1)(c)**, a Directive Principle in **Article 43B** (voluntary formation, democratic control and **professional management**), and a new **Part IXB** (Articles 243ZH to 243ZT). **Article 243ZK** says the board's **elections** must be held before its term ends.\n" +
        "- **99th (2014)**: the **National Judicial Appointments Commission**, struck down by the Supreme Court in 2015.\n" +
        "- **100th (2015)**: the **Land Boundary Agreement with Bangladesh**, the exchange of enclaves.\n" +
        "- **101st (2016)**: **GST**.",
      table: {
        columns: ["Amendment", "Year", "What it did"],
        rows: [
          { cells: ["69th", "1991", "National Capital Territory of Delhi"], pyqExampleId: "86cf643f-1d10-4275-adfa-ac77978a9d32" },
          { cells: ["92nd", "2003", "Bodo, Dogri, Maithili, Santhali added"], pyqExampleId: "64d7c88c-4d0d-4151-9d94-3cb0ca94fb3a" },
          { cells: ["96th", "2011", "Oriya renamed Odia"], pyqExampleId: "f68b1f6c-3802-4e1d-896c-df6851978b53" },
          { cells: ["97th", "2011", "Co-operative societies: 19(1)(c), 43B, Part IXB"], pyqExampleId: "860e1c8d-3c7f-420f-84ce-7c66f4c9e513" },
          { cells: ["99th", "2014", "National Judicial Appointments Commission"] },
          { cells: ["100th", "2015", "Land Boundary Agreement with Bangladesh"] },
          { cells: ["101st", "2016", "Goods and Services Tax"], pyqExampleId: "67603903-b7bf-43b3-b996-8efc010cae20" },
        ],
      },
      pyqExampleId: "18111b0d-f264-446d-8697-4ce465501a6d",
      selfCheckExample: {
        prompt: "Which amendment created the National Judicial Appointments Commission, and what happened to it?",
        steps: ["The NJAC came with the 99th Amendment, 2014.", "The Supreme Court struck it down in 2015."],
        answer: "The 99th Amendment (2014); struck down by the Supreme Court in 2015.",
      },
      practiceSet: [
        { prompt: "Which Article, added by the 97th Amendment, makes forming co-operative societies a Fundamental Right?", answer: "Article 19(1)(c)" },
        { prompt: "Which Part of the Constitution deals with co-operative societies?", answer: "Part IXB" },
        { prompt: "Which amendment added Konkani, Manipuri and Nepali to the Eighth Schedule?", answer: "The 71st Amendment (1992)" },
        { prompt: "Which amendment introduced the Goods and Services Tax?", answer: "The 101st Amendment (2016)" },
        { prompt: "In which year did the 96th Amendment rename Oriya as Odia?", answer: "2011" },
      ],
      traps: [
        {
          title: "100th is the border, 101st is GST",
          body: "The **100th (2015)** carried out the **Land Boundary Agreement** with Bangladesh. The **101st (2016)** brought **GST**. The **99th** was the NJAC. The three sit next to each other in the options.",
        },
        {
          title: "Co-operatives are Article 43B, not 43A",
          body: "**Article 43B** (co-operative societies) came with the **97th Amendment, 2011**. **Article 43A** (workers in the management of industries) is from the **42nd Amendment, 1976**.",
        },
        {
          title: "Two amendments in 2011",
          body: "The **96th** and the **97th** were both passed in **2011**: the 96th renamed Oriya as **Odia**, the 97th dealt with **co-operatives**. The year alone does not tell them apart.",
        },
      ],
    },
  ],
};
