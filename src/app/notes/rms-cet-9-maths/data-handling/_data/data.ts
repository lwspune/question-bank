import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_DH_DATA_NOTE: SubtopicNote = {
  subtopicName: "Data Handling",
  title: "Data Handling",
  oneLineDefinition:
    "Data handling is collecting numbers, grouping them into classes, showing them in pictographs, bar graphs and pie charts, and summing them up with the range, mean, median and mode.",
  whyItMatters:
    "All 13 questions of the chapter are on this page: four on class limits, class marks and class width, five on pictographs, bar graphs and pie charts (three of them pie charts), and four on the range and the median.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9dhda-classes",
      name: "Class limits, class mark and class width",
      intuition:
        "Marks out of 50 are grouped into classes like 10 to 20, 20 to 30. Each class has a lower limit (10), an upper limit (20), a width (20 − 10 = 10) and a middle value, the class mark (15). Know any two of these and you can find the rest.",
      definition:
        "- **Class width** = upper limit − lower limit.\n" +
        "- **Class mark (mid value)** = (lower limit + upper limit) ÷ 2.\n" +
        "- So **lower limit = class mark − width ÷ 2** and **upper limit = class mark + width ÷ 2**.\n" +
        "- From the class mark m and lower limit l: **upper limit = 2m − l**.\n" +
        "- In **continuous** classes (10 to 15, 15 to 20, ...) each upper limit is the next lower limit, so n classes of width w starting at a end at **a + n × w**.",
      formula: {
        label: "Class mark",
        latex: "m = \\frac{l + u}{2} \\qquad u = 2m - l \\qquad l = m - \\frac{w}{2}",
        symbols: [
          { symbol: "l, u", meaning: "lower and upper class limits" },
          { symbol: "m", meaning: "class mark, the mid value" },
          { symbol: "w", meaning: "class width" },
        ],
      },
      authoredExample: {
        prompt: "A class has class mark 25 and width 10. Find its lower and upper limits.",
        steps: [
          "Half the width is 5.",
          "Lower limit \\(= 25 - 5 = 20\\); upper limit \\(= 25 + 5 = 30\\).",
        ],
        answer: "20 to 30",
      },
      selfCheckExample: {
        prompt: "A class has lower limit 40 and class mark 45. Find its upper limit.",
        steps: ["\\(u = 2 \\times 45 - 40 = 50\\)."],
        answer: "50",
      },
      practiceSet: [
        { prompt: "Find the class mark of the class 30 to 40.", answer: "35" },
        { prompt: "Find the width of the class 12.5 to 17.5.", answer: "5" },
        { prompt: "Four continuous classes each of width 10 start at 20. Find the upper limit of the last class.", answer: "20 + 4 × 10 = 60" },
        { prompt: "The class marks of two classes in a row are 15 and 25. Find the class width.", answer: "10" },
      ],
      pyqExampleId: "b1d20920-2aa3-4b9a-a109-3499ad8f485b",
      traps: [
        {
          title: "Adding the whole width to the class mark",
          body: "The class mark is in the MIDDLE. With mark 20 and width 8 the class is 16 to 24; 20 + 8 = 28 is wrong.",
        },
        {
          title: "Counting one class too few",
          body: "Three classes of width 5 starting at 0 are 0 to 5, 5 to 10 and 10 to 15: the last upper limit is 0 + 3 × 5 = 15.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9dhda-charts",
      name: "Pictographs, bar graphs and pie charts",
      intuition:
        "A pie chart is a round cake cut into slices, one for each part of the data. The whole cake is 360°, so each slice gets the same share of 360° as its part has of the total. A bar graph uses heights instead: a bar twice as tall stands for twice as much.",
      definition:
        "- **Pictograph**: data shown by pictures or symbols, each standing for a fixed number.\n" +
        "- **Bar graph**: bars of equal width whose **heights** are in proportion to the values.\n" +
        "- **Pie chart**: a circle divided into sectors; the angles at the centre add up to **360°**.\n" +
        "- **Central angle = (value ÷ total) × 360°**; going back, **value = (angle ÷ 360°) × total**.",
      formula: {
        label: "Pie chart",
        latex: "\\text{central angle} = \\frac{\\text{value}}{\\text{total}} \\times 360^\\circ",
        symbols: [
          { symbol: "value", meaning: "the part shown by the sector" },
          { symbol: "total", meaning: "the sum of all the parts" },
        ],
      },
      authoredExample: {
        prompt: "A family spends Rs 3000 of its Rs 12000 monthly income on rent. Find the central angle of the rent sector.",
        steps: [
          "Rent is \\(\\frac{3000}{12000} = \\frac{1}{4}\\) of the income.",
          "Angle \\(= \\frac{1}{4} \\times 360^\\circ = 90^\\circ\\).",
        ],
        answer: "90°",
      },
      selfCheckExample: {
        prompt: "In a pie chart of 720 students, a sector has angle 45°. How many students does it show?",
        steps: ["\\(\\frac{45}{360} \\times 720 = 90\\)."],
        answer: "90",
      },
      practiceSet: [
        { prompt: "Out of 40 children, 10 like cricket. Find the central angle for cricket.", answer: "90°" },
        { prompt: "A sector of 120° shows the money spent on food out of Rs 9000. How much is it?", answer: "Rs 3000" },
        { prompt: "In a pictograph one symbol stands for 50 books. How many books do 6 symbols show?", answer: "300" },
        { prompt: "A bar of height 4 cm shows 20 students. What height shows 35 students on the same graph?", answer: "7 cm" },
      ],
      pyqExampleId: "de97391e-b939-4058-ba4c-9953aced9605",
      traps: [
        {
          title: "Dividing by 100 instead of 360",
          body: "A pie chart's angles are out of 360°, not 100. A 25% share is 90°, not 25°.",
        },
        {
          title: "Reading the angle as the amount",
          body: "An angle of 72° is not Rs 72 or 72 people: it is 72 ÷ 360 = one fifth of the total.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9dhda-range",
      name: "Range, mean, median and mode",
      intuition:
        "The range tells you how spread out the data is: the gap between the biggest and the smallest value. The median is the value in the middle once you line the data up in order. The mean shares the total equally, and the mode is the value that appears most often.",
      definition:
        "- **Range** = highest value − lowest value. With negative numbers, subtracting a negative adds: 4 − (−3) = 7.\n" +
        "- **Mean** = sum of the values ÷ number of values.\n" +
        "- **Median**: arrange the values in order first. For n values (n odd) it is the **((n + 1) ÷ 2)th** value; for n even it is the mean of the two middle values.\n" +
        "- **Mode**: the value that occurs most often.",
      formula: {
        label: "Range and median position",
        latex: "\\text{Range} = \\text{highest} - \\text{lowest} \\qquad \\text{median position} = \\frac{n + 1}{2}",
        symbols: [
          { symbol: "n", meaning: "number of values (odd)" },
        ],
      },
      authoredExample: {
        prompt: "Find the median of 12, 7, 19, 3, 15, 10, 8.",
        steps: [
          "In order: 3, 7, 8, 10, 12, 15, 19.",
          "There are 7 values, so the median is the \\(\\frac{7 + 1}{2} = 4\\)th value.",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt: "Find the range of the temperatures −4, 2, 7, −1, 5 (°C).",
        steps: ["\\(7 - (-4) = 11\\)."],
        answer: "11 °C",
      },
      practiceSet: [
        { prompt: "Find the range of 45, 12, 78, 33, 9, 60.", answer: "69" },
        { prompt: "Find the median of 4, 9, 2, 7, 5, 8.", answer: "In order 2, 4, 5, 7, 8, 9; median (5 + 7) ÷ 2 = 6" },
        { prompt: "Find the mean of 6, 8, 10, 12.", answer: "9" },
        { prompt: "Find the mode of 3, 5, 3, 7, 5, 3, 8.", answer: "3" },
      ],
      pyqExampleId: "9ac2b694-b144-4bc2-b961-5e0aef69f9f9",
      traps: [
        {
          title: "Taking the middle of the unsorted list",
          body: "For 9, 2, 6 the median is 6 (order: 2, 6, 9), not 2, the value that happens to be in the middle as printed.",
        },
        {
          title: "Losing the minus sign in the range",
          body: "The range of −5 and 4 is 4 − (−5) = 9, not 4 − 5. A negative lowest value makes the range bigger.",
        },
      ],
    },
  ],
};
