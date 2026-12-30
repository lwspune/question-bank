import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_DV_SUSTAINABILITY_NOTE: SubtopicNote = {
  subtopicName: "Sustainability of Development",
  title: "Development That Can Last",
  oneLineDefinition:
    "Development is sustainable when it meets present needs without damaging the environment or the ability of future generations to meet theirs.",
  whyItMatters:
    "17 questions, 13 of them from board papers between 2022 and 2026. This is the part of the chapter asked most often as a long answer: 3 mark answers in 2023, 2024 and 2026, and 5 mark answers in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxdv-meaning",
      name: "Why development has to be sustainable",
      intuition:
        "If we use up today what our grandchildren will need, the good life we have cannot continue.",
      definition:
        "- **Sustainable development:** development without damaging the environment, meeting present needs without compromising the needs of future generations.\n" +
        "- Since the second half of the twentieth century scientists have warned that present types and levels of development are **not sustainable**.\n" +
        "- Three reasons to write: renewable resources are **overused**; non-renewable resources will be **exhausted**; damage to the environment **does not stop at borders**.\n" +
        "- A 3 mark answer: meaning, then two or three reasons, each with an example.",
      authoredExample: {
        prompt: "Say whether each practice can continue for generations: (a) planting a tree for every tree cut; (b) pumping a well dry every summer; (c) burning more coal each year. Give a reason for each. (3 marks)",
        steps: [
          "(a) Yes: the forest is renewed as fast as it is used.",
          "(b) No: water is taken faster than it is refilled.",
          "(c) No: coal is a fixed stock and burning it pollutes the air.",
        ],
        answer: "Only (a) is sustainable",
      },
      selfCheckExample: {
        prompt: "A village cuts its forest much faster than trees regrow. Which kind of resource is misused and why does it matter?",
        steps: ["Trees regrow, so forests are renewable.", "Cutting faster than regrowth is overuse, and future villagers lose the forest."],
        answer: "A renewable resource is being overused, so it may not last",
      },
      practiceSet: [
        { prompt: "Define sustainable development in one line.", answer: "Development that meets present needs without harming the ability of future generations to meet theirs" },
        { prompt: "Name the two kinds of resources in this discussion.", answer: "Renewable and non-renewable" },
        { prompt: "Who is put at risk when a resource is used up today?", answer: "Future generations" },
      ],
      pyqExampleId: "c75c2659-7333-40aa-8d6f-19d7f78f0cdd",
      traps: [
        {
          title: "Stopping at the definition",
          body: "A 3 mark question wants an example too. Add groundwater or crude oil with one line on what happens to it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxdv-groundwater",
      name: "Groundwater: a renewable resource under threat",
      intuition:
        "Rain tops up the water under the ground. If pumps take out more than rain puts back, wells run lower every year.",
      definition:
        "- Renewable resources are **replenished by nature**, yet can still be **overused**.\n" +
        "- About **300 districts** reported a fall in water level of **over 4 metres in 20 years**.\n" +
        "- Nearly **one third** of the country overuses its groundwater; in another 25 years it could be **60 per cent**.\n" +
        "- Overuse is heavy in **Punjab and Western Uttar Pradesh**, the hard rock plateau of central and south India, some coastal areas and fast growing towns.",
      authoredExample: {
        prompt: "Can a farming area grow without overusing its groundwater? Suggest three steps. (3 marks)",
        steps: [
          "Grow crops that need less water where the water level is falling.",
          "Use water saving irrigation instead of flooding the fields.",
          "Harvest rainwater and recharge the ground, so more is put back.",
          "The aim is to draw no more than rain replaces.",
        ],
        answer: "Yes, by using less water and putting more back",
      },
      selfCheckExample: {
        prompt: "A district's wells have gone down 5 metres in 20 years. Is it fair to say water use there is sustainable?",
        steps: ["A falling level means more is drawn than rain replaces.", "That cannot go on for ever."],
        answer: "No, the district is overusing its groundwater",
      },
      practiceSet: [
        { prompt: "What refills groundwater?", answer: "Rain" },
        { prompt: "Name two regions with heavy overuse of groundwater.", answer: "Punjab and Western Uttar Pradesh" },
        { prompt: "If present use continues, what share of the country may overuse groundwater in 25 more years?", answer: "About 60 per cent" },
      ],
      pyqExampleId: "0f332b62-11d0-4b78-b39f-a9eb42af82ac",
      traps: [
        {
          title: "Calling groundwater non-renewable",
          body: "Groundwater is renewable. The trouble is that we take it faster than it is renewed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxdv-crude-oil",
      name: "Crude oil: a fixed stock",
      intuition:
        "No rain refills an oil field. We find new stocks now and then, but even those will be used up.",
      definition:
        "- **Non-renewable resources** have a fixed stock and get exhausted after some years of use.\n" +
        "- India **imports** oil because its own stocks are not enough, so a rise in price is a burden on everyone.\n" +
        "- A country with small reserves, such as the USA, may try to secure oil by military or economic power.",
      table: {
        columns: ["Region", "Reserves in 2017 (thousand million barrels)", "Years the reserves would last"],
        rows: [
          { cells: ["Middle East", "808", "70"] },
          { cells: ["United States of America", "50", "10.5"] },
          {
            cells: ["World", "1697", "50.2"],
            noteAmber: "Board 2026 asked why the present pattern needs to be made sustainable (3 marks).",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which lasts longer at the present rate, the Middle East's oil or the world's, and by roughly how many years?",
        steps: ["Middle East: 70 years. World: 50.2 years.", "\\(70 - 50.2 = 19.8\\) years."],
        answer: "The Middle East's, by about 20 years",
      },
      practiceSet: [
        { prompt: "Why is crude oil called non-renewable?", answer: "Its stock on earth is fixed and is not replenished" },
        { prompt: "How long would the world's reserves of 2017 last at the present rate?", answer: "About 50 years" },
        { prompt: "Name two sources of energy that nature replenishes.", answer: "Sunlight and wind" },
      ],
      pyqExampleId: "8951641b-d169-4010-bf75-7de9f5a5e8f8",
      traps: [
        {
          title: "Fifty years means oil has ended",
          body: "It is how long the known reserves would last at the present rate. New finds add to the stock, and faster use would shorten the time.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxdv-borders",
      name: "Damage that crosses borders",
      intuition:
        "Smoke and dirty water do not stop at a line on a map, so one state cannot solve the problem alone.",
      definition:
        "- Consequences of environmental damage do **not respect national or state boundaries**.\n" +
        "- Our futures are **linked**, so sustainability is a new field where scientists, economists, philosophers and others work together.\n" +
        "- To examine such a statement: agree, explain it with an air or water example, then say what joint action follows.",
      authoredExample: {
        prompt: "Can one village solve each problem alone: (a) rubbish on its own street; (b) smoke drifting in from a city nearby; (c) a river polluted upstream? (3 marks)",
        steps: [
          "(a) Yes, the cause is inside the village.",
          "(b) No, the smoke starts outside and only action there stops it.",
          "(c) No, the waste is added by people upstream, perhaps in another state.",
        ],
        answer: "Only (a); the other two need joint action",
      },
      selfCheckExample: {
        prompt: "A factory near a state border dumps waste into a river that flows into the next state. Who is affected?",
        steps: ["The river carries the waste across the border.", "People downstream in the next state get polluted water."],
        answer: "People in both states, though the factory is in one",
      },
      practiceSet: [
        { prompt: "Do the effects of environmental damage stop at national borders?", answer: "No" },
        { prompt: "Why does this make sustainability a shared concern?", answer: "Because our future is linked together" },
        { prompt: "Name one group of experts working on sustainability.", answer: "Scientists (or economists)" },
      ],
      pyqExampleId: "42efcf58-8737-430f-b2e0-2a74481a89c7",
      traps: [
        {
          title: "Writing about one country only",
          body: "The statement is about spread across borders. Give an example where the harm reaches another state or country.",
        },
      ],
    },
  ],
};
