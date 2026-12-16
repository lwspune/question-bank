import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_DH_GRAPHS_NOTE: SubtopicNote = {
  subtopicName: "Frequency and Bar Graphs",
  title: "Frequency and Bar Graphs",
  oneLineDefinition:
    "Raw data becomes useful once it is counted into frequencies, grouped into class intervals and drawn as bars whose lengths can be read, compared and turned into ratios or percentages.",
  whyItMatters:
    "Five of the chapter's 23 questions are here. Two ask for a word (frequency, and class mark, the middle of a class interval), and three read a bar graph: a ratio of two bars, sales as a percentage of production, and the school with the most girls when the bars show totals and boys.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9dhgr-terms",
      name: "Words for organised data",
      intuition:
        "Before data can be drawn it is counted and grouped. Counting tells you how often each value occurs. Grouping puts values into classes such as 20 to 30, and each class has its own limits, width and middle point.",
      definition:
        "- **Frequency**: the number of times an observation occurs in the data.\n" +
        "- **Range**: highest observation minus lowest observation.\n" +
        "- A **class interval** such as 20 to 30 has a **lower limit** (20) and an **upper limit** (30).\n" +
        "- **Class mark** (the mid value of a class): (lower limit + upper limit) ÷ 2.\n" +
        "- **Class width** (class size): upper limit minus lower limit.\n" +
        "- A **bar graph** has bars of equal width with equal gaps. A **histogram** shows class intervals with bars that touch, no gaps.",
      table: {
        columns: ["Word", "Meaning", "Example"],
        rows: [
          { cells: ["Frequency", "How many times a value occurs", "In 2, 5, 5, 7, 5 the frequency of 5 is 3"] },
          { cells: ["Range", "Highest value minus lowest value", "The range of 3, 9 and 14 is 11"] },
          { cells: ["Class limits", "The smallest and largest ends of a class", "Class 20 to 30 has limits 20 and 30"] },
          { cells: ["Class mark", "The middle of a class: (lower + upper) ÷ 2", "Class 20 to 30 has class mark 25"] },
          { cells: ["Class width", "Upper limit minus lower limit", "Class 20 to 30 has width 10"] },
          { cells: ["Histogram", "Bars for class intervals, drawn touching", "Marks grouped in classes 0 to 10, 10 to 20 and so on"] },
        ],
        caption: "The class mark is the one value that stands for the whole class.",
      },
      selfCheckExample: {
        prompt: "What is the class mark of the class interval 40 to 50?",
        steps: ["\\(\\frac{40 + 50}{2}\\)."],
        answer: "45",
      },
      practiceSet: [
        { prompt: "In the data 4, 6, 4, 9, 4, 6, what is the frequency of 4?", answer: "3" },
        { prompt: "Find the range of 12, 31, 7, 25 and 18.", answer: "31 − 7 = 24" },
        { prompt: "What is the width of the class interval 15 to 20?", answer: "5" },
        { prompt: "A class interval has class mark 35 and width 10. What are its limits?", answer: "30 and 40" },
      ],
      pyqExampleId: "5d2bf4b7-2585-4ae4-b81b-b92107da66b0",
      traps: [
        {
          title: "Taking the width as the class mark",
          body: "For the class 10 to 20, the class mark is the middle value 15. The width is 10, and a limit is 10 or 20.",
        },
        {
          title: "Giving the highest value as the range",
          body: "The range is the highest value minus the lowest. For 5, 8 and 21 it is 16, not 21.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9dhgr-bars",
      name: "Reading bar graphs",
      intuition:
        "A bar graph turns numbers into lengths, so the eye sees at once which is biggest. To answer a question, turn the lengths back into numbers by reading each bar against the scale, then do the arithmetic the question asks.",
      definition:
        "- Read each bar's value from the scale, or from the number printed on top of it.\n" +
        "- **Ratio** of two bars: write the two values and divide both by their HCF.\n" +
        "- **Percentage**: part ÷ whole × 100. Decide first which quantity is the whole.\n" +
        "- A **double bar graph** shows two bars for each group. A third quantity can come from them, such as girls = total students − boys.\n" +
        "- A **line graph** joins points instead of drawing bars. Read each point against the scale in the same way.",
      formula: {
        label: "Percentage from a graph",
        latex: "\\text{percentage} = \\frac{\\text{part}}{\\text{whole}} \\times 100",
        symbols: [
          { symbol: "part", meaning: "the quantity asked about" },
          { symbol: "whole", meaning: "the quantity it is a percentage of" },
        ],
      },
      authoredExample: {
        prompt: "A bar graph shows the books sold by a shop: Monday 120, Tuesday 180, Wednesday 150 and Thursday 150. Find the ratio of Tuesday's sale to Monday's, and Wednesday's sale as a percentage of the four days' total.",
        steps: [
          "Ratio \\(= 180 : 120\\). Dividing both by 60 gives \\(3 : 2\\).",
          "Total \\(= 120 + 180 + 150 + 150 = 600\\).",
          "Wednesday \\(= \\frac{150}{600} \\times 100 = 25\\%\\).",
        ],
        answer: "3 : 2 and 25%",
      },
      selfCheckExample: {
        prompt: "A bar graph shows that a factory made 250 cars in a month and sold 200 of them. What percentage of the cars made were sold?",
        steps: ["The whole is the cars made: \\(\\frac{200}{250} \\times 100\\)."],
        answer: "80%",
      },
      practiceSet: [
        { prompt: "A bar graph shows 300 students in Physics and 450 in Chemistry. Find the ratio of Physics students to Chemistry students.", answer: "300 : 450 = 2 : 3" },
        { prompt: "Bars show 60, 80, 40 and 20 tickets sold on four days. What percentage of all the tickets were sold on the second day?", answer: "80 ÷ 200 × 100 = 40%" },
        { prompt: "A school has 640 students, of whom 352 are boys. What percentage of the students are girls?", answer: "288 ÷ 640 × 100 = 45%" },
        { prompt: "A line graph shows a shop's rice sales over four weeks as 30 kg, 45 kg, 25 kg and 50 kg. By how much did the sale rise from week 3 to week 4?", answer: "25 kg" },
      ],
      pyqExampleId: "47b49af6-20f5-499a-aa09-ed178c896841",
      traps: [
        {
          title: "Taking the wrong whole",
          body: "\"Sale as a percentage of manufacture\" means sale ÷ manufacture × 100. Dividing by the sale instead gives a number over 100%.",
        },
        {
          title: "Reading the other bar of a pair",
          body: "In a double bar graph, check the key before reading. The shaded bar and the striped bar stand for different things.",
        },
      ],
    },
  ],
};
