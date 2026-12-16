import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_OP_GROWTH_NOTE: SubtopicNote = {
  subtopicName: "Population Growth",
  title: "Population Growth",
  oneLineDefinition:
    "Population density rises by natality and immigration and falls by mortality and emigration; with unlimited resources growth is exponential (J-shaped), with limited resources it is logistic (sigmoid).",
  whyItMatters:
    "28 questions, 26 of them from board papers: five in 2022, two in 2023, eight in 2024, seven in 2025 and four in 2026. The board asks for the two growth equations and their curves, carrying capacity, and sums with births, deaths, immigration and emigration.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cbbop-change",
      name: "Natality, mortality, immigration and emigration",
      intuition:
        "Two doors let individuals in, births and arrivals; two let them out, deaths and departures. Density is what is left.",
      definition:
        "- Population size is not static: it changes with food availability, predation pressure, adverse weather and other factors.\n" +
        "- Density fluctuates through four basic processes. **Natality** (B) is the number of births in a given period; **immigration** (I) is the number of individuals of the same species that come into the habitat. Both **increase** density.\n" +
        "- **Mortality** (D) is the number of deaths; **emigration** (E) is the number of individuals that leave the habitat. Both **decrease** density.\n" +
        "- If N is the density at time t, the density at time t + 1 is \\(N_{t+1}=N_t+[(B+I)-(D+E)]\\).\n" +
        "- Density increases if B + I is more than D + E.\n" +
        "- Under normal conditions **births and deaths** matter most. Immigration and emigration matter only under special conditions: when a new habitat is just being colonised, immigration may add more than births.",
      formula: {
        label: "Population density at time t + 1",
        latex: "N_{t+1}=N_t+[(B+I)-(D+E)]",
        symbols: [
          { symbol: "\\(B\\)", meaning: "Natality: births in the period" },
          { symbol: "\\(I\\)", meaning: "Immigration: arrivals of the same species" },
          { symbol: "\\(D\\)", meaning: "Mortality: deaths in the period" },
          { symbol: "\\(E\\)", meaning: "Emigration: individuals that left the habitat" },
        ],
      },
      authoredExample: {
        prompt: "A colony of 200 seabirds gains 60 chicks and 10 birds from elsewhere in a year, while 25 die and 15 leave. What is the density after the year?",
        steps: [
          "Additions: B + I = 60 + 10 = 70.",
          "Losses: D + E = 25 + 15 = 40.",
          "\\(N_{t+1}=200+(70-40)=230\\).",
        ],
        answer: "230 seabirds",
      },
      selfCheckExample: {
        prompt: "A pond holds 500 frogs. In a season 120 are born, 30 arrive from a nearby pond, 90 die and 20 leave. What is the new population density?",
        steps: [
          "B + I = 120 + 30 = 150.",
          "D + E = 90 + 20 = 110.",
          "N at t + 1 = 500 + (150 minus 110) = 540.",
        ],
        answer: "540 frogs",
      },
      practiceSet: [
        { prompt: "Which two processes add to population density?", answer: "Natality and immigration" },
        { prompt: "When can immigration matter more than births?", answer: "When a new habitat is just being colonised" },
      ],
      pyqExampleId: "76c67f88-6e1f-4eba-bb87-85386f05a92c",
      traps: [
        {
          title: "Immigration adds, emigration removes",
          body: "Immigrants come into the habitat and add to N; emigrants leave and reduce it. Do not swap the signs.",
        },
        {
          title: "Births and deaths usually dominate",
          body: "Under normal conditions natality and mortality are the most important factors; migration matters only in special cases.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cbbop-exponential",
      name: "Exponential growth",
      intuition:
        "With no shortage of food or space, every individual adds offspring that add offspring, and numbers explode.",
      definition:
        "- When resources (food and space) in the habitat are **unlimited**, each species can realise fully its **innate potential to grow** in number, as Darwin observed. The population grows in an **exponential or geometric** fashion.\n" +
        "- With per capita birth rate b and death rate d, the change in N per unit time is \\(\\frac{dN}{dt}=(b-d)\\times N\\). Letting \\(r=b-d\\), \\(\\frac{dN}{dt}=rN\\).\n" +
        "- **r** is the **intrinsic rate of natural increase**, a very important parameter for **assessing the impact of any biotic or abiotic factor** on population growth.\n" +
        "- Plotting N against time gives a **J-shaped curve**.\n" +
        "- The integral form is \\(N_t=N_0e^{rt}\\), where \\(N_t\\) is the density after time t, \\(N_0\\) the density at time zero, and e the base of natural logarithms (2.71828).\n" +
        "- A species growing exponentially can reach enormous densities in a short time. Darwin showed that even a **slow growing animal like the elephant** could reach enormous numbers in the absence of checks; the king's chessboard of doubling wheat grains makes the same point.\n" +
        "- NCERT's values of r: **0.015** for the Norway rat, **0.12** for the flour beetle, and **0.0205** for India's human population in 1981.",
      formula: {
        label: "Exponential growth",
        latex: "\\frac{dN}{dt}=rN \\qquad N_t=N_0e^{rt}",
        symbols: [
          { symbol: "\\(r\\)", meaning: "Intrinsic rate of natural increase: per capita birth rate minus per capita death rate" },
          { symbol: "\\(N_0\\)", meaning: "Population density at time zero" },
          { symbol: "\\(N_t\\)", meaning: "Population density after time t" },
          { symbol: "\\(e\\)", meaning: "Base of natural logarithms, 2.71828" },
        ],
      },
      authoredExample: {
        prompt: "A population of 400 insects has r = 0.1 per day, with food and space unlimited. How fast is it growing now, and how will the rate change as N rises?",
        steps: [
          "\\(\\frac{dN}{dt}=rN=0.1\\times 400=40\\) insects per day.",
          "The rate is proportional to N, so it keeps rising as the population grows: the curve is J-shaped.",
        ],
        answer: "40 insects per day now, and faster and faster as N grows",
      },
      selfCheckExample: {
        prompt: "In a population the per capita birth rate is 0.08 and the per capita death rate is 0.03 per year. What is r, and what curve will N follow if resources stay unlimited?",
        steps: [
          "r is the per capita birth rate minus the per capita death rate: 0.08 minus 0.03 = 0.05 per year.",
          "With unlimited resources growth is exponential, so N against time is J-shaped.",
        ],
        answer: "r = 0.05 per year; a J-shaped curve",
      },
      practiceSet: [
        { prompt: "Write the differential equation of exponential growth.", answer: "dN/dt = rN" },
        { prompt: "Write its integral form.", answer: "Nt = N0 e^(rt)" },
        { prompt: "What shape does exponential growth give when N is plotted against time?", answer: "A J-shaped curve" },
      ],
      pyqExampleId: "61965114-0004-4d4a-9286-c2be822d61fb",
      traps: [
        {
          title: "r is per capita",
          body: "r is the per capita birth rate minus the per capita death rate, not total births minus total deaths.",
        },
        {
          title: "Exponential needs unlimited resources",
          body: "J-shaped growth happens only when food and space are unlimited. No population in nature has that for long.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cbbop-logistic",
      name: "Logistic growth and carrying capacity",
      intuition:
        "As the habitat fills up, competition slows the growth until the population levels off at the most the habitat can hold.",
      definition:
        "- No population in nature has **unlimited resources**, so individuals compete for limited resources and the **fittest** survive and reproduce.\n" +
        "- A habitat has enough resources to support a maximum possible number, beyond which no further growth is possible: nature's **carrying capacity (K)** for that species in that habitat.\n" +
        "- A population growing with **limited resources** shows a **lag phase**, then phases of **acceleration** and **deceleration**, and finally an **asymptote** when density reaches the carrying capacity.\n" +
        "- A plot of N against time is a **sigmoid curve**. This is **Verhulst-Pearl Logistic Growth**: \\(\\frac{dN}{dt}=rN\\left(\\frac{K-N}{K}\\right)\\).\n" +
        "- As resources for most animal populations are finite and become limiting sooner or later, the **logistic model is considered more realistic**.",
      formula: {
        label: "Verhulst-Pearl logistic growth",
        latex: "\\frac{dN}{dt}=rN\\left(\\frac{K-N}{K}\\right)",
        symbols: [
          { symbol: "\\(N\\)", meaning: "Population density at time t" },
          { symbol: "\\(r\\)", meaning: "Intrinsic rate of natural increase" },
          { symbol: "\\(K\\)", meaning: "Carrying capacity: the most individuals the habitat can support" },
        ],
      },
      authoredExample: {
        prompt: "A habitat can support 500 deer, and r = 0.2 per year. Find the growth rate when N = 100 and when N = 450.",
        steps: [
          "At N = 100: \\(0.2\\times 100\\times \\frac{400}{500}=16\\) deer per year.",
          "At N = 450: \\(0.2\\times 450\\times \\frac{50}{500}=9\\) deer per year.",
          "The bigger population grows more slowly, because it is close to K.",
        ],
        answer: "16 deer per year at N = 100; 9 deer per year at N = 450",
      },
      selfCheckExample: {
        prompt: "A lake can support at most 1,000 fish of a species. What happens to the rate of growth of the fish population as N approaches 1,000?",
        steps: [
          "Here K = 1,000. The factor (K minus N) / K falls towards zero as N nears K.",
          "So dN/dt falls towards zero, and the curve flattens at the asymptote.",
        ],
        answer: "The growth rate falls towards zero and the population levels off at about 1,000",
      },
      practiceSet: [
        { prompt: "Name the four phases of logistic growth in order.", answer: "Lag, acceleration, deceleration, asymptote" },
        { prompt: "Which growth model is considered more realistic, and why?", answer: "Logistic, because resources for most populations are finite and become limiting sooner or later" },
      ],
      pyqExampleId: "02b2f260-ef08-483e-bca8-a5e0f068be57",
      traps: [
        {
          title: "Sigmoid for limited, J for unlimited",
          body: "Limited resources give the S-shaped logistic curve; unlimited resources give the J-shaped exponential curve.",
        },
        {
          title: "The plateau is K",
          body: "The asymptote of the sigmoid curve is the carrying capacity. The population does not keep rising past it.",
        },
        {
          title: "Two names, one model",
          body: "Logistic growth is also called Verhulst-Pearl Logistic Growth; its equation adds the factor (K minus N)/K to rN.",
        },
      ],
    },
  ],
};
