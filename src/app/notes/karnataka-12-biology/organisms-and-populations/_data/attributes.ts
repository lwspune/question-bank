import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_OP_ATTRIBUTES_NOTE: SubtopicNote = {
  subtopicName: "Population Attributes",
  title: "Population Attributes",
  oneLineDefinition:
    "A population is a group of one species in one area, and it has things no single member has: birth and death rates, a sex ratio, an age structure and a density.",
  whyItMatters:
    "2 questions here, both 1-mark MCQs in Part A. In 2024 the board asked which changes make population density rise; in 2026 (Exam 2) it asked the level of organisation at which natural selection evolves desired traits.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabop-groupunit",
      name: "The population as a unit: what a group has that one member lacks",
      intuition:
        "One frog is born once and dies once. Only a pond full of frogs can have a birth rate, a ratio of males to females, or a mix of young and old.",
      definition:
        "- A **population** is a group of individuals of one species living in a well defined geographical area, sharing or competing for similar resources and potentially interbreeding. A group formed by asexual reproduction is also treated as a population. Book examples: cormorants in a wetland, rats in an abandoned dwelling, teakwood trees in a forest tract, bacteria in a culture plate.\n" +
        "- Ecology works at four levels: organisms, populations, communities and biomes. This chapter works at the population level.\n" +
        "- An individual is the one that has to cope with a changed environment, but **natural selection operates at the population level** to evolve the desired traits. That is why population ecology links ecology to **population genetics and evolution**.\n" +
        "- **Birth rate and death rate** are per capita: the change in number divided by the members of the population.\n" +
        "- **Sex ratio**: an individual is male or female, but a population has a ratio, such as 55 per cent females and 45 per cent males.\n" +
        "- **Age pyramid**: the per cent of individuals in each age group, plotted for the population (for humans, males and females on the two sides). Its shape shows whether the population is growing, stable or declining.",
      table: {
        columns: ["What an individual has", "What only the population has"],
        rows: [
          { cells: ["A birth and a death", "Birth rate and death rate, worked out per capita"] },
          { cells: ["Its sex, male or female", "A sex ratio, the per cent of females and males"] },
          { cells: ["One age", "An age distribution, drawn as an age pyramid"] },
          {
            cells: ["It copes with a changed environment", "Natural selection acts on it and evolves the desired traits"],
            noteAmber: "Board 2026 (Exam 2) asked this level as an MCQ: the answer is the population, not the organism.",
            pyqExampleId: "dbec6bf6-2871-4403-a324-b0a295f77d5a",
          },
          { cells: ["A broad base of young in the pyramid", "A growing (expanding) population"] },
          { cells: ["A base narrower than the reproductive band", "A declining population"] },
        ],
      },
      selfCheckExample: {
        prompt: "A pond holds 50 frogs at the start of a season, and 15 young frogs join it by the end of the season. What is the birth rate of this frog population?",
        steps: [
          "Birth rate is per capita: new individuals divided by the members at the start.",
          "15 / 50 = 0.3.",
        ],
        answer: "0.3 offspring per frog per season",
      },
      practiceSet: [
        { prompt: "A forest tract of 80 teak trees loses 12 trees to a storm in a year. What is the death rate?", answer: "12 / 80 = 0.15 deaths per tree per year" },
        { prompt: "A herd of 200 deer has 130 females. Write its sex ratio as per cents.", answer: "65 per cent females and 35 per cent males" },
        { prompt: "Name three attributes a population has that an individual does not.", answer: "Birth rate and death rate, sex ratio, and age distribution" },
      ],
      pyqExampleId: "dbec6bf6-2871-4403-a324-b0a295f77d5a",
      traps: [
        {
          title: "The organism copes, the population evolves",
          body: "A hurried student picks organisms because each individual faces the environment. Natural selection changes how common a trait is over generations, and that only shows in a population.",
        },
        {
          title: "Rates are per capita",
          body: "A birth rate is births divided by the number of members, with a unit such as per frog per season. The bare count of births is not a rate.",
        },
        {
          title: "Read the base of the age pyramid",
          body: "A wide base of young means growing; a base about as wide as the band above means stable; a narrow base means declining.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabop-sizemeasure",
      name: "Population density: how it is measured and what moves it",
      intuition:
        "The size of a population is the scoreboard. Every effect, a new predator or a sprayed pesticide, is judged by whether that number goes up or down.",
      definition:
        "- **Population size**, technically **population density (N)**, tells us about the status of a population. The outcome of competition, the impact of a predator or the effect of a pesticide is judged by the **change in N**.\n" +
        "- N can be under 10 (Siberian cranes at Bharatpur wetlands in a year) or run into millions (Chlamydomonas in a pond).\n" +
        "- **Total number** is usually the best measure, but not always. A few big trees among hundreds of small weeds are better measured by **per cent cover or biomass**, and a count is impractical when the population is huge.\n" +
        "- **Relative density** is often enough: fish caught per trap stand for the fish of a lake.\n" +
        "- Sizes are often found **indirectly**: the tiger census in national parks and tiger reserves uses **pug marks and fecal pellets**.\n" +
        "- N goes **up** through **natality** (births) and **immigration** (arrivals of the same species), and **down** through **mortality** (deaths) and **emigration** (departures). The Population Growth page teaches the equation.",
      table: {
        columns: ["Situation", "Measure of density"],
        rows: [
          { cells: ["Most countable populations", "Total number"] },
          { cells: ["A few large trees among many small herbs", "Per cent cover or biomass"] },
          { cells: ["Fish in a lake", "Relative density: number caught per trap"] },
          { cells: ["Tigers in a reserve", "Indirect: pug marks and fecal pellets"] },
          {
            cells: ["Density rises", "Natality and immigration increase"],
            noteAmber: "Board 2024 asked this as an MCQ. Emigration takes individuals away, so any option pairing it with a rise is wrong.",
            pyqExampleId: "92dd56e8-2f6d-4650-b7e2-4dd297c1b7a5",
          },
          { cells: ["Density falls", "Mortality and emigration increase"] },
        ],
      },
      selfCheckExample: {
        prompt: "An ecologist sets 10 traps in a lake and catches 70 fish in one week. With the same 10 traps a month later she catches 40 fish. What happened to the fish population?",
        steps: [
          "Relative density is fish per trap: 70 / 10 = 7 at first.",
          "A month later: 40 / 10 = 4 fish per trap.",
          "Same effort, fewer fish per trap, so the population has fallen.",
        ],
        answer: "Relative density fell from 7 to 4 fish per trap: the population declined",
      },
      practiceSet: [
        { prompt: "What symbol stands for population density?", answer: "N" },
        { prompt: "Which measure suits three huge mango trees standing among 400 small weeds?", answer: "Per cent cover or biomass, since a count hides the role of the big trees" },
        { prompt: "On what is the tiger census in Indian tiger reserves often based?", answer: "Pug marks and fecal pellets" },
      ],
      pyqExampleId: "92dd56e8-2f6d-4650-b7e2-4dd297c1b7a5",
      traps: [
        {
          title: "Emigration is a loss",
          body: "Emigrants leave the habitat, so emigration lowers density even though it sounds like movement. Only natality and immigration add.",
        },
        {
          title: "Two ways N changes",
          body: "Births and deaths change the number by reproduction and dying; immigration and emigration change it by movement of the same species in or out.",
        },
        {
          title: "A count is not always the right measure",
          body: "For a few large plants among many small ones, per cent cover or biomass is the meaningful measure of density.",
        },
      ],
    },
  ],
};
