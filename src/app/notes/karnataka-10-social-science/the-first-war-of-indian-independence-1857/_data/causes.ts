import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_FW_CAUSES_NOTE: SubtopicNote = {
  subtopicName: "Causes of the Revolt",
  title: "Causes of the First War of Indian Independence",
  oneLineDefinition:
    "The revolt of 1857 grew out of anger at British rule: rulers lost their states, farmers and artisans lost their living, people feared for their religion, and the sepoys were angry about pay and the new cartridges.",
  whyItMatters:
    "2 questions: a 4-mark answer in 2023 on the political and economic causes together, and a 3-mark answer in 2026 on the economic causes alone.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxfw-political",
      name: "Political causes: states taken, rulers insulted",
      intuition:
        "Think of the Indian rulers first. One by one the Company took their kingdoms, stopped their pensions and insulted their titles. A ruler who loses everything has a reason to fight, and his soldiers and servants lose their jobs with him.",
      definition:
        "- **Doctrine of Lapse:** Lord Dalhousie's rule that a state whose ruler died without a natural son passed to the Company. An adopted son could not take the throne. **Satara, Jhansi and Nagpur** were taken this way.\n" +
        "- **Awadh** was taken over on the charge that its ruler governed badly (misrule).\n" +
        "- The **pensions and titles** of many rulers were stopped. **Nana Saheb**, the adopted son of the last Peshwa, lost his pension.\n" +
        "- The **Mughal emperor** was insulted: he was told that his successors would not be called emperors.\n" +
        "- Indians were kept out of the **higher posts** in the government.",
      formula: {
        label: "How a political cause is written",
        latex: "\\text{British step} \\rightarrow \\text{who lost} \\rightarrow \\text{why they joined the revolt}",
      },
      authoredExample: {
        prompt: "How did the Doctrine of Lapse add to the anger against the British? Give one example.",
        steps: [
          "Name the rule: under the Doctrine of Lapse, a state whose ruler had no natural son passed to the Company.",
          "Say what it changed: an adopted son could no longer become the ruler.",
          "Give an example: Jhansi was taken this way, so its queen turned against the British.",
          "End with the result: rulers who had lost their states became leaders of the revolt.",
        ],
        answer: "It took away states like Jhansi whose rulers had no natural heir, so the families of those rulers turned against the British",
      },
      selfCheckExample: {
        prompt: "Why was Nana Saheb angry with the British?",
        steps: [
          "Nana Saheb was the adopted son of the last Peshwa.",
          "The British refused to continue the pension of the Peshwa to him.",
        ],
        answer: "The British stopped the pension he expected as the adopted son of the last Peshwa",
      },
      practiceSet: [
        { prompt: "Which Governor General brought in the Doctrine of Lapse?", answer: "Lord Dalhousie" },
        { prompt: "Name three states taken under the Doctrine of Lapse.", answer: "Satara, Jhansi and Nagpur" },
        { prompt: "On what charge did the British take over Awadh?", answer: "On the charge of misrule (bad government)" },
        { prompt: "How did the British insult the Mughal emperor?", answer: "They said his successors would not be called emperors" },
      ],
      pyqExampleId: "89918eac-47ff-4bc5-95a8-ae70805e98d5",
      traps: [
        {
          title: "Taking Awadh under the Doctrine of Lapse",
          body: "Awadh had a ruler, and it was taken on the charge of misrule. Satara, Jhansi and Nagpur are the examples of the Doctrine of Lapse. Keep the two reasons apart.",
        },
        {
          title: "Mixing political and economic points",
          body: "When a question asks both, write two headings. Lost states, pensions, titles and posts are political. Lost trade, crafts, land and wealth are economic. Points under the wrong heading lose marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxfw-economic",
      name: "Economic causes: farmers, artisans and wealth",
      intuition:
        "Now think of ordinary people. British rule made the farmer pay more tax, put the weaver out of work and sent India's money to England. Hunger and debt made them ready to join the soldiers.",
      definition:
        "- **Farmers:** the new land revenue systems fixed a **heavy tax** in cash. Farmers became poor and fell into **debt**.\n" +
        "- **Artisans:** cheap **machine-made British goods** ruined Indian **handicrafts and cottage industries**, and artisans lost their living.\n" +
        "- **Landlords:** many **zamindars** and landlords lost their lands and privileges.\n" +
        "- **Jobs:** soldiers and officials of the annexed states lost their work.\n" +
        "- **Drain of wealth:** India's wealth went to England through trade and taxes, and poverty and famines spread.",
      formula: {
        label: "One point for each group that suffered",
        latex: "\\text{Farmers} + \\text{Artisans} + \\text{Landlords} + \\text{Drain of wealth}",
      },
      authoredExample: {
        prompt: "Why did the weavers of India join the anger against the British in 1857?",
        steps: [
          "British factories made cloth by machine.",
          "This cloth was cheap and was sold all over India.",
          "Indian hand-woven cloth could not compete, so the weavers lost their market.",
          "Without work they became poor, and they blamed British rule.",
        ],
        answer: "Cheap machine-made British cloth destroyed their handicraft, so they lost their living",
      },
      selfCheckExample: {
        prompt: "How did British land revenue policy turn farmers against the Company?",
        steps: [
          "The tax on land was set very high and had to be paid in cash.",
          "Farmers borrowed to pay it and fell into debt.",
        ],
        answer: "The heavy tax made farmers poor and indebted, so they were angry with British rule",
      },
      practiceSet: [
        { prompt: "What ruined Indian handicrafts and cottage industries under British rule?", answer: "Cheap machine-made goods from Britain" },
        { prompt: "What is meant by the drain of wealth?", answer: "India's wealth flowing to England through trade and taxes" },
        { prompt: "Which group lost its lands and privileges under the British land policies?", answer: "The zamindars and landlords" },
      ],
      pyqExampleId: "4050d3ef-88ac-434c-9d65-81050ad25054",
      traps: [
        {
          title: "Writing only about farmers",
          body: "Farmers are one point, not the whole answer. A 3-mark answer needs at least three groups: farmers, artisans, landlords, or the drain of wealth.",
        },
        {
          title: "Calling the greased cartridges an economic cause",
          body: "The cartridges hurt the sepoys' religion. They are the immediate cause, not an economic one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxfw-other-causes",
      name: "Social, religious and military causes, and the spark",
      intuition:
        "Political and economic anger had built up for years. What made the soldiers act in 1857 was the fear that the British meant to destroy their religion and caste. The new cartridges turned that fear into a revolt.",
      definition:
        "- **Social and religious:** Christian missionaries tried to convert people. Laws such as the ban on **sati** and the **Widow Remarriage Act (1856)** were seen as interference in Indian customs.\n" +
        "- **Military:** Indian sepoys got low pay and no chance of high rank, while British soldiers were paid more. A new rule said sepoys could be sent overseas, which many thought would break their caste.\n" +
        "- **The immediate cause (the spark):** the new **Enfield rifle** used cartridges that were said to be greased with the **fat of cows and pigs**. The sepoy had to bite the cartridge open, which hurt both Hindus and Muslims.\n" +
        "- **Mangal Pandey**, a sepoy at **Barrackpore**, attacked his officers in **March 1857**. The revolt began at **Meerut on 10 May 1857**.",
      formula: {
        label: "Long-term causes and the spark",
        latex: "\\text{Long-term anger} + \\text{Greased cartridges} \\rightarrow \\text{Revolt at Meerut}",
      },
      authoredExample: {
        prompt: "Why are the greased cartridges called the immediate cause of the revolt of 1857?",
        steps: [
          "The long-term causes (lost states, poverty, fear for religion) had built up over many years.",
          "In 1857 the sepoys were given cartridges said to be greased with the fat of cows and pigs.",
          "Biting them would hurt the religion of both Hindu and Muslim sepoys.",
          "This last insult made the sepoys rise at once, so it is the immediate cause.",
        ],
        answer: "It was the final insult that set off the revolt at once, on top of anger that had built up for years",
      },
      selfCheckExample: {
        prompt: "Why did many sepoys object to being sent overseas?",
        steps: [
          "Crossing the sea was believed to break caste rules.",
          "So a rule allowing service overseas seemed an attack on their religion.",
        ],
        answer: "They believed that crossing the sea would make them lose their caste",
      },
      practiceSet: [
        { prompt: "At which place did the revolt of 1857 begin?", answer: "Meerut" },
        { prompt: "Which sepoy attacked his officers at Barrackpore in March 1857?", answer: "Mangal Pandey" },
        { prompt: "Name the rifle whose cartridges set off the revolt.", answer: "The Enfield rifle" },
      ],
      traps: [
        {
          title: "Starting the revolt at Barrackpore",
          body: "Mangal Pandey's attack at Barrackpore came first, in March 1857, but the revolt itself began at Meerut on 10 May 1857.",
        },
        {
          title: "Saying the cartridges were the only cause",
          body: "The cartridges were only the spark. An answer on the causes must also give the political, economic and religious reasons that had built up before.",
        },
      ],
    },
  ],
};
