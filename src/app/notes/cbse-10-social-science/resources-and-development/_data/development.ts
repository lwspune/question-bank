import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_RD_DEVELOPMENT_NOTE: SubtopicNote = {
  subtopicName: "Development of Resources",
  title: "Development of Resources",
  oneLineDefinition:
    "Careless use of resources has brought shortage, inequality and damage to the planet, so the world now speaks of sustainable development and conservation.",
  whyItMatters:
    "10 questions. Board papers asked nine of them: a matching MCQ in 2023; in 2024 ways to conserve, sustainable development, Agenda 21 and Gandhiji's words; in 2025 equitable distribution and global ecology problems.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxrd-problems",
      name: "Problems of careless use and fair sharing",
      intuition:
        "Picture one water tank shared by a whole building. If two flats pump most of it for themselves, others go dry, the tank empties early and quarrels begin. The same happens with the earth's resources.",
      definition:
        "Three problems follow when resources are used as if they would never end:\n" +
        "- **Depletion:** stocks run down to satisfy the greed of a few.\n" +
        "- **Inequality:** resources collect in few hands, so society splits into rich and poor.\n" +
        "- **Ecological damage:** global warming, ozone layer depletion, pollution and land degradation.\n" +
        "**Why technology raises consumption:** it turns more materials into resources and lets people reach and extract more of them.\n" +
        "**Fair sharing** is needed for a good quality of life and for world peace.",
      formula: {
        label: "Chain of effects",
        latex: "\\text{careless use} \\rightarrow \\text{depletion and inequality} \\rightarrow \\text{ecological crisis}",
      },
      authoredExample: {
        prompt: "\"Indiscriminate use of resources has harmed both people and nature.\" Explain in three points.",
        steps: [
          "Resources have been used up to meet the greed of a few people.",
          "Their piling up with a few has divided society into those who have and those who do not.",
          "Nature has suffered through global warming, a thinner ozone layer, pollution and degraded land.",
        ],
        answer: "It has caused depletion, a rich and poor divide and global ecological crises.",
      },
      selfCheckExample: {
        prompt: "What may happen to the planet if a few countries go on using up most resources?",
        steps: ["The textbook warns that the future of the planet is in danger.", "Fair sharing is needed for global peace as well."],
        answer: "The future of the planet will be in danger.",
      },
      practiceSet: [
        { prompt: "What two segments does society divide into when resources collect in few hands?", answer: "The haves and the have nots (rich and poor)." },
        { prompt: "Name one ecological crisis linked to the upper atmosphere that careless use has caused.", answer: "Depletion of the ozone layer" },
      ],
      pyqExampleId: "24b7e060-ffb0-4202-a319-591e2bdcc9e1",
      traps: [
        {
          title: "Listing only pollution",
          body: "For problems of careless use, give the social ones too: depletion for a few and the split between rich and poor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxrd-conservation",
      name: "Why and how to conserve resources",
      intuition:
        "A family that spends its savings in one month has nothing left for the next. Conservation is spending nature's savings slowly, so that children still find something in the account.",
      definition:
        "- **Why:** irrational consumption and over-use lead to social, economic and environmental problems, while development cannot go on without resources.\n" +
        "- **How:** use only what is needed, cut waste, reuse and recycle, and conserve at every level from home to nation.\n" +
        "- **Gandhiji:** there is enough for everybody's need but not for anybody's greed. He blamed greedy individuals and exploitative modern technology, and preferred **production by the masses** to mass production.",
      formula: {
        label: "Answer plan for conservation",
        latex: "\\text{problem} \\rightarrow \\text{reason to conserve} \\rightarrow \\text{steps}",
      },
      authoredExample: {
        prompt: "How can students help to conserve resources in their school? Give three steps.",
        steps: [
          "Close taps after use and report leaks, so that water is not lost.",
          "Switch off lights and fans in empty rooms to save power.",
          "Use both sides of paper and send old paper for recycling.",
        ],
        answer: "Save water, save electricity and reuse or recycle paper.",
      },
      selfCheckExample: {
        prompt: "Why is conservation needed even though development depends on using resources?",
        steps: ["Development cannot happen without resources.", "Over-use brings social, economic and environmental problems, so use has to be careful."],
        answer: "Because over-use harms society, the economy and the environment, which also hurts development.",
      },
      practiceSet: [
        { prompt: "Name the kind of production Gandhiji opposed.", answer: "Mass production" },
        { prompt: "Suggest one step a household can take to conserve water.", answer: "Harvest rain water or reuse kitchen water for plants." },
      ],
      pyqExampleId: "98c393e3-556b-42c7-a491-5428a42d630c",
      traps: [
        {
          title: "Quoting without analysing",
          body: "When a question quotes Gandhiji and says \"analyse\", explain the reasons behind the line: greed, exploitative technology and mass production.",
        },
        {
          title: "Conservation as not using at all",
          body: "Conservation means careful and planned use. Saying \"we should stop using resources\" loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxrd-earth-summit",
      name: "Sustainable development, Rio summit and Agenda 21",
      intuition:
        "Think of a source-based set as a treasure hunt: most answers sit inside the passage. Knowing the few years and names lets you find them in seconds.",
      definition:
        "- **Sustainable development:** development without harming the environment, where today's development does not compromise the needs of future generations.\n" +
        "- **Outcomes of Rio 1992:** declaration on climate change and biological diversity, endorsement of the Forest Principles, and adoption of **Agenda 21**.\n" +
        "- **Agenda 21:** a plan to fight environmental damage, poverty and disease through global cooperation; each local government is to draw up its own.",
      table: {
        columns: ["Year", "Who or what", "What to remember"],
        rows: [
          { cells: ["1968", "Club of Rome", "First systematic international call to conserve resources"] },
          { cells: ["1974", "Schumacher, Small is Beautiful", "Put Gandhian thought forward again"] },
          { cells: ["1987", "Brundtland Commission Report", "Brought in sustainable development; book: Our Common Future"] },
          {
            cells: ["1992", "Earth Summit, Rio de Janeiro", "More than 100 heads of state; Agenda 21"],
            noteAmber: "Board 2024 set a passage and asked the meaning of sustainable development, the Agenda 21 conference and two outcomes.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What was the Rio summit of June 1992 called together to deal with?",
        steps: ["It was convened for urgent problems of environmental protection and of social and economic development at the global level."],
        answer: "Environmental protection and socio-economic development at the global level.",
      },
      practiceSet: [
        { prompt: "In which country is Rio de Janeiro?", answer: "Brazil" },
        { prompt: "Which commission's report gave the world the idea of sustainable development?", answer: "The Brundtland Commission" },
        { prompt: "What should every local government draw up under Agenda 21?", answer: "Its own local Agenda 21" },
      ],
      pyqExampleId: "98a3c51c-e49f-435f-a694-829973c31ba8",
      traps: [
        {
          title: "Leaving out the future",
          body: "A definition of sustainable development needs both halves: no damage to the environment, and the needs of future generations kept safe.",
        },
        {
          title: "Mixing up the reports",
          body: "Brundtland (1987) gave the idea of sustainable development. Rio (1992) adopted Agenda 21.",
        },
      ],
    },
  ],
};
