import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_DI_READING_NOTE: SubtopicNote = {
  subtopicName: "Reading Tables and Graphs",
  title: "Reading Tables and Graphs",
  oneLineDefinition:
    "Reading the data means taking the right numbers off a table or chart and then adding, subtracting, counting or dividing them, with the units the question wants.",
  whyItMatters:
    "Ten questions in the bank, nine EASY and one MODERATE. They ask for a total or a difference of totals, a trend that must hold every year, how many rows meet a condition, a ratio read off a chart, or the average of a row. No formula beyond adding and dividing, so the marks go to careful reading: the right row, the right years and the right units.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsldird-totals",
      name: "Totals, differences of totals and trends",
      intuition:
        "Most of the work in a data question is plain adding. The slow way adds two long columns and then subtracts. The quick way lines the two series up and adds their gaps, which are small numbers. A trend question needs no arithmetic at all: just read the values in order and watch every step.",
      definition:
        "- **Total of a row or column**: add the values for the years or items the question names, and only those.\n" +
        "- **Difference of two totals**: you may subtract year by year first and add the gaps. \\((a_1 + a_2 + a_3) - (b_1 + b_2 + b_3) = (a_1 - b_1) + (a_2 - b_2) + (a_3 - b_3)\\). The gaps are small, and a negative gap is simply subtracted.\n" +
        "- **Continuous increase** means every value is bigger than the one before it. One equal or smaller value breaks it. **Continuous decrease** is the same rule turned round.\n" +
        "- **Units**: a chart in thousands or crores gives an answer in thousands or crores. Convert only at the end, and only if the options are in other units.\n" +
        "- **Equal totals**: when the question asks in which year two sums are equal, write both sums for every year in two lines, then look across.",
      formula: {
        label: "Difference of two totals, year by year",
        latex: "\\sum a_i - \\sum b_i = \\sum (a_i - b_i)",
        symbols: [
          { symbol: "\\(a_i\\)", meaning: "the first series' value in year i" },
          { symbol: "\\(b_i\\)", meaning: "the second series' value in year i" },
        ],
      },
      authoredExample: {
        prompt:
          "The table shows the sales (in lakh rupees) of three shops.\n\n| Shop | 2019 | 2020 | 2021 | 2022 |\n|---|---|---|---|---|\n| P | 42 | 47 | 45 | 51 |\n| Q | 36 | 38 | 43 | 49 |\n| R | 55 | 50 | 52 | 48 |\n\nWhich shop's sales rose every year, and what is the difference between the four-year totals of shops R and P?",
        steps: [
          "P goes 42, 47, 45, 51: it falls in 2021, so it is out. R goes 55, 50: it falls at once.",
          "Q goes 36, 38, 43, 49: up every year. Q is the answer to the first part.",
          "R minus P, year by year: \\(13, 3, 7, -3\\). The sum is \\(13 + 3 + 7 - 3 = 20\\).",
          "Check by full totals: R is \\(55 + 50 + 52 + 48 = 205\\) and P is \\(42 + 47 + 45 + 51 = 185\\), and \\(205 - 185 = 20\\).",
        ],
        answer: "Shop Q; the difference is ₹20 lakh",
      },
      selfCheckExample: {
        prompt:
          "In five months, salesman Arun sold 34, 41, 38, 45 and 52 units and salesman Bala sold 40, 36, 44, 47 and 50 units. By how many units does Bala's five-month total exceed Arun's?",
        steps: [
          "Bala minus Arun, month by month: \\(6, -5, 6, 2, -2\\).",
          "Sum: \\(6 - 5 + 6 + 2 - 2 = 7\\).",
        ],
        answer: "7 units",
      },
      practiceSet: [
        {
          prompt: "A town's rainfall in four months was 62 mm, 75 mm, 71 mm and 88 mm. In how many of the last three months was the rainfall more than in the month before?",
          answer: "2 (the second and fourth months)",
        },
        {
          prompt: "One factory made 120, 135, 150 and 160 bags in four weeks and another made 140, 130, 155 and 150. Find the difference between their four-week totals.",
          answer: "10 bags (565 and 575)",
        },
        {
          prompt: "A shop's sales were ₹8.4 lakh, ₹9.1 lakh, ₹9.1 lakh and ₹9.6 lakh in four years. Did its sales increase continuously?",
          answer: "No: the sales stayed the same from the second year to the third",
        },
        {
          prompt: "Banks A and B lent 12 and 9 crore in year 1, 18 and 11 in year 2, and 21 and 16 in year 3. Banks C and D lent 14 and 10, 15 and 13, then 20 and 17. In which year did A and B together lend as much as C and D together?",
          answer: "Year 3 (37 crore each)",
        },
      ],
      pyqExampleId: "b0406fbe-88a9-4f67-8ebe-e3844955d04e",
      traps: [
        {
          title: "Calling a flat step a rise",
          body:
            "A continuous increase needs every value to be bigger than the one before. If two years show the same value, the series did not increase continuously, even if it never fell.",
        },
        {
          title: "Answering in thousands when the options are in units",
          body:
            "A chart marked in thousands gives totals in thousands. A gap of 214 on such a chart is 2,14,000 items. Check the label on the axis and the units in the options before you mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsldird-condition",
      name: "Counting rows that meet a condition, and ratios read off a chart",
      intuition:
        "Some questions ask how many companies beat their target, or which plant made the most. Go down the list once, write a plus or a minus beside each item, then count. A chart that plots a ratio does not show amounts at all: multiply it by the amount you are given.",
      definition:
        "- **Count by marks**: for each item write + if it meets the condition and a minus if it does not. Count the marks at the end.\n" +
        "- **Read the condition exactly**. \"More than\" leaves out equal values; \"equal to or more than\" keeps them.\n" +
        "- **Ratio of two counts**: write the counts, then cancel. 4 companies against 2 is \\(2 : 1\\).\n" +
        "- **Ratio of the biggest item**: find the item with the largest TOTAL first (add its two lines), then take its ratio. The item with the tallest single bar is often not the biggest total.\n" +
        "- **A graph of a ratio**: if the graph shows imports divided by exports, then \\(\\text{imports} = \\text{ratio} \\times \\text{exports}\\) and \\(\\text{exports} = \\frac{\\text{imports}}{\\text{ratio}}\\).",
      formula: {
        label: "Reading a ratio graph",
        latex: "\\text{ratio} = \\frac{\\text{first}}{\\text{second}} \\quad \\Rightarrow \\quad \\text{first} = \\text{ratio} \\times \\text{second}",
      },
      authoredExample: {
        prompt:
          "The table shows the target and actual sales (in units) of six stores.\n\n| Store | S1 | S2 | S3 | S4 | S5 | S6 |\n|---|---|---|---|---|---|---|\n| Target | 400 | 520 | 380 | 610 | 450 | 500 |\n| Actual | 430 | 505 | 410 | 600 | 450 | 560 |\n\nHow many stores met or beat their target? What is the ratio of stores that beat their target to stores that fell short?",
        steps: [
          "Mark each store. S1: 430 against 400, beat. S2: 505 against 520, short. S3: beat. S4: short. S5: 450 against 450, met exactly. S6: beat.",
          "Met or beat: S1, S3, S5 and S6, so 4 stores.",
          "Beat (strictly more): S1, S3 and S6, so 3. Fell short: S2 and S4, so 2.",
          "Ratio \\(3 : 2\\). S5 belongs to neither side of this ratio.",
        ],
        answer: "4 stores; 3 : 2",
      },
      selfCheckExample: {
        prompt: "A line graph shows a company's exports divided by its imports as 0.8 for a year in which its imports were ₹450 crore. Find its exports that year.",
        steps: [
          "Exports \\(= 0.8 \\times 450\\).",
          "That is 360.",
        ],
        answer: "₹360 crore",
      },
      practiceSet: [
        {
          prompt: "In five shifts, machine X made 60, 72, 55, 80 and 66 parts and machine Y made 64, 70, 58, 80 and 61. In how many shifts did X make more parts than Y?",
          answer: "2 (the second and fifth shifts; the fourth is a tie)",
        },
        {
          prompt: "A graph shows the number of girls divided by the number of boys in a class as 1.25. The class has 40 boys. How many girls does it have?",
          answer: "50",
        },
        {
          prompt: "Plant P makes 300 local and 100 export units, plant Q 280 and 140, plant R 360 and 90. Find the ratio of local to export units of the plant with the largest total output.",
          answer: "4 : 1 (plant R, 450 units in all)",
        },
        {
          prompt: "Of eight shops, five sold more than their target and the other three sold less. Find the ratio of shops above target to shops below target.",
          answer: "5 : 3",
        },
      ],
      pyqExampleId: "fced10d9-c6a4-412a-9a1c-7de88e0ac868",
      traps: [
        {
          title: "Dropping the equal case",
          body:
            "\"Equal to or more than\" counts an item where the two values are the same. \"More than\" does not. Read which one the question says before you count.",
        },
        {
          title: "Picking the tallest single line as the biggest item",
          body:
            "When each item has two lines, the biggest item is the one with the largest sum of both. A plant with a very tall export line can still have the smaller total if its local line is low.",
        },
        {
          title: "Reading a ratio graph as an amount",
          body:
            "A graph of imports divided by exports shows numbers like 1.6, not crores. Multiply the ratio by the amount the question gives to get the other amount.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsldird-average",
      name: "Average of a row or a column",
      intuition:
        "An average is the total shared out equally. In a table you add the row and divide by how many values it has. When the values sit close together, pick a round number near them and add up only the small differences: it is faster and you make fewer mistakes.",
      definition:
        "- **Average** \\(= \\frac{\\text{sum of the values}}{\\text{number of values}}\\). Count the values you actually added, small ones like 0.3 included.\n" +
        "- **Deviation method**: choose a base near the values, add up how far each value is above or below it, divide that by the count and add it to the base.\n" +
        "- **Units**: a table in hundreds gives an average in hundreds. 6.48 hundred is 648.\n" +
        "- **Nearest whole number**: work the exact average first (64.75), then round once at the end (65).",
      formula: {
        label: "Average, and the deviation method",
        latex: "\\bar{x} = \\frac{x_1 + x_2 + \\cdots + x_n}{n} = A + \\frac{(x_1 - A) + (x_2 - A) + \\cdots + (x_n - A)}{n}",
        symbols: [
          { symbol: "\\(\\bar{x}\\)", meaning: "the average" },
          { symbol: "n", meaning: "how many values are added" },
          { symbol: "A", meaning: "any round base you choose" },
        ],
      },
      authoredExample: {
        prompt: "A table gives the visitors to a museum (in hundreds) on five days as 12.5, 9, 14.2, 7.3 and 11. Find the average number of visitors a day.",
        steps: [
          "Sum: \\(12.5 + 9 + 14.2 + 7.3 + 11 = 54\\) hundred.",
          "Average: \\(\\frac{54}{5} = 10.8\\) hundred.",
          "10.8 hundred is 1,080 visitors.",
        ],
        answer: "1,080 visitors a day",
      },
      selfCheckExample: {
        prompt: "Four students scored 68, 74, 71 and 79 in Science. Find their average score.",
        steps: [
          "Take 70 as the base. The differences are \\(-2, +4, +1, +9\\), which add to 12.",
          "Average \\(= 70 + \\frac{12}{4} = 73\\).",
        ],
        answer: "73",
      },
      practiceSet: [
        { prompt: "Find the average of 45, 52, 48, 55 and 50.", answer: "50" },
        {
          prompt: "A table in thousands gives a city's sales in four months as 2.4, 3.1, 2.8 and 3.5. Find the average monthly sales in units.",
          answer: "2,950 (2.95 thousand)",
        },
        {
          prompt: "Three students scored 81, 77 and 86 in English. Find their average to the nearest whole number.",
          answer: "81 (\\(\\frac{244}{3} = 81.33\\))",
        },
        {
          prompt: "Three students scored 66, 70 and 74 in History and 69, 72 and 78 in Geography. Find the average in each subject.",
          answer: "History 70, Geography 73",
        },
      ],
      pyqExampleId: "ec0e37c1-d364-494c-9f10-cc8d6c549386",
      traps: [
        {
          title: "Leaving the answer in hundreds",
          body:
            "If the table says \"in hundreds\", an average of 6.48 means 648. The options are often printed in plain numbers, and 6.48 will not be among them.",
        },
        {
          title: "Rounding before you divide",
          body:
            "Round only the final average. Rounding each value first can move the answer by one and land on a wrong option.",
        },
      ],
    },
  ],
};
