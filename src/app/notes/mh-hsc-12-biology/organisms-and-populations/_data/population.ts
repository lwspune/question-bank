import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OP_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population",
  title: "Population: Characteristics, Age Pyramids and Growth Curves",
  oneLineDefinition:
    "A population's own attributes (density, natality, mortality, sex ratio, age pyramids), how its size changes with births, deaths, immigration and emigration, and the exponential and logistic growth curves.",
  whyItMatters:
    "Eight questions, four of them from the board: absolute natality (2024), emigration (2024), exponential growth of bacteria (2026) and realized mortality (2026). The exercise adds the logistic curve with a diagram and the characteristics of a population.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbop-characteristics",
      name: "Density, natality, mortality, sex ratio and age pyramids",
      intuition:
        "An individual is born and dies once; a population has a birth rate and a death rate. These numbers belong to the group, not to any one member, which is why a population has attributes of its own.",
      definition:
        "Characteristics of a population:\n" +
        "- **Size** is the number of individuals; **density** is the number per unit space at a given time. Where counting is hard, biomass or relative density (for example birds caught per trap) is used; the tiger census uses **pug marks and fecal pellets**.\n" +
        "- **Natality** (birth rate) has the greatest influence on growth. **Crude** birth rate is births per 1000 per year; **specific** birth rate is relative to a criterion such as age. Example: 200 carp add 800 young, so the birth rate is 800/200 = **4 offspring per carp per year**.\n" +
        "- **Absolute natality:** births under **ideal** conditions. **Realized natality:** births when **environmental pressures** come into play. Absolute natality is always **more** than realized natality.\n" +
        "- **Mortality** (death rate), usually deaths per 1000 per year. **Absolute mortality** is under ideal conditions, **realized mortality** under environmental pressures; absolute mortality is always **less** than realized mortality.\n" +
        "- **Sex ratio:** a 1:1 ratio of males to females is the most common **evolutionary stable strategy (ESS)**.\n" +
        "- **Age pyramid:** the age distribution plotted in three groups: pre-reproductive (**0 to 14** years), reproductive (**15 to 44**) and post-reproductive (**45 to 85+**).\n" +
        "- **Immigration (I):** individuals of the same species coming into the habitat. **Emigration (E):** individuals of the population leaving the habitat during the period.",
      table: {
        columns: ["Age pyramid shape", "Growth", "Example countries"],
        rows: [
          { cells: ["Broad base (many young)", "Rapid", "Kenya, Nigeria"] },
          { cells: ["Narrower base", "Slow", "United States, Australia"] },
          { cells: ["Base about equal to the middle", "Zero", "Denmark, Italy"] },
          { cells: ["Base narrower than the middle", "Negative", "Germany, Hungary"] },
        ],
      },
      pyqExampleId: "80f812ea-248e-4e91-bc99-7645b92c3c9c",
      selfCheckExample: {
        prompt: "A pond had 50 frogs last year, and 150 young were added by breeding. What is the birth rate per frog per year?",
        steps: [
          "Birth rate = new individuals added / original population.",
          "150 / 50 = 3.",
        ],
        answer: "3 offspring per frog per year.",
      },
      practiceSet: [
        { prompt: "What is the number of deaths when environmental pressures come into play called?", answer: "Realized mortality" },
        { prompt: "What is absolute natality?", answer: "The number of births under ideal conditions, with no competition and plenty of resources" },
        { prompt: "Which sex ratio is the most common evolutionary stable strategy?", answer: "1:1" },
        { prompt: "Name the three age groups of an age pyramid.", answer: "Pre-reproductive (0 to 14), reproductive (15 to 44) and post-reproductive (45 to 85+ years)" },
        { prompt: "Explain emigration.", answer: "The number of individuals of a population who leave the habitat during the time period; it lowers population density" },
      ],
      traps: [
        {
          title: "Absolute is ideal, realized is real",
          body: "**Absolute** means ideal conditions; **realized** means with environmental pressures. So absolute natality is more than realized natality, but absolute mortality is **less** than realized mortality.",
        },
        {
          title: "Immigration in, emigration out",
          body: "**I**mmigration brings individuals **in** and raises density; **E**migration takes them out (**e**xit) and lowers it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscbop-growth",
      name: "Population change, exponential and logistic growth",
      intuition:
        "A population is like a bank balance: births and newcomers are deposits, deaths and leavers are withdrawals. With unlimited food it keeps compounding; with limited food it levels off at the most the habitat can hold.",
      definition:
        "Population density changes through four processes: births (B) and immigration (I) add, deaths (D) and emigration (E) remove.\n\n" +
        "Growth models:\n" +
        "- **Exponential (geometric) growth:** when resources are **unlimited**, a species realises its full innate potential and the numbers rise steeply (a J-shaped curve). Darwin showed that even a slow-breeding elephant could reach enormous numbers this way. Bacteria in a freshly inoculated nutrient medium grow exponentially.\n" +
        "- **Logistic growth:** resources are **limited**, competition weeds out the weaker individuals, and growth stops at the habitat's **carrying capacity (K)**. The curve is **sigmoid**: a **lag phase**, a **log (exponential) phase**, a **diminishing growth phase**, then a **stationary phase** (asymptote) at K. This is **Verhulst-Pearl logistic growth**.\n" +
        "- Because resources sooner or later become limiting, the **logistic model is the more realistic one**.",
      formula: {
        label: "Population density at the next time point",
        latex: "N_{t+1} = N_t + [(B + I) - (D + E)]",
        symbols: [
          { symbol: "\\(N_t\\)", meaning: "population density at time t" },
          { symbol: "\\(B, I\\)", meaning: "births and immigrants (add to the population)" },
          { symbol: "\\(D, E\\)", meaning: "deaths and emigrants (take away from it)" },
        ],
      },
      authoredExample: {
        prompt: "A population of 500 deer has 60 births, 20 deaths, 10 immigrants and 30 emigrants in a year. What is its size next year?",
        steps: [
          "Additions: \\(B + I = 60 + 10 = 70\\).",
          "Losses: \\(D + E = 20 + 30 = 50\\).",
          "\\(N_{t+1} = 500 + (70 - 50) = 520\\).",
        ],
        answer: "520 deer.",
      },
      pyqExampleId: "00571916-5e1d-49b2-8432-087d46283cfb",
      selfCheckExample: {
        prompt: "A petri dish of nutrient medium shows a huge rise in bacteria in a short time. Which type of growth is this?",
        steps: [
          "The fresh medium has plenty of food and space, so nothing limits growth yet.",
          "Unlimited resources give a steep, unchecked rise.",
        ],
        answer: "Exponential growth.",
      },
      practiceSet: [
        { prompt: "What is carrying capacity (K)?", answer: "The maximum number of individuals of a species that a habitat's resources can support" },
        { prompt: "Name the four phases of the logistic growth curve in order.", answer: "Lag phase, log (exponential) phase, diminishing growth phase, stationary phase" },
        { prompt: "What shape is the logistic growth curve?", answer: "Sigmoid (S-shaped)" },
        { prompt: "Which growth model is more realistic, and why?", answer: "Logistic, because resources for most populations are finite and become limiting sooner or later" },
      ],
      traps: [
        {
          title: "Unlimited means exponential",
          body: "If the stem says resources are unlimited, or a culture is freshly inoculated, the answer is **exponential** growth. Logistic growth needs limited resources and a carrying capacity.",
        },
        {
          title: "Label all four phases on the diagram",
          body: "The logistic curve question asks for a diagram: draw N against time as an S, mark K as a dotted line, and label the lag, log, diminishing and stationary phases.",
        },
      ],
    },
  ],
};
