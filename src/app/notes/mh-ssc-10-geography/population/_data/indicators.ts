import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_PO_INDICATORS_NOTE: SubtopicNote = {
  subtopicName: "Sex Ratio, Literacy and Life Expectancy",
  title: "Sex Ratio, Literacy and Life Expectancy: Reading and Drawing the Population Graphs",
  oneLineDefinition:
    "Sex ratio is the number of females per 1000 males; Brazil is above 1000 and India below it. Brazil also leads in literacy and life expectancy, but India's figures are rising steadily.",
  whyItMatters:
    "Twenty-eight questions, twenty-five of them from board papers, almost all graph work: six items reading the life expectancy graphs (2022), six reading the sex ratio graphs (2025), a bar graph of India's literacy rate with its questions (2025) and a line graph of the same data (2026), the meaning of sex ratio (2020), a wrong pair on youth and literacy (2024), two pyramid items (2020) and a right or wrong on Brazil's sex ratio (2025). Read values off the graph carefully and show any subtraction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssypo-sex-ratio",
      name: "Sex ratio",
      intuition:
        "Sex ratio asks: for every 1000 men, how many women are there? Above 1000 means women outnumber men; below 1000 means men outnumber women.",
      definition:
        "**Sex ratio** means the **number of females per 1000 males** in a region.\n\n" +
        "**From the book's graphs (1961 to 2011):**\n" +
        "- The sex ratio of **Brazil** has been **more than 1000** for decades: women in Brazil have **always** been more than men. The number of women has **increased considerably** since **2001**, when the line rises steeply (to about 1080 by 2011).\n" +
        "- In **India**, **men outnumber women**: women have **never** been more than men. India's line stays between about 920 and 945, with **fluctuations**; it is **lowest in 1991** and has **increased slightly after 1991**.\n\n" +
        "Both graphs are **simple line graphs**: one line for one variable over the years.\n\n" +
        "**'Save Girl, Teach Girl'** is the need of the hour in our country.",
      formula: {
        label: "Sex ratio",
        latex: "\\(\\text{Sex ratio} = \\dfrac{\\text{Number of females}}{\\text{Number of males}} \\times 1000\\)",
        symbols: [
          { symbol: "\\(\\text{Sex ratio}\\)", meaning: "females per 1000 males" },
        ],
      },
      authoredExample: {
        prompt: "A town has 5,000 males and 4,700 females. Find its sex ratio and say whether it follows India's pattern or Brazil's.",
        steps: [
          "Given: females = 4,700; males = 5,000.",
          "\\(\\text{Sex ratio} = \\dfrac{4700}{5000} \\times 1000\\)",
          "\\(= 940\\)",
          "940 is below 1000, so men outnumber women.",
        ],
        answer: "940 females per 1000 males: India's pattern, where men outnumber women.",
      },
      pyqExampleId: "bbddc236-f3e1-41cb-b821-503df6e2a083",
      selfCheckExample: {
        prompt: "A picture square shows 20 male signs and 19 female signs, each sign standing for 100 people. Find the sex ratio.",
        steps: [
          "Males = 20 × 100 = 2,000; females = 19 × 100 = 1,900.",
          "\\(\\text{Sex ratio} = \\dfrac{1900}{2000} \\times 1000 = 950\\)",
        ],
        answer: "950 females per 1000 males.",
      },
      practiceSet: [
        { prompt: "In which year does India's sex ratio graph show its lowest point?", answer: "1991" },
        { prompt: "Which country's sex ratio has been more than 1000 for decades?", answer: "Brazil" },
        { prompt: "A village has 800 males and 820 females. Find its sex ratio.", answer: "1025 females per 1000 males", method: "820 ÷ 800 × 1000 = 1025" },
      ],
      traps: [
        {
          title: "Females on top of the fraction",
          body: "Sex ratio is **females per 1000 males**: \\(\\dfrac{\\text{females}}{\\text{males}} \\times 1000\\). Putting males on top gives a different number and a wrong answer.",
        },
        {
          title: "Brazil above 1000, India below",
          body: "Women in Brazil have **always** outnumbered men; in India they **never** have. \"The sex ratio is high in Brazil\" is **Right**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypo-life-expectancy",
      name: "Life expectancy",
      intuition:
        "Life expectancy is how long, on average, a baby born today is expected to live. Better hospitals, medicine and food push it up, so it is a sign of how developed a country is.",
      definition:
        "**Life expectancy** means the **average number of years a person born in a country is expected to live**.\n" +
        "- An **increase in life expectancy** is an **indicator of development** of a society.\n" +
        "- It rises with **improvement in health facilities**, **progress in the medical field** and **access to nutritious food**.\n" +
        "- In most developing countries life expectancy is still less, but it is increasing with socio-economic development.\n" +
        "- Indians live for **68 years** on average and Brazilians for **75 years**. India's life expectancy was around **41 years in 1960**; it has increased and will continue to increase.\n\n" +
        "The book's graphs give these values, in years:",
      table: {
        columns: ["Year", "Brazil (years)", "India (years)"],
        rows: [
          { cells: ["1960", "54", "41"] },
          { cells: ["1970", "59", "48"] },
          { cells: ["1980", "62", "54"] },
          { cells: ["1990", "65", "58"], pyqExampleId: "f3a50431-9bab-4ac1-923b-57ad96c0f094", noteAmber: "Board 2022 asked how much higher Brazil was than India in this year." },
          { cells: ["2000", "70", "63"] },
          { cells: ["2010", "73", "67"] },
          { cells: ["2016", "75", "68"], pyqExampleId: "661a422d-c4c0-4f3e-9945-ab9add916ec6", noteAmber: "Board 2022 asked India's value in 2016." },
        ],
      },
      pyqExampleId: "f3a50431-9bab-4ac1-923b-57ad96c0f094",
      selfCheckExample: {
        prompt: "By how many years did India's life expectancy rise from 1960 to 2016?",
        steps: [
          "1960: 41 years; 2016: 68 years.",
          "Rise = 68 − 41 = 27 years.",
        ],
        answer: "27 years.",
      },
      practiceSet: [
        { prompt: "By how many years did Brazil's life expectancy rise from 1960 to 2016?", answer: "21 years", method: "75 − 54 = 21" },
        { prompt: "Name three things that raise life expectancy.", answer: "Improvement in health facilities, progress in the medical field and access to nutritious food" },
        { prompt: "Right or wrong: the life expectancy of Indians is decreasing.", answer: "Wrong; it is increasing, from about 41 years in 1960 to 68 years in 2016" },
      ],
      traps: [
        {
          title: "Read the year first, then the line",
          body: "Each graph has its own line: check you are on **India's** or **Brazil's** graph before reading a value. Brazil is higher in every year shown.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypo-literacy",
      name: "Literacy rate",
      intuition:
        "The literacy rate tells you what share of people can read and write. Both countries are climbing, but Brazil started much higher.",
      definition:
        "The book's graphs give the **literacy rate** (per cent) of both countries. **Brazil's** literacy rate is **higher than India's** in every year shown, and **both are rising**. India's sharpest rise is between **1991 and 2001**.\n\n" +
        "To find a rise between two years, subtract the earlier value from the later one and write the answer in per cent.",
      table: {
        columns: ["Year", "Brazil (%)", "India (%)"],
        rows: [
          { cells: ["1981", "74.6", "40.8"], pyqExampleId: "dc4243b0-96eb-428a-8ed7-709cd55421d4", noteAmber: "Board 2026 asked in which year India's rate was 40.8%." },
          { cells: ["1991", "80.0", "48.2"], pyqExampleId: "b6ccb465-f76d-4759-8284-ff3a8af50196", noteAmber: "Board 2025 asked India's rate in this year." },
          { cells: ["2001", "86.4", "61.0"], pyqExampleId: "a0def9c9-ed82-419e-8c8a-0f65436ca3ad", noteAmber: "Board 2025 and 2026 asked India's rise from 1991 to 2001." },
          { cells: ["2011", "91.4", "69.3"], pyqExampleId: "f2b9dbb7-0bf7-40c4-a22d-60a988d753ac", noteAmber: "Board 2026 asked India's rate in this year." },
          { cells: ["2016", "92.6", "72.2"] },
        ],
      },
      pyqExampleId: "b6ccb465-f76d-4759-8284-ff3a8af50196",
      selfCheckExample: {
        prompt: "By how many percentage points did Brazil's literacy rate rise from 1981 to 2016?",
        steps: [
          "1981: 74.6 %; 2016: 92.6 %.",
          "Rise = 92.6 − 74.6 = 18.0.",
        ],
        answer: "18.0 percentage points.",
      },
      practiceSet: [
        { prompt: "Which country has the higher literacy rate, India or Brazil?", answer: "Brazil" },
        { prompt: "What was India's literacy rate in 2016?", answer: "72.2 %" },
        { prompt: "How far ahead of India was Brazil's literacy rate in 2011?", answer: "22.1 percentage points", method: "91.4 − 69.3 = 22.1" },
      ],
      traps: [
        {
          title: "Show the subtraction",
          body: "For \"how much was the increase\", write both values and the subtraction, then the answer with %. A bare number can lose the step mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssypo-graphs",
      name: "Drawing a simple bar or line graph",
      intuition:
        "One quantity changing over the years can be drawn as bars standing side by side or as dots joined by a line. Either way, years go along the bottom and values go up the side, on a scale that fits the paper.",
      definition:
        "**Simple bar graph:** one bar per year, all of **equal width** with **equal gaps**, height = the value.\n" +
        "**Simple line graph:** one point per year, joined by straight lines; it shows how **one variable** changes over time.\n\n" +
        "**Steps for either graph:**\n" +
        "- Write the **title**.\n" +
        "- **X axis:** the years, equally spaced.\n" +
        "- **Y axis:** the values, from 0, with a **scale** such as 1 cm = 10 % (choose one that fits the largest value).\n" +
        "- Draw the bars or plot the points; write the value on each.\n" +
        "- Give the **index** and the scale.",
      formula: {
        label: "Height of a bar on the graph",
        latex: "\\(\\text{Height (cm)} = \\dfrac{\\text{Value}}{\\text{Value shown by 1 cm}}\\)",
        symbols: [
          { symbol: "\\(\\text{Value shown by 1 cm}\\)", meaning: "the scale chosen for the Y axis" },
        ],
      },
      authoredExample: {
        prompt: "Prepare a simple bar graph of Brazil's life expectancy: 1960, 54; 1970, 59; 1980, 62; 2000, 70; 2016, 75 years. Find the height of each bar.",
        steps: [
          "Title: Life expectancy of Brazil. X axis: years; Y axis: life expectancy in years.",
          "Largest value 75, so take 1 cm = 10 years, axis from 0 to 80.",
          "\\(\\text{Height} = \\dfrac{54}{10} = 5.4\\) cm for 1960",
          "Likewise 5.9 cm, 6.2 cm, 7.0 cm and 7.5 cm for 1970, 1980, 2000 and 2016.",
          "Draw five bars of equal width with equal gaps, write each value on top and give the index.",
        ],
        answer: "Bars of 5.4, 5.9, 6.2, 7.0 and 7.5 cm at 1 cm = 10 years.",
      },
      pyqExampleId: "0154ae48-cb31-4bfb-9155-9f3ccf343899",
      selfCheckExample: {
        prompt: "On a graph with 1 cm = 20 years, how tall is the bar for a value of 68 years?",
        steps: [
          "\\(\\text{Height} = \\dfrac{68}{20}\\)",
          "\\(= 3.4\\) cm",
        ],
        answer: "3.4 cm.",
      },
      practiceSet: [
        { prompt: "Which axis carries the years in a simple bar graph?", answer: "The X axis" },
        { prompt: "With 1 cm = 10 %, how tall is a bar for 86.4 %?", answer: "8.64 cm", method: "86.4 ÷ 10 = 8.64" },
        { prompt: "What must every bar in a simple bar graph have in common?", answer: "Equal width, with equal gaps between bars" },
      ],
      traps: [
        {
          title: "Title, scale and index carry marks",
          body: "A neat graph with no **title**, **scale** or **index** loses marks. Write all three before plotting.",
        },
        {
          title: "Equal spacing for the years",
          body: "Space the years **equally** on the X axis, even when one gap in the data is shorter than the others. Uneven spacing distorts the graph.",
        },
      ],
    },
  ],
};
