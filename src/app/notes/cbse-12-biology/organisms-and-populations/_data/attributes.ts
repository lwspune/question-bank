import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_OP_ATTRIBUTES_NOTE: SubtopicNote = {
  subtopicName: "Population Attributes",
  title: "Population Attributes",
  oneLineDefinition:
    "A population has birth rates, death rates, a sex ratio and an age distribution, which no single individual has, and its size is measured as population density.",
  whyItMatters:
    "17 questions, 14 of them from board papers: four in 2022, two in 2023, four in 2024, three in 2025 and one in 2026. The board shows age pyramids to be named and read, and asks which measure of density suits a given population.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbop-attributes",
      name: "Rates, sex ratio and age pyramids",
      intuition:
        "An individual is born once and dies once; only a group of them can have a rate, a ratio or a shape by age.",
      definition:
        "- A **population** is a group of individuals of a species living in a well defined geographical area, sharing or competing for similar resources and potentially interbreeding. Individuals from asexual reproduction are also generally treated as a population. Examples: cormorants in a wetland, bacteria in a culture plate, lotus plants in a pond.\n" +
        "- Natural selection operates at the population level, so population ecology links ecology to population genetics and evolution.\n" +
        "- An individual has births and deaths, but a population has **birth rates and death rates**: per capita births and deaths. If 20 lotus plants gain 8 new plants in a year, the birth rate is 8/20 = **0.4 offspring per lotus per year**. If 4 of 40 fruitflies die in a week, the death rate is 4/40 = **0.1 per fruitfly per week**.\n" +
        "- An individual is a male or a female, but a population has a **sex ratio**, for example 60 per cent females and 40 per cent males.\n" +
        "- Plotting the per cent of individuals of each age or age group gives an **age pyramid**; for humans it shows males and females. Its **shape reflects the growth status**: growing (expanding), stable or declining.",
      table: {
        columns: ["Age pyramid", "Status of the population"],
        rows: [
          { cells: ["Broad base of pre-reproductive individuals, triangular", "Expanding (growing)"] },
          {
            cells: ["Base about as wide as the reproductive band, bell-shaped", "Stable"],
            pyqExampleId: "46ed4598-d986-434c-8d62-276d070c29d2",
            noteAmber: "Board 2024: the type of age pyramid of Sweden.",
          },
          {
            cells: ["Base narrower than the reproductive band, urn-shaped", "Declining"],
            pyqExampleId: "18934adb-406b-4f50-9b31-fc1e0c3967f3",
            noteAmber: "Board 2023: the status shown by a human age pyramid.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A herd of 30 deer loses 6 animals to disease in one year. What is the death rate of the herd?",
        steps: [
          "Death rate is per capita: deaths divided by the members of the population.",
          "6 / 30 = 0.2.",
        ],
        answer: "0.2 deaths per deer per year",
      },
      practiceSet: [
        { prompt: "A culture of 50 yeast cells gains 20 new cells in an hour. What is its birth rate?", answer: "20 / 50 = 0.4 new cells per cell per hour" },
        { prompt: "What does the shape of an age pyramid tell us?", answer: "Whether the population is growing, stable or declining" },
      ],
      pyqExampleId: "757b9cf6-ded0-432d-926c-f88b20e2d966",
      traps: [
        {
          title: "Rates, not events",
          body: "Birth and death happen to an individual. Birth rate and death rate, worked out per capita, belong only to a population.",
        },
        {
          title: "Male or female is not a sex ratio",
          body: "Each individual is a male or a female; only a population has a sex ratio.",
        },
        {
          title: "Read the base of the pyramid",
          body: "A broad base means many young and a growing population; a base narrower than the band above it means a declining one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbop-density",
      name: "Measuring population density",
      intuition:
        "Counting heads is not always possible or even meaningful, so ecologists pick the measure that fits the organism.",
      definition:
        "- **Population size**, technically **population density (N)**, tells us a lot about the status of a population. Any ecological process, such as competition, a predator or a pesticide, is judged by the **change in population size**.\n" +
        "- Size can be as low as under 10 (Siberian cranes at Bharatpur wetlands in any year) or run into millions (Chlamydomonas in a pond).\n" +
        "- **Total number** is generally the most appropriate measure, but it is sometimes meaningless or hard to find.\n" +
        "- If an area has 200 carrot grass (Parthenium hysterophorus) plants and one huge banyan tree, a count underestimates the banyan's enormous role. Here **per cent cover or biomass** is a more meaningful measure.\n" +
        "- A count is also impractical when the population is huge and counting is impossible or very time-consuming.\n" +
        "- Sometimes **relative density** serves as well: the **number of fish caught per trap** is a good enough measure of the fish population of a lake.\n" +
        "- Sizes are often estimated **indirectly**: the **tiger census** in national parks and tiger reserves is often based on **pug marks and fecal pellets**.",
      table: {
        columns: ["Situation", "Suitable measure"],
        rows: [
          {
            cells: ["One huge banyan among hundreds of small weeds", "Per cent cover or biomass"],
            pyqExampleId: "abbc4d61-d2b1-495e-8ea3-a6a24a442e79",
            noteAmber: "Board 2022: measuring a single banyan tree against Parthenium weeds.",
          },
          {
            cells: ["Fish in a lake or river", "Relative density: number caught per trap"],
            pyqExampleId: "1e765094-4c35-4e8c-acfe-805f8a767f8b",
            noteAmber: "Board 2022: the best method for fish in a river.",
          },
          { cells: ["Most populations of countable organisms", "Total number"] },
        ],
      },
      selfCheckExample: {
        prompt: "A meadow has three large oak trees and about 5,000 grass plants. Why would a simple count mislead an ecologist, and what should be measured instead?",
        steps: [
          "A count makes the oaks look unimportant, though their canopy dominates the meadow.",
          "Per cent cover or biomass reflects the real role of a few large plants.",
        ],
        answer: "A count underestimates the oaks; per cent cover or biomass should be measured",
      },
      practiceSet: [
        { prompt: "What symbol is used for population density?", answer: "N" },
        { prompt: "Give an example from NCERT of a very small population and of a very large one.", answer: "Siberian cranes at Bharatpur (under 10); Chlamydomonas in a pond (millions)" },
      ],
      pyqExampleId: "f46d09bc-4b56-46eb-ac8d-889330989d60",
      traps: [
        {
          title: "Number is not always the best measure",
          body: "For a few large plants among many small ones, per cent cover or biomass is more meaningful than a count.",
        },
        {
          title: "Relative density is often enough",
          body: "An absolute count is not always needed; fish caught per trap can stand for the fish population of a lake.",
        },
      ],
    },
  ],
};
