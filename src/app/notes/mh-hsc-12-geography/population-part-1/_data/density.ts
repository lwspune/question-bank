import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P1_DENSITY_NOTE: SubtopicNote = {
  subtopicName: "Distribution and Density of Population",
  title: "Distribution and Density of World Population",
  oneLineDefinition:
    "How the world's people are shared out among the continents, how density is worked out from population and area, and which regions are crowded or empty on a world map.",
  whyItMatters:
    "Twenty-two questions, thirteen from board papers: the 2026 pie-chart set on continent shares, map items on crowded and empty regions in all three years, and the reason for uneven distribution (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp1-continent-shares",
      name: "Land and population share of the continents",
      intuition:
        "Asia has under a third of the land but holds about three people out of every five on earth. Antarctica has land but no one lives there for good.",
      definition:
        "In 2019 the world's population was about **7.7 billion**, and it is **unevenly distributed**.\n\n" +
        "- **Asia:** about 30% of the land, about **60%** of the population (59.65%).\n" +
        "- **Africa:** about 20% of the land, about **17%** of the population (16.96%).\n" +
        "- **North and South America:** about 28% of the land together, only about **18%** of the population.\n" +
        "- **Europe:** about 7% of the land, about **5%** of the population (4.75%).\n" +
        "- **Australia:** about 6% of the land, **less than 1%** of the population (0.55%).\n" +
        "- **Antarctica:** about 9% of the land and **no permanent human settlement**, so it does not appear in the population pie chart.",
      table: {
        columns: ["Continent", "Share of land (%)", "Share of population (%, 2019)"],
        rows: [
          { cells: ["Asia", "29.20", "59.65"], pyqExampleId: "53df1236-03de-4dab-a770-5799a4a099f7" },
          { cells: ["Africa", "20.40", "16.96"] },
          { cells: ["North America", "16.50", "9.69"] },
          { cells: ["South America", "12.00", "8.40"] },
          { cells: ["Europe", "6.80", "4.75"] },
          { cells: ["Australia", "5.90", "0.55"] },
          { cells: ["Antarctica", "9.20", "No permanent population"] },
        ],
        caption: "From the book's two pie charts (Fig 1.1, UN data).",
      },
      pyqExampleId: "cf1bcb03-56f3-42a6-8dde-c7c313fd703b",
      selfCheckExample: {
        prompt: "Which inhabited continent has both the smallest share of land and the smallest share of population?",
        steps: ["Antarctica has no permanent population, so leave it out.", "Of the rest, Australia has the least land (5.90%) and the least population (0.55%)."],
        answer: "Australia.",
      },
      practiceSet: [
        { prompt: "About what share of the world's population lives in Asia?", answer: "About 60 per cent (59.65 per cent in 2019)" },
        { prompt: "Which continent has about 9 per cent of the world's land but no permanent settlement?", answer: "Antarctica" },
        { prompt: "What was the world's population in 2019?", answer: "About 7.7 billion" },
      ],
      traps: [
        {
          title: "Antarctica is missing for a reason",
          body: "When asked why a continent is missing from the population pie chart, name **Antarctica** and give the reason: it is ice covered all year and has **no permanent human settlement**. Naming it without the reason loses the mark.",
        },
        {
          title: "Two Americas, two figures",
          body: "In the chart **North America** (9.69%) and **South America** (8.40%) are separate slices. Together they hold about 18% of the people on about 28% of the land.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscgp1-density-formula",
      name: "Population density and uneven distribution",
      intuition:
        "Two places can have the same number of people, but the smaller one feels crowded. Density counts people per square kilometre, so places of different size can be compared.",
      definition:
        "**Population distribution** is the way people are spaced over the earth's surface. **Population density** is the number of people living in a unit area.\n\n" +
        "Distribution is uneven because the things people need (level land, fertile soil, water, a comfortable climate, minerals, work and transport) are themselves spread unevenly over the earth.",
      formula: {
        label: "Density of population",
        latex: "\\text{Density} = \\dfrac{\\text{Total population}}{\\text{Total area (in sq. km)}}",
        symbols: [
          { symbol: "\\(\\text{Density}\\)", meaning: "persons per square kilometre" },
          { symbol: "\\(\\text{Total population}\\)", meaning: "number of people in the region" },
          { symbol: "\\(\\text{Total area}\\)", meaning: "area of the region in square kilometres" },
        ],
      },
      authoredExample: {
        prompt: "A district has a population of 45 lakh and an area of 15,000 sq. km. Find its density of population.",
        steps: [
          "Given: population = 45 lakh = 45,00,000; area = 15,000 sq. km.",
          "Formula: density = total population divided by total area.",
          "\\(\\text{Density} = \\dfrac{45{,}00{,}000}{15{,}000} = 300\\)",
        ],
        answer: "300 persons per sq. km.",
      },
      pyqExampleId: "143319cc-1574-43a5-90e8-d03b9d08a60c",
      selfCheckExample: {
        prompt: "Region X has 2 crore people on 1 lakh sq. km; region Y has 50 lakh people on 10,000 sq. km. Which is more densely populated?",
        steps: ["X: 2,00,00,000 divided by 1,00,000 = 200 per sq. km.", "Y: 50,00,000 divided by 10,000 = 500 per sq. km."],
        answer: "Region Y, with 500 persons per sq. km.",
      },
      practiceSet: [
        { prompt: "Define population density.", answer: "The number of people living in a unit area (per sq. km)" },
        { prompt: "A town of 6,00,000 people covers 200 sq. km. What is its density?", answer: "3,000 persons per sq. km" },
        { prompt: "Why is population density called a function of population and area?", answer: "It is worked out by dividing the total population by the total area, so it changes when either changes" },
      ],
      traps: [
        {
          title: "Convert the units first",
          body: "Populations are often given in **crores** (1 crore = 1,00,00,000) and areas in **lakh sq. km** (1 lakh = 1,00,000). Write both in full before dividing, or the density comes out wrong by a factor of 100.",
        },
        {
          title: "Distribution is not density",
          body: "**Distribution** is how people are spread over the earth. **Density** is people per unit area. Define the one the question asks for.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp1-dense-sparse-map",
      name: "Crowded and empty regions on the world map",
      intuition:
        "Map questions ask you to find the crowded and empty corners of the world. Crowds sit on coasts, plains and river valleys; emptiness sits in ice, deserts and dense forest.",
      definition:
        "For a map item, **shade or mark** the area, **name** it, and add a **symbol in the index**. The places the board asks for most:\n\n" +
        "- **Densely populated:** eastern and southern Asia (China, India, Bangladesh), Western Europe, the north-eastern USA, the south-eastern coast of Australia.\n" +
        "- **Sparsely populated:** Antarctica, Greenland and Iceland, the Sahara and the Thar desert, the Amazon basin, Siberia, the interior of Australia, the high Himalaya.",
      table: {
        columns: ["Map item", "Where to mark"],
        rows: [
          { cells: ["Highly populated area in Australia", "South-eastern coastal belt, around Sydney and Melbourne"], pyqExampleId: "5c818dbf-ad6c-49a4-95f0-c25e7adca7f6", noteAmber: "Board March 2024 asked this." },
          { cells: ["Thinly populated region of South America", "The Amazon basin"], pyqExampleId: "3f6c674a-df5a-41b0-abb3-6bc32cab07d3" },
          { cells: ["Lowest populated continent", "Antarctica"] },
          { cells: ["Sparsely populated region in India", "The Thar desert in the north-west, or the high Himalaya"] },
          { cells: ["Sparse, snow covered island in the North Atlantic", "Iceland"] },
          { cells: ["Most populated country (book's 2018 table)", "China"] },
          { cells: ["Highest density among the book's ten most populated countries", "Bangladesh"] },
        ],
      },
      pyqExampleId: "7ea0bf13-38f1-49fc-a54f-4a4719a1f2e1",
      selfCheckExample: {
        prompt: "Name one sparsely populated region in South America and one in Africa, with a reason for each.",
        steps: ["South America: the Amazon basin, covered by dense equatorial forest.", "Africa: the Sahara, a hot desert."],
        answer: "The Amazon basin (dense forest) and the Sahara (hot desert).",
      },
      practiceSet: [
        { prompt: "Which city is the most populated in India?", answer: "Mumbai" },
        { prompt: "Name a sparsely populated region of Asia that lies east of the Ural mountains.", answer: "Siberia" },
      ],
      traps: [
        {
          title: "No index, no full marks",
          body: "Every map item needs its **symbol or shading explained in the index**. A correct shading with no index entry is marked down.",
        },
        {
          title: "Coast, not the whole continent",
          body: "For the crowded part of Australia, shade the **south-eastern coastal belt**, not the whole country: the interior is a desert and almost empty.",
        },
      ],
    },
  ],
};
