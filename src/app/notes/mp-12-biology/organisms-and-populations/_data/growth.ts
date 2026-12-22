import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_OP_GROWTH_NOTE: SubtopicNote = {
  subtopicName: "Population Growth",
  title: "Population Growth: Four Processes and Two Models",
  oneLineDefinition:
    "Density changes through births, deaths, immigration and emigration; with unlimited resources growth is exponential (a J curve), with limited ones logistic (an S curve).",
  whyItMatters:
    "1 question so far: in 2026 the board printed a diagram of population density with four arrows and asked the student to draw it and label all four processes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpbop-processes",
      name: "Natality, immigration, mortality and emigration",
      intuition:
        "Think of the population as a room: births and arrivals walk in, deaths and departures walk out. The headcount at the end is what the four doors leave behind.",
      definition:
        "- Density changes with food supply, predation pressure and bad weather, through **four basic processes**.\n" +
        "- **Natality (B):** births in the period, added to the starting density. **Immigration (I):** individuals of the same species that **came into** the habitat from elsewhere. These two **raise** density.\n" +
        "- **Mortality (D):** deaths in the period. **Emigration (E):** individuals that **left** the habitat for elsewhere. These two **lower** density.\n" +
        "- Density **increases** when B + I is more than D + E.\n" +
        "- Under ordinary conditions **births and deaths** decide density; migration counts for more only in special cases, for example while a **new habitat is first being colonised**.\n" +
        "- **The diagram:** draw a central box 'Population density (N)'. Two arrows marked **+** come **into** it, from natality and immigration; two arrows marked **minus** go **out** of it, to mortality and emigration. Label each arrow's box.",
      formula: {
        label: "Density one time step later",
        latex: "N_{t+1} = N_t + [(B + I)-(D + E)]",
        symbols: [
          { symbol: "\\(N_t\\)", meaning: "Population density at time t" },
          { symbol: "\\(B, I\\)", meaning: "Births and immigrants in the period" },
          { symbol: "\\(D, E\\)", meaning: "Deaths and emigrants in the period" },
        ],
      },
      authoredExample: {
        prompt: "A herd of 500 deer has 60 births and gains 15 deer from a nearby forest in a year, while 40 die and 25 move away. Find the herd's size after the year.",
        steps: [
          "Additions: B + I = 60 + 15 = 75.",
          "Losses: D + E = 40 + 25 = 65.",
          "\\(N_{t+1} = 500 + (75-65) = 510\\).",
        ],
        answer: "510 deer; the herd grew by 10",
      },
      selfCheckExample: {
        prompt: "A lake has 900 fish. In a season 120 hatch, none arrive, 150 die and 30 are carried away by a stream. What is the new number, and is the population growing?",
        steps: [
          "Additions: B + I = 120 + 0 = 120.",
          "Losses: D + E = 150 + 30 = 180.",
          "\\(N_{t+1} = 900 + (120-180) = 840\\).",
        ],
        answer: "840 fish; it is declining, because losses exceed additions",
      },
      practiceSet: [
        { prompt: "Which two processes add to population density?", answer: "Natality and immigration" },
        { prompt: "What is emigration?", answer: "The number of individuals that left the habitat for elsewhere during the period" },
        { prompt: "A colony of 80 ants gains 30 births and 10 immigrants and loses 20 by death and 5 by emigration. What is its new size?", answer: "\\(80 + (40-25) = 95\\)" },
      ],
      pyqExampleId: "aba82fa6-79e3-44f5-9b59-a4eec356b72d",
      traps: [
        {
          title: "Arrows in for plus, out for minus",
          body: "In the diagram, natality and immigration point INTO population density with a plus sign; mortality and emigration point OUT with a minus sign. The diagram itself carries the marks, so draw it neatly and label all four.",
        },
        {
          title: "Immigration in, emigration out",
          body: "Immigration means arriving; emigration means leaving. Swapping the two makes half the labels wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpbop-models",
      name: "Exponential and logistic growth",
      intuition:
        "With endless food a population doubles and doubles again. In real habitats food runs short, growth slows, and numbers level off at what the habitat can hold.",
      definition:
        "- **Exponential growth:** with **unlimited** food and space, per capita birth rate b and death rate d give \\(\\frac{dN}{dt} = (b-d)N\\). Writing \\(r = b-d\\), \\(\\frac{dN}{dt} = rN\\). The plot of N against time is a **J-shaped curve**. Its integral form is \\(N_t = N_0 e^{rt}\\).\n" +
        "- **r** is the **intrinsic rate of natural increase**. Book values: **Norway rat 0.015**, **flour beetle 0.12**, and the **human population of India in 1981, 0.0205**.\n" +
        "- **Logistic growth:** resources are **limited**, so individuals compete. The habitat can hold a maximum, the **carrying capacity (K)**. The curve starts slowly (**lag phase**), speeds up (**acceleration**), slows down (**deceleration**) and flattens at K (**asymptote**), giving an S-shaped or **sigmoid curve**.\n" +
        "- This is **Verhulst-Pearl logistic growth**, and since resources become limiting sooner or later it is the **more realistic** model.",
      formula: {
        label: "Logistic growth (Verhulst-Pearl)",
        latex: "\\frac{dN}{dt} = rN\\left(\\frac{K-N}{K}\\right)",
        symbols: [
          { symbol: "\\(N\\)", meaning: "Population density at time t" },
          { symbol: "\\(r\\)", meaning: "Intrinsic rate of natural increase" },
          { symbol: "\\(K\\)", meaning: "Carrying capacity of the habitat" },
        ],
      },
      authoredExample: {
        prompt: "A population of 300 has r = 0.1 per year in a habitat whose carrying capacity is 1,200. Find its growth rate under the logistic model.",
        steps: [
          "\\(\\frac{K-N}{K} = \\frac{1200-300}{1200} = \\frac{900}{1200} = 0.75\\).",
          "\\(rN = 0.1 \\times 300 = 30\\).",
          "\\(\\frac{dN}{dt} = 30 \\times 0.75 = 22.5\\).",
        ],
        answer: "22.5 individuals per year",
      },
      selfCheckExample: {
        prompt: "A beetle culture of 2,000 grows exponentially with r = 0.03 per day. How many beetles does it add per day at this moment?",
        steps: [
          "Exponential growth: \\(\\frac{dN}{dt} = rN\\).",
          "\\(\\frac{dN}{dt} = 0.03 \\times 2000 = 60\\).",
        ],
        answer: "60 beetles per day",
      },
      practiceSet: [
        { prompt: "What shape is the curve of exponential growth?", answer: "J-shaped" },
        { prompt: "What does K stand for in the logistic equation?", answer: "Carrying capacity" },
        { prompt: "Under the logistic model, what is the growth rate when N equals K?", answer: "Zero, because K minus N is zero" },
      ],
      traps: [
        {
          title: "J for unlimited, S for limited",
          body: "Exponential growth with unlimited resources gives a J curve; logistic growth with limited resources gives a sigmoid (S) curve. Name the resource condition with the curve.",
        },
        {
          title: "r is per capita",
          body: "r is the difference between per capita birth and death rates, not the total number born. Using total births makes r far too large.",
        },
      ],
    },
  ],
};
