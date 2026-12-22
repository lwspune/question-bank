import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_OP_ATTRIBUTES_NOTE: SubtopicNote = {
  subtopicName: "Population Attributes",
  title: "Population Attributes: Rates, Sex Ratio, Age and Density",
  oneLineDefinition:
    "A population has features no single organism has: birth and death rates, a sex ratio, an age structure and a density.",
  whyItMatters:
    "2 questions: the term for the number of deaths in a period, mortality (2023, one word), and what population density means (2024, a short answer).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpbop-rates",
      name: "Birth rate, death rate, sex ratio and age pyramids",
      intuition:
        "One frog is born once and dies once. A pond of frogs has a birth rate and a death rate, counted per frog, and that is what tells us how the pond is doing.",
      definition:
        "- A **population** is a group of individuals of one species living in a defined area, sharing or competing for resources and able to interbreed. Examples: cormorants in a wetland, teak trees in a forest tract, bacteria on a culture plate.\n" +
        "- An individual has births and deaths; a population has **birth rates and death rates**. Both are counted **per capita**, per member of the population.\n" +
        "- **Natality** is the number of **births** in a period; **mortality** is the number of **deaths** in a period.\n" +
        "- **Sex ratio:** each organism is one sex, while a population has a share of each, for example 55 per cent males and 45 per cent females.\n" +
        "- **Age pyramid:** the per cent of individuals in each age group plotted for males and females. Its **shape** shows whether the population is **growing, stable or declining**.",
      formula: {
        label: "Per capita birth or death rate",
        latex: "\\text{rate} = \\dfrac{\\text{births (or deaths) in the period}}{\\text{number in the population}}",
        symbols: [
          { symbol: "\\(\\text{births}\\)", meaning: "New individuals added in the period (natality)" },
          { symbol: "\\(\\text{deaths}\\)", meaning: "Individuals lost by death in the period (mortality)" },
        ],
      },
      authoredExample: {
        prompt: "A pond holds 60 frogs at the start of a month, and 15 of them die during the month. Find the death rate.",
        steps: [
          "Death rate = deaths in the period / number in the population.",
          "Death rate = 15 / 60.",
          "15 / 60 = 0.25.",
        ],
        answer: "0.25 deaths per frog per month",
      },
      selfCheckExample: {
        prompt: "A warren of 30 rabbits produces 45 young in a year. What is the birth rate?",
        steps: [
          "Birth rate = births / number in the population = 45 / 30.",
          "45 / 30 = 1.5.",
        ],
        answer: "1.5 offspring per rabbit per year",
      },
      practiceSet: [
        { prompt: "In a culture of 50 snails, 8 die in a week. What is the death rate?", answer: "8 / 50 = 0.16 deaths per snail per week" },
        { prompt: "What does the shape of an age pyramid tell us?", answer: "Whether the population is growing, stable or declining" },
        { prompt: "What is the name for the number of births in a population during a given period?", answer: "Natality" },
      ],
      pyqExampleId: "7b6aa1b6-c76c-46d0-92f7-370759d17e95",
      traps: [
        {
          title: "Mortality is deaths, natality is births",
          body: "The one-word answer for the number of deaths in a period is mortality. 'Morbidity' (illness) and 'natality' are the hurried wrong picks.",
        },
        {
          title: "Divide by the population",
          body: "A rate is per capita: divide the births or deaths by the number of individuals. Reporting the bare count of deaths is not a death rate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbop-density",
      name: "Population density and how it is measured",
      intuition:
        "Counting heads works for cranes but not for one giant banyan or a dish of bacteria. Density is measured in whatever way shows the population's true size.",
      definition:
        "- **Population size**, technically **population density**, is written **N**. It is how we judge any effect on a population: competition, a predator or a pesticide.\n" +
        "- Sizes range from a handful (the **Siberian cranes** visiting **Bharatpur**, under 10 in a year) to **millions** (**Chlamydomonas** in a pond).\n" +
        "- The **total number** is usually the best measure, but not always. One huge **banyan** beside **200 carrot grass (Parthenium)** plants would look unimportant by numbers, so **per cent cover** or **biomass** is used.\n" +
        "- Counting is also impossible for a huge population, such as a dense bacterial culture.\n" +
        "- **Relative density** is often enough: the **number of fish caught per trap** stands for the fish in a lake.\n" +
        "- Many sizes are estimated **indirectly**: the **tiger census** in national parks relies on **pug marks** and **fecal pellets**.\n" +
        "- Density **rises** with **natality and immigration** and **falls** with **mortality and emigration**.",
      table: {
        columns: ["Measure of density", "When it is used", "Example"],
        rows: [
          { cells: ["Total number", "Most cases", "Siberian cranes at Bharatpur"] },
          { cells: ["Per cent cover or biomass", "Numbers mislead, one big plant beside many small ones", "A banyan tree among carrot grass"] },
          { cells: ["Relative density", "Absolute number not needed", "Fish caught per trap"] },
          { cells: ["Indirect estimate", "Animals hard to see or count", "Tigers from pug marks and fecal pellets"] },
        ],
      },
      selfCheckExample: {
        prompt: "An ecologist wants to know how many leopards live in a hill forest but rarely sees one. How can she estimate their population without counting them directly?",
        steps: [
          "Population sizes of animals that are hard to see are estimated indirectly.",
          "Signs such as pug marks and fecal pellets show how many individuals use the forest.",
          "This is the method used in the tiger census of our national parks.",
        ],
        answer: "Estimate it indirectly from signs such as pug marks and fecal pellets",
      },
      practiceSet: [
        { prompt: "Which letter stands for population density?", answer: "N" },
        { prompt: "Which measure of density suits a single huge banyan tree better than a count?", answer: "Per cent cover or biomass" },
        { prompt: "Name the two processes that lower population density.", answer: "Mortality and emigration" },
      ],
      pyqExampleId: "34e4d6af-daeb-4c96-af8c-d3f2ce71c559",
      traps: [
        {
          title: "Density is not always a count",
          body: "Population density may be given as numbers, per cent cover, biomass or a relative value. Saying it is only 'the number of organisms' misses half the idea.",
        },
        {
          title: "Name all four processes",
          body: "Density goes up by natality and immigration and down by mortality and emigration. Students often forget migration and list births and deaths only.",
        },
      ],
    },
  ],
};
