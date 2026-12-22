import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_OP_ATTRIBUTES_NOTE: SubtopicNote = {
  subtopicName: "Population Attributes",
  title: "Population Attributes and Population Density",
  oneLineDefinition:
    "A population, unlike a single organism, has a birth rate, a death rate, a sex ratio and an age structure, and its density rises with births and arrivals and falls with deaths and departures.",
  whyItMatters:
    "3 questions, all one-mark items in Section A. A 2025 MCQ asks the name for the ratio of males to females, a 2025 very short answer asks one factor that raises population density, and the 2026 paper asks you to define immigration.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbop-traits",
      name: "Rates, sex ratio and the age pyramid",
      intuition:
        "One parrot hatches once and dies once. Only a whole flock can have so many hatchings per parrot each season, a share of females and males, and a mix of young and old birds.",
      definition:
        "- A **population** is a group of individuals of **one species** living in a defined area, sharing or competing for the same resources and able to interbreed. A group formed by asexual reproduction is also treated as a population. Rats in an abandoned house and teak trees in a forest tract are populations.\n" +
        "- A population has attributes that a single organism does not: a **birth rate**, a **death rate**, a **sex ratio** and an **age distribution**.\n" +
        "- Rates are **per capita**: the change in number divided by the number of members the population started with.\n" +
        "- The **sex ratio** is the share of females and males in the population, for example 60 per cent females and 40 per cent males.\n" +
        "- Plotting the per cent of individuals in each age group gives an **age pyramid**; a human pyramid shows males on one side and females on the other. Its shape tells whether the population is **growing, stable or declining**.",
      table: {
        columns: ["Attribute", "What it measures", "Example with numbers"],
        rows: [
          {
            cells: ["Birth rate", "New members per member in a given time", "A flock of 80 parrots gains 24 chicks: 24/80 = 0.3 per parrot per season"],
          },
          {
            cells: ["Death rate", "Deaths per member in a given time", "9 of 60 snails die in a month: 9/60 = 0.15 per snail per month"],
          },
          {
            cells: ["Sex ratio", "Share of females and males", "280 females in a herd of 400 deer: 70 per cent females, 30 per cent males"],
          },
          {
            cells: ["Age pyramid", "Per cent of members in each age group", "Broad base: growing; even sides: stable; narrow base: declining"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A pond holds 250 fish at the start of a year, and 50 young fish hatch during the year. What is the birth rate?",
        steps: [
          "Birth rate is per capita: births divided by the starting number of members.",
          "50 / 250 = 0.2.",
        ],
        answer: "0.2 offspring per fish per year",
      },
      practiceSet: [
        { prompt: "A population of 120 squirrels loses 6 animals in a month. What is its death rate?", answer: "6 / 120 = 0.05 deaths per squirrel per month" },
        {
          prompt: "An age pyramid has a narrow base and a wide middle band. Is the population growing, stable or declining?",
          answer: "Declining",
        },
        {
          prompt: "Name two attributes that a population has but a single organism does not.",
          answer: "Any two of: birth rate, death rate, sex ratio, age distribution",
        },
      ],
      pyqExampleId: "e3f6e176-373f-414c-8bb3-a84b805bf4f2",
      traps: [
        {
          title: "Males to females is the sex ratio",
          body: "Birth rate, death rate and population density are all attributes of a population too, which is why they appear as wrong options. Only the sex ratio compares females with males.",
        },
        {
          title: "Divide by the starting number",
          body: "A flock of 80 that gains 24 chicks has a birth rate of 24/80 = 0.3. Dividing by the new total, 104, gives a wrong rate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjbop-density",
      name: "The four processes that change population density",
      intuition:
        "A population is like a hostel. Its count goes up when students are admitted or arrive by transfer, and goes down when students leave for good or move to another hostel.",
      definition:
        "- **Population size**, called **population density (N)**, tells us how a population is doing. It is not always a head count: per cent cover or biomass suits a few huge trees among many small weeds, fish caught per trap can stand for the fish of a lake, and tigers are counted from pug marks and fecal pellets.\n" +
        "- Density changes through **four basic processes**. **Natality** (births) and **immigration** raise it; **mortality** (deaths) and **emigration** lower it.\n" +
        "- **Natality:** the number of births in the population during a given period.\n" +
        "- **Mortality:** the number of deaths in the population during a given period.\n" +
        "- **Immigration:** the number of individuals of the **same species** that have come into the habitat from elsewhere during the period.\n" +
        "- **Emigration:** the number of individuals of the population that have left the habitat for elsewhere during the period.\n" +
        "- Density goes up when \\(B + I\\) is more than \\(D + E\\). Usually births and deaths matter most; immigration matters more when a new habitat is being colonised.",
      formula: {
        label: "Population density after one time period",
        latex: "N_{t+1} = N_t + [(B + I) - (D + E)]",
        symbols: [
          { symbol: "\\(N_t\\)", meaning: "population density at time t" },
          { symbol: "\\(B\\)", meaning: "number of births (natality)" },
          { symbol: "\\(I\\)", meaning: "number of immigrants" },
          { symbol: "\\(D\\)", meaning: "number of deaths (mortality)" },
          { symbol: "\\(E\\)", meaning: "number of emigrants" },
        ],
      },
      authoredExample: {
        prompt:
          "A pond has 500 frogs at the start of a year. During the year 120 are born, 30 arrive from a nearby pond, 80 die and 20 leave. Find the number of frogs at the end of the year.",
        steps: [
          "Given: \\(N_t = 500\\), \\(B = 120\\), \\(I = 30\\), \\(D = 80\\), \\(E = 20\\).",
          "Formula: \\(N_{t+1} = N_t + [(B + I) - (D + E)]\\).",
          "Substitution: \\(N_{t+1} = 500 + [(120 + 30) - (80 + 20)] = 500 + (150 - 100)\\).",
          "Answer: \\(N_{t+1} = 550\\) frogs, so the population has grown.",
        ],
        answer: "550 frogs",
      },
      selfCheckExample: {
        prompt:
          "A cave holds 240 bats. In one season 60 are born, 15 fly in from another cave, 45 die and 50 fly away. What is the population at the end of the season, and has it grown or shrunk?",
        steps: [
          "\\(B + I = 60 + 15 = 75\\) and \\(D + E = 45 + 50 = 95\\).",
          "\\(N_{t+1} = 240 + (75 - 95) = 240 - 20 = 220\\).",
        ],
        answer: "220 bats; the population has shrunk",
      },
      practiceSet: [
        { prompt: "Define emigration.", answer: "The number of individuals of a population that leave the habitat and go elsewhere during a given period" },
        {
          prompt: "A population of 1,000 has 40 births, 10 immigrants, 30 deaths and 5 emigrants in a year. What is its size at the end of the year?",
          answer: "\\(1000 + [(40 + 10) - (30 + 5)] = 1000 + 15 = 1015\\)",
        },
        { prompt: "Which two of the four basic processes lower population density?", answer: "Mortality and emigration" },
      ],
      pyqExampleId: "09310b1c-4af6-441d-960b-5b4d5309c4d9",
      traps: [
        {
          title: "Immigration comes in, emigration goes out",
          body: "Immigration (into the habitat) raises density; emigration (out of the habitat) lowers it. Swapping the two words loses the mark.",
        },
        {
          title: "Immigrants are of the same species",
          body: "A definition of immigration must say the individuals are of the same species and arrive from elsewhere during the period. Animals of another species moving in do not change this population's N.",
        },
      ],
    },
  ],
};
