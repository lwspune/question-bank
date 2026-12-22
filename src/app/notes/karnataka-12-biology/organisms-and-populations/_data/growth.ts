import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_OP_GROWTH_NOTE: SubtopicNote = {
  subtopicName: "Population Growth",
  title: "Population Growth",
  oneLineDefinition:
    "Density changes through four processes, births and arrivals adding, deaths and departures removing; with unlimited resources a population grows exponentially, with limited ones it grows logistically.",
  whyItMatters:
    "2 questions here, both 5-mark long answers in 2026. Exam 1 asked the equation for density at time t + 1 and the four processes named and defined; Exam 2 gave an arrow diagram to label with the same four terms, the same equation, and commensalism against amensalism. The growth models are in the book but the 2024 to 2026 papers did not ask them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kabop-fourprocesses",
      name: "Natality, mortality, immigration and emigration",
      intuition:
        "Think of a habitat with two doors in and two doors out. Births and arrivals come in, deaths and departures go out, and the density is what is left at the end of the period.",
      definition:
        "- Density is not fixed: it changes with food availability, predation pressure and adverse weather. These changes tell us whether a population is flourishing or declining.\n" +
        "- **Natality (B)**: the number of births during a given period in the population, added to the initial density.\n" +
        "- **Mortality (D)**: the number of deaths in the population during a given period.\n" +
        "- **Immigration (I)**: the number of individuals **of the same species** that have come into the habitat from elsewhere during the period.\n" +
        "- **Emigration (E)**: the number of individuals of the population that have left the habitat and gone elsewhere during the period.\n" +
        "- Natality and immigration **increase** density; mortality and emigration **decrease** it. So \\(N_{t+1}=N_t+[(B+I)-(D+E)]\\).\n" +
        "- Density rises when \\(B+I\\) is more than \\(D+E\\).\n" +
        "- Under normal conditions births and deaths matter most. Immigration matters more only in special cases, for example when a new habitat is just being colonised.\n" +
        "- In an arrow diagram, the two arrows into N marked + are natality and immigration, and the two out of N marked − are mortality and emigration.",
      formula: {
        label: "Population density at time t + 1",
        latex: "N_{t+1}=N_t+[(B+I)-(D+E)]",
        symbols: [
          { symbol: "\\(N_t\\)", meaning: "Population density at time t" },
          { symbol: "\\(B\\)", meaning: "Natality: births in the period" },
          { symbol: "\\(I\\)", meaning: "Immigration: individuals of the same species that came in" },
          { symbol: "\\(D\\)", meaning: "Mortality: deaths in the period" },
          { symbol: "\\(E\\)", meaning: "Emigration: individuals that left the habitat" },
        ],
      },
      authoredExample: {
        prompt: "A pond has 120 frogs at the start of a season. During the season 45 young frogs are added by births, 8 frogs arrive from a nearby pond, 30 die and 13 move away. Find the density at the end of the season.",
        steps: [
          "Given: \\(N_t=120\\), \\(B=45\\), \\(I=8\\), \\(D=30\\), \\(E=13\\).",
          "Formula: \\(N_{t+1}=N_t+[(B+I)-(D+E)]\\).",
          "Additions: \\(B+I=45+8=53\\). Losses: \\(D+E=30+13=43\\).",
          "\\(N_{t+1}=120+(53-43)=130\\).",
        ],
        answer: "130 frogs",
      },
      selfCheckExample: {
        prompt: "A herd of 90 blackbuck becomes 84 after one year. In that year 20 calves were born, none arrived from outside and 6 animals left. How many died?",
        steps: [
          "\\(84=90+[(20+0)-(D+6)]\\).",
          "So \\(20-(D+6)=-6\\), which gives \\(D+6=26\\).",
          "\\(D=20\\).",
        ],
        answer: "20 blackbuck died",
      },
      practiceSet: [
        { prompt: "If \\(B+I\\) equals \\(D+E\\) over a year, what happens to the density?", answer: "It stays the same" },
        { prompt: "When can immigration add more to a population than births do?", answer: "When a new habitat is just being colonised" },
        { prompt: "Which two of the four processes lower population density?", answer: "Mortality and emigration" },
      ],
      pyqExampleId: "52021242-0b1f-470f-b71c-0f87049e06d2",
      traps: [
        {
          title: "Each definition needs its period of time",
          body: "Natality is the number of births during a given period, not just births. Without the period, a 1-mark definition in a 5-mark answer can lose its mark.",
        },
        {
          title: "Immigrants are the same species",
          body: "Immigration counts individuals of the same species coming in from elsewhere. A new species arriving is not immigration into this population.",
        },
        {
          title: "Bracket the equation correctly",
          body: "Write \\(N_{t+1}=N_t+[(B+I)-(D+E)]\\) and say what each letter stands for. Writing \\(B+I-D+E\\) adds the emigrants instead of taking them away.",
        },
        {
          title: "Labelling a diagram by sign",
          body: "When a diagram marks the arrows only + and −, any pairing that puts natality and immigration on the + arrows and mortality and emigration on the − arrows is right. Swapping a + term onto a − arrow loses the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kabop-growthmodels",
      name: "Exponential and logistic growth",
      intuition:
        "With endless food and space, every newcomer breeds and numbers shoot up like a J. Real habitats run short, so growth slows and levels off at what the habitat can hold, an S shape.",
      definition:
        "- **Exponential growth**: when resources (food and space) are **unlimited**, each species realises fully its innate potential to grow, as Darwin observed. With per capita birth rate b and death rate d, \\(\\frac{dN}{dt}=(b-d)N\\); letting \\(r=b-d\\), \\(\\frac{dN}{dt}=rN\\).\n" +
        "- **r** is the **intrinsic rate of natural increase**, used to assess the impact of any biotic or abiotic factor on growth. Book values: Norway rat 0.015, flour beetle 0.12, India's human population in 1981 0.0205.\n" +
        "- The integral form is \\(N_t=N_0e^{rt}\\), and N plotted against time gives a **J-shaped curve**.\n" +
        "- **Logistic growth**: no population has unlimited resources, so individuals compete and the fittest survive and reproduce. A habitat can support a maximum number, its **carrying capacity (K)**.\n" +
        "- With limited resources a population shows a **lag phase**, then **acceleration**, then **deceleration**, and finally an **asymptote** when N reaches K. The plot is a **sigmoid curve**: Verhulst-Pearl logistic growth, \\(\\frac{dN}{dt}=rN\\left(\\frac{K-N}{K}\\right)\\).\n" +
        "- Since resources for most animal populations are finite and become limiting sooner or later, the **logistic model is the more realistic** one.",
      formula: {
        label: "Exponential and logistic growth",
        latex: "\\frac{dN}{dt}=rN \\qquad N_t=N_0e^{rt} \\qquad \\frac{dN}{dt}=rN\\left(\\frac{K-N}{K}\\right)",
        symbols: [
          { symbol: "\\(r\\)", meaning: "Intrinsic rate of natural increase, b minus d" },
          { symbol: "\\(N_0\\)", meaning: "Density at time zero" },
          { symbol: "\\(N_t\\)", meaning: "Density after time t" },
          { symbol: "\\(K\\)", meaning: "Carrying capacity of the habitat" },
          { symbol: "\\(e\\)", meaning: "Base of natural logarithms, 2.71828" },
        ],
      },
      authoredExample: {
        prompt: "A beetle population of 300 has r = 0.2 per week in a habitat whose carrying capacity is 1200. Find its growth rate now under the logistic model, and compare it with the exponential rate.",
        steps: [
          "Exponential: \\(rN=0.2\\times 300=60\\) beetles per week.",
          "Logistic factor: \\(\\frac{K-N}{K}=\\frac{1200-300}{1200}=0.75\\).",
          "Logistic: \\(\\frac{dN}{dt}=60\\times 0.75=45\\) beetles per week.",
          "Limited resources cut the rate; the gap widens as N nears K.",
        ],
        answer: "45 beetles per week (60 if resources were unlimited)",
      },
      selfCheckExample: {
        prompt: "A deer population of 600 has r = 0.1 per year in a forest that can hold 800 deer. What is its logistic growth rate?",
        steps: [
          "\\(rN=0.1\\times 600=60\\).",
          "\\(\\frac{K-N}{K}=\\frac{800-600}{800}=0.25\\).",
          "\\(\\frac{dN}{dt}=60\\times 0.25=15\\).",
        ],
        answer: "15 deer per year",
      },
      practiceSet: [
        { prompt: "What is the shape of the curve when N is plotted against time for exponential growth? For logistic growth?", answer: "J-shaped; sigmoid (S-shaped)" },
        { prompt: "What is the logistic growth rate when N equals K?", answer: "Zero, since \\(K-N=0\\)" },
        {
          prompt: "A population growing exponentially doubles in 5 years. Find r.",
          answer: "\\(r=\\frac{\\ln 2}{5}=\\frac{0.693}{5}\\approx 0.139\\) per year",
          method: "Put \\(N_t=2N_0\\) in \\(N_t=N_0e^{rt}\\): \\(e^{5r}=2\\).",
        },
      ],
      traps: [
        {
          title: "Carrying capacity is a limit, not a rate",
          body: "K is the largest number the habitat can support. r is the rate of increase. Do not swap them in the logistic equation.",
        },
        {
          title: "Name all four phases of the sigmoid curve",
          body: "Lag, acceleration, deceleration and asymptote. A diagram answer that draws the S but names only two phases loses marks.",
        },
        {
          title: "Logistic is the realistic model",
          body: "Exponential growth needs unlimited food and space, which no natural habitat has. The book calls the logistic model more realistic.",
        },
      ],
    },
  ],
};
