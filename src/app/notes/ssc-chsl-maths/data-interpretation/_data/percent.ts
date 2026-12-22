import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_DI_PERCENT_NOTE: SubtopicNote = {
  subtopicName: "Percentages and Percentage Change",
  title: "Percentages and Percentage Change",
  oneLineDefinition:
    "A percentage from data is one number divided by its base, times 100; a percentage change uses the older value as the base.",
  whyItMatters:
    "Nine questions in the bank, two EASY and seven MODERATE, which makes this the harder half of the chapter. Three ask one value as a percent of a total, three ask an overall percentage of marks across subjects with different maximum marks, and three ask a percentage change: the biggest rise, or the next value if the same rise repeats. In each, the one thing to get right is the base.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsldipc-ofanother",
      name: "One value as a percentage of another",
      intuition:
        "\"What percent of the total is April?\" puts April on top and the total underneath. The word after \"of\", \"to\" or \"with respect to\" is always the bottom. Many chart totals are tidy multiples, so the fraction often cancels to one you know by heart.",
      definition:
        "- **Percentage** \\(= \\frac{\\text{part}}{\\text{base}} \\times 100\\). The base is the quantity named after \"of\", \"to\" or \"with respect to\".\n" +
        "- **Cancel first**: \\(\\frac{21}{147}\\) is \\(\\frac{1}{7}\\), so 14.29%. Know these: \\(\\frac{1}{6} = 16.67\\%\\), \\(\\frac{1}{7} = 14.29\\%\\), \\(\\frac{1}{8} = 12.5\\%\\), \\(\\frac{1}{9} = 11.11\\%\\), \\(\\frac{1}{11} = 9.09\\%\\), \\(\\frac{1}{12} = 8.33\\%\\), \\(\\frac{1}{13} = 7.69\\%\\).\n" +
        "- **Profit on income**: if profit is p% of income, expenditure is \\((100 - p)\\%\\) of income.\n" +
        "- **Profit on expenditure**: if profit is p% of expenditure, income is \\((100 + p)\\%\\) of expenditure. Check which base the question names.\n" +
        "- **Speed**: when the options are far apart, estimate. 37 out of 151 is a little under 37 out of 148, which is a quarter, so just under 25%.",
      formula: {
        label: "Percentage of a base",
        latex: "\\text{percent} = \\frac{\\text{part}}{\\text{base}} \\times 100",
      },
      authoredExample: {
        prompt: "A bar chart shows the cars sold by five dealers in a month as 14, 21, 35, 28 and 49. What percent of all the cars sold did the second dealer sell?",
        steps: [
          "Total \\(= 14 + 21 + 35 + 28 + 49 = 147\\).",
          "Second dealer's share \\(= \\frac{21}{147}\\). Both are multiples of 21: \\(\\frac{21}{147} = \\frac{1}{7}\\).",
          "\\(\\frac{1}{7} = 14.29\\%\\).",
        ],
        answer: "14.29%",
      },
      selfCheckExample: {
        prompt: "A company's income in a year is ₹60 crore and its profit is 15% of its income. Find its expenditure.",
        steps: [
          "Expenditure is \\(100\\% - 15\\% = 85\\%\\) of income.",
          "\\(0.85 \\times 60 = 51\\).",
        ],
        answer: "₹51 crore",
      },
      practiceSet: [
        { prompt: "Out of 250 students, 40 chose music. What percent of the students chose music?", answer: "16%" },
        { prompt: "A shop sold 1,200 shirts in a month and 300 of them were white. What percent of the shirts sold were not white?", answer: "75%" },
        {
          prompt: "A firm's expenditure is ₹42 crore and its profit is 30% of its expenditure. Find its income.",
          answer: "₹54.6 crore (130% of 42)",
        },
        { prompt: "A bar chart shows 26 of a factory's 338 workers on leave. What percent are on leave?", answer: "7.69% (\\(\\frac{26}{338} = \\frac{1}{13}\\))" },
      ],
      pyqExampleId: "c6a326c9-78eb-46f2-96f9-2e3cbbd5278c",
      traps: [
        {
          title: "Putting the wrong number at the bottom",
          body:
            "\"A as a percent of B\" divides by B. Swapping them gives a number above 100 where the answer should be below, or the other way round. Name the base before you divide.",
        },
        {
          title: "Taking profit on income as profit on expenditure",
          body:
            "If profit is 20% of income, expenditure is 80% of income. If profit is 20% of expenditure, income is 120% of expenditure. The two give different answers, and both appear among the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsldipc-marks",
      name: "Aggregate percentage of marks",
      intuition:
        "When subjects carry different maximum marks, a big subject counts for more. So turn every percentage back into marks, add the marks, and divide by the total of the maximums. Averaging the percentages treats a 100-mark paper like a 300-mark paper, which is wrong.",
      definition:
        "- **Overall percentage** \\(= \\frac{\\text{total marks obtained}}{\\text{total maximum marks}} \\times 100\\).\n" +
        "- If the table gives percentages, turn each into marks first: 80% of 300 is 240.\n" +
        "- A simple average of the percentages is right only when every subject has the same maximum.\n" +
        "- **Difference of two percentages on the same maximum**: \\(\\frac{\\text{difference of marks}}{\\text{maximum}} \\times 100\\). No need to work out both percentages.\n" +
        "- **Speed**: if the maximums add to 1,000, the total marks divided by 10 is the percentage.",
      formula: {
        label: "Overall percentage of marks",
        latex: "\\text{overall percent} = \\frac{m_1 + m_2 + \\cdots + m_k}{M_1 + M_2 + \\cdots + M_k} \\times 100",
        symbols: [
          { symbol: "\\(m_i\\)", meaning: "marks obtained in subject i" },
          { symbol: "\\(M_i\\)", meaning: "maximum marks in subject i" },
        ],
      },
      authoredExample: {
        prompt: "A student scores 75% in English (maximum 200), 60% in Science (maximum 150) and 90 out of 100 in Art. Find the overall percentage.",
        steps: [
          "Marks: English \\(0.75 \\times 200 = 150\\), Science \\(0.6 \\times 150 = 90\\), Art 90.",
          "Total obtained \\(= 150 + 90 + 90 = 330\\) out of \\(200 + 150 + 100 = 450\\).",
          "\\(\\frac{330}{450} \\times 100 = 73.33\\%\\). (A simple average of 75, 60 and 90 gives 75%, which is wrong here.)",
        ],
        answer: "73.33%",
      },
      selfCheckExample: {
        prompt: "In a test with a maximum of 160 marks, Meera scored 136 and Nita scored 120. By how many percentage points is Meera's percentage higher than Nita's?",
        steps: [
          "Same maximum, so use the difference: \\(136 - 120 = 16\\).",
          "\\(\\frac{16}{160} \\times 100 = 10\\).",
        ],
        answer: "10 percentage points",
      },
      practiceSet: [
        { prompt: "A student scored 55, 62 and 73 in three papers, each out of 80. Find the overall percentage.", answer: "79.17% (\\(\\frac{190}{240}\\))" },
        {
          prompt: "A student scored 60% in Maths (maximum 150) and 90% in Hindi (maximum 50). Find the overall percentage.",
          answer: "67.5% (135 out of 200)",
        },
        { prompt: "Out of 120 marks, one student scored 102 and another 87. Find the difference of their percentages.", answer: "12.5 percentage points" },
        { prompt: "A student scored a total of 413 in five papers of 100 marks each. Find the percentage.", answer: "82.6%" },
      ],
      pyqExampleId: "a64528ae-2d25-4e9e-ad6b-40596db9b388",
      traps: [
        {
          title: "Averaging the percentages",
          body:
            "When the maximum marks differ, add the marks and divide by the total maximum. The plain average of the percentages gives a wrong answer that SSC often prints as an option.",
        },
        {
          title: "Using one subject's maximum for all",
          body:
            "If Maths, Physics and Chemistry are out of 150 each, the total maximum for the three is 450, not 150. Multiply the maximum by the number of subjects it applies to.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsldipc-change",
      name: "Percentage change, the biggest rise and the next value",
      intuition:
        "A rise of 50 on 200 is a quarter; a rise of 60 on 330 is less than a fifth. The base is the OLD value, so the biggest jump on the chart is not always the biggest percentage. To grow by the same percentage again, multiply by the same factor again.",
      definition:
        "- **Percentage change** \\(= \\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100\\). The base is the earlier value.\n" +
        "- **Biggest percentage rise**: compare each rise with its own base. A quick test is a fraction: a rise of more than a third of its base beats any rise of less than a quarter of its base.\n" +
        "- **Same percentage rise next year**: the growth factor is \\(\\frac{\\text{new}}{\\text{old}}\\), so next \\(= \\text{new} \\times \\frac{\\text{new}}{\\text{old}}\\). The same percentage on a bigger base is a bigger rise in amount.\n" +
        "- **Approximately**: when the options are a whole unit apart, one decimal place is enough. Pick the nearest option.",
      formula: {
        label: "Percentage change and the next value",
        latex: "\\%\\ \\text{change} = \\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100 \\qquad \\text{next} = \\text{new} \\times \\frac{\\text{new}}{\\text{old}}",
      },
      authoredExample: {
        prompt: "A shop's sales in four months are January 200, February 250, March 270 and April 330. In which month was the percentage rise over the month before the highest?",
        steps: [
          "February: rise 50 on 200, that is 25%.",
          "March: rise 20 on 250, that is 8%.",
          "April: rise 60 on 270, that is \\(\\frac{60}{270} = 22.2\\%\\).",
          "February is highest, even though April has the bigger rise in units.",
        ],
        answer: "February",
      },
      selfCheckExample: {
        prompt: "A factory's output rose from 1,250 units in 2021 to 1,400 units in 2022. If it rises by the same percentage in 2023, what will the output be?",
        steps: [
          "Rise \\(= \\frac{150}{1250} = 12\\%\\), so the factor is 1.12.",
          "\\(1400 \\times 1.12 = 1568\\).",
        ],
        answer: "1,568 units",
      },
      practiceSet: [
        { prompt: "The price of a book rose from ₹80 to ₹92. Find the percentage rise.", answer: "15%" },
        { prompt: "A mill's production fell from 640 tonnes to 560 tonnes. Find the percentage fall.", answer: "12.5% (80 on 640)" },
        {
          prompt: "A firm's exports were ₹4.5 crore in 2020 and ₹5.4 crore in 2021. If they rise by the same percentage in 2022, find the exports in 2022.",
          answer: "₹6.48 crore (a 20% rise each year)",
        },
        { prompt: "One value rose from 150 to 180 and another from 400 to 460. Which rose by the larger percentage?", answer: "The first (20% against 15%)" },
      ],
      pyqExampleId: "0a69b9e4-b0d7-48d5-a85a-55ab8df0d461",
      traps: [
        {
          title: "Taking the biggest jump as the biggest percentage",
          body:
            "A rise of 60 on 270 is smaller, in percent, than a rise of 50 on 200. Divide each rise by its own earlier value before you compare.",
        },
        {
          title: "Dividing by the new value",
          body:
            "The base of a percentage change is the older value. A fall from 640 to 560 is 12.5%, not \\(\\frac{80}{560} = 14.3\\%\\).",
        },
        {
          title: "Adding the same amount instead of the same percentage",
          body:
            "\"The same percentage increase\" means multiply by the same factor. Output that went from 1,250 to 1,400 goes to 1,568 next, not 1,550.",
        },
      ],
    },
  ],
};
