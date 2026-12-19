import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P2_PYRAMIDS_NOTE: SubtopicNote = {
  subtopicName: "Age Structure and Population Pyramids",
  title: "Age Structure, Population Pyramids and Dependency",
  oneLineDefinition:
    "How a population pyramid shows age and sex together, the expansive, constrictive and stationary types, and what a young or ageing population means for a country.",
  whyItMatters:
    "Thirty-two questions, fourteen from board papers: distinguish expansive from constrictive (2024), draw a pyramid (2024, 2025), a passage on age composition (2025), assertion pairs on base and apex (2025, 2026) and Japan on the map.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp2-pyramid-reading",
      name: "Reading a population pyramid",
      intuition:
        "A population pyramid is two bar charts back to back: men on the left, women on the right, the youngest at the bottom and the oldest at the top.",
      definition:
        "**Age structure** is the number of people in different age groups: infants, children, teenagers, young, adults and old people.\n\n" +
        "In a **population pyramid**:\n\n" +
        "- the **Y-axis** in the centre shows **age groups**; the **X-axis** shows population or its percentage;\n" +
        "- the length of a bar shows the number or percentage in that group;\n" +
        "- the **left side is males**, the **right side is females**;\n" +
        "- the **base** shows **children**, the **apex** shows **old people**.\n\n" +
        "Its importance: it shows the share of children, workers and the aged, the **dependency ratio**, the balance of the sexes, and so the future needs of a country (schools, jobs, care of the aged).",
      table: {
        columns: ["Part of the pyramid", "What it tells us"],
        rows: [
          { cells: ["Broad base (0 to 15)", "Many children, high young dependency"] },
          { cells: ["Long middle bars (15 to 59)", "Large working population, more manpower"] },
          { cells: ["Broad apex (60 plus)", "Many old people, high medical expenditure"] },
          { cells: ["Left against right side", "Balance of males and females"] },
          { cells: ["India, 2016", "Expansive type, a young population"], pyqExampleId: "1f4cfcf4-fa71-4177-903e-588d63c6980c" },
        ],
      },
      pyqExampleId: "66e4fe5b-d013-42c0-af58-f3ed6567d8a0",
      selfCheckExample: {
        prompt: "A pyramid has its longest bars at ages 55 to 70 and a narrow base. Will this country spend more on schools or on medical care for the aged?",
        steps: ["The narrow base means few children.", "The long bars near the top mean many old people."],
        answer: "On medical care for the aged.",
      },
      practiceSet: [
        { prompt: "Which side of a population pyramid shows females?", answer: "The right side" },
        { prompt: "What does the base of a population pyramid represent?", answer: "The children" },
        { prompt: "Arrange in descending order of age: child, adult, old, young.", answer: "Old, adult, young, child" },
      ],
      traps: [
        {
          title: "Base is young, apex is old",
          body: "Read age **upwards**: the base is the youngest group, the apex the oldest. A question about 'least old people' is answered from the **narrowest apex**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp2-pyramid-types",
      name: "Expansive, constrictive and stationary pyramids",
      intuition:
        "A wide triangle means many babies and early deaths. A pyramid that pinches in at the bottom means few babies and long lives. A column means nothing is changing.",
      definition:
        "- **Expansive:** broad base narrowing to the apex; more people die at each higher band. **High birth rate and high death rate.** Typical of developing (underdeveloped) countries.\n" +
        "- **Constrictive:** base narrower, apex broader; fewer young people, more elderly. **Low birth rate and lower death rate.**\n" +
        "- **Stationary:** almost all age groups have the same percentage. **Very low birth and death rates**; population hardly grows.\n\n" +
        "Both **old age dependency** and **young age dependency** are a severe burden on the economy; a high share of working people means large manpower.",
      table: {
        columns: ["Basis", "Expansive", "Constrictive", "Stationary"],
        rows: [
          { cells: ["Shape", "Broad base, narrow apex", "Narrow base, broad apex", "Almost equal bars"], pyqExampleId: "066b8e56-38e2-4969-bd09-d467b86298e3" },
          { cells: ["Birth rate", "High", "Low", "Very low"] },
          { cells: ["Death rate", "High", "Lower", "Very low"] },
          { cells: ["Population", "Young, growing", "Ageing", "Hardly grows"], pyqExampleId: "9d941e4f-61a2-44f3-994f-e92ba1c321cd" },
          { cells: ["Countries", "Developing", "Developed", "Developed"] },
        ],
      },
      pyqExampleId: "066b8e56-38e2-4969-bd09-d467b86298e3",
      selfCheckExample: {
        prompt: "Which pyramid type represents a young, developing country, and why?",
        steps: ["A young country has many children.", "Many children make the base broad."],
        answer: "The expansive pyramid, with its broad base.",
      },
      practiceSet: [
        { prompt: "Which pyramid shows very low birth and death rates with almost equal bars?", answer: "The stationary pyramid" },
        { prompt: "Complete the chain: constrictive pyramid, more old population, ______.", answer: "Low birth rate and low death rate" },
      ],
      traps: [
        {
          title: "Base and apex are separate facts",
          body: "'A broad base shows many children' and 'a broad apex shows many elderly' are **both true**, but the second does **not explain** the first. The answer is: both correct, R not the explanation.",
        },
        {
          title: "Label the pyramid you draw",
          body: "A pyramid diagram needs the **title, age groups on the Y-axis, population on the X-axis, Male and Female** sides. Missing labels cost marks even when the shape is right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgp2-dependency-ageing",
      name: "Dependency, ageing and the retirement age",
      intuition:
        "Workers earn for everyone. When there are many children or many old people for each worker, the economy carries a heavier load.",
      definition:
        "- A large **15 to 59** group means a larger **independent working population**.\n" +
        "- Many children (**0 to 15**) mean a **high dependency ratio**.\n" +
        "- A growing **60 plus** group means **greater expenditure on medical and health care** for the aged.\n" +
        "- **Life expectancy** is rising, so the aged population grows and puts pressure on **pensions and medical facilities**. Many countries are therefore **raising the retirement age**: Japan, where life expectancy is about **84 years**, is considering **70**. China will change it only by **2045**, when its share of young people falls.",
      table: {
        columns: ["Country", "Retirement age reform"],
        rows: [
          { cells: ["Japan", "Considering raising it to 70"] },
          { cells: ["Germany", "Rising to 66 by 2023 and 67 by 2029"] },
          { cells: ["China", "To 65 for men and women by 2045"] },
          { cells: ["India", "About 60 on average, 55 to 65 by service"] },
        ],
        caption: "From the book's Table 2.2 (Economic Survey 2018-19).",
      },
      pyqExampleId: "e8ef55a5-0e24-4f40-8933-b89fdd45f743",
      selfCheckExample: {
        prompt: "Why are many developed countries raising the retirement age?",
        steps: ["Life expectancy is rising, so the aged population grows.", "That strains pensions and medical care, and fewer young people are joining the workforce."],
        answer: "To keep people working longer as populations age and the young share falls.",
      },
      practiceSet: [
        { prompt: "Which Asian country has the highest life expectancy?", answer: "Japan" },
        { prompt: "What does a growing 60 plus age group mean for spending?", answer: "Greater expenditure on medical and health facilities for the aged" },
        { prompt: "Name the three basic determinants of age composition.", answer: "Fertility (natality), mortality and migration (mobility)" },
      ],
      traps: [
        {
          title: "Dependency has two ends",
          body: "Dependants are **children and the aged**. Writing only about the elderly loses half the answer on dependency.",
        },
      ],
    },
  ],
};
