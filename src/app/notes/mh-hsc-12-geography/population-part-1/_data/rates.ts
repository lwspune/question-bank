import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P1_RATES_NOTE: SubtopicNote = {
  subtopicName: "Birth Rate, Death Rate and Growth Rate",
  title: "Crude Birth Rate, Crude Death Rate and Growth Rate",
  oneLineDefinition:
    "Working out crude birth and death rates per thousand, population growth and its rate in per cent, and what each mix of high and low rates does to a population.",
  whyItMatters:
    "Ten questions, three from board papers: distinguish crude birth rate from crude death rate (June 2024) and a note on how the two rates are linked (2025 and 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "hscgp1-cbr-cdr",
      name: "Crude birth rate and crude death rate",
      intuition:
        "Rates per thousand let you compare a village with a country. Count the births or deaths in a year, divide by the population and multiply by 1,000.",
      definition:
        "- **Crude birth rate (CBR):** the number of **live births in a year per thousand** of population.\n" +
        "- **Crude death rate (CDR):** the number of **deaths in a year per thousand** of population.\n" +
        "- Growth happens not only by a rising birth rate but also by a **falling death rate**.\n" +
        "- They are called **crude** because they **ignore the age structure**: they count the whole population, not only the age group able to give birth.",
      formula: {
        label: "Crude birth rate (crude death rate has deaths in place of births)",
        latex: "\\text{CBR} = \\dfrac{\\text{Live births in a year}}{\\text{Total population in that year}} \\times 1000",
        symbols: [
          { symbol: "\\(\\text{CBR}\\)", meaning: "live births per thousand people in a year" },
          { symbol: "\\(\\text{CDR}\\)", meaning: "deaths per thousand people in a year, same formula with deaths" },
        ],
      },
      authoredExample: {
        prompt: "A town of 50,000 people had 900 live births and 400 deaths in a year. Find its CBR and CDR, and say whether the population grew.",
        steps: [
          "Given: population 50,000; births 900; deaths 400.",
          "\\(\\text{CBR} = \\dfrac{900}{50{,}000} \\times 1000 = 18\\) per thousand.",
          "\\(\\text{CDR} = \\dfrac{400}{50{,}000} \\times 1000 = 8\\) per thousand.",
          "CBR is more than CDR, so the population grew.",
        ],
        answer: "CBR 18, CDR 8 per thousand; the population increased.",
      },
      pyqExampleId: "5e4faa37-f4c0-4cb1-8a57-5de9164d8509",
      selfCheckExample: {
        prompt: "A city of 80,000 people had 1,200 deaths in a year. What is its crude death rate?",
        steps: ["\\(\\dfrac{1{,}200}{80{,}000} \\times 1000 = 15\\)"],
        answer: "15 deaths per thousand.",
      },
      practiceSet: [
        { prompt: "Why is the crude birth rate called crude?", answer: "It ignores the age structure of the population" },
        { prompt: "A village of 4,000 had 60 births in a year. Find the CBR.", answer: "15 per thousand" },
        { prompt: "Arrange in ascending order of CBR (2017): India 18.1, Greece 8.2, Niger 46.5.", answer: "Greece, India, Niger" },
      ],
      traps: [
        {
          title: "Per thousand, not per cent",
          body: "Birth and death rates are **per thousand** (multiply by 1,000). Growth rate is **per cent** (multiply by 100). Mixing the two multipliers is the commonest slip.",
        },
        {
          title: "A distinction needs both sides",
          body: "When distinguishing CBR from CDR, give the **definition, what it depends on and its effect** for both: births raise population, deaths lower it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscgp1-growth-rate",
      name: "Population growth and growth rate",
      intuition:
        "Growth is how many people were added; the growth rate says how big that addition was compared with where you started.",
      definition:
        "**Population growth** is the present population minus the earlier population. The **growth rate** expresses that growth as a percentage of the earlier population.\n\n" +
        "A population can grow even when the birth rate is low, if the **death rate falls** further or people **migrate in**.",
      formula: {
        label: "Population growth rate",
        latex: "\\text{Growth rate} = \\dfrac{\\text{Present population} - \\text{Earlier population}}{\\text{Earlier population}} \\times 100",
        symbols: [
          { symbol: "\\(\\text{Growth rate}\\)", meaning: "change in population as a per cent of the earlier population" },
        ],
      },
      authoredExample: {
        prompt: "A town had 1,20,000 people in 2011 and 1,38,000 in 2021. Find the population growth and the growth rate.",
        steps: [
          "Growth = 1,38,000 minus 1,20,000 = 18,000.",
          "\\(\\text{Growth rate} = \\dfrac{18{,}000}{1{,}20{,}000} \\times 100 = 15\\%\\)",
        ],
        answer: "Growth 18,000; growth rate 15 per cent in ten years.",
      },
      pyqExampleId: "ee811816-9b84-4f64-8ecf-352d7d24085a",
      selfCheckExample: {
        prompt: "A village fell from 5,000 to 4,750 people in ten years. What is its growth rate?",
        steps: ["Change = 4,750 minus 5,000 = minus 250.", "\\(\\dfrac{-250}{5{,}000} \\times 100 = -5\\%\\)"],
        answer: "Minus 5 per cent, a decline.",
      },
      practiceSet: [
        { prompt: "Population grew from 2,000 to 2,500. What is the growth rate?", answer: "25 per cent" },
        { prompt: "Name two ways a population can grow even with a low birth rate.", answer: "A falling death rate and people migrating in" },
      ],
      traps: [
        {
          title: "Divide by the earlier figure",
          body: "The growth rate is worked out on the **earlier** population, not the present one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp1-rate-combinations",
      name: "How birth and death rates together change population",
      intuition:
        "Population is like a tank with a tap and a drain. What matters is the gap between the flow in (births) and the flow out (deaths).",
      definition:
        "Birth rate and death rate together decide **natural growth**. The difference between them is the **natural growth rate**.\n\n" +
        "- Both high: births and deaths cancel, growth is slow.\n" +
        "- High birth rate, falling death rate: growth speeds up.\n" +
        "- High birth rate, low death rate: rapid growth (population explosion).\n" +
        "- Falling birth rate, low death rate: growth slows.\n" +
        "- Both low: growth is very slow or nil.",
      table: {
        columns: ["Birth rate", "Death rate", "Effect on population growth"],
        rows: [
          { cells: ["High", "High", "Stable or low increase"] },
          { cells: ["High", "Decreasing", "Increase"] },
          { cells: ["High", "Low", "Rapid increase"], pyqExampleId: "eda4261e-f472-4afb-b81f-cfb3b0559896" },
          { cells: ["Decreasing", "Low", "Slower increase"] },
          { cells: ["Low", "Low", "Stable, very low increase"] },
        ],
      },
      pyqExampleId: "7365883c-b286-4dcc-9915-8cc33ddcd7dd",
      selfCheckExample: {
        prompt: "A country's death rate is low and its birth rate is falling. What is happening to its growth?",
        steps: ["Births are still above deaths, so it grows.", "The gap is closing, so growth slows."],
        answer: "Still growing, but more slowly.",
      },
      practiceSet: [
        { prompt: "Which mix of rates gives the fastest growth?", answer: "A high birth rate with a low death rate" },
        { prompt: "What is the difference between birth rate and death rate called?", answer: "The natural growth rate" },
      ],
      traps: [
        {
          title: "Both low is not decline",
          body: "Low birth and low death rates give **slow or nil** growth. Population falls only when the death rate is **higher** than the birth rate.",
        },
      ],
    },
  ],
};
