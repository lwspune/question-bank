import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_RR_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors Affecting Regional Development",
  title: "Factors Affecting Regional Development",
  oneLineDefinition:
    "How physical setting, population, land use and the mix of primary, secondary and tertiary activities shape a region's development, with the book's data tables.",
  whyItMatters:
    "Twenty-six questions, seven from board papers: reasons on physical setting and physiography (2025, 2026), illiteracy and poverty (2024, 2025), the assertion linking population and development (2024) and the main physical factor (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgrr-physical-population",
      name: "Physical setting and population",
      intuition:
        "Good land and climate give a region a head start; a healthy, skilled population of the right size turns that start into development.",
      definition:
        "**Physical factors**: climate and relief.\n" +
        "- Less fertile land, scarce water and disease keep regions behind, as in **tropical rainforests**. Fertile land, a favourable climate and good rainfall help, as in the **Mediterranean** region.\n" +
        "- **Physical setting** matters: a region that is **landlocked**, in **high mountains**, or without navigable rivers, coastline or harbours may not develop even with resources. **Antarctica** has resources but no favourable climate or population.\n\n" +
        "**Population**: population and development are **closely interrelated**; each influences the other, and all parameters of development are measured against population.\n" +
        "- **Quality and quantity** both matter: density, age, sex, literacy, life expectancy and occupational structure set the pressure on resources and how well they are used.\n" +
        "- Regions in the **later stages** of demographic transition, with low birth and death rates, develop more.\n" +
        "- A **high dependency ratio** eats up capital; a large **working-age** population goes with higher development.\n" +
        "- Higher population means **lower per capita income**, but too few people leaves resources unused.\n" +
        "- **Illiteracy and poverty** keep people from skilled work and new technology, so development suffers.",
      table: {
        columns: ["Region", "Geographical factors", "Effect on development"],
        rows: [
          { cells: ["Nile river basin", "River water, fertile plain", "Agriculture, industries, hydro-electricity, irrigation"], pyqExampleId: "ab0fd018-003f-4c06-a24f-e41d1abbdade" },
          { cells: ["Tropical rainforests", "Infertile soil, disease", "Less developed"] },
          { cells: ["Mediterranean region", "Fertile land, favourable climate", "Developed"], pyqExampleId: "74bf09a4-8fed-421e-a15e-71cc6933b4eb" },
        ],
      },
      pyqExampleId: "338218cb-a8b7-4c90-9ff7-27b54b10b024",
      selfCheckExample: {
        prompt: "Antarctica has natural resources. Why is it not developed?",
        steps: ["Resources need a suitable climate and people to use them."],
        answer: "Its climate is unfavourable and there is no population to exploit the resources.",
      },
      practiceSet: [
        { prompt: "Which physical setting can hold a region back even with resources?", answer: "Being landlocked, in high mountains, or without navigable rivers, coasts or harbours" },
        { prompt: "What does a high dependency ratio do to capital?", answer: "It forces large amounts of capital to be spent on supporting dependents" },
        { prompt: "Which stage of demographic transition suits development?", answer: "The later stages, with low birth and death rates" },
      ],
      traps: [
        {
          title: "Natural resources are the physical factor",
          body: "Of natural resources, sex ratio, school enrolment and employment, only **natural resources** is a physical factor; the rest are population factors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgrr-land-sectors",
      name: "Land use, economic sectors and development",
      intuition:
        "Developed regions earn most from services and least from farming; land use alone does not decide how big an economy is.",
      definition:
        "**Land use** changes with society's needs. Rural land is mostly agricultural; urban land is residential, commercial and industrial. How a region uses its land helps it develop, and as population grows land becomes **scarce**, so its use must be planned. Faster development speeds the change from rural to urban.\n\n" +
        "**Economic sectors**: regions are generally **developed** when they earn **more from tertiary** activities and depend **less on primary** ones. The **Human Development Index (HDI)** measures development: in the book's table the region with the smallest primary share has the highest HDI.\n\n" +
        "**Spearman's rank correlation** tests whether two variables move together. Rank each variable, find the difference **d** for each pair, and use \\(r_s = 1 - \\dfrac{6\\sum d^2}{n(n^2-1)}\\). A value near +1 is a strong positive link, near −1 a strong negative link.",
      table: {
        columns: ["Region", "Primary (%)", "Tertiary (%)", "HDI"],
        rows: [
          { cells: ["A", "1", "65", "0.93"], pyqExampleId: "3ed24a08-b453-4508-8a81-54ac983c4429" },
          { cells: ["B", "2", "66", "0.85"], pyqExampleId: "2cb71644-ce1e-473c-affb-becbae4d6274" },
          { cells: ["D", "6", "60.8", "0.81"] },
          { cells: ["E", "14", "56", "0.65"], pyqExampleId: "f13a17f7-38f6-42c1-8fc0-5626627e3983" },
        ],
      },
      pyqExampleId: "82e1a697-e8a4-4c1b-a9d9-109c9c8ff2a5",
      selfCheckExample: {
        prompt: "For four pairs, the rank differences give a sum of d squared of 2. Find Spearman's rank correlation.",
        steps: ["\\(r_s = 1 - \\dfrac{6 \\times 2}{4(16-1)} = 1 - \\dfrac{12}{60}\\)"],
        answer: "\\(r_s = 0.8\\), a strong positive correlation.",
      },
      practiceSet: [
        { prompt: "Do developed regions depend more on primary or on tertiary activities?", answer: "On tertiary activities" },
        { prompt: "Name an index used to measure development.", answer: "The Human Development Index (HDI)" },
        { prompt: "What does a Spearman's value near −1 show?", answer: "A strong negative correlation" },
      ],
      traps: [
        {
          title: "More farmland is not more GDP",
          body: "In the land-use table, the region with the most agricultural land does **not** have the highest GDP. Land use alone does not decide the size of an economy.",
        },
      ],
    },
  ],
};
