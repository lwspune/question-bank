import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_PCO_AMENDMENTS_NOTE: SubtopicNote = {
  subtopicName: "Amendments and Union Powers",
  title: "Amendments and Union Powers",
  oneLineDefinition:
    "The three kinds of majority under Article 368, the amendments SSC asks by number, and the Articles that let the Union make laws or act in a State's field.",
  whyItMatters:
    "Seven questions in the bank: two from the 2024 shifts and five from the 2025 shifts, four of them MODERATE. Four ask what one amendment did, one asks the majority Article 368 needs, and two ask which Article lets the Union step into State matters. The decoys are neighbouring numbers, so learn each number with its one change.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslpcoam-procedure",
      name: "How the Constitution is amended",
      intuition:
        "Article 368 has three levels of difficulty. Ask what the change touches: an ordinary matter, most of the Constitution, or the balance between the Union and the States. That tells you the majority.",
      definition:
        "**Article 368** (Part XX) gives Parliament the power to amend the Constitution. There are three kinds of majority:\n" +
        "- **Simple majority**, outside Article 368: admitting or forming States (Articles 2 to 4), creating or abolishing a State Legislative Council (Article 169). These do not count as amendments under Article 368.\n" +
        "- **Special majority**: in **each House**, a majority of the **total membership** and also **two-thirds of the members present and voting**. Most of the Constitution, the Fundamental Rights and Directive Principles included, is changed this way.\n" +
        "- **Special majority plus the States**: federal provisions, such as the election of the President, the Seventh Schedule's Lists, the States' seats in Parliament, the Supreme Court and High Courts, and Article 368 itself. After Parliament, at least **half the State legislatures** must ratify by simple majority.\n\n" +
        "Other rules:\n" +
        "- The bill can start in **either House**, moved by a minister or a private member, without the President's prior permission.\n" +
        "- There is **no joint sitting** if the two Houses disagree.\n" +
        "- Since the **24th Amendment, 1971**, the President **must** give assent.",
      table: {
        columns: ["Kind of change", "Majority needed", "Example"],
        rows: [
          { cells: ["Ordinary matters", "Simple majority of members present and voting", "Forming a new State (Article 4)"] },
          { cells: ["Most provisions", "Majority of total membership and two-thirds present and voting, in each House", "Fundamental Rights"], pyqExampleId: "0ae3c361-37a6-49e3-bdb1-afe260ab737f" },
          { cells: ["Federal provisions", "Special majority, then half the State legislatures", "Election of the President"] },
        ],
      },
      pyqExampleId: "0ae3c361-37a6-49e3-bdb1-afe260ab737f",
      selfCheckExample: {
        prompt: "A bill that changes how the President of India is elected has passed both Houses of Parliament by special majority. What must still happen before it takes effect?",
        steps: [
          "The election of the President is a federal provision, so Parliament's special majority is not enough.",
          "At least half the State legislatures must ratify the bill by simple majority.",
          "The President must then give assent, which since 1971 cannot be refused.",
        ],
        answer: "Ratification by at least half the State legislatures, then the President's assent.",
      },
      practiceSet: [
        { prompt: "Which Article of the Constitution gives Parliament the power to amend the Constitution?", answer: "Article 368" },
        { prompt: "Which amendment made it compulsory for the President to give assent to a Constitution amendment bill?", answer: "The 24th Amendment, 1971" },
        { prompt: "Can a joint sitting of Parliament be held when the two Houses disagree on a Constitution amendment bill?", answer: "No" },
        { prompt: "After special majority in Parliament, what extra step does a change to the Seventh Schedule need?", answer: "Ratification by at least half the State legislatures" },
        { prompt: "What kind of majority does Parliament need to form a new State under Article 4?", answer: "A simple majority" },
      ],
      traps: [
        {
          title: "Two-thirds of those present and voting",
          body: "The **two-thirds** is of the members **present and voting**. The other half of the test is a majority of the **total membership** of the House. Both must be met in each House.",
        },
        {
          title: "No joint sitting for an amendment",
          body: "A **joint sitting** (Article 108) settles a deadlock on an **ordinary bill** only. An amendment bill that one House rejects simply fails.",
        },
        {
          title: "Forming a State is not a 368 amendment",
          body: "A law under **Articles 2 to 4** changes the First and Fourth Schedules by **simple majority**, and Article 4 says it is not an amendment under Article 368.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpcoam-landmarks",
      name: "Amendments asked by number",
      intuition:
        "SSC names an amendment and asks what it did, or the other way round, and fills the options with nearby numbers (84th, 85th, 86th, 87th). Tie each number to one headline change and the neighbours drop out.",
      definition:
        "The amendments SSC asks about, in order:\n" +
        "- **1st (1951)**: added the Ninth Schedule. **7th (1956)**: reorganised the States on linguistic lines.\n" +
        "- **35th (1974)**: made **Sikkim** an associate State. **36th (1975)**: made Sikkim a **full State** (Article 371F).\n" +
        "- **42nd (1976)**, the mini-constitution: on the **Swaran Singh Committee's** advice it added the **Fundamental Duties** (Part IVA, Article 51A, ten duties), and put Socialist, Secular and Integrity in the Preamble.\n" +
        "- **44th (1978)**: took the **right to property** out of the Fundamental Rights (it is now Article 300A).\n" +
        "- **52nd (1985)**: the **anti-defection** law, Tenth Schedule. **61st (1988)**: voting age lowered from **21 to 18**.\n" +
        "- **73rd and 74th (1992)**: panchayats and municipalities. **84th (2001)**: froze each State's number of Lok Sabha and Assembly seats until after 2026.\n" +
        "- **86th (2002)**: **Article 21A**, free and compulsory education for children aged **6 to 14**; a new Article 45; the duty in Article 51A(k).\n" +
        "- **89th (2003)**: split the National Commission for SCs and STs into two. **91st (2003)**: ministers capped at **15%** of the Lok Sabha or Assembly, Prime Minister or Chief Minister included; at least 12 in a State; defectors barred from being ministers.\n" +
        "- **101st (2016)**: **GST**. **103rd (2019)**: 10% reservation for economically weaker sections. **106th (2023)**: one-third of Lok Sabha and Assembly seats reserved for **women**.",
      table: {
        columns: ["Amendment", "Year", "What it did"],
        rows: [
          { cells: ["36th", "1975", "Sikkim became a full State"], pyqExampleId: "da51b389-5796-4b13-a19c-c4a03a1be251" },
          { cells: ["42nd", "1976", "Fundamental Duties added"], pyqExampleId: "60044c34-5e2b-46a9-abd0-2dbe646d62d2" },
          { cells: ["44th", "1978", "Right to property removed from Part III"] },
          { cells: ["52nd", "1985", "Anti-defection law, Tenth Schedule"] },
          { cells: ["61st", "1988", "Voting age lowered to 18"] },
          { cells: ["86th", "2002", "Article 21A, right to education"], pyqExampleId: "49729802-8d15-461f-b557-9146ad5cb1f6" },
          { cells: ["91st", "2003", "Size of the Council of Ministers capped"], pyqExampleId: "7e0b42af-a006-461f-b4f2-f3f0bf53e753" },
          { cells: ["101st", "2016", "Goods and Services Tax"] },
          { cells: ["106th", "2023", "One-third seats for women"] },
        ],
      },
      pyqExampleId: "da51b389-5796-4b13-a19c-c4a03a1be251",
      selfCheckExample: {
        prompt: "Which amendment lowered the voting age in India, and from what age to what age?",
        steps: [
          "The 61st Amendment Act of 1988 changed Article 326.",
          "It lowered the voting age from 21 years to 18 years.",
        ],
        answer: "The 61st Amendment, 1988: from 21 to 18.",
      },
      practiceSet: [
        { prompt: "Which amendment added the anti-defection law and the Tenth Schedule?", answer: "The 52nd Amendment, 1985" },
        { prompt: "Which amendment removed the right to property from the Fundamental Rights?", answer: "The 44th Amendment, 1978" },
        { prompt: "Which amendment brought in the Goods and Services Tax?", answer: "The 101st Amendment, 2016" },
        { prompt: "Which amendment split the National Commission for Scheduled Castes and Scheduled Tribes into two?", answer: "The 89th Amendment, 2003" },
        { prompt: "Which amendment reserved one-third of the seats in the Lok Sabha and State Assemblies for women?", answer: "The 106th Amendment, 2023" },
      ],
      traps: [
        {
          title: "86th, not 84th or 85th, for Article 21A",
          body: "The right to education, **Article 21A**, came from the **86th Amendment, 2002**. The **84th** froze seat numbers; SSC offers the neighbours of 86 as decoys.",
        },
        {
          title: "The 15% cap counts the head of government",
          body: "The **91st Amendment** caps ministers at **15%** of the Lok Sabha's or Assembly's strength, and the Prime Minister or Chief Minister is counted inside that 15%.",
        },
        {
          title: "35th made Sikkim associate, 36th made it a State",
          body: "The **35th Amendment (1974)** gave Sikkim the status of an associate State. Only the **36th (1975)** made it a full State.",
        },
        {
          title: "The 42nd added Duties, not Rights",
          body: "The **Fundamental Rights** were in the Constitution from the start. The **42nd Amendment** added the **Fundamental Duties**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpcoam-union",
      name: "When the Union steps into State matters",
      intuition:
        "Normally Parliament keeps to the Union List and the States to the State List. A handful of Articles let the Union cross that line, and SSC asks which Article it is and who must agree.",
      definition:
        "The Articles to know:\n" +
        "- **Article 246** sets out the three Lists of the **Seventh Schedule**. **Article 248**: **residuary powers** belong to Parliament.\n" +
        "- **Article 249**: if the **Rajya Sabha** resolves, by **two-thirds of the members present and voting**, that it is in the **national interest**, Parliament may make laws on a State List subject. The resolution lasts **one year** and can be renewed; a law made under it lapses six months after the resolution ends.\n" +
        "- **Article 250**: Parliament may make laws on State subjects while a **national emergency** is in force.\n" +
        "- **Article 252**: if **two or more States** ask by resolution, Parliament may make a law for them; another State may adopt it later.\n" +
        "- **Article 253**: Parliament may make any law needed to carry out an **international treaty**.\n" +
        "- **Article 355**: the **duty of the Union** to protect every State against **external aggression and internal disturbance**, and to see that its government runs by the Constitution.\n" +
        "- **Article 352**: national emergency. **Article 356**: **President's Rule** in a State. **Article 360**: financial emergency.",
      table: {
        columns: ["Article", "What it allows"],
        rows: [
          { cells: ["248", "Residuary powers with Parliament"] },
          { cells: ["249", "Rajya Sabha resolution lets Parliament make a State law"], pyqExampleId: "be6f9090-8f78-45a2-8641-03c4bc4de2d1" },
          { cells: ["250", "State laws during a national emergency"] },
          { cells: ["252", "Laws for States that ask for them"] },
          { cells: ["253", "Laws to carry out a treaty"] },
          { cells: ["352", "National emergency"] },
          { cells: ["355", "Union's duty to protect the States"], pyqExampleId: "84cbd858-15cb-4363-a88b-02fc36bc1c86" },
          { cells: ["356", "President's Rule in a State"] },
          { cells: ["360", "Financial emergency"] },
        ],
      },
      pyqExampleId: "be6f9090-8f78-45a2-8641-03c4bc4de2d1",
      selfCheckExample: {
        prompt: "The legislatures of Tamil Nadu and Kerala pass resolutions asking Parliament to make one law on a State List subject for them. Which Article allows this, and which States does the law cover?",
        steps: [
          "When two or more States ask by resolution, Article 252 lets Parliament legislate for them.",
          "The law covers only the States that passed the resolutions; another State may adopt it later by its own resolution.",
        ],
        answer: "Article 252; it covers Tamil Nadu and Kerala, and any State that adopts it later.",
      },
      practiceSet: [
        { prompt: "Under which Article must the Union protect each State from internal disturbance?", answer: "Article 355" },
        { prompt: "Which Article lets Parliament make any law needed to carry out an international agreement?", answer: "Article 253" },
        { prompt: "With whom do the residuary powers of making laws lie in India?", answer: "Parliament (Article 248)" },
        { prompt: "Which Article of the Constitution deals with President's Rule in a State?", answer: "Article 356" },
        { prompt: "Which Article lets Parliament make laws on State subjects while a national emergency is in force?", answer: "Article 250" },
      ],
      traps: [
        {
          title: "Only the Rajya Sabha passes the Article 249 resolution",
          body: "The resolution comes from the **Rajya Sabha**, by **two-thirds** present and voting. A Lok Sabha resolution, a simple majority or a President's ordinance does not give Parliament this power.",
        },
        {
          title: "Article 355 is the duty, 356 is the remedy",
          body: "**Article 355** states the Union's **duty** to protect the States. **Article 356** is the step taken when a State's government cannot run by the Constitution: **President's Rule**.",
        },
        {
          title: "An Article 249 resolution lasts one year",
          body: "The resolution is valid for **one year** and can be renewed any number of times. The **six months** is how long the law survives after the resolution ends.",
        },
      ],
    },
  ],
};
