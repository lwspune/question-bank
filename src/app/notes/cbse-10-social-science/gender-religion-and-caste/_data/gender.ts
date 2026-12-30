import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GR_GENDER_NOTE: SubtopicNote = {
  subtopicName: "Gender and Politics",
  title: "Gender and Politics: Division of Labour, Discrimination and Representation",
  oneLineDefinition:
    "The gender division is a social division built on expectations and stereotypes, not on biology, and it shows up in work, education and politics.",
  whyItMatters:
    "40 questions, the biggest page of the chapter. Thirty six came from board papers: nine in 2023, five in 2024, eleven in 2025 and eleven in 2026. The board mostly asks you to suggest two or more measures for women, and also tests discrimination, representation in legislatures and the countries where women take part most.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxgr-movements",
      name: "Gender division and the women's movement",
      intuition:
        "Homes teach children that cooking is for women and earning is for men. That idea is learnt, not born, so it can be questioned, and women's movements did question it.",
      definition:
        "- The **gender division** is a hierarchical social division found everywhere. It is often taken to be natural, but it rests on **social expectations and stereotypes**.\n" +
        "- **Sexual division of labour:** work inside the home is done or arranged by women, and men do work outside. Paid cooking or tailoring is often done by men.\n" +
        "- The result: women are half of humanity, yet their role in public life, especially politics, is minimal in most societies.\n" +
        "- Women **organised and agitated** for equal rights, including voting rights, better legal status and education and careers.\n" +
        "- **Feminist movements** aim at equality in personal and family life as well. A **feminist** is a woman or a man who believes in equal rights and opportunities.\n" +
        "- Raising the issue politically helped women enter jobs like science, medicine, engineering, law and teaching.",
      formula: {
        label: "Cause and effect",
        latex: "\\text{Stereotypes} \\rightarrow \\text{Unequal roles} \\rightarrow \\text{Women's movements} \\rightarrow \\text{Wider role in public life}",
      },
      authoredExample: {
        prompt: "A family says that only daughters should wash dishes because it is natural. Do you agree? Give reasons. (2 marks)",
        steps: [
          "No. Washing dishes has nothing to do with biology.",
          "The idea comes from social expectations and stereotypes that children pick up at home.",
          "Men already do such work when it is paid, for example as cooks and cleaners.",
        ],
        answer: "No: the division of work is social, not natural",
      },
      pyqExampleId: "c9fe59e3-e411-4470-b1f5-5d2bd69002b0",
      selfCheckExample: {
        prompt: "Which of the two words, patriarchy or feminism, describes a system that gives men power over women?",
        steps: [
          "Patriarchy literally means rule by the father.",
          "It is a system that values men more and gives them power over women.",
        ],
        answer: "Patriarchy",
      },
      practiceSet: [
        { prompt: "What is the belief in equal rights and opportunities for women and men called?", answer: "Feminism" },
        { prompt: "Name the system in which all work inside the home is done or arranged by women.", answer: "Sexual division of labour" },
        { prompt: "Is the gender division based on biology?", answer: "No. It rests on social expectations and stereotypes" },
      ],
      traps: [
        {
          title: "Saying a feminist must be a woman",
          body: "A feminist is a woman or a man who believes in equal rights and opportunities.",
        },
        {
          title: "Confusing empowerment with superiority",
          body: "Empowerment means equal rights and opportunities. It does not place women above men or cut men's rights.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgr-discrimination",
      name: "How women are disadvantaged in India",
      intuition:
        "Go through a woman's life in order: school, job, home, public life. Name one unfair thing at each step, with a figure where you have one.",
      definition:
        "- **Education:** literacy of women 54 per cent against 76 per cent for men. Girls do as well as boys at school but drop out more because parents spend on sons.\n" +
        "- **Work:** few women in highly paid and valued jobs. The **Equal Remuneration Act, 1976** asks for equal wages for equal work, yet women are often paid less.\n" +
        "- **Unseen work:** an average Indian woman works about one hour more than a man each day, but much of it is unpaid.\n" +
        "- **Child sex ratio:** sex selective abortion pulled it down to **919** girls per thousand boys, below 850 or even 800 in some states.\n" +
        "- **Violence:** harassment, exploitation and domestic violence; urban areas have become unsafe.\n" +
        "- **Family laws** cover marriage, divorce, adoption and inheritance. Different laws apply to different religions.",
      formula: {
        label: "Answer headings",
        latex: "\\text{Education} + \\text{Work and pay} + \\text{Family and safety} + \\text{Politics}",
      },
      authoredExample: {
        prompt: "Two workers, a woman and a man, do the same farm work and the woman gets less. Which law applies, and what is the wider problem? (3 marks)",
        steps: [
          "The Equal Remuneration Act, 1976 says equal wages must be paid for equal work.",
          "The case shows that women are paid less than men for the same work in many fields.",
          "It is part of a wider pattern: women's work is undervalued, and much of it at home is unpaid.",
        ],
        answer: "The Equal Remuneration Act, 1976; the problem is that women's work is undervalued",
      },
      pyqExampleId: "765fbe01-9604-45d1-8add-0206de933023",
      selfCheckExample: {
        prompt: "In a district there are 850 girls for every 1000 boys. What does this figure measure, and what practice lies behind a low value?",
        steps: [
          "The figure is the child sex ratio: girls per thousand boys.",
          "A preference for sons has led to sex selective abortion.",
        ],
        answer: "The child sex ratio; sex selective abortion driven by preference for sons",
      },
      practiceSet: [
        { prompt: "Which Act provides equal wages for equal work?", answer: "The Equal Remuneration Act, 1976" },
        { prompt: "Name two subjects dealt with by family laws.", answer: "Any two of marriage, divorce, adoption and inheritance" },
        { prompt: "What is the term for a system in which men are valued more and hold power?", answer: "Patriarchy" },
      ],
      traps: [
        {
          title: "Giving general complaints without headings",
          body: "Write a heading for each aspect: education, work, family, safety. Markers look for separate points.",
        },
        {
          title: "Listing finance as a family law matter",
          body: "Family laws cover marriage, divorce, adoption and inheritance, not finance.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgr-representation",
      name: "Women in legislatures: India and the world",
      intuition:
        "Numbers tell the story. Keep the Indian figures, the region at the top and the level where India has done best.",
      definition:
        "Unless women control power, their problems may not get enough attention, so more women need to be elected. India is among the **bottom group of nations**, behind the averages of several developing countries of Africa and Latin America. **Cabinets** are largely all male, even under a woman Chief Minister or Prime Minister.",
      table: {
        columns: ["Body or region", "Position of women", "Point to remember"],
        rows: [
          { cells: ["Lok Sabha", "14.36 per cent of elected members", "Reached for the first time in 2019"] },
          { cells: ["State Assemblies", "Less than 5 per cent", "Very low"] },
          { cells: ["Panchayats and municipalities", "One third of seats reserved", "More than 10 lakh elected women"], pyqExampleId: "f19b5b6f-0bb8-4c6f-90e3-37b762dacde9", noteAmber: "Board 2025 asked where women use reservation." },
          { cells: ["Nordic countries", "Highest share in parliaments", "Sweden, Norway and Finland lead in public life"], pyqExampleId: "47240798-cc76-411a-8d3f-cb793262fbe8", noteAmber: "Board 2023, 2024 and 2026 asked about the Nordic countries or Sweden." },
          { cells: ["Nari Shakti Vandan Adhiniyam, 2023", "33 per cent reservation in Lok Sabha, State and Delhi Assemblies", "Passed in 2023"] },
        ],
        caption: "Regional figures in the book are for directly elected houses of parliament as on 1 October 2018.",
      },
      pyqExampleId: "401aa7c1-9d03-468b-b284-3ad665d9c265",
      selfCheckExample: {
        prompt: "Why is women's representation in local bodies higher than in the Lok Sabha?",
        steps: [
          "One third of seats in panchayats and municipalities are reserved.",
          "No such reservation was in force for the Lok Sabha in the period the book describes.",
        ],
        answer: "Because seats are reserved for women in local bodies",
      },
      practiceSet: [
        { prompt: "Name the Scandinavian countries given in the book for high participation of women.", answer: "Sweden, Norway and Finland" },
        { prompt: "What share of seats in local bodies is reserved for women?", answer: "One third" },
        { prompt: "What name has the Women's Reservation Act of 2023?", answer: "Nari Shakti Vandan Adhiniyam" },
      ],
      traps: [
        {
          title: "Saying seats are reserved for women in the Rajya Sabha",
          body: "There is no reservation in the Rajya Sabha or a Legislative Council. Local bodies have it.",
        },
        {
          title: "Calling the Lok Sabha share one third",
          body: "The women's share in the Lok Sabha reached only about 14 per cent in 2019.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgr-political",
      name: "Measures for women in politics and public life",
      intuition:
        "Think of three doors: a law that keeps seats, parties that give tickets, and education that gives women the confidence to stand.",
      definition:
        "- **Law:** reserve a fair proportion of seats, as Panchayati Raj has done with one third in local bodies.\n" +
        "- **Parties:** give more tickets and leadership posts to women.\n" +
        "- **Society:** spread education and awareness; support women who contest.\n" +
        "- **Government steps:** reservation in local bodies, the Equal Remuneration Act, 1976, and the Nari Shakti Vandan Adhiniyam, 2023.\n" +
        "- For sports or other leadership, adapt the same idea: fixed posts, training and safe conditions.",
      formula: {
        label: "Three levers",
        latex: "\\text{Reservation law} + \\text{Party tickets} + \\text{Education and awareness}",
      },
      authoredExample: {
        prompt: "Suggest two ways to get more women to head village committees. (2 marks)",
        steps: [
          "Reserve a share of the chairperson posts for women, so that they get the chance to lead.",
          "Train the elected women in running meetings and budgets, and involve families so that they are allowed to act on their own.",
        ],
        answer: "Reserve posts and train women to use them",
      },
      pyqExampleId: "882fc194-4940-4d7c-b547-d136a3837be4",
      selfCheckExample: {
        prompt: "A party wants more women in its own state leadership. Name one thing it can do without waiting for a law.",
        steps: [
          "Parties decide who gets posts and tickets.",
          "They can set aside posts and tickets for women on their own.",
        ],
        answer: "Give women a fixed share of party posts and election tickets",
      },
      practiceSet: [
        { prompt: "Which level of government already reserves one third of seats for women?", answer: "Local government: panchayats and municipalities" },
        { prompt: "Which kind of measure is a fixed share of seats by law?", answer: "A legally binding reservation" },
      ],
      traps: [
        {
          title: "Writing only \"awareness\"",
          body: "A suggestion needs an action: who does what. Pair awareness with a law, a scheme or a party step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgr-education-work",
      name: "Measures for education, work and safety",
      intuition:
        "Match the measure to the gap. No school nearby: open one. No money: scholarship. Unequal pay: enforce the law. Fear: stronger action against violence.",
      definition:
        "- **Education:** schools near home with toilets and safe transport, scholarships, awareness drives.\n" +
        "- **Work:** equal pay for equal work, equal openings, skill training, sharing of household work.\n" +
        "- **Enterprise and technology:** easy loans through banks and self help groups, training and mentoring, technical education for girls.\n" +
        "- **Safety:** strict enforcement of laws against violence and harassment, legal awareness among women.\n" +
        "- Each suggestion should be a separate numbered point with a short reason.",
      formula: {
        label: "Fit the measure to the gap",
        latex: "\\text{Gap} \\rightarrow \\text{Action} \\rightarrow \\text{How it helps}",
      },
      authoredExample: {
        prompt: "Suggest two ways to help girls who leave school because the nearest high school is far. (2 marks)",
        steps: [
          "Open a high school within reach or run a safe bus, so that distance no longer keeps girls at home.",
          "Give a bicycle or travel stipend to poor families, so that cost is not a reason to stop.",
        ],
        answer: "Bring school close or make travel safe and affordable",
      },
      pyqExampleId: "5558666c-1738-41d0-b5b1-a579f2a49ddc",
      selfCheckExample: {
        prompt: "Which measure would help a woman who wishes to start a tailoring unit but has no money?",
        steps: [
          "Her problem is capital.",
          "A self help group or a bank loan on easy terms gives it, and training helps her run the unit.",
        ],
        answer: "Easy credit through a self help group or bank, with training",
      },
      practiceSet: [
        { prompt: "Name one measure to stop violence against women.", answer: "Strict enforcement of laws against domestic violence and harassment" },
        { prompt: "Name one change inside the home that helps women work outside.", answer: "Sharing household work between men and women" },
        { prompt: "Which law would you quote for equal wages?", answer: "The Equal Remuneration Act, 1976" },
      ],
      traps: [
        {
          title: "Repeating one idea in two points",
          body: "Scholarships and free books are both money help. For two marks give two different kinds of action.",
        },
        {
          title: "Ignoring the field named in the question",
          body: "If the stem says rural education, technology or entrepreneurship, fit your measure to that field.",
        },
      ],
    },
  ],
};
