import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_OP_GROWTH_NOTE: SubtopicNote = {
  subtopicName: "Population Growth",
  title: "Population Growth",
  oneLineDefinition:
    "Births and arrivals add to a population, deaths and departures take away; with endless resources it grows in a J-shaped curve, with limited resources in an S-shaped one that levels off at the carrying capacity.",
  whyItMatters:
    "2 questions. A short answer in the 2024 paper asked for the factors that change the size of a population, and a 2026 MCQ asked which processes lower population density. The growth models are in the same NCERT section, and a short or long answer on them needs the two equations and the shape of each curve.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhbop-fourfactors",
      name: "Natality, mortality, immigration and emigration",
      intuition:
        "Think of a railway platform: people get off trains and walk in from the street, while others board trains and walk out. The crowd at any moment is what came in less what went out.",
      definition:
        "- Population size keeps changing with food supply, pressure from predators and bad weather. These changes tell us whether a population is doing well or failing.\n" +
        "- Four basic processes change density. **Natality (B)**: births in a given period. **Immigration (I)**: members of the same species that arrive from elsewhere. Both **raise** density.\n" +
        "- **Mortality (D)**: deaths in that period. **Emigration (E)**: members that leave for elsewhere. Both **lower** density.\n" +
        "- If N is the density at time t, then at time t + 1: \\(N_{t+1}=N_t+[(B+I)-(D+E)]\\). Density rises when \\(B+I\\) is more than \\(D+E\\).\n" +
        "- Normally **births and deaths** matter most. Migration matters in special cases: in a habitat being newly colonised, immigration can add more than births do.",
      formula: {
        label: "Density after one time step",
        latex: "N_{t+1}=N_t+[(B+I)-(D+E)]",
        symbols: [
          { symbol: "\\(N_t\\)", meaning: "Population density at time t" },
          { symbol: "\\(B\\)", meaning: "Natality: births in the period" },
          { symbol: "\\(I\\)", meaning: "Immigration: members of the species that came in" },
          { symbol: "\\(D\\)", meaning: "Mortality: deaths in the period" },
          { symbol: "\\(E\\)", meaning: "Emigration: members that left" },
        ],
      },
      authoredExample: {
        prompt: "A pond has 150 frogs. In one year 45 frogs are born and 5 arrive from a nearby ditch, while 20 die and 10 move away. What is the density at the end of the year?",
        steps: [
          "Given: \\(N_t=150\\), \\(B=45\\), \\(I=5\\), \\(D=20\\), \\(E=10\\).",
          "Formula: \\(N_{t+1}=N_t+[(B+I)-(D+E)]\\).",
          "Substitution: \\(N_{t+1}=150+[(45+5)-(20+10)]=150+(50-30)\\).",
          "Answer: \\(N_{t+1}=170\\) frogs.",
        ],
        answer: "170 frogs",
      },
      selfCheckExample: {
        prompt: "A town has 400 mynas. Over a year 40 are born, 10 fly in and 50 die, and the count at the end is 380. How many mynas left the town?",
        steps: [
          "\\(380=400+[(40+10)-(50+E)]\\).",
          "So \\(380=400-E\\), which gives \\(E=20\\).",
        ],
        answer: "20 mynas emigrated",
      },
      practiceSet: [
        { prompt: "Define emigration.", answer: "The number of members of a population that leave the habitat and go elsewhere during a given period" },
        { prompt: "On a newly formed island being colonised by birds, which process may add more to the population than births?", answer: "Immigration" },
      ],
      pyqExampleId: "f0195617-e03b-43ae-8adb-37b16197e44e",
      traps: [
        {
          title: "Two in, two out",
          body: "A full answer names all four processes and says which way each moves N. Naming only births and deaths drops half the marks.",
        },
        {
          title: "Brackets in the equation",
          body: "Add B and I first, add D and E first, then subtract. Writing \\(N_t+B+I-D+E\\) adds the emigrants by mistake.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhbop-models",
      name: "Exponential and logistic growth",
      intuition:
        "Give a few bacteria an endless broth and they double again and again. Give them one small flask and the food runs short, so growth slows and stops at the most the flask can feed.",
      definition:
        "- **Exponential growth:** when food and space are **unlimited**, a species can realise its full innate potential to grow, as Darwin noted. With per capita birth rate b and death rate d, \\(\\frac{dN}{dt}=(b-d)N=rN\\).\n" +
        "- **r** is the **intrinsic rate of natural increase**, used to judge the effect of any biotic or abiotic factor on growth. NCERT gives r = 0.015 for the Norway rat, 0.12 for the flour beetle and 0.0205 for India's human population in 1981.\n" +
        "- The integrated form is \\(N_t=N_0e^{rt}\\), with e = 2.71828. N plotted against time gives a **J-shaped curve**. Darwin showed that even a slow breeder like the elephant would reach huge numbers this way if nothing checked it.\n" +
        "- **Logistic growth:** no habitat has unlimited resources. The most a habitat can support is its **carrying capacity (K)**. Growth then shows a **lag phase**, **acceleration**, **deceleration** and an **asymptote** at K, giving a **sigmoid (S-shaped) curve**.\n" +
        "- This is **Verhulst-Pearl logistic growth**: \\(\\frac{dN}{dt}=rN\\left(\\frac{K-N}{K}\\right)\\). As resources run short sooner or later, it is the **more realistic** model.",
      formula: {
        label: "Exponential growth and logistic growth",
        latex: "\\frac{dN}{dt}=rN \\qquad \\frac{dN}{dt}=rN\\left(\\frac{K-N}{K}\\right)",
        symbols: [
          { symbol: "\\(r\\)", meaning: "Intrinsic rate of natural increase, per capita birth rate less per capita death rate" },
          { symbol: "\\(N\\)", meaning: "Population density at time t" },
          { symbol: "\\(K\\)", meaning: "Carrying capacity of the habitat" },
        ],
      },
      authoredExample: {
        prompt: "A garden can support at most 800 lizards, and r = 0.25 per year. When N = 160, find the growth rate under the exponential model and under the logistic model.",
        steps: [
          "Given: \\(K=800\\), \\(r=0.25\\) per year, \\(N=160\\).",
          "Exponential: \\(\\frac{dN}{dt}=rN=0.25\\times160=40\\) lizards per year.",
          "Logistic: \\(\\frac{dN}{dt}=0.25\\times160\\times\\frac{800-160}{800}=40\\times0.8=32\\) lizards per year.",
          "The logistic rate is lower because part of the habitat's capacity is already used.",
        ],
        answer: "40 lizards per year (exponential); 32 lizards per year (logistic)",
      },
      selfCheckExample: {
        prompt: "A pond can hold at most 600 snails. Under logistic growth, what is the growth rate when the population reaches 600, and what part of the curve is this?",
        steps: [
          "At \\(N=K=600\\), the factor \\(\\frac{K-N}{K}=\\frac{0}{600}=0\\).",
          "So \\(\\frac{dN}{dt}=0\\): the curve has flattened into its asymptote.",
        ],
        answer: "Zero; the population has reached the asymptote at the carrying capacity",
      },
      practiceSet: [
        { prompt: "Which curve does a population growing with unlimited resources give?", answer: "A J-shaped curve" },
        { prompt: "What value of r does NCERT give for the flour beetle?", answer: "0.12" },
        { prompt: "Why is the logistic model thought to be more realistic?", answer: "Resources for most populations are limited and run short sooner or later" },
      ],
      traps: [
        {
          title: "J for unlimited, S for limited",
          body: "The J-shaped curve needs unlimited food and space; limited resources give the S-shaped (sigmoid) curve.",
        },
        {
          title: "Draw and label the curves",
          body: "A long answer on growth models wants both curves on N against time, with K marked as a dashed line for the sigmoid one. An unlabelled sketch loses marks.",
        },
      ],
    },
  ],
};
