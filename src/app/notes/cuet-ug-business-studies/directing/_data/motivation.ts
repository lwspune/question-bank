import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_DI_MOTIVATION_NOTE: SubtopicNote = {
  subtopicName: "Motivation and Incentives",
  title: "Motivation and Incentives",
  oneLineDefinition:
    "What motivation is, the motivation process, Maslow's hierarchy of needs, and the financial and non-financial incentives that motivate employees.",
  whyItMatters:
    "This page has 11 questions from every year 2023 to 2026, 9 EASY, 1 MODERATE and 1 HARD. Six of them came in 2026, four from one case about three friends choosing their jobs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsdi-process",
      name: "Motivation and the motivation process",
      intuition:
        "Motivation starts with a need that is not met. The need creates an inner restlessness that pushes a person to act until the need is met.",
      definition:
        "- **Motivation** is the process of stimulating or **inducing people to act in a desired manner** to achieve organisational goals.\n" +
        "- **Motive** is the inner state that moves a person towards a goal; a **motivator** is the technique used to motivate, such as pay, promotion or praise.\n" +
        "- **Process:** **unsatisfied need** → **tension** → **drives** → **search behaviour** → **satisfied need** → **reduction of tension**.\n" +
        "- **Features:** it is an **internal feeling**; it produces **goal-directed behaviour**; it can be **positive** (rewards) or **negative** (punishment, fear); and it is a **complex process**, since people differ in their needs.\n" +
        "- **Importance:** it **improves performance**; it helps to **change negative or indifferent attitudes** of employees into positive ones; it **reduces employee turnover** and **absenteeism**; and it helps managers **introduce changes** smoothly.",
      table: {
        columns: ["Stage", "What happens"],
        rows: [
          { cells: ["Unsatisfied need", "Something the person lacks"] },
          { cells: ["Tension", "Restlessness from the unmet need"] },
          { cells: ["Drives", "Inner urges to act"] },
          { cells: ["Search behaviour", "Looking for ways to meet the need"] },
          { cells: ["Satisfied need", "The need is met"] },
          { cells: ["Reduction of tension", "The person is at ease again"] },
        ],
      },
      selfCheckExample: {
        prompt: "A factory where workers are well motivated finds that fewer of them leave the job each year. Which point of importance of motivation does this show?",
        steps: ["Fewer people leaving means lower employee turnover."],
        answer: "Motivation reduces employee turnover",
      },
      practiceSet: [
        { prompt: "Which stage of the motivation process comes just before search behaviour?", answer: "Drives" },
        { prompt: "Is the threat of a pay cut positive or negative motivation?", answer: "Negative motivation" },
        { prompt: "What is a technique used to motivate people called?", answer: "A motivator" },
      ],
      pyqExampleId: "99607c5b-1cda-4766-8d3f-84564866fea1",
      traps: [
        {
          title: "Tension comes before drives",
          body: "An unmet need first creates tension, and the tension then sets up drives that push the person to act.",
        },
        {
          title: "Motive, motivation, motivator",
          body: "A motive is the inner state, motivation is the process, and a motivator is the technique used, such as a promotion.",
        },
        {
          title: "Motivation is internal",
          body: "A manager can offer motivators, but motivation itself is a feeling inside the person.",
        },
        {
          title: "Negative motivation exists",
          body: "Motivation is not only rewards; fear of punishment or loss is negative motivation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsdi-maslow",
      name: "Maslow's hierarchy of needs",
      intuition:
        "Abraham Maslow arranged human needs in five levels. A person first looks to the lowest unmet level, and only when it is met does the next level start to matter.",
      definition:
        "- **1. Physiological needs:** the most basic needs for survival, such as **hunger, thirst, shelter and sleep**; at work, the basic salary.\n" +
        "- **2. Safety and security needs:** protection from physical and emotional harm, such as **job security, stability of income and pension plans**.\n" +
        "- **3. Belongingness (affiliation) needs:** affection, a sense of belonging, acceptance and friendship.\n" +
        "- **4. Esteem needs:** **self-respect, autonomy, status, recognition and attention**.\n" +
        "- **5. Self-actualisation needs:** the highest level, the **drive to become what one is capable of becoming**, including growth and self-fulfilment.\n" +
        "- **Assumptions:** people's behaviour depends on their needs; needs are in a hierarchical order; a **satisfied need no longer motivates**; and a person moves to the next level only when the lower need is satisfied.",
      table: {
        columns: ["Level", "Need", "Example at work"],
        rows: [
          { cells: ["1 (lowest)", "Physiological", "Basic salary"] },
          { cells: ["2", "Safety and security", "A permanent job"] },
          { cells: ["3", "Belongingness", "Friendly colleagues"] },
          { cells: ["4", "Esteem", "A title and recognition"] },
          { cells: ["5 (highest)", "Self-actualisation", "Growing to one's full potential"] },
        ],
      },
      selfCheckExample: {
        prompt: "A well-paid, secure employee now values being accepted and liked by her team above everything else. Which level of Maslow's hierarchy is she at?",
        steps: ["Acceptance and friendship are belongingness needs."],
        answer: "Belongingness (affiliation) needs",
      },
      practiceSet: [
        { prompt: "Which is the highest level in Maslow's hierarchy?", answer: "Self-actualisation needs" },
        { prompt: "What is another name for belongingness needs?", answer: "Affiliation needs" },
        { prompt: "Does a satisfied need still motivate, according to Maslow?", answer: "No" },
      ],
      pyqExampleId: "8ae6c86f-2aab-4ea7-a28a-262084739ce8",
      traps: [
        {
          title: "A met need stops motivating",
          body: "Once a need is satisfied it no longer drives behaviour; the next unmet level takes over.",
        },
        {
          title: "Climb one level at a time",
          body: "Maslow assumed a person moves up only after the lower need is reasonably satisfied.",
        },
        {
          title: "Belongingness is affiliation",
          body: "The third level goes by two names, belongingness and affiliation; both mean the need for acceptance and friendship.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsdi-incentives",
      name: "Financial and non-financial incentives",
      intuition:
        "Incentives are the means managers use to motivate. Some are paid in money; others satisfy the higher needs for status, growth and a good place to work.",
      definition:
        "- **Financial incentives:** pay and allowances, productivity-linked wage incentives, bonus, profit sharing, co-partnership or stock option, **retirement benefits** (provident fund, pension, gratuity) and **perquisites** (car allowance, housing, medical aid).\n" +
        "- **Status:** the ranking of positions in the organisation, carrying authority, prestige and power.\n" +
        "- **Organisational climate:** the characteristics of the organisation that set it apart, such as **individual autonomy**, reward orientation, consideration to employees and risk-taking.\n" +
        "- **Career advancement opportunity:** suitable skill development programmes and a sound **promotion policy**, so employees can grow to higher levels.\n" +
        "- **Job enrichment:** designing jobs with **greater variety** of work content, **autonomy**, and the **opportunity for personal growth** and a **meaningful work experience**.\n" +
        "- **Employee recognition programmes:** acknowledging and appreciating employees' good work, such as an employee of the month award.\n" +
        "- **Job security:** stability of employment and income.\n" +
        "- **Employee participation:** involving employees in decision making; **employee empowerment:** giving them more autonomy and powers.",
      table: {
        columns: ["Financial", "Non-financial"],
        rows: [
          { cells: ["Pay and allowances", "Status"] },
          { cells: ["Bonus and profit sharing", "Organisational climate"] },
          { cells: ["Stock option", "Career advancement opportunity"] },
          { cells: ["Retirement benefits", "Job enrichment"] },
          { cells: ["Perquisites", "Employee recognition programmes"] },
        ],
      },
      selfCheckExample: {
        prompt: "A hotel puts up the photograph of its best staff member every month and announces the name at the staff meeting. Which incentive is this?",
        steps: ["Good work is publicly acknowledged."],
        answer: "Employee recognition programmes, a non-financial incentive",
      },
      practiceSet: [
        { prompt: "Are perquisites such as housing a financial or a non-financial incentive?", answer: "Financial" },
        { prompt: "Which incentive gives employees shares at a price below market value?", answer: "Co-partnership or stock option" },
        { prompt: "Is status a financial or a non-financial incentive?", answer: "Non-financial" },
      ],
      pyqExampleId: "745e50cb-ba52-41e7-97e7-c60899f01e7f",
      traps: [
        {
          title: "Perquisites are financial",
          body: "Free housing, a car or medical aid cost the firm money and are financial incentives, even though no cash is paid.",
        },
        {
          title: "Retirement benefits are financial",
          body: "Provident fund, pension and gratuity are paid in money after service, so they are financial incentives.",
        },
        {
          title: "Recognition needs no money",
          body: "An award or public praise costs little but satisfies esteem needs, which makes it a non-financial incentive.",
        },
      ],
    },
  ],
};
