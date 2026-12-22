import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GWH_TRANSITION_NOTE: SubtopicNote = {
  subtopicName: "Population Change and Demographic Transition",
  title: "Population Change and Demographic Transition",
  oneLineDefinition:
    "How births and deaths are measured, the stages a population passes through as a country develops, and what the shape of an age-sex pyramid tells you.",
  whyItMatters:
    "Seven questions in the bank: five from the June shifts and two from the May shifts, four EASY and three MODERATE, which makes this the hardest page of the chapter. Four ask about a stage of the demographic transition, one asks for the birth rate formula, and two about pyramids and China's policy. One table of birth and death rates by stage settles the four stage questions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrugwhtr-rates",
      name: "Birth rate, death rate and natural growth",
      intuition:
        "To compare a town of a lakh with a city of a crore, count births and deaths per thousand people rather than in total. " +
        "The gap between the two rates is how fast the population grows on its own.",
      definition:
        "- **Crude birth rate (CBR)**: live births in a year for every **1,000** people of the **mid-year** population.\n" +
        "- **Crude death rate (CDR)**: deaths in a year for every 1,000 of the mid-year population.\n" +
        "- **Natural growth rate** = CBR minus CDR, per thousand. Divide by 10 to turn it into a percentage. It leaves out migration.\n\n" +
        "**Fast route:** write the population in thousands and divide the births by that number. 6,000 births in 2,40,000 people is 6,000 ÷ 240 = 25 per thousand. This always works, because dividing by the population and multiplying by 1,000 is the same as dividing by the population in thousands.",
      formula: {
        label: "Crude birth rate, crude death rate and natural growth rate",
        latex:
          "\\text{CBR} = \\frac{B}{P} \\times 1000 \\qquad \\text{CDR} = \\frac{D}{P} \\times 1000 \\qquad \\text{Natural growth rate} = \\text{CBR} - \\text{CDR}",
        symbols: [
          { symbol: "\\(B\\)", meaning: "live births during the year" },
          { symbol: "\\(D\\)", meaning: "deaths during the year" },
          { symbol: "\\(P\\)", meaning: "the estimated mid-year population of the area" },
        ],
      },
      authoredExample: {
        prompt:
          "A town with a mid-year population of 2,40,000 records 6,000 live births and 1,920 deaths in a year. Find its crude birth rate, crude death rate and natural growth rate.",
        steps: [
          "CBR = \\(\\frac{6000}{240000} \\times 1000 = 25\\) per thousand.",
          "CDR = \\(\\frac{1920}{240000} \\times 1000 = 8\\) per thousand.",
          "Natural growth rate = 25 minus 8 = 17 per thousand, which is 1.7% a year.",
        ],
        answer: "CBR 25, CDR 8, natural growth 17 per thousand (1.7%).",
      },
      pyqExampleId: "f0fd4948-e261-40dc-b8b3-9bd52a44d34e",
      selfCheckExample: {
        prompt: "A district has a mid-year population of 5,00,000. In the year it records 9,000 live births and 3,500 deaths. What are its crude birth rate and crude death rate?",
        steps: [
          "Population in thousands = 500.",
          "CBR = 9,000 ÷ 500 = 18 per thousand.",
          "CDR = 3,500 ÷ 500 = 7 per thousand.",
        ],
        answer: "CBR 18 and CDR 7 per thousand.",
      },
      practiceSet: [
        { prompt: "A town of 1,50,000 people has 4,200 live births in a year. What is its crude birth rate?", answer: "28 per thousand" },
        { prompt: "A city of 2,00,000 people records 1,600 deaths in a year. What is its crude death rate?", answer: "8 per thousand" },
        { prompt: "A country's crude birth rate is 30 and its crude death rate is 12. What is its natural growth rate as a percentage?", answer: "1.8% (18 per thousand)" },
        { prompt: "Which population figure is used in the crude birth rate: the year-start, mid-year or year-end figure?", answer: "The mid-year population" },
      ],
      traps: [
        {
          title: "Per thousand, not per hundred",
          body: "The crude birth and death rates are counted **per 1,000** people, so the fraction is multiplied by **1,000**. A formula with \\(\\times 100\\) gives a percentage instead.",
        },
        {
          title: "Births go on top",
          body: "CBR is **births divided by population**, never population divided by births, and never births times population.",
        },
        {
          title: "Natural growth ignores migration",
          body: "Natural growth is only **births minus deaths**. People moving in or out change the total population but not the natural growth rate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugwhtr-stages",
      name: "The demographic transition model",
      intuition:
        "As a country develops, deaths fall first, because medicine and clean water spread fast. Births fall later, because family habits change slowly. " +
        "The years between those two falls are when the population shoots up.",
      definition:
        "The four-stage model:\n" +
        "- **Stage 1**: **high birth rate and high death rate**. Growth is slow. Pre-industrial, mostly farming societies.\n" +
        "- **Stage 2**: birth rate stays **high**, death rate **falls fast** with better health care, food and sanitation. Growth is **rapid**: this is the population explosion of developing countries.\n" +
        "- **Stage 3**: birth rate **falls** too, death rate stays low. Growth slows. Brazil has moved through this stage since the 1980s, with both rates falling.\n" +
        "- **Stage 4**: **low birth rate and low death rate**. Growth is slow or stops; the population ages. Most developed countries.\n\n" +
        "The NCERT Class 12 book uses **three** stages instead: high fertility and high mortality first, then high fertility with falling mortality, and in the **third and last stage both fertility and mortality are low**. So a question that calls low fertility and low mortality **Stage III** is using the three-stage version.",
      table: {
        columns: ["Stage", "Birth rate", "Death rate", "Growth", "Typical society"],
        rows: [
          { cells: ["1", "High", "High", "Slow", "Pre-industrial, farming"], pyqExampleId: "7f833d0a-b9e7-4dc1-bf26-263ed8cec62f" },
          { cells: ["2", "High", "Falling fast", "Rapid", "Developing, health care spreading"], pyqExampleId: "197b38ee-3225-46da-8000-c02f2a9d4eea" },
          { cells: ["3", "Falling", "Low", "Slowing", "Industrialising, such as Brazil since the 1980s"], pyqExampleId: "8f8a5a76-1290-4240-a6b6-296c52d74c7d" },
          { cells: ["4", "Low", "Low", "Slow or stable", "Developed, ageing"], pyqExampleId: "0cc9041f-79f5-4c6d-b08d-bcd03bef8417" },
        ],
      },
      pyqExampleId: "7f833d0a-b9e7-4dc1-bf26-263ed8cec62f",
      selfCheckExample: {
        prompt: "In the four-stage model, a country's death rate is already low and its birth rate has begun to fall but is still above the death rate. Which stage is it in, and is its population still growing?",
        steps: [
          "A low death rate with a falling birth rate is stage 3.",
          "The birth rate is still higher than the death rate, so the population still grows, but more slowly than in stage 2.",
        ],
        answer: "Stage 3; yes, but more slowly.",
      },
      practiceSet: [
        { prompt: "In which stage of the demographic transition does population grow fastest?", answer: "Stage 2 (high birth rate, falling death rate)" },
        { prompt: "A pre-industrial farming society with little medicine or clean water is in which stage of the demographic transition?", answer: "Stage 1" },
        { prompt: "In the three-stage model of the NCERT book, what marks the last stage?", answer: "Low fertility and low mortality" },
        { prompt: "In the four-stage model, in which stage does the population begin to age and stop growing?", answer: "Stage 4" },
      ],
      traps: [
        {
          title: "Count the stages before you number them",
          body: "In the **four-stage** model, low birth and low death rates is **stage 4**. In the **three-stage** model of the NCERT book, the same picture is **stage III**. Check which model the options use.",
        },
        {
          title: "High births and high deaths mean slow growth",
          body: "Stage 1 has many births but just as many deaths, so the population grows **slowly**. The fast growth comes in stage 2, once deaths fall.",
        },
        {
          title: "Stage 2 grows because deaths fall, not because births rise",
          body: "The birth rate in stage 2 is about the same as in stage 1. What changes is the **death rate**, which falls with health care, and the gap makes the population shoot up.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugwhtr-pyramids",
      name: "Age-sex pyramids and population policy",
      intuition:
        "An age-sex pyramid stacks a country's people by age, the youngest at the bottom, males on one side and females on the other. " +
        "The width of the base shows how many babies are born; the width of the top shows how many people live to old age.",
      definition:
        "Three shapes:\n" +
        "- **Wide base, narrow top** (a triangle): high birth rate, short lives, an **expanding** population. Less developed countries such as **Nigeria**.\n" +
        "- **Bell shape**, tapering only near the top: birth and death rates nearly **equal**, a near-constant population. **Australia** is the NCERT example.\n" +
        "- **Narrow base**, with a middle and top as wide or wider: **low birth rate** and **long life**, an **ageing**, declining population. **Japan**.\n\n" +
        "Sex ratio and policy:\n" +
        "- **India** counts the sex ratio as **females per 1,000 males**: 943 in Census 2011.\n" +
        "- China's **One-Child Policy** (1980 to 2015), together with a preference for sons, left a sex ratio at birth heavily skewed **towards boys**. It gave way to a two-child rule in 2016 and a three-child rule in 2021.",
      table: {
        columns: ["Pyramid or policy", "What it shows", "Example"],
        rows: [
          { cells: ["Wide base, narrow top", "High birth rate, expanding population", "Nigeria"] },
          { cells: ["Bell shape", "Birth and death rates nearly equal", "Australia"] },
          { cells: ["Narrow base, wide top", "Low birth rate, long life, ageing", "Japan"] },
          { cells: ["One-Child Policy, 1980 to 2015", "Sex ratio at birth skewed towards boys", "China"], pyqExampleId: "42612b4a-9e15-4f73-ab62-9699bcb18846" },
        ],
      },
      pyqExampleId: "42612b4a-9e15-4f73-ab62-9699bcb18846",
      selfCheckExample: {
        prompt: "A country's age-sex pyramid is shaped like a bell, tapering only near the top. What does this say about its birth and death rates?",
        steps: [
          "A bell keeps nearly the same width from the base to the middle, so each new group of children is about as large as the last.",
          "That happens when births and deaths roughly balance.",
        ],
        answer: "Birth and death rates are nearly equal, so the population stays almost constant.",
      },
      practiceSet: [
        { prompt: "In which year did China replace its One-Child Policy with a two-child rule?", answer: "2016" },
        { prompt: "What was India's sex ratio in Census 2011, in females per 1,000 males?", answer: "943" },
        { prompt: "What does a wide base with a narrow top in an age-sex pyramid show?", answer: "A high birth rate and an expanding population" },
        { prompt: "Which country is the usual example of an ageing population with a narrow-based pyramid?", answer: "Japan" },
      ],
      traps: [
        {
          title: "A narrow base means few births",
          body: "The base of the pyramid is the youngest group. A **narrow** base means a **low** birth rate; a **wide** base means a high one.",
        },
        {
          title: "India's sex ratio counts females",
          body: "India gives the sex ratio as **females per 1,000 males** (943 in Census 2011). A figure under 1,000 means fewer women than men.",
        },
        {
          title: "The One-Child Policy skewed births towards boys",
          body: "With only one child allowed and a preference for sons, China's ratio at birth tilted towards **boys**, not girls.",
        },
      ],
    },
  ],
};
