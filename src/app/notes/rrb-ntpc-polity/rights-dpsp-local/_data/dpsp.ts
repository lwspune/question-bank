import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PFR_DPSP_NOTE: SubtopicNote = {
  subtopicName: "Directive Principles of State Policy",
  title: "Directive Principles of State Policy",
  oneLineDefinition:
    "The goals Part IV sets for every government (Articles 36 to 51): what they are, why no court enforces them, their three groups, and what each Article asks the State to do.",
  whyItMatters:
    "Fifteen questions in the bank, the largest share of the chapter. Four of them ask the same fact in new words: equal pay for equal work is Article 39(d). The rest ask an Article's goal, its group, or the amendment that added it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbpfrdp-nature",
      name: "Nature of Part IV and its three groups",
      intuition:
        "Think of Part IV as the Constitution's to-do list for the government. A Fundamental Right stops the State; a Directive Principle pushes it to act. You cannot sue the government for not finishing the list, but every government is meant to work through it.",
      definition:
        "- Part IV, **Articles 36 to 51**. The idea was taken from the **Irish** Constitution.\n" +
        "- **Article 37**: the principles are **not enforceable by any court**, but they are **fundamental in the governance** of the country, and the State must apply them in making laws.\n" +
        "- Their aim is **social and economic justice**: a welfare state, where the Fundamental Rights secure political democracy.\n" +
        "- The jurist **L. M. Singhvi** called them the **life-giving provisions** of the Constitution.\n" +
        "- Books sort them into **three groups**. Two Articles have a clause in two groups: Article 43 (a living wage is socialist, cottage industries are Gandhian) and Article 47 (public health is socialist, prohibition of liquor is Gandhian).",
      table: {
        columns: ["Group", "Articles", "A typical goal"],
        rows: [
          { cells: ["Socialist", "38, 39, 39A, 41, 42, 43 (living wage), 43A, 47 (nutrition and health)", "Equal pay for equal work, a living wage, free legal aid"] },
          { cells: ["Gandhian", "40, 43 (cottage industries), 43B, 46, 47 (prohibition), 48 (ban on cow slaughter)", "Village panchayats, cottage industries in rural areas, prohibition of liquor"], pyqExampleId: "49d4852c-94d4-4c02-8b98-25e36a7666da" },
          { cells: ["Liberal-intellectual", "44, 45, 48 (modern farming), 48A, 49, 50, 51", "A Uniform Civil Code, separate judiciary, international peace"] },
        ],
      },
      pyqExampleId: "8fab7f9a-298a-41ad-8d7f-562f3ecb40ad",
      selfCheckExample: {
        prompt: "A State passes a law that bans the sale of liquor. Which Directive Principle is it carrying out, and to which of the three groups does that part belong?",
        steps: [
          "Prohibition of intoxicating drinks is written in Article 47.",
          "Article 47's prohibition clause is one of Gandhi's ideals, so it sits in the Gandhian group (the public health part of 47 is socialist).",
        ],
        answer: "Article 47, the Gandhian group.",
      },
      practiceSet: [
        { prompt: "Which Article says the Directive Principles shall not be enforceable by any court?", answer: "Article 37" },
        { prompt: "From which country's Constitution did India take the idea of the Directive Principles?", answer: "Ireland" },
        { prompt: "Which Part of the Constitution contains the Directive Principles?", answer: "Part IV (Articles 36 to 51)" },
        { prompt: "To which group of Directive Principles does Article 50, separating the judiciary from the executive, belong?", answer: "The liberal-intellectual group" },
        { prompt: "What kind of justice do the Directive Principles mainly aim at?", answer: "Social and economic justice" },
      ],
      traps: [
        {
          title: "Not enforceable is not the same as not binding",
          body: "No court can order the State to follow a Directive Principle. But **Article 37** still calls them **fundamental in governance** and asks the State to apply them in law-making. An option saying courts enforce them is the false one.",
        },
        {
          title: "Read which half of Article 43 or 47 is named",
          body: "**Cottage industries** (43) and **prohibition** (47) are **Gandhian**. A **living wage** (43) and **public health** (47) are **socialist**. Decide the group from the goal written in the option, not from the Article number.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpfrdp-work",
      name: "Articles 38 to 43B: justice, work and wages",
      intuition:
        "The first block of Part IV is about money and work: a fair society (38), a fair share of resources and pay (39), help for those who cannot work (41), decent working conditions (42) and a living wage (43). Hold that story and each number has a place.",
      definition:
        "- **Article 39** has six clauses, (a) to (f). The one asked most is **39(d)**: **equal pay for equal work for both men and women**.\n" +
        "- **Article 39A** is a **separate Article**, not a clause of 39: equal justice and **free legal aid**.\n" +
        "- The **42nd Amendment (1976)** added **39A**, **43A** and **48A**. The **97th Amendment (2011)** added **43B** on co-operative societies.\n" +
        "- The **44th Amendment (1978)** added clause (2) to Article 38: the State shall try to reduce inequalities in income.",
      table: {
        columns: ["Article", "Directs the State to"],
        rows: [
          { cells: ["38", "Secure a social order with social, economic and political justice, and reduce inequalities"] },
          { cells: ["39(a)", "Give men and women equally the right to an adequate livelihood"] },
          { cells: ["39(b) and (c)", "Share out resources for the common good and stop wealth piling up in a few hands"] },
          { cells: ["39(d)", "Secure equal pay for equal work for both men and women"], pyqExampleId: "01ad976e-6f06-4d21-82d8-daa0774d4b84" },
          { cells: ["39(e) and (f)", "Protect workers and children from abuse, and let children grow in freedom and dignity"] },
          { cells: ["39A", "Equal justice and free legal aid (42nd Amendment)"] },
          { cells: ["40", "Organise village panchayats"] },
          { cells: ["41", "Right to work, to education and to public help in unemployment, old age, sickness and disablement"] },
          { cells: ["42", "Just and humane conditions of work and maternity relief"], pyqExampleId: "ea25f0da-b132-4b72-b117-1d0135a707ea" },
          { cells: ["43", "A living wage for workers, and cottage industries in rural areas"] },
          { cells: ["43A", "Workers' participation in the management of industries (42nd Amendment)"] },
          { cells: ["43B", "Promote co-operative societies (97th Amendment, 2011)"], pyqExampleId: "71ce3835-9f6d-42a3-8803-36d84d04c65b" },
        ],
      },
      pyqExampleId: "01ad976e-6f06-4d21-82d8-daa0774d4b84",
      selfCheckExample: {
        prompt: "A poor tenant facing eviction cannot pay a lawyer, so the State's legal services authority gives him one free. Which Directive Principle is the State carrying out?",
        steps: [
          "Free legal help for the poor is \"equal justice and free legal aid\".",
          "That is its own Article, 39A, added in 1976, not a clause inside Article 39.",
        ],
        answer: "Article 39A.",
      },
      practiceSet: [
        { prompt: "Which Article directs the State to promote co-operative societies?", answer: "Article 43B" },
        { prompt: "Which Article asks the State to secure workers' participation in the management of industries?", answer: "Article 43A" },
        { prompt: "Which Article asks the State to give public help in unemployment, old age and sickness?", answer: "Article 41" },
        { prompt: "Which Constitutional Amendment added Article 39A on free legal aid?", answer: "The 42nd Amendment, 1976" },
        { prompt: "Which clause of Article 39 asks the State to stop wealth gathering in a few hands?", answer: "Clause (c)" },
      ],
      traps: [
        {
          title: "Article 41 is not working conditions",
          body: "**Article 41** is the right to work, to education and to public help. **Just and humane conditions of work and maternity relief** are **Article 42**. Matching questions swap these two.",
        },
        {
          title: "Equal pay is 39(d), not a Fundamental Right",
          body: "Equal pay for equal work is a **Directive Principle**, **Article 39(d)**. Articles 14, 15 and 16 are Fundamental Rights to equality, and they show up as wrong options beside it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpfrdp-later",
      name: "Articles 44 to 51: the code, health, nature and peace",
      intuition:
        "The second block moves from work to the wider country: one civil law for all (44), small children (45), weaker sections (46), health (47), farms and animals (48), nature (48A), monuments (49), courts (50) and the world (51).",
      definition:
        "- **Article 44**: the State shall try to secure a **Uniform Civil Code** for all citizens. Goa has followed a common civil code since Portuguese rule.\n" +
        "- **Article 45** was rewritten by the **86th Amendment (2002)**: it now asks for early childhood care and education for children **below six**.\n" +
        "- **Article 48A** (environment) was added by the **42nd Amendment**. It is the State's duty; the citizen's matching duty is 51A(g).\n" +
        "- **Article 51** is the last Directive Principle and faces outward, to other nations. Do not confuse it with **51A**, the duties.",
      table: {
        columns: ["Article", "Directs the State to"],
        rows: [
          { cells: ["44", "Secure a Uniform Civil Code for citizens throughout India"], pyqExampleId: "87542d98-7178-4852-9016-8688e8b382ea" },
          { cells: ["45", "Provide early childhood care and education for children below six"] },
          { cells: ["46", "Promote the education and economic interests of SCs, STs and weaker sections"] },
          { cells: ["47", "Raise nutrition, the standard of living and public health; prohibit intoxicating drinks and harmful drugs"], pyqExampleId: "f2e72051-6848-4d6a-ad7a-84b07dfaeecd" },
          { cells: ["48", "Organise agriculture and animal husbandry on modern lines, and ban the slaughter of cows"] },
          { cells: ["48A", "Protect and improve the environment and safeguard forests and wildlife"] },
          { cells: ["49", "Protect monuments and places of national importance"] },
          { cells: ["50", "Separate the judiciary from the executive"] },
          { cells: ["51", "Promote international peace, honourable relations between nations, respect for international law, and arbitration"], pyqExampleId: "49d15d10-72d6-482f-abb2-9aaedc1b0ec0" },
        ],
      },
      pyqExampleId: "87542d98-7178-4852-9016-8688e8b382ea",
      selfCheckExample: {
        prompt: "A State sets up a separate judicial service so that district collectors no longer try criminal cases. Which Directive Principle is it following?",
        steps: [
          "Taking trials away from executive officers keeps the courts apart from the government.",
          "Separation of the judiciary from the executive is Article 50.",
        ],
        answer: "Article 50.",
      },
      practiceSet: [
        { prompt: "Which Article provides for early childhood care and education for children below six?", answer: "Article 45" },
        { prompt: "Which Article, added by the 42nd Amendment, asks the State to protect the environment and wildlife?", answer: "Article 48A" },
        { prompt: "Which Article directs the State to protect monuments of national importance?", answer: "Article 49" },
        { prompt: "Which Article asks the State to promote the educational and economic interests of Scheduled Castes and Scheduled Tribes?", answer: "Article 46" },
        { prompt: "Which Article asks the State to settle international disputes by arbitration?", answer: "Article 51" },
      ],
      traps: [
        {
          title: "48 is farms, 48A is forests",
          body: "**Article 48** is agriculture, animal husbandry and cows. **Article 48A** is the environment, forests and wildlife. Protection of forests is **not** in Article 51 either.",
        },
        {
          title: "Article 51 and Article 51A are different Parts",
          body: "**Article 51** (Part IV) asks the **State** to promote world peace. **Article 51A** (Part IVA) lists the **citizen's** duties. The letter A moves you from one Part to another.",
        },
      ],
    },
  ],
};
