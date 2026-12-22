import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_GR_WOMEN_NOTE: SubtopicNote = {
  subtopicName: "Gender and Politics",
  title: "Gender and Politics",
  oneLineDefinition:
    "The gender division comes from social expectations, not biology; India is still a patriarchal society where women lag behind in education, pay and safety, and are few in legislatures.",
  whyItMatters:
    "5 questions, half the chapter. The MCQs of 2023 and 2026 both asked the word for a person who believes in equal rights for women and men (feminist). The written ones: women's representation in politics (3 marks, 2023), two forms of discrimination against women (2 marks, 2024), and how women face discrimination in a patriarchal society (4 marks, 2025). Learn the terms exactly and the facts of discrimination as separate points.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxgr-feminism",
      name: "Gender division and the words for it",
      intuition:
        "Who cooks and who earns in a family is not decided by the body we are born with. It is decided by what society expects. When people saw that, they started asking for equal rights in politics, at work and at home.",
      definition:
        "- **Gender division** is a form of **hierarchical social division** found everywhere. It is often taken as natural and unchangeable, but it rests on **social expectations and stereotypes**, not on biology.\n" +
        "- Boys and girls are brought up to believe that women's main job is to run the home and bring up children, while men work outside. In many families women do all the work inside the home, or organise it through domestic helpers.\n" +
        "- Women have long worked outside the home too, but their work in public life was little valued. **Women's movements** in many countries asked for equal rights: the vote, political and legal status, and education and career chances. The more radical ones, which also wanted equality in personal and family life, are called **feminist movements**.\n" +
        "- In the **Scandinavian countries** (Sweden, Norway and Finland), women's share in public life is very high.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          {
            cells: ["Feminist", "A woman or a man who believes in equal rights and opportunities for women and men"],
            noteAmber: "Board 2023 and Board 2026 both asked this word as an MCQ. The wrong options were communalist, casteist, secularist and dictatorship.",
            pyqExampleId: "204485ea-7a1e-49a2-8e44-420d77b61413",
          },
          { cells: ["Patriarchy", "Literally rule by the father: a system that values men more and gives them power over women"] },
          { cells: ["Sexual division of labour", "A system in which all work inside the home is done by the women of the family or organised by them through domestic helpers"] },
          { cells: ["Feminist movements", "Radical women's movements that aimed at equality in personal and family life as well"] },
        ],
      },
      practiceSet: [
        { prompt: "What is patriarchy?", answer: "Literally rule by the father: a system that values men more and gives them power over women" },
        { prompt: "Is the gender division based on biology?", answer: "No. It is based on social expectations and stereotypes" },
        { prompt: "Name the countries where women's participation in public life is very high.", answer: "The Scandinavian countries, such as Sweden, Norway and Finland" },
      ],
      pyqExampleId: "b6fa6c43-a0ea-4beb-9c8f-dbd596a205e1",
      traps: [
        {
          title: "Feminist means a woman only",
          body: "A feminist can be a woman or a man. The word is about believing in equal rights and opportunities for both.",
        },
        {
          title: "Feminist mixed up with secularist",
          body: "A secularist keeps religion out of the state's favour; a casteist treats caste as the basis of community. Only a feminist is about equality between women and men.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxgr-discrimination",
      name: "How women face discrimination",
      intuition:
        "Look at a home where the mother works from dawn to night but says \"I don't work, I am a housewife\". Her work has no wage, so nobody counts it. That one picture explains much of why women are valued less.",
      definition:
        "- Indian society is still **male dominated, or patriarchal**. Women face disadvantage, discrimination and oppression in many ways.\n" +
        "- **Education:** the literacy rate is only **54 per cent** among women against **76 per cent** among men. Fewer girls go on to higher studies. Girls do as well as boys at school, but they drop out because parents spend more on their sons' education.\n" +
        "- **Jobs and pay:** few women are in highly paid, valued jobs. An Indian woman works on average **one hour more** than a man every day, yet much of her work is unpaid and so not valued. The **Equal Remuneration Act, 1976** says equal wages should be paid for equal work, but in almost every field, from sports and cinema to factories and fields, women are paid less.\n" +
        "- **Sex ratio:** many parents want sons and have the girl child aborted before birth. This **sex-selective abortion** brought the **child sex ratio** (girl children per thousand boys) down to **919**.\n" +
        "- **Safety:** women face harassment, exploitation and violence, in cities and even at home (domestic violence).\n" +
        "- **For a 4-mark answer**, begin with \"India is a patriarchal society\" and give one point each on education, work and pay, sex ratio, safety and politics.",
      formula: {
        label: "A 4-mark answer on discrimination",
        latex: "\\text{patriarchal society} \\rightarrow \\text{lower literacy} + \\text{unequal pay and unpaid work} + \\text{low child sex ratio} + \\text{violence} + \\text{few women in legislatures}",
      },
      authoredExample: {
        prompt: "An Indian woman works about one hour more than a man every day, yet her work is often not valued. Explain why, and say what the law says about her pay.",
        steps: [
          "Much of a woman's work is household work: cooking, cleaning, washing, fetching water and caring for children and elders.",
          "This work is not paid, so it is not counted and not valued, even though it fills her day.",
          "The Equal Remuneration Act, 1976 says equal wages should be paid for equal work.",
          "Yet in almost all areas, from sports and cinema to factories and fields, women are paid less than men for the same work.",
        ],
        answer: "Her household work is unpaid and so not valued; the Equal Remuneration Act, 1976 promises equal pay, but women still earn less",
      },
      selfCheckExample: {
        prompt: "What is the child sex ratio, and why did it fall in India?",
        steps: [
          "It is the number of girl children per thousand boys.",
          "Many parents prefer sons and have the girl child aborted before birth, so the ratio fell to 919.",
        ],
        answer: "Girls per thousand boys; it fell to 919 because of sex-selective abortion",
      },
      practiceSet: [
        { prompt: "What is the literacy rate among women, and among men?", answer: "54 per cent among women and 76 per cent among men" },
        { prompt: "Why do many girls drop out of school even though they do as well as boys?", answer: "Parents prefer to spend their resources on their sons' education" },
        { prompt: "Which Act provides equal wages for equal work?", answer: "The Equal Remuneration Act, 1976" },
      ],
      pyqExampleId: "66f0bd57-5b2b-47ef-b676-ade315a108dc",
      traps: [
        {
          title: "The law named the Equal Wages Act",
          body: "The Act is the Equal Remuneration Act, 1976. Write its exact name.",
        },
        {
          title: "Girls drop out because they do badly",
          body: "Girls perform as well as boys, sometimes better. They drop out because parents spend more on boys' education.",
        },
        {
          title: "Housework counted as no work",
          body: "Household work is real work that fills a woman's day. It is unpaid, which is why it is not valued, not because it is small.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxgr-representation",
      name: "Women in elected bodies",
      intuition:
        "Problems are solved faster when the people who face them sit where decisions are made. Women's movements concluded that unless women control power, their problems will not get enough attention.",
      definition:
        "- Women's issues are not given enough attention. So many feminists and women's movements say that unless women **control power**, their problems will be ignored. One way is to have **more women as elected representatives**.\n" +
        "- In India the share of women in legislatures has been **very low**. India is in the **bottom group** of nations here, behind the averages for several developing countries of Africa and Latin America. Even cabinets are largely all-male when a woman is Chief Minister or Prime Minister.\n" +
        "- A fix is to make a fair share of women in elected bodies **legally binding**. Panchayati Raj did this for local bodies.\n" +
        "- The gender division shows that **disadvantaged groups gain** when a social division becomes a political issue.\n" +
        "- **For 3 marks** on women's representation: the low share in the Lok Sabha and assemblies, the one-third reservation in local bodies with its result, and the new Act for the legislatures.",
      table: {
        columns: ["Elected body", "Women's place"],
        rows: [
          {
            cells: ["Lok Sabha", "Elected women touched 14.36 per cent of its strength for the first time in 2019"],
            noteAmber: "Board 2023 asked for your views on women's representation in politics, for 3 marks.",
          },
          { cells: ["State assemblies", "Less than 5 per cent women"] },
          { cells: ["Panchayats and municipalities", "One-third of seats reserved for women; more than 10 lakh elected women representatives"] },
          { cells: ["Lok Sabha, State Assemblies and Delhi Assembly", "The Nari Shakti Vandan Adhiniyam (Women's Reservation Act, 2023) gives 33 per cent of seats to women"] },
        ],
      },
      practiceSet: [
        { prompt: "What share of seats in panchayats and municipalities is reserved for women?", answer: "One-third" },
        { prompt: "What is the other name of the Women's Reservation Act, 2023?", answer: "The Nari Shakti Vandan Adhiniyam" },
        { prompt: "Why do women's movements want more women as elected representatives?", answer: "Unless women control power, their problems will not get adequate attention" },
      ],
      pyqExampleId: "b2101b89-3a0e-4a6d-bccf-75eb2f139b4e",
      traps: [
        {
          title: "Reservation in Parliament dated with the panchayats",
          body: "One-third reservation in local bodies came with Panchayati Raj. Reservation of 33 per cent in the Lok Sabha and State Assemblies came only with the Act of 2023.",
        },
        {
          title: "India called a leader in women's representation",
          body: "India is in the bottom group of nations, behind the averages of several developing countries of Africa and Latin America.",
        },
      ],
    },
  ],
};
