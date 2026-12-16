import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RD_RESOURCES_NOTE: SubtopicNote = {
  subtopicName: "Resources and Sustainable Development",
  title: "Resources and Sustainable Development",
  oneLineDefinition:
    "Anything useful to people is a resource; resources are natural, human made or human, natural ones are renewable or non-renewable, and sustainable development means using them so that future generations also have enough.",
  whyItMatters:
    "Seven questions are on this page. Four ask what kind of resource something is (renewable, human made, or what makes a thing a resource at all), two ask what sustainable development means, and one asks how population grows.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9rdre-kinds",
      name: "Kinds of resources",
      intuition:
        "Water in a river was always there, but it becomes a resource when people find a use for it, like drinking, farming or making electricity. Nature gives some resources, people make others, and people themselves are a resource too.",
      definition:
        "- A thing becomes a **resource** when it has **utility** (it is useful) and **usability** (people can use it). Time and technology can turn an ordinary substance into a resource.\n" +
        "- **Natural resources** come from nature: air, water, soil, forests, minerals.\n" +
        "- **Renewable** resources are renewed or replenished quickly: sunlight (solar energy), wind, water, forests.\n" +
        "- **Non-renewable** (exhaustible) resources take millions of years to form and get used up: coal, petroleum, natural gas, minerals.\n" +
        "- **Human made resources** are made by people using natural resources and their skill: **technology**, buildings, machines, roads, vehicles.\n" +
        "- **Human resources** are people, with their knowledge, skill and health.",
      table: {
        columns: ["Resource", "Kind"],
        rows: [
          { cells: ["Solar energy", "Natural, renewable"] },
          { cells: ["Wind energy", "Natural, renewable"] },
          { cells: ["Forests", "Natural, renewable if replanted"] },
          { cells: ["Coal, petroleum, natural gas", "Natural, non-renewable"] },
          { cells: ["Copper, iron ore, bauxite", "Natural, non-renewable"] },
          { cells: ["Technology, buildings, machines", "Human made"] },
          { cells: ["Doctors, teachers, farmers", "Human resources"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is a bridge built over a river a natural resource or a human made resource?",
        steps: ["People built the bridge using natural materials such as iron and stone, so it is human made."],
        answer: "A human made resource",
      },
      practiceSet: [
        { prompt: "Is petroleum a renewable or a non-renewable resource?", answer: "Non-renewable" },
        { prompt: "Name two renewable sources of energy.", answer: "Solar energy and wind energy" },
        { prompt: "Which two qualities together make a substance a resource?", answer: "Utility and usability" },
        { prompt: "Are skilled workers a natural, a human made or a human resource?", answer: "A human resource" },
      ],
      pyqExampleId: "d7a414e6-61f8-4362-84dd-510ccf4c7914",
      traps: [
        {
          title: "Found in nature means natural",
          body: "Water, copper and natural gas are found in nature, so they are natural resources even when people dig them out. Technology is human made.",
        },
        {
          title: "Quantity does not make a resource",
          body: "A huge amount of something is not a resource until it is useful and usable. Utility and usability make a resource, not quantity.",
        },
        {
          title: "Non-renewable is not the same as harmful",
          body: "Renewable or non-renewable is about how fast a resource forms again. Coal is non-renewable because it takes millions of years to form.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9rdre-sustain",
      name: "Sustainable development",
      intuition:
        "If a family spends all its savings today, the children get nothing tomorrow. Sustainable development asks us to use resources carefully today so that our children and grandchildren also have enough.",
      definition:
        "- **Sustainable development** is using resources carefully so that we meet our needs today and also take care of the needs of **future generations**.\n" +
        "- It means **judicious** (careful) use of resources, **balancing** our need to use them, and **conserving** them for the future.\n" +
        "- It seeks to prevent **wastage of resources**, **pollution** and **loss of biodiversity**.\n" +
        "- Unlimited use of resources today goes **against** it.",
      table: {
        columns: ["Principle of sustainable development", "What it means"],
        rows: [
          { cells: ["Respect and care for all forms of life", "Plants and animals also need resources"] },
          { cells: ["Improve the quality of human life", "Development should make life better"] },
          { cells: ["Conserve the earth's vitality and diversity", "Keep the earth healthy and varied"] },
          { cells: ["Minimise the depletion of natural resources", "Use them slowly and waste less"] },
          { cells: ["Change personal attitudes and practices", "Each person saves resources"] },
          { cells: ["Let communities care for their own environment", "People look after their own area"] },
        ],
      },
      selfCheckExample: {
        prompt: "A town cuts down all its forest in one year to sell the wood. Is this sustainable development?",
        steps: ["Using up the whole forest now leaves nothing for the future, so it is not sustainable."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Sustainable development takes care of the needs of which people besides us?", answer: "Future generations" },
        { prompt: "Does sustainable development allow unlimited use of resources today?", answer: "No" },
        { prompt: "Name one thing sustainable development seeks to prevent.", answer: "Wastage of resources (or pollution, or loss of biodiversity)" },
        { prompt: "Using resources carefully and wisely is called using them in a ______ way.", answer: "Judicious" },
      ],
      pyqExampleId: "8dc83da8-a457-474e-86a7-466ebaaadb5e",
      traps: [
        {
          title: "Unlimited use is the opposite",
          body: "Any option that says use resources without limit now is not a feature of sustainable development.",
        },
        {
          title: "Judicious, not justiciable",
          body: "Judicious means careful and wise. Justiciable is a law word meaning something a court can enforce.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9rdre-people",
      name: "People as a resource",
      intuition:
        "A country's people are its greatest resource, because people turn nature into useful things. How fast a population grows depends on how many babies are born and how many people die.",
      definition:
        "- **Birth rate**: the number of live births per 1,000 people in a year.\n" +
        "- **Death rate**: the number of deaths per 1,000 people in a year.\n" +
        "- **Natural growth rate** = birth rate minus death rate.\n" +
        "- **Migration** is people moving in or out of an area. **Population density** is the number of people living in a unit area, such as one square kilometre.\n" +
        "- **Life expectancy** is the number of years a person is expected to live.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Birth rate", "Live births per 1,000 people in a year"] },
          { cells: ["Death rate", "Deaths per 1,000 people in a year"] },
          { cells: ["Natural growth rate", "Birth rate minus death rate"] },
          { cells: ["Population density", "People per square kilometre"] },
          { cells: ["Migration", "People moving into or out of an area"] },
          { cells: ["Life expectancy", "Years a person is expected to live"] },
        ],
      },
      selfCheckExample: {
        prompt: "A country has a birth rate of 30 and a death rate of 12 per 1,000 people. What is its natural growth rate?",
        steps: ["Natural growth rate is birth rate minus death rate: 30 minus 12 is 18."],
        answer: "18 per 1,000 people",
      },
      practiceSet: [
        { prompt: "What is the number of live births per 1,000 people in a year called?", answer: "Birth rate" },
        { prompt: "What is the number of people living in one square kilometre called?", answer: "Population density" },
        { prompt: "A country has a birth rate of 22 and a death rate of 7 per 1,000 people. Find its natural growth rate.", answer: "15 per 1,000 people" },
        { prompt: "What is the movement of people into or out of an area called?", answer: "Migration" },
      ],
      pyqExampleId: "dcfc253f-065a-4cb2-93f2-6ef2cad46951",
      traps: [
        {
          title: "Growth rate takes away, it does not add",
          body: "Natural growth rate is the birth rate minus the death rate. Adding them gives a meaningless number.",
        },
        {
          title: "Density is not distribution",
          body: "Population density is how many people live in a unit area. Population distribution is how people are spread over the land.",
        },
      ],
    },
  ],
};
