import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_AGRICULTURE_NOTE: SubtopicNote = {
  subtopicName: "Agriculture: Growth, Crops and Revolutions",
  title: "Agriculture: Growth, Crops and Revolutions",
  oneLineDefinition:
    "Why Indian agriculture still matters and why its growth slowed, the order of foodgrain output, buffer stocks, and the coloured revolutions from green to blue.",
  whyItMatters:
    "Eighteen questions in the bank: seven on agricultural growth and its problems, five on crops and production, six on the revolutions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgieag-growth",
      name: "Growth and its problems",
      intuition: "Agriculture's share of GDP is small, but it still employs about half the people.",
      definition:
        "- Agriculture matters because it gives **direct employment to more than half** the population.\n" +
        "- Growth **stagnated after the reforms** because **investment** in agriculture was low (about 2.8 per cent of GDP); slow growth since 2000 is put down to **structural weakness, low public investment and unbalanced fertiliser use**.\n" +
        "- Productivity depends on **technological** and **institutional** factors.\n" +
        "- Holdings shrank in 1980-85 through the **law of inheritance, population growth and rural debt**; the joint family was breaking up, not growing.\n" +
        "- Planning for agriculture aimed at more **production**, more **employment** and less rural **inequality**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Growth stagnated after reforms; investment 2.8% of GDP", "Both correct, b is the reason for a"], pyqExampleId: "f71fda8b-530e-4a27-aeb9-fb74e889b064" },
          { cells: ["Causes of lacklustre growth since 2000", "Structural weakness, low public investment, unbalanced fertiliser use"], pyqExampleId: "ab428751-62a1-4b38-8da3-7bfbe46a9a3d" },
          { cells: ["Objectives of planning for agriculture", "All three"], pyqExampleId: "0e020d75-f33e-4c59-9258-faedd080a05d" },
          { cells: ["Two sets of factors behind productivity", "Technological and institutional"], pyqExampleId: "3472a3d5-5070-40ef-a202-9f909ea098a9" },
          { cells: ["Reasons for small holdings, 1980-85", "Inheritance, population, rural debt"], pyqExampleId: "05bcfd84-8449-47ff-997f-687acb88c2ca" },
          { cells: ["Commercialisation: no capitalist farming; more tenancy", "Both false"], pyqExampleId: "5b52880d-e4d3-4037-be7f-cb8fa35826b4" },
          { cells: ["Why agriculture still matters with a 14.1% GDP share", "It employs more than half the people"], pyqExampleId: "b1ae97ab-c07e-47d6-8d8e-7c7b25ce83a1" },
        ],
      },
      pyqExampleId: "3472a3d5-5070-40ef-a202-9f909ea098a9",
      selfCheckExample: {
        prompt: "Why did holdings shrink in India in the early 1980s?",
        steps: ["Land is divided among heirs.", "More people and more debt add to it."],
        answer: "The law of inheritance, rapid population growth and rural indebtedness.",
      },
      practiceSet: [{ prompt: "Why is agriculture still important though its GDP share is small?", answer: "It gives direct employment to more than half the population" }],
      traps: [
        {
          title: "Joint family is breaking up",
          body: "Holdings shrank as joint families **split**; 'growing joint family system' is the wrong item.",
        },
        {
          title: "Reason runs from investment",
          body: "Low **investment** explains stagnation, not the other way round.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgieag-production",
      name: "Crops and production",
      intuition: "Rice leads both area and output; wheat gained most from the Green Revolution.",
      definition:
        "- **Wheat** recorded the highest growth after the **Green Revolution** (हरित क्रांती).\n" +
        "- Output in descending order: **rice, wheat, coarse cereals, pulses**. **Rice** had the largest area in 2013-14.\n" +
        "- Foodgrain output hit a record **315.7 million tonnes** in 2021-22.\n" +
        "- **Buffer stocks** exist to **moderate price fluctuations**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Crop with the highest growth after the Green Revolution", "Wheat"], pyqExampleId: "17d25e50-6f0f-4084-879d-0d92fd2e203a" },
          { cells: ["Record 315.7 Mt in 2021-22; millets above Ethiopia", "Only the first"], pyqExampleId: "1aba16a1-9a1d-49d2-a3f4-99cd981f8630" },
          { cells: ["Foodgrains in descending order of output", "Rice, wheat, coarse cereals, pulses"], pyqExampleId: "e0e472da-08f5-43c8-80e1-e0df9c7c776d" },
          { cells: ["Largest area under foodgrains, 2013-14", "Rice"], pyqExampleId: "ba4f1267-80b9-40cd-937f-665f8b3083f5" },
          { cells: ["Purpose of buffer stocks", "Moderating price fluctuations"], pyqExampleId: "013772cf-c07d-4c9c-a017-fd55d5508f6a" },
        ],
      },
      pyqExampleId: "17d25e50-6f0f-4084-879d-0d92fd2e203a",
      selfCheckExample: {
        prompt: "Which comes higher in India's output: pulses or coarse cereals?",
        steps: ["Rice and wheat lead.", "Jowar, bajra and maize together outweigh pulses."],
        answer: "Coarse cereals.",
      },
      practiceSet: [{ prompt: "Why does the government keep buffer stocks of foodgrains?", answer: "To moderate price fluctuations" }],
      traps: [
        {
          title: "Pulses come last",
          body: "The order ends **coarse cereals, pulses**; options that put pulses third are wrong.",
        },
        {
          title: "Wheat, not rice",
          body: "Rice leads output, but **wheat** grew fastest after the Green Revolution.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgieag-revolutions",
      name: "The coloured revolutions",
      intuition: "Each colour stands for one product: green food, yellow (पिवळी क्रांती) oilseeds, blue fish, white milk, golden fruit.",
      definition:
        "- **Green**: food grains. **Yellow**: oilseeds. **Blue** (निळी क्रांती): fish.\n" +
        "- **White**: milk, through **Operation Flood**, the dairy programme begun in 1970.\n" +
        "- **Golden**: fruit (horticulture).\n" +
        "- Fisheries grew slowly because **domestic demand is limited** and methods stayed **traditional**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Yellow, Blue, White, Green revolutions", "Oilseeds, fish, milk, food crops"], pyqExampleId: "b1bb6e43-7bfa-404b-b563-ae0cbbc0f070" },
          { cells: ["Green, Golden, Blue, Yellow revolutions", "Food, fruit, fishery, oilseeds"], pyqExampleId: "f930ce37-06c9-4401-b5a1-63e19bc1a224" },
          { cells: ["निळी क्रांती is linked to", "मत्स्य उत्पादन (fish)"], pyqExampleId: "b15a80da-69e5-43a9-8564-35c189e58604" },
          { cells: ["Operation Flood is related to", "Milk"], pyqExampleId: "7e5ebaf6-be26-4180-918d-0903fabe2dde" },
        ],
      },
      pyqExampleId: "f930ce37-06c9-4401-b5a1-63e19bc1a224",
      selfCheckExample: {
        prompt: "Which revolution is about fruit?",
        steps: ["Green is food, yellow oilseeds.", "Fruit got a precious-metal colour."],
        answer: "The Golden Revolution.",
      },
      practiceSet: [{ prompt: "What did Operation Flood raise?", answer: "Milk production" }],
      traps: [
        {
          title: "Flood is milk",
          body: "**Operation Flood** has nothing to do with floods; it is the White Revolution in milk.",
        },
        {
          title: "Yellow is not fruit",
          body: "**Yellow** is oilseeds (mustard); fruit is **golden**.",
        },
      ],
    },
  ],
};
