import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CC_WARMING_NOTE: SubtopicNote = {
  subtopicName: "Greenhouse Gases and Global Warming",
  title: "Greenhouse Gases and Global Warming",
  oneLineDefinition:
    "Which gases warm the Earth and where they come from, the effects and evidence of warming, the theories of past climate change, and India's climate action plan.",
  whyItMatters:
    "Eighteen questions in the bank, the largest share of this chapter. Seven are on the gases themselves: learn their order and their sources.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsccwa-gases",
      name: "Greenhouse gases",
      intuition:
        "Greenhouse gases (हरितगृह वायू) let sunlight in and hold back the heat the Earth gives off, so the more of them, the warmer the Earth.",
      definition:
        "- Share of warming, largest first: **carbon dioxide**, **methane**, **nitrous oxide**, then the **fluorinated gases**.\n" +
        "- **Chlorofluorocarbons (CFCs)** are made entirely by industry. Carbon dioxide, methane and nitrous oxide also have large natural sources.\n" +
        "- Flooded **rice fields** give off **methane**, because the mud has no oxygen. Nitrogen **fertilisers** broken down by soil bacteria give off **nitrous oxide** into the air.\n" +
        "- **Deforestation** (निर्वणीकरण) raises carbon dioxide: fewer trees take it up in photosynthesis, and burnt or rotting wood releases its stored carbon.\n" +
        "- **Aerosols** (सुक्ष्मतुषार) reflect sunlight and make clouds brighter, so they cool the climate and offset part of the warming.\n" +
        "- In the World Resources Institute's 2011 data, **China** was the largest carbon emitter.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Greenhouse gas entirely produced by human activity", "Chlorofluorocarbons"], pyqExampleId: "5a8e1a05-942e-4c5a-90f0-0ba3d4218b62" },
          { cells: ["Major greenhouse gases by share of warming, largest first", "Carbon dioxide, methane, nitrous oxide, fluorinated gases"], pyqExampleId: "ca244035-ad78-46e9-8f13-6e79d0b9ee27" },
          { cells: ["Rice gives off methane; fertilisers release nitrous oxide into the soil", "Only the rice statement"], pyqExampleId: "1c3b960b-d128-4ce4-a2e6-8ddc4e3a6fdf" },
          { cells: ["Highest carbon emitter, World Resources Institute 2011", "China"], pyqExampleId: "6cac85cc-7ddb-4f1e-b36b-336196de55a8" },
          { cells: ["Deforestation raises carbon dioxide, because forests use it in photosynthesis", "Both true, and the reason explains it"], pyqExampleId: "019a16f3-ad6b-4ec6-bec9-6a01c8365c90" },
          { cells: ["Four effects of aerosols on climate", "All four are true"], pyqExampleId: "08a029e6-1f4b-44d1-9cfe-9171e039c024" },
        ],
      },
      pyqExampleId: "5a8e1a05-942e-4c5a-90f0-0ba3d4218b62",
      selfCheckExample: {
        prompt: "Cattle digestion and waterlogged wetlands both give off one greenhouse gas. Which one?",
        steps: [
          "In a cow's stomach and in wet soil, microbes break food down without oxygen.",
          "That breakdown gives off methane.",
        ],
        answer: "Methane.",
      },
      practiceSet: [{ prompt: "Which gas do soil bacteria release when they break down nitrogen fertiliser?", answer: "Nitrous oxide" }],
      traps: [
        {
          title: "Not every greenhouse gas is man-made",
          body: "Methane, carbon dioxide and nitrous oxide all have natural sources too. Only **CFCs** come entirely from industry.",
        },
        {
          title: "Nitrous oxide goes into the air",
          body: "Fertiliser nitrogen broken down by bacteria leaves as **nitrous oxide gas** into the atmosphere. A statement that puts it into the soil is the false one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsccwa-effects",
      name: "Warming, its evidence and its theories",
      intuition:
        "A warmer Earth moves rain, crops and diseases, and ice and rock keep a record of climates that changed long before people.",
      definition:
        "- A rise of about **2°C** brings floods, more insect-borne disease such as malaria, shifting farm belts and the loss of many species.\n" +
        "- Till 1970 the Earth warmed by about **1°C a century**. Most **glaciers** (हिमनद्या) are retreating, and **El Niño** is growing more frequent and stronger.\n" +
        "- People changed the climate long before industry: **deforestation** for 8,000 years, **fire and overgrazing**, **wet paddy** for 5,000 years, then the **Industrial Revolution** (Ruddiman's early human-impact idea).\n" +
        "- Natural climate change is read in **tree rings**, **glacial advances and retreats** and **sediments in glacial lakes**.\n" +
        "- The **astronomical theory** (Milankovitch) gives a mathematical model of ice sheets growing and shrinking, from changes in the Earth's orbit, tilt and wobble.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Effects if global temperature rises by 2°C", "All four: floods, malaria, crop shifts, extinctions"], pyqExampleId: "ef9e99bd-2ef0-4392-9f29-1d2e41f25c55" },
          { cells: ["Statements: 1°C a century till 1970, 10°C a century now, glaciers, El Niño", "Only a, c and d"], pyqExampleId: "fb228950-9247-4ffd-b04f-9050674352ac" },
          { cells: ["Human causes of climate change over 8,000 years", "All four"], pyqExampleId: "f2852a5d-a931-4ec3-883f-3411fb0637f4" },
          { cells: ["Geological evidence that climate change is natural", "All three: tree rings, glaciers, lake sediments"], pyqExampleId: "19df1773-4b07-401c-a718-b0d3260d4eb3" },
          { cells: ["Theory with a mathematical model of ice sheets", "Astronomical theory"], pyqExampleId: "89a6d407-577d-4b66-b85c-c65642fda40a" },
        ],
      },
      pyqExampleId: "89a6d407-577d-4b66-b85c-c65642fda40a",
      selfCheckExample: {
        prompt: "Sea level rises as the Earth warms. Give two reasons.",
        steps: [
          "Warm water takes up more space than cold water.",
          "Melting glaciers and ice sheets on land add water to the sea.",
        ],
        answer: "Sea water expands as it warms, and land ice melts into the sea.",
      },
      practiceSet: [{ prompt: "Whose idea is it that early farming changed the climate thousands of years ago?", answer: "William Ruddiman's" }],
      traps: [
        {
          title: "Ten degrees a century is far too fast",
          body: "Recent warming is a fraction of a degree a decade. A statement claiming **10°C** per hundred years is the false one in the set.",
        },
        {
          title: "Milankovitch is the ice-sheet model",
          body: "The **sunspot** theory and **Simpson's** theory do not model ice sheets. The **astronomical theory** does.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsccwa-policy",
      name: "India's climate action",
      intuition:
        "India's National Action Plan on Climate Change works through eight national missions, and Himachal Pradesh set out to be the first carbon-free state.",
      definition:
        "- The **National Action Plan on Climate Change** (2008) has **eight missions**: Solar, Enhanced Energy Efficiency, Sustainable Habitat, Water, Himalayan Ecosystem, Green India, Sustainable Agriculture and Strategic Knowledge.\n" +
        "- The **National Health Mission** is a health programme, not one of the eight.\n" +
        "- **Himachal Pradesh** set out to be India's first **carbon-free state** (कार्बनमुक्त राज्य), through hydropower and forest cover.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["First carbon-free state of India", "Himachal Pradesh"], pyqExampleId: "4a7b2192-0971-4459-9fd4-6f71911ed026" },
          { cells: ["State on the way to becoming the first carbon-free state", "Himachal Pradesh"], pyqExampleId: "5d8af978-b7c5-428a-b03e-6503c0b947b6" },
          { cells: ["Mission not in the National Action Plan on Climate Change", "National Health Mission"], pyqExampleId: "7e743403-81cf-4597-88a1-3612e475b2cc" },
        ],
      },
      pyqExampleId: "7e743403-81cf-4597-88a1-3612e475b2cc",
      selfCheckExample: {
        prompt: "Which is a mission of the National Action Plan on Climate Change: Green India or Swachh Bharat?",
        steps: [
          "The eight missions include Green India, for forest cover.",
          "Swachh Bharat is a sanitation campaign, outside the plan.",
        ],
        answer: "Green India.",
      },
      practiceSet: [{ prompt: "How many national missions does the National Action Plan on Climate Change have?", answer: "Eight" }],
      traps: [
        {
          title: "The health mission is a decoy",
          body: "**National Health Mission** sounds official but belongs to the health ministry. Solar, Water and Sustainable Habitat are three of the eight.",
        },
        {
          title: "Himachal, not Arunachal",
          body: "Both are hill states ending in Pradesh. The carbon-free goal is **Himachal Pradesh**'s.",
        },
      ],
    },
  ],
};
