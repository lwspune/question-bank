import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_GR_GENDER_NOTE: SubtopicNote = {
  subtopicName: "Gender and Politics",
  title: "Gender and Politics",
  oneLineDefinition:
    "Gender division is the unequal set of roles that society hands to men and women. It is not biology, and when women raised it in politics, laws on voting, wages and seats in elected bodies began to change.",
  whyItMatters:
    "5 questions. Two MCQs (2024 and 2026) asked what gender division means, and a 2026 blank asked the year the Nari Shakti Vandan Adhiniyam was passed. The 2025 paper set a 2-mark question on two features of an ideal woman, with an OR asking what a feminist movement is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxgr-gender-division",
      name: "Gender division: roles made by society, not by biology",
      intuition:
        "Nothing in a boy's body stops him from cooking, and nothing in a girl's body stops her from running a shop. Yet many families bring up boys and girls to believe that home work is for women and outside work is for men. That belief, not biology, is what the book calls gender division.",
      definition:
        "- **Gender division** is a **hierarchical social division** seen everywhere. People often think it is natural and cannot change, but it is **not based on biology**. It rests on **social expectations and stereotypes**.\n" +
        "- **Sexual division of labour:** women do the work inside the home (cooking, cleaning, washing, tailoring, looking after children) and men do the work outside. Men can do housework; they simply think it is for women. When such work is paid, men take it up: most tailors and hotel cooks are men.\n" +
        "- Women do work outside too. Village women fetch water, collect fuel and work in fields; poor women in towns work as domestic helpers; middle class women work in offices. But their work is **not valued** and gets no recognition.\n" +
        "- **Patriarchy** literally means rule by the father. It names a system that values men more and gives them power over women.\n" +
        "- The result: women are half of humanity, yet their role in **public life, especially politics**, is minimal in most societies.",
      table: {
        columns: ["Term", "What it means in this chapter"],
        rows: [
          { cells: ["Gender division", "Unequal roles that society assigns to men and women"] },
          { cells: ["Sexual division of labour", "Housework for women, work outside the home for men"] },
          { cells: ["Patriarchy", "A system that values men more and gives them power over women"] },
          { cells: ["Feminist", "A woman or a man who believes in equal rights and opportunities for women and men"] },
        ],
        caption: "Biological difference between men and women is NOT what gender division means.",
      },
      selfCheckExample: {
        prompt: "In a family, the father and son eat first while the mother and daughter cook and serve. Which idea from this chapter does this show, and is it based on biology?",
        steps: [
          "The work inside the home is left to the women of the family.",
          "This is the sexual division of labour, a part of gender division.",
          "Men are able to cook; they only think it is women's work, so it comes from social expectations.",
        ],
        answer: "Sexual division of labour (gender division). It is based on social expectations, not biology",
      },
      practiceSet: [
        { prompt: "What does the word patriarchy literally mean?", answer: "Rule by the father" },
        { prompt: "Give one example from the book showing that men will do household type work when it is paid.", answer: "Most tailors or cooks in hotels are men" },
        { prompt: "True or false: gender division is natural and cannot be changed.", answer: "False. It rests on social expectations and stereotypes, which can change" },
      ],
      pyqExampleId: "05923ce2-20bf-4614-81fd-a9ea60dff440",
      traps: [
        {
          title: "Picking biological difference",
          body: "The option about biological difference between men and women is the one a hurried student ticks. Gender division means the unequal roles society gives to men and women.",
        },
        {
          title: "Child sex ratio as the meaning",
          body: "An unequal child sex ratio is one result of preferring sons. It is a sign of gender inequality, not the meaning of gender division.",
        },
        {
          title: "Saying women do not work outside",
          body: "The book says most women do some paid work besides housework. The point is that their work is not valued, not that they stay at home.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxgr-feminist",
      name: "Women's movements, feminist movements and the ideal woman",
      intuition:
        "At first only men could vote or stand for office. Women in many countries organised and protested until that changed. Some groups went further and asked for equality inside the family too. Those are the feminist movements.",
      definition:
        "- Women in different parts of the world **organised and agitated for equal rights**, including the right to **vote**.\n" +
        "- These agitations demanded a better **political and legal status** for women and better **education and career** chances.\n" +
        "- **Feminist movements** are the more **radical women's movements**. They aim at **equality in personal and family life as well**, not only in public affairs.\n" +
        "- Gains: women now work as scientists, doctors, engineers, lawyers, managers and university teachers, jobs once thought unsuitable for them. In **Scandinavian countries** (Sweden, Norway, Finland) women take a very high part in public life.\n" +
        "- **Ideal woman (an opinion answer):** the book asks you to give your own image. Write two clear points, such as an educated, self-reliant woman who makes her own decisions, and one who takes part in public life and stands up for equal rights.",
      formula: {
        label: "A 2-mark 'What is' answer",
        latex: "\\text{Answer} = \\text{meaning in one line} + \\text{what it aims at or one example}",
      },
      authoredExample: {
        prompt: "What did women's agitations in different countries demand? (2 marks)",
        steps: [
          "Meaning: women in many countries organised and agitated for equal rights.",
          "Demand 1: the extension of voting rights to women.",
          "Demand 2: a better political and legal status, and better education and career opportunities.",
        ],
        answer: "Voting rights, a better political and legal status, and more chances in education and careers",
      },
      selfCheckExample: {
        prompt: "Who is a feminist, according to the book?",
        steps: [
          "A feminist is not only a woman: the book's word box says a woman or a man.",
          "The belief that marks a feminist is equal rights and opportunities for both.",
        ],
        answer: "A woman or a man who believes in equal rights and opportunities for women and men",
      },
      practiceSet: [
        { prompt: "Name the three Scandinavian countries the book names for high participation of women in public life.", answer: "Sweden, Norway and Finland" },
        { prompt: "Name two jobs the book says women now do that were once thought unsuitable for them.", answer: "Any two: scientist, doctor, engineer, lawyer, manager, college or university teacher" },
        { prompt: "Which right did women in many countries agitate to have extended to them?", answer: "The right to vote" },
      ],
      pyqExampleId: "9a13cc86-b305-404f-b6e1-fc9b50551f55",
      traps: [
        {
          title: "Feminism as women against men",
          body: "A feminist can be a man. The aim is equal rights and opportunities for both, not power for one side.",
        },
        {
          title: "Leaving out family life",
          body: "What makes a feminist movement more radical is that it seeks equality in personal and family life as well. An answer that names only voting rights misses that mark.",
        },
        {
          title: "One long point for two marks",
          body: "For the ideal woman question write two separate, numbered points. One long sentence often earns only one mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxgr-women-disadvantage",
      name: "How women in India still lag behind men",
      intuition:
        "India has made progress since Independence, but the numbers in the book show a society that is still male dominated: fewer women can read, girls drop out, women earn less for the same work, and fewer girls are born than boys.",
      definition:
        "- **Literacy:** only **54 per cent** of women against **76 per cent** of men.\n" +
        "- **Education:** girls do as well as boys in school, but fewer go for higher studies, because parents spend more on their sons' education.\n" +
        "- **Work and pay:** an average Indian woman works **one hour more** than a man every day, yet much of her work is unpaid. The **Equal Remuneration Act, 1976** says equal wages for equal work, but women are still paid less than men.\n" +
        "- **Child sex ratio** (girls per thousand boys): sex selective abortion brought it down to **919** (Census 2011), and below 850 or even 800 in some States.\n" +
        "- **Safety:** harassment, exploitation and domestic violence; urban areas have become particularly unsafe.",
      formula: {
        label: "A points answer on disadvantage",
        latex: "\\text{Area of life} \\rightarrow \\text{the fact from the book} \\rightarrow \\text{why it is unfair}",
      },
      authoredExample: {
        prompt: "Give two ways in which Indian women face disadvantage in work and pay.",
        steps: [
          "Area: work. An average woman works one hour more than a man every day, but most of her work is unpaid, so it is not valued.",
          "Area: pay. The Equal Remuneration Act, 1976 provides equal wages for equal work, yet in sports, cinema, factories and fields women are paid less than men for the same work.",
        ],
        answer: "Unpaid, unvalued extra work, and lower wages than men for the same work",
      },
      selfCheckExample: {
        prompt: "What is meant by child sex ratio, and what did the 2011 Census record for India?",
        steps: [
          "Child sex ratio is the number of girl children per thousand boys.",
          "Sex selective abortion pulled the figure down to 919 in the 2011 Census.",
        ],
        answer: "Girls per thousand boys; 919 in 2011",
      },
      practiceSet: [
        { prompt: "Which Act provides equal wages for equal work?", answer: "The Equal Remuneration Act, 1976" },
        { prompt: "Why do many girls drop out of higher studies, according to the book?", answer: "Parents prefer to spend their money on their sons' education" },
        { prompt: "What is the literacy rate among women given in the book?", answer: "54 per cent (against 76 per cent among men)" },
      ],
      traps: [
        {
          title: "Swapping the literacy figures",
          body: "Women 54 per cent, men 76 per cent. Writing them the other way round loses the point.",
        },
        {
          title: "Thinking the law ended unequal pay",
          body: "The Equal Remuneration Act of 1976 exists, but the book says women are still paid less in almost every field. Say both.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxgr-representation",
      name: "Women in elected bodies and reservation of seats",
      intuition:
        "Women's groups decided that their problems would not get enough attention until more women held power. The surest way is a law that sets aside seats for women, first in panchayats and now in the Lok Sabha.",
      definition:
        "- Women's share in India's legislatures has been very low. Elected women in the **Lok Sabha** reached **14.36 per cent** for the first time in **2019**; in the **State Assemblies** it is **less than 5 per cent**. India is among the bottom group of nations.\n" +
        "- Cabinets are largely all male, even when a woman is Chief Minister or Prime Minister.\n" +
        "- **Panchayati Raj:** **one-third** of seats in local bodies (**panchayats and municipalities**) are reserved for women. There are now **more than 10 lakh** elected women in rural and urban local bodies.\n" +
        "- A bill to reserve at least one-third of seats in the Lok Sabha and State Assemblies stayed pending for decades. The **Nari Shakti Vandan Adhiniyam (Women's Reservation Act)** was passed in **2023**: **33 per cent** of seats for women in the **Lok Sabha, State Legislative Assemblies and the Delhi Assembly**.\n" +
        "- The lesson of this section: disadvantaged groups do benefit when a social division becomes a **political issue**.",
      table: {
        columns: ["Body", "Women's share or reservation"],
        rows: [
          { cells: ["Lok Sabha (2019)", "14.36 per cent elected women, the highest so far"] },
          { cells: ["State Assemblies", "Less than 5 per cent"] },
          { cells: ["Panchayats and municipalities", "One-third of seats reserved; over 10 lakh women elected"] },
          {
            cells: ["Lok Sabha, State Assemblies, Delhi Assembly", "33 per cent of seats reserved by the Nari Shakti Vandan Adhiniyam"],
            pyqExampleId: "7a25fc1c-501d-49e2-bf32-291032eee398",
            noteAmber: "Board 2026 asked the year this Act was passed.",
          },
        ],
      },
      practiceSet: [
        { prompt: "What share of seats in panchayats and municipalities is reserved for women?", answer: "One-third" },
        { prompt: "What per cent of Lok Sabha members were women in 2019?", answer: "14.36 per cent" },
        { prompt: "Besides the Lok Sabha and State Assemblies, which other assembly does the Women's Reservation Act cover?", answer: "The Delhi Assembly" },
      ],
      pyqExampleId: "7a25fc1c-501d-49e2-bf32-291032eee398",
      traps: [
        {
          title: "Cabinets as reserved",
          body: "Seats are reserved in elected bodies: local bodies, and now the Lok Sabha and Assemblies. There is no reservation for women in cabinets.",
        },
        {
          title: "Mixing up the local and national figures",
          body: "One-third reservation in panchayats came first. Under 5 per cent is the share in State Assemblies, and 14.36 per cent the Lok Sabha share in 2019.",
        },
      ],
    },
  ],
};
