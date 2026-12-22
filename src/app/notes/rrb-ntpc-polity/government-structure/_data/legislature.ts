import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PGS_LEGISLATURE_NOTE: SubtopicNote = {
  subtopicName: "Parliament and State Legislatures",
  title: "Parliament and State Legislatures",
  oneLineDefinition:
    "Where each part of government sits in the Article numbers, who may sit in the Lok Sabha, the Rajya Sabha and the two State Houses, and the Articles on sessions, presiding officers, joint sittings and privileges.",
  whyItMatters:
    "Eight questions in the bank, four of them EASY. Most name an Article or ask for one: a minimum age, a number of members, the Article for a joint sitting or for the Chairman of a Legislative Council. Know which block of Articles a topic lives in and most wrong options fall away at a glance.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbpgspa-blocks",
      name: "Placing an Article in its block",
      intuition:
        "The Constitution files each organ of government in one run of Article numbers. The Union comes first, then the States, so a State topic always carries a bigger number than the matching Union topic. Once you know the runs, an Article question becomes a sorting job.",
      definition:
        "The runs RRB asks about most:\n" +
        "- **52 to 78**: the Union executive (President, Vice-President, Prime Minister, Attorney General).\n" +
        "- **79 to 122**: Parliament.\n" +
        "- **124 to 147**: the Supreme Court. **148 to 151**: the CAG.\n" +
        "- **153 to 167**: the State executive (Governor, Chief Minister, Advocate-General).\n" +
        "- **168 to 212**: the State legislature. **213**: the Governor's ordinances.\n" +
        "- **214 to 231**: the High Courts. **233 to 237**: the subordinate courts. **239 to 241**: Union Territories.\n" +
        "- **315 to 323**: the Public Service Commissions. **324 to 329**: elections.\n\n" +
        "The method for an Article question:\n" +
        "1. Name the organ the question is about (Union or State; executive, legislature or court).\n" +
        "2. Strike out every option outside that organ's run.\n" +
        "3. Choose among what is left by the order inside the run (who the office is, then how it is filled, then its powers).",
      authoredExample: {
        prompt: "Which Article provides for the Speaker and Deputy Speaker of a State Legislative Assembly? Options: Article 93, Article 178, Article 214, Article 324.",
        steps: [
          "The topic is the State legislature, whose run is 168 to 212.",
          "Article 93 is in Parliament's run (79 to 122), Article 214 opens the High Courts and Article 324 is the Election Commission.",
          "Only Article 178 lies in the State legislature's run.",
        ],
        answer: "Article 178.",
      },
      selfCheckExample: {
        prompt: "A question asks which Article covers the appointment of district judges. The options are Article 124, Article 233, Article 280 and Article 352. Which one fits?",
        steps: [
          "District judges belong to the subordinate courts, run 233 to 237.",
          "Article 124 is the Supreme Court, 280 the Finance Commission and 352 a national emergency.",
        ],
        answer: "Article 233.",
      },
      practiceSet: [
        { prompt: "Which run of Articles covers Parliament?", answer: "Articles 79 to 122" },
        { prompt: "Which run of Articles covers the State executive?", answer: "Articles 153 to 167" },
        { prompt: "Which part of government do Articles 214 to 231 deal with?", answer: "The High Courts" },
        { prompt: "Which Article holds the Governor's power to make ordinances?", answer: "Article 213" },
        { prompt: "Which run of Articles covers elections?", answer: "Articles 324 to 329" },
      ],
      traps: [
        {
          title: "Article 32 is a Fundamental Right, not a court Article",
          body: "**Article 32** (the right to move the Supreme Court) sits in **Part III**, the Fundamental Rights, which run from 12 to 35. Do not strike it out of a Supreme Court question just because it is below 124.",
        },
        {
          title: "Two ordinance Articles",
          body: "The **President's** ordinance power is **Article 123**; the **Governor's** is **Article 213**. The State one is always the bigger number.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpgspa-members",
      name: "Who sits in each House",
      intuition:
        "Each legislature has a lower House chosen directly by voters and, at the Centre and in some States, an upper House. The lower Houses take younger members; the upper Houses ask for five more years of age.",
      definition:
        "The rules:\n" +
        "- **Age** (Articles 84 and 173): **25 years** for the Lok Sabha and a Legislative Assembly; **30 years** for the Rajya Sabha and a Legislative Council.\n" +
        "- **Lok Sabha** (Art 81): at most **530** members from the States and **20** from the Union Territories. Since January 2020 (the **104th Amendment**) the President nominates **no** Anglo-Indian members to it.\n" +
        "- **Rajya Sabha** (Art 80): at most **250** members, of whom **12** are nominated by the President for literature, science, art and social service.\n" +
        "- **Legislative Assembly** (Art 170): between **60** and **500** members.\n" +
        "- **Legislative Council** (Art 171): not more than **one-third** of the Assembly's strength and not fewer than **40** members.",
      table: {
        columns: ["House", "Article", "Rule"],
        rows: [
          { cells: ["Lok Sabha", "84", "Minimum age 25"], pyqExampleId: "b7a90585-f2b3-4bef-8744-ab05dfdb3712" },
          { cells: ["Rajya Sabha", "84", "Minimum age 30"] },
          { cells: ["Rajya Sabha", "80", "12 members nominated by the President"], pyqExampleId: "d8cc98b0-3b32-4ce7-9d06-a608db358fff" },
          { cells: ["Legislative Assembly", "170", "60 to 500 members"] },
          { cells: ["Legislative Assembly", "173", "Minimum age 25"], pyqExampleId: "567c426a-3fe1-424e-87cc-2caab52cbe7d" },
          { cells: ["Legislative Council", "171", "At most one-third of the Assembly, at least 40"], pyqExampleId: "41850006-4ca0-400b-9773-f3b2005129f8" },
        ],
      },
      pyqExampleId: "d8cc98b0-3b32-4ce7-9d06-a608db358fff",
      selfCheckExample: {
        prompt: "A State Legislative Assembly has 168 members. What is the largest Legislative Council the State may have?",
        steps: [
          "Article 171 caps the Council at one-third of the Assembly.",
          "One-third of 168 is 56.",
        ],
        answer: "56 members.",
      },
      practiceSet: [
        { prompt: "What is the minimum age for a member of the Rajya Sabha?", answer: "30 years" },
        { prompt: "What is the smallest Legislative Council the Constitution allows?", answer: "40 members" },
        { prompt: "Which Article fixes the size of a State Legislative Assembly?", answer: "Article 170" },
        { prompt: "What is the minimum age for a member of a State Legislative Council?", answer: "30 years" },
        { prompt: "How many Lok Sabha members may come from the Union Territories under Article 81?", answer: "At most 20" },
      ],
      traps: [
        {
          title: "25 for the lower Houses, 30 for the upper",
          body: "The **Lok Sabha** and an **Assembly** need **25**; the **Rajya Sabha** and a **Council** need **30**. Thirty-five is the age for the **President** and a **Governor**, not for any House.",
        },
        {
          title: "One-third, not one-half",
          body: "A **Legislative Council** may be at most **one-third** of its Assembly, and never smaller than **40**.",
        },
        {
          title: "The Lok Sabha has no nominated members now",
          body: "The **12** nominated members are in the **Rajya Sabha**. The two Anglo-Indian seats of the Lok Sabha ended in **January 2020** under the **104th Amendment**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpgspa-sessions",
      name: "Sessions, presiding officers and privileges",
      intuition:
        "After membership, the Articles turn to how a House works: when it meets, who runs it, how the two Houses settle a quarrel, and what protection their members have. The State Articles copy the same ideas with bigger numbers.",
      definition:
        "Parliament:\n" +
        "- **Art 85**: the President calls and ends sessions; no more than **six months** may pass between two sessions.\n" +
        "- **Art 86**: the President may address either House or both at any time. **Art 87**: the **special address** at the first session after a general election and at the first session of each year.\n" +
        "- **Art 89**: Chairman and Deputy Chairman of the Rajya Sabha. **Art 93**: Speaker and Deputy Speaker of the Lok Sabha.\n" +
        "- **Art 105**: powers and privileges of each House; under clause (3) **Parliament itself** defines them by law.\n" +
        "- **Art 108**: a **joint sitting**, called by the President, to settle a deadlock on an **ordinary Bill**. The **Speaker** presides. It is not used for a Money Bill or a Constitution Amendment Bill.\n\n" +
        "The States: **Art 178** Speaker and Deputy Speaker of the Assembly, **Art 182** Chairman and Deputy Chairman of the Legislative Council, **Art 194** privileges of the State Houses.",
      table: {
        columns: ["Article", "Subject"],
        rows: [
          { cells: ["85", "Sessions, prorogation and dissolution"] },
          { cells: ["87", "Special address by the President"], pyqExampleId: "c808bbe7-4040-4b84-b0ef-d2eb8b088f45" },
          { cells: ["93", "Speaker and Deputy Speaker of the Lok Sabha"] },
          { cells: ["105", "Powers and privileges of the Houses of Parliament"], pyqExampleId: "d2c2f62c-f0db-4164-82be-6dca90ed9157" },
          { cells: ["108", "Joint sitting of both Houses"], pyqExampleId: "c049a57f-6487-4343-acb9-77a4707850d8" },
          { cells: ["178", "Speaker and Deputy Speaker of a Legislative Assembly"] },
          { cells: ["182", "Chairman and Deputy Chairman of a Legislative Council"], pyqExampleId: "9c917e16-3011-4abf-b07f-af0712dead9e" },
          { cells: ["194", "Powers and privileges of the State Houses"] },
        ],
      },
      pyqExampleId: "c808bbe7-4040-4b84-b0ef-d2eb8b088f45",
      selfCheckExample: {
        prompt: "An ordinary Bill passed by the Lok Sabha is rejected by the Rajya Sabha. Under which Article can the President call both Houses together, and who presides over that sitting?",
        steps: [
          "A deadlock on an ordinary Bill is settled by a joint sitting under Article 108.",
          "The Speaker of the Lok Sabha presides over it.",
        ],
        answer: "Article 108; the Speaker of the Lok Sabha presides.",
      },
      practiceSet: [
        { prompt: "Which Article provides for the Speaker and Deputy Speaker of the Lok Sabha?", answer: "Article 93" },
        { prompt: "What is the longest gap allowed between two sessions of Parliament?", answer: "Six months" },
        { prompt: "Who presides over a joint sitting of Parliament?", answer: "The Speaker of the Lok Sabha" },
        { prompt: "Which Article deals with the powers and privileges of a State Legislature?", answer: "Article 194" },
        { prompt: "Can a joint sitting be called on a Money Bill?", answer: "No, only on an ordinary Bill" },
      ],
      traps: [
        {
          title: "Article 86 is any time; Article 87 is the fixed occasion",
          body: "**Article 86** lets the President address the Houses whenever he wishes. **Article 87** is the **special address** that must open the first session after an election and the first session of every year.",
        },
        {
          title: "Parliament defines its own privileges",
          body: "Under **Article 105(3)** the privileges of the Houses and their members are defined by **Parliament by law**, not by the Speaker, the President or the Supreme Court.",
        },
        {
          title: "Assembly Speaker 178, Council Chairman 182",
          body: "The State Assembly's **Speaker** is **Article 178**; the Legislative Council's **Chairman** is **Article 182**. At the Centre the pair is **93** (Speaker) and **89** (Chairman).",
        },
      ],
    },
  ],
};
