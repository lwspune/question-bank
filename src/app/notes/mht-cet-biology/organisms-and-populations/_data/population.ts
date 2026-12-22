import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OP_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population",
  title: "Population: Natality, Sex Ratio, Age Pyramids and Growth",
  oneLineDefinition:
    "The attributes a population has and an individual does not: absolute and realized natality and mortality, the 1:1 sex ratio, age pyramids, ways of counting, the four processes that change density, and the exponential and logistic curves.",
  whyItMatters:
    "14 questions, two from the 2025 shifts and twelve from 2026, one of them MODERATE. Six are on how density changes and the growth curves: which processes raise or lower density (three times), the before and after densities of a falling population, and the logistic and the exponential curve picked out from graphs. Three are on absolute and realized natality and mortality, two on the 1:1 sex ratio as the ESS, and one each on the tiger census, few large offspring against many small ones, and an age pyramid.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbopop-natality",
      name: "Absolute and realized natality and mortality",
      intuition:
        "Absolute means the dream case: plenty of food and water and no competition. In the dream case the most babies are born and the fewest animals die. Real life adds pressure, so fewer are born and more die than in the dream case. Keep that one picture and the four terms sort themselves.",
      definition:
        "- **Natality** is the birth rate of a population; it has the **greatest influence** on the growth of a population. The **crude birth rate** is births per 1,000 per year; the **specific birth rate** is worked out for one criterion such as an age group.\n" +
        "- Birth rate per individual = new individuals added ÷ the earlier population. The book's carp pond: 200 carp add 800 young, so 800 ÷ 200 = 4 offspring per carp per year.\n" +
        "- **Absolute (potential) natality:** births under **ideal conditions**, with no competition and plenty of food and water. **Realized natality:** births when **environmental pressures** act.\n" +
        "- **Mortality** is the death rate, usually deaths per 1,000 individuals per year. A rate of 9.5 per 1,000 means 9.5 deaths a year in a population of 1,000, which is 0.95%.\n" +
        "- **Absolute mortality:** deaths under ideal conditions (the minimum). **Realized mortality:** deaths under environmental pressures.\n" +
        "- So absolute natality is **always more** than realized natality, but absolute mortality is **always less** than realized mortality.",
      table: {
        columns: ["Term", "Conditions", "Compared with its partner"],
        rows: [
          {
            cells: ["Absolute natality", "Ideal: no competition, plenty of food and water", "More than realized natality"],
            pyqExampleId: "0af2297f-b38c-4fc6-8a38-d492a82722d1",
          },
          { cells: ["Realized natality", "Environmental pressures acting", "Less than absolute natality"] },
          {
            cells: ["Absolute mortality", "Ideal: no competition, plenty of food and water", "Less than realized mortality"],
            pyqExampleId: "80e325fd-bf69-4d11-8b1a-28f2d2c0e069",
          },
          { cells: ["Realized mortality", "Environmental pressures acting", "More than absolute mortality"] },
        ],
      },
      pyqExampleId: "f6bef018-00ec-4080-997b-09f01fc9d53e",
      selfCheckExample: {
        prompt: "A town of 2,000 people records 30 deaths in a year. What is its mortality rate per 1,000 per year?",
        steps: [
          "Deaths per person: 30 ÷ 2,000 = 0.015.",
          "Per 1,000 people: 0.015 × 1,000 = 15.",
        ],
        answer: "15 deaths per 1,000 per year.",
      },
      practiceSet: [
        { prompt: "Which attribute has the greatest influence on the growth of a population?", answer: "Natality (the birth rate)" },
        { prompt: "A colony of 80 mice adds 480 young in a year. What is the birth rate per mouse per year?", answer: "480 ÷ 80 = 6 offspring per mouse per year" },
        { prompt: "What is the number of births when environmental pressures come into play called?", answer: "Realized natality" },
        { prompt: "Which is larger: absolute mortality or realized mortality?", answer: "Realized mortality; absolute mortality, under ideal conditions, is always less" },
      ],
      traps: [
        {
          title: "Natality and mortality go opposite ways",
          body: "Ideal conditions give the **most** births and the **fewest** deaths. So \"absolute is always more than realized\" is true for natality and **false** for mortality. Do not mark both statements correct.",
        },
        {
          title: "Ideal conditions with deaths is absolute mortality",
          body: "\"Deaths with no competition and plenty of resources\" is **absolute mortality**. The hurried pick is absolute natality, because the words \"ideal\" and \"absolute\" jump out first; check whether the stem counts births or deaths.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbopop-structure",
      name: "Sex ratio, age pyramids, counting and breeding strategies",
      intuition:
        "A population can be described like a class register: how many boys and girls, how many in each age group, and how the count was taken. The shape of the age groups even tells you whether the class will grow or shrink in years to come.",
      definition:
        "- **Size** is the number of individuals; **density (N)** is the number per unit space at a given time. A size can be under 10 (Siberian cranes in a bird sanctuary) or run into millions (Chlamydomonas in a pond).\n" +
        "- Counting every individual is often impossible, so other measures are used: **biomass** (where a few large animals feed on millions of termites), or **relative density** (birds or insects caught per trap). The **tiger census** is based on **pug marks and fecal pellets**.\n" +
        "- **Sex ratio:** the number of one sex to the other. A **1:1** ratio of males to females is generally the most common **evolutionary stable strategy (ESS)**, so 1000 males to 1000 females fits it.\n" +
        "- **Age pyramid:** the age distribution plotted in three groups: **pre-reproductive (0 to 14 years)**, **reproductive (15 to 44)** and **post-reproductive (45 to 85+)**. Its shape forecasts the growth.\n" +
        "- **Breeding strategies:** under selection pressure each species moves to its most efficient strategy. **Oysters and pelagic fishes** produce a **large number of small** offspring; **birds and mammals** produce a **small number of large** offspring.",
      table: {
        columns: ["Young (0 to 14) against adults (15 to 44)", "Growth", "Book's example countries"],
        rows: [
          { cells: ["Young far more than adults: a broad base", "Rapid", "Kenya, Nigeria"] },
          { cells: ["Young a little more than adults", "Slow", "United States, Australia"] },
          { cells: ["Young about equal to adults", "Zero", "Denmark, Italy"] },
          { cells: ["Young fewer than adults: base narrower than the middle", "Negative", "Germany, Hungary"] },
        ],
      },
      pyqExampleId: "e70c381a-91c0-4e72-bfdc-b5437ed3ef9c",
      selfCheckExample: {
        prompt: "A country has many more children under 14 than adults aged 15 to 44, and few people over 45. What growth do you forecast?",
        steps: [
          "A large pre-reproductive group gives the pyramid a broad base.",
          "These children will soon reach the reproductive group and add even more births.",
        ],
        answer: "Rapid growth.",
      },
      practiceSet: [
        { prompt: "What is the age range of the reproductive group in an age pyramid?", answer: "15 to 44 years" },
        { prompt: "Which sex ratio is generally the most common evolutionary stable strategy?", answer: "1:1 (males to females)" },
        { prompt: "Name two organisms that produce a large number of small offspring.", answer: "Oysters and pelagic fishes" },
        { prompt: "What measure of population size suits a habitat with millions of termites and only a few animals eating them?", answer: "Biomass" },
      ],
      traps: [
        {
          title: "Few large offspring: birds and mammals",
          body: "**Birds and mammals** raise a few large young. **Oysters and pelagic fishes** shed many small ones. Swapping the two groups is the usual slip.",
        },
        {
          title: "The ESS is an equal ratio",
          body: "1001 : 999 or 999 : 1001 look close to equal, but the ESS answer is the exact **1:1**, here **1000 : 1000**.",
        },
        {
          title: "Tigers are counted indirectly",
          body: "The tiger census uses **pug marks and fecal pellets**. Collars, photographs and a head count of every tiger are not what it is based on.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbopop-growth",
      name: "The four processes and the two growth curves",
      intuition:
        "Treat a population like the water in a tank. Births and newcomers are two taps pouring in; deaths and leavers are two drains. If the taps beat the drains the level rises. With unlimited water supply it rises faster and faster; in a tank of fixed size it slows and stops at the brim.",
      definition:
        "- Density changes through **four basic processes**. **Births (B)** and **immigration (I)** add individuals and **raise** density; **deaths (D)** and **emigration (E)** remove them and **lower** it.\n" +
        "- **Immigration** is the number of the same species coming into the habitat from elsewhere in the period; **emigration** is the number leaving it.\n" +
        "- If the density falls from a value P to a later value Q, then **P > Q**.\n" +
        "- **Exponential (geometric) growth:** with **unlimited** food and space each species realises its full innate potential, and the curve is **J-shaped**, rising ever more steeply. Darwin showed that even a slow breeder like the elephant could reach enormous numbers this way.\n" +
        "- **Logistic growth:** resources are **limited**, so competition weeds out the weaker individuals and growth stops at the **carrying capacity (K)**, the most the habitat can support. The curve is **sigmoid (S-shaped)**: a **lag phase**, an acceleration (**log or exponential**) phase, a **diminishing growth** phase and a **stationary phase** (asymptote) at K.\n" +
        "- This is **Verhulst-Pearl logistic growth**, and it is the **more realistic** model, because resources run short sooner or later.",
      formula: {
        label: "Density at the next time point",
        latex: "N_{t+1} = N_t + [(B+I)-(D+E)]",
        symbols: [
          { symbol: "\\(N_t\\)", meaning: "population density at time t" },
          { symbol: "\\(B, I\\)", meaning: "births and immigrants, which add" },
          { symbol: "\\(D, E\\)", meaning: "deaths and emigrants, which remove" },
        ],
      },
      authoredExample: {
        prompt: "A lake holds 1,200 ducks. In one year 150 ducklings hatch, 90 ducks die, 40 fly in from other lakes and 70 fly away for good. How many ducks will the lake hold next year?",
        steps: [
          "Additions: \\(B+I=150+40=190\\).",
          "Losses: \\(D+E=90+70=160\\).",
          "Net change: \\(190-160=30\\).",
          "\\(N_{t+1}=1200+30=1230\\).",
        ],
        answer: "1,230 ducks: the population grows by 30.",
      },
      pyqExampleId: "43ed8664-63e6-4250-928b-5bbceb556f35",
      selfCheckExample: {
        prompt: "In a year a frog population's births plus immigrants exactly equal its deaths plus emigrants. What happens to its density?",
        steps: [
          "The bracket in the equation is additions minus losses.",
          "Equal additions and losses make the bracket zero.",
        ],
        answer: "The density stays the same: \\(N_{t+1}=N_t\\).",
      },
      practiceSet: [
        { prompt: "Which two of the four basic processes lower population density?", answer: "Mortality (deaths) and emigration" },
        { prompt: "What shape is the growth curve when resources are unlimited?", answer: "J-shaped (exponential)" },
        { prompt: "Name the phases of the logistic growth curve in order.", answer: "Lag phase, log (exponential) phase, diminishing growth phase, stationary phase" },
        { prompt: "What is the carrying capacity (K) of a habitat?", answer: "The maximum number of individuals of a species that its resources can support" },
      ],
      traps: [
        {
          title: "Immigration in, emigration out",
          body: "**Immigration** adds and **emigration** removes. So a fall in density comes from **less birth or more death** (or more emigration). \"Decrease in emigration\" would not lower density, so an option built on it is wrong.",
        },
        {
          title: "J for exponential, S for logistic",
          body: "The curve that keeps getting steeper is **exponential (J)**. The curve that flattens at K is **logistic (S)**. In a graph question find the curve that levels off before choosing logistic.",
        },
        {
          title: "Unlimited resources mean exponential",
          body: "Logistic growth needs **limited** resources and a carrying capacity. A stem about unlimited food and space describes exponential growth, however realistic the logistic model is.",
        },
      ],
    },
  ],
};
