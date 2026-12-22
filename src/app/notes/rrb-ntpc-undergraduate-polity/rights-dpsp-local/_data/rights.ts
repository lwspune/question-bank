import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PFR_RIGHTS_NOTE: SubtopicNote = {
  subtopicName: "Fundamental Rights",
  title: "Fundamental Rights",
  oneLineDefinition:
    "Part III of the Constitution, Articles 12 to 35: six groups of rights the State must respect, the Articles a question names one by one, and the way a citizen goes to court when a right is broken.",
  whyItMatters:
    "Twelve questions in the bank, one from the May shifts and eleven from the June shifts, ten of them EASY. Every one of them names an Article or a block of Articles, so the block boundaries in the first table settle most of them before you read the options twice.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupfrfr-groups",
      name: "The Six Groups and Their Articles",
      intuition:
        "Part III is easier to hold as six blocks of Articles than as thirty separate numbers. Learn where each block starts and ends, and a question that offers a set of Articles can be checked against one boundary.",
      definition:
        "- **Part III** runs from **Article 12 to Article 35**. **Article 12** says what the word \"State\" means for this Part, and **Article 13** voids laws that break these rights.\n" +
        "- The rights fall into **six groups** (the table).\n" +
        "- The **right to property** (Article 31) was a seventh group until the **44th Amendment (1978)** took it out. It is now an ordinary legal right in **Article 300A**, outside Part III.\n" +
        "- Articles 25 to 28 are one block, and Articles 29 and 30 are the next: religion first, then culture and education.",
      table: {
        columns: ["Group", "Articles", "What it covers"],
        rows: [
          { cells: ["Right to Equality", "14 to 18", "Equality before law, no discrimination, equal chance in public jobs, end of untouchability, end of titles"] },
          { cells: ["Right to Freedom", "19 to 22", "The freedoms of Article 19, protection in conviction, life and personal liberty, education, safeguards on arrest"] },
          { cells: ["Right against Exploitation", "23 and 24", "No trafficking or forced labour; no child under 14 in factories, mines or hazardous work"] },
          { cells: ["Right to Freedom of Religion", "25 to 28", "Conscience and worship, running religious affairs, no religious tax, no religious teaching in State schools"] },
          { cells: ["Cultural and Educational Rights", "29 and 30", "Language, script and culture of minorities; minorities' own educational institutions"] },
          { cells: ["Right to Constitutional Remedies", "32", "Going straight to the Supreme Court to enforce any of the rights above"] },
        ],
      },
      pyqExampleId: "d7164abf-90cb-4343-8e97-79317df79bcb",
      selfCheckExample: {
        prompt: "Articles 25, 26, 27 and 28 together form which group of Fundamental Rights?",
        steps: [
          "The Right against Exploitation stops at Article 24.",
          "The next block, 25 to 28, is about worship, religious affairs, religious taxes and religious teaching.",
        ],
        answer: "The Right to Freedom of Religion.",
      },
      practiceSet: [
        { prompt: "Which group of Fundamental Rights do Articles 29 and 30 make up?", answer: "Cultural and Educational Rights" },
        { prompt: "Which Amendment took the right to property out of the Fundamental Rights?", answer: "The 44th Amendment, 1978" },
        { prompt: "Which Article of Part III explains what the word State means for the Fundamental Rights?", answer: "Article 12" },
        { prompt: "In which Article is the right to property found today?", answer: "Article 300A" },
      ],
      tricks: [
        {
          title: "Check the last Article of the block",
          body: "When options offer sets such as **14 to 18** and **19 to 23**, test only the edges. Equality ends at **18**, Freedom ends at **22**, and **23** starts Exploitation, so any set that crosses one of those edges is out.",
        },
      ],
      traps: [
        {
          title: "Six groups, not seven",
          body: "The original Constitution had **seven** groups. After the **44th Amendment (1978)** removed the right to property, there are **six**. A count of seven describes the Constitution before 1978.",
        },
        {
          title: "Article 13 is not part of the Right to Equality",
          body: "The Right to Equality starts at **Article 14**. **Article 13** belongs to Part III but sits outside the six groups: it is the rule that voids a law breaking any of them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupfrfr-articles",
      name: "The Articles Asked One by One",
      intuition:
        "Inside each block, every Article has one job. A question names the job and asks for the number, or names the number and asks for the job, so learn them as pairs.",
      definition:
        "- **Article 14** has two phrases: **equality before the law** (an idea from Britain) and **equal protection of the laws** (an idea from the United States). It protects **any person**, citizen or not.\n" +
        "- **Article 19** gives **citizens only** the freedoms of speech and expression, peaceful assembly, association, movement, residence and profession. There were seven until the 44th Amendment dropped property.\n" +
        "- **Freedom of the press** has no Article of its own. The Supreme Court reads it into **Article 19(1)(a)**, freedom of speech and expression.\n" +
        "- **Article 22** covers two kinds of detention. **Punitive** detention punishes an offence already done, after a trial. **Preventive** detention holds a person to stop a likely offence, without a trial.",
      table: {
        columns: ["Article", "What it guarantees"],
        rows: [
          { cells: ["14", "Equality before the law and equal protection of the laws"] },
          { cells: ["15", "No discrimination by religion, race, caste, sex or place of birth"] },
          { cells: ["16", "Equal opportunity in public employment"] },
          { cells: ["17", "Untouchability abolished"] },
          { cells: ["18", "Titles abolished"] },
          { cells: ["19(1)(a)", "Freedom of speech and expression, press included"] },
          { cells: ["20", "Protection in respect of conviction for offences"] },
          { cells: ["21", "Protection of life and personal liberty"] },
          { cells: ["21A", "Free and compulsory education for children aged 6 to 14 (86th Amendment, 2002)"] },
          { cells: ["22", "Safeguards on arrest and detention, punitive and preventive"] },
          { cells: ["23", "Ban on traffic in human beings and forced labour"] },
          { cells: ["24", "No child under 14 in factories, mines or hazardous work"] },
          { cells: ["25", "Freedom of conscience and of religion"] },
          { cells: ["26", "Religious denominations manage their own religious affairs"] },
          { cells: ["27", "No tax whose money promotes a particular religion"] },
          { cells: ["28", "No religious instruction in schools run wholly by the State"] },
          { cells: ["29", "Protection of the language, script and culture of minorities"] },
          { cells: ["30", "Minorities may set up and run their own educational institutions"] },
        ],
      },
      pyqExampleId: "c326a6b4-3c98-4162-80d9-550de3563a1d",
      selfCheckExample: {
        prompt: "Which Article says that no person can be made to pay a tax whose money goes to promote a particular religion?",
        steps: [
          "A rule about religion lies in the block 25 to 28.",
          "Article 25 is worship and 26 is running religious affairs; the next one, 27, is the tax rule.",
        ],
        answer: "Article 27.",
      },
      practiceSet: [
        { prompt: "Which Article bars the State from discriminating on grounds of religion, race, caste, sex or place of birth?", answer: "Article 15" },
        { prompt: "Which Article abolishes untouchability?", answer: "Article 17" },
        { prompt: "Which Article gives children aged 6 to 14 the right to free and compulsory education?", answer: "Article 21A" },
        { prompt: "Which Article lets minorities set up and run educational institutions of their choice?", answer: "Article 30" },
        { prompt: "Which Article bans religious instruction in schools run wholly by the State?", answer: "Article 28" },
      ],
      traps: [
        {
          title: "The press is inside Article 19(1)(a)",
          body: "No Article mentions the press by name. Press freedom is part of **Article 19(1)(a)**. Article 21 (life and liberty) and Article 32 (remedies) are the usual wrong options.",
        },
        {
          title: "Article 14 is for every person, Article 19 for citizens",
          body: "A foreigner in India is protected by **Article 14** and **Article 21**, but the freedoms of **Article 19** belong to **citizens only**.",
        },
        {
          title: "Article 22 is punitive and preventive",
          body: "The two kinds of detention in **Article 22** are **punitive** (after a trial, for a past offence) and **preventive** (without a trial, to stop a future one). Pairs like civil and military, or judicial and executive, are not its terms.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupfrfr-remedies",
      name: "Article 13, Article 32 and the Five Writs",
      intuition:
        "A right is only as strong as the way to enforce it. Article 13 lets a court strike down a law that breaks a right, and Article 32 lets a person walk straight into the Supreme Court and ask for a writ.",
      definition:
        "- **Article 13** makes void any law that is inconsistent with, or takes away, a Fundamental Right. It is the base of **judicial review** of laws.\n" +
        "- **Article 32** gives the right to move the **Supreme Court** to enforce a Fundamental Right. It is itself a Fundamental Right, and **Dr B.R. Ambedkar** called it the **heart and soul** of the Constitution.\n" +
        "- **Article 226** gives the **High Courts** the power to issue writs, for Fundamental Rights and for other legal rights too. It lies **outside Part III**, so it is not a Fundamental Right.\n" +
        "- Both courts can issue **five** writs (the table).",
      table: {
        columns: ["Writ", "Meaning", "Used to"],
        rows: [
          { cells: ["Habeas corpus", "To have the body", "Bring a detained person before the court and free them if the detention is unlawful"] },
          { cells: ["Mandamus", "We command", "Order a public official or body to do a duty it has failed to do"] },
          { cells: ["Prohibition", "To forbid", "Stop a lower court or tribunal from going beyond its powers while a case is still on"] },
          { cells: ["Certiorari", "To be certified", "Quash an order a lower court or tribunal has already passed beyond its powers"] },
          { cells: ["Quo warranto", "By what authority", "Ask a person to show by what right they hold a public office"] },
        ],
      },
      pyqExampleId: "37197976-80cb-4436-9b48-fd4e88d280d3",
      selfCheckExample: {
        prompt: "A municipal officer refuses to issue a licence that the law says he must issue. Which writ can a court use to make him issue it?",
        steps: [
          "The officer is failing to do a public duty, not exceeding a power.",
          "The writ that orders a public authority to do its duty is mandamus, meaning \"we command\".",
        ],
        answer: "Mandamus.",
      },
      practiceSet: [
        { prompt: "Which writ asks a person to show by what right they hold a public office?", answer: "Quo warranto" },
        { prompt: "Which writ quashes an order that a lower court has already passed beyond its powers?", answer: "Certiorari" },
        { prompt: "Which Article gives the High Courts the power to issue writs?", answer: "Article 226" },
        { prompt: "Which writ means to have the body?", answer: "Habeas corpus" },
        { prompt: "Which Article did Dr B.R. Ambedkar call the heart and soul of the Constitution?", answer: "Article 32" },
      ],
      traps: [
        {
          title: "Article 226 is not a Fundamental Right",
          body: "Both **Article 32** and **Article 226** lead to writs, but only **Article 32** is in Part III. The right to constitutional remedies means **Article 32** and the **Supreme Court**.",
        },
        {
          title: "Prohibition before, certiorari after",
          body: "Both writs go to a lower court. **Prohibition** stops a case that is **still running**; **certiorari** cancels an order **already passed**.",
        },
        {
          title: "Judicial review rests on Article 13",
          body: "When a question asks which Article makes a law void for breaking a Fundamental Right, the answer is **Article 13**, not Article 32. Article 32 is the route to court; Article 13 is the rule the court applies.",
        },
      ],
    },
  ],
};
