import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_PE_NATURE_NOTE: SubtopicNote = {
  subtopicName: "Nature of Primary Economic Activities",
  title: "What Makes an Activity Primary",
  oneLineDefinition:
    "Activities that take a product straight from nature, the resources and factors each one depends on, and the share of people who work in them on each continent.",
  whyItMatters:
    "Thirteen questions, two from board papers: an essay on primary activities and their types (2024) and the odd one out among primary occupations (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgpe-primary-activities",
      name: "Primary activities and what they depend on",
      intuition:
        "A primary activity takes something directly from nature: a crop from the soil, fish from the sea, a mineral from the rock. Nothing is manufactured.",
      definition:
        "All primary activities are **dependent on nature**. They are **hunting, gathering, animal husbandry, agriculture, fishing, lumbering and mining**.\n\n" +
        "Each activity needs **natural resources**, is affected by **natural** and **man-made factors**, and is hit by **natural calamities**.\n\n" +
        "**Mechanisation** was started in primary activities to meet the needs of a **growing population** and to give technical help to manpower.\n\n" +
        "On the world map no activity is shown in **Antarctica**, because of its ice cover and extreme cold.",
      table: {
        columns: ["Activity", "Natural resources needed", "Natural factors", "Man-made factors"],
        rows: [
          { cells: ["Agriculture", "Land, soil, water, air", "Slope of land, quality of soil, climate, rainfall", "Fertilizers, insecticides, farm machines"], pyqExampleId: "98db7ee0-1d9f-4f5c-af48-6ab2ff26c6cd" },
          { cells: ["Fishing", "Fish, seas, continental shelf", "Shallow seas, ocean currents, cold climate", "Fishing skills, technology, ports"] },
          { cells: ["Mining", "Minerals in the earth's crust", "Geology of the region, climate", "Capital, technology, skilled labour"], pyqExampleId: "6ec48f2b-6233-4525-b025-2b4e22962c39" },
        ],
      },
      pyqExampleId: "52248159-94ab-463d-addf-c2665c765667",
      selfCheckExample: {
        prompt: "Why is lumbering a primary activity but furniture making is not?",
        steps: ["Lumbering takes timber straight from the forest.", "Furniture making turns that timber into a new product."],
        answer: "Lumbering obtains a product directly from nature; furniture making processes it, so it is a secondary activity.",
      },
      practiceSet: [
        { prompt: "Name the natural resources needed for agriculture.", answer: "Land, soil, water and air" },
        { prompt: "Why was mechanisation started in primary activities?", answer: "To meet the needs of a growing population and to give technical help to manpower" },
        { prompt: "Name two man-made factors affecting agriculture.", answer: "Any two of fertilizers, insecticides and farm machines" },
      ],
      traps: [
        {
          title: "Processing is not primary",
          body: "A primary activity **obtains** the product from nature. Anything that **changes** the product, such as a motor industry or a sugar mill, is secondary.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgpe-employment-data",
      name: "Share of people in primary activities",
      intuition:
        "The poorer a continent, the larger the share of its people who still work in fields, forests and seas.",
      definition:
        "The textbook gives the share of each continent's population engaged in primary economic activities in **2018** (FAO data).\n\n" +
        "- The share is highest in **Africa**, then in **Australia** and **Asia**.\n" +
        "- It is lowest in **Europe**, below ten per cent.\n" +
        "- **Developed countries** have fewer people in agriculture; **developing countries** have more.\n\n" +
        "A **simple bar diagram** suits this data: one bar for each continent.",
      table: {
        columns: ["Continent", "Share in primary activities, 2018 (%)"],
        rows: [
          { cells: ["Africa", "47.28"] },
          { cells: ["Australia", "27.79"] },
          { cells: ["Asia", "24.49"] },
          { cells: ["South America", "14.94"] },
          { cells: ["North America", "14.93"] },
          { cells: ["Europe", "7.91"], pyqExampleId: "15a2079c-8fdc-4ce7-a6a5-fbdd06c71aa2" },
        ],
      },
      pyqExampleId: "f200f3f6-ff55-4661-9be6-347191d583ba",
      selfCheckExample: {
        prompt: "Using the shares, which is more developed: Asia or Europe?",
        steps: ["A smaller share in primary activities means a more developed economy.", "Europe 7.91 against Asia 24.49."],
        answer: "Europe.",
      },
      practiceSet: [
        { prompt: "Which two continents have almost the same share?", answer: "North America and South America" },
        { prompt: "Do developed countries have a larger or smaller share of people in agriculture?", answer: "A smaller share" },
        { prompt: "Which diagram suits the data for six continents?", answer: "A simple bar diagram" },
      ],
      traps: [
        {
          title: "Farm area is not farm workers",
          body: "Europe, the Americas and Australia have **more area** under agriculture, yet a **small share** of their people work in it. Do not read one as the other.",
        },
      ],
    },
  ],
};
