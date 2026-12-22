import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_DI_TABLES_NOTE: SubtopicNote = {
  subtopicName: "Data interpretation",
  title: "Data interpretation",
  oneLineDefinition:
    "Reading a table of figures and turning it into totals, averages, percentages, growth rates and ratios, plus the summary statistics that compare data sets.",
  whyItMatters:
    "107 questions from all 20 shifts, fifty-two easy and fifty-five moderate. Every shift opens with a five-question set on one table, and seven more items ask you to order data sets by coefficient of variation or by percentile, or to match R² values. The tables split totals in a ratio of males to females, give each part as a percentage of a whole, or track figures over the years. The wrong options are usually a percentage taken on the wrong base, or a growth rate added where it should be multiplied.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ugndita-reading",
      name: "Totals, averages and missing values",
      intuition:
        "Most set questions begin with one plain step: add a row or a column, or recover a value the table hides. Get that step right before any percentage is taken.",
      definition:
        "- **Totals:** add only the cells the question names, row by row or column by column.\n" +
        "- **Averages:** average \\(= \\frac{\\text{sum}}{\\text{count}}\\), so sum \\(=\\) average \\(\\times\\) count.\n" +
        "- **Missing entries:** a missing value is the given total less the sum of the known entries. A condition such as \"Thursday is the average of Wednesday and Friday\" fills it in the same way.\n" +
        "- **Cumulative tables:** each row is a running total, so one day's or one year's value is that row less the row above. Turn the table into single values before you answer.\n" +
        "- **Notes under a table** define derived figures, for example profit \\(=\\) income \\(-\\) investment, or income \\(=\\) exports \\(-\\) imports. Use the note's definition, not a guess.\n" +
        "- **Counting questions** (\"for exactly how many years\"): work out every case, write each result, then count. \"More than\" is strict: a value equal to the limit does not count.",
      formula: {
        label: "Sum, average and a missing entry",
        latex: "\\text{Average} = \\frac{\\text{Sum}}{n} \\qquad \\text{Missing entry} = \\text{Total} - \\text{Sum of the known entries}",
        symbols: [{ symbol: "n", meaning: "the number of entries averaged" }],
      },
      authoredExample: {
        prompt:
          "A library's lending record is shown, with one entry missing.\n\n| Day | Mon | Tue | Wed | Thu | Fri |\n|---|---|---|---|---|---|\n| Books lent | 340 | 410 | missing | 380 | 450 |\n\nThe average for the five days is 400. How many books were lent on Wednesday, and what is the average for Monday to Thursday?",
        steps: [
          "Five-day total \\(= 5 \\times 400 = 2000\\).",
          "Known entries: \\(340 + 410 + 380 + 450 = 1580\\), so Wednesday \\(= 2000 - 1580 = 420\\).",
          "Monday to Thursday: \\(340 + 410 + 420 + 380 = 1550\\), and \\(1550 \\div 4 = 387.5\\).",
        ],
        answer: "420 books on Wednesday; an average of 387.5 for Monday to Thursday",
      },
      selfCheckExample: {
        prompt:
          "A shop's cumulative sales are 150 by Monday, 390 by Tuesday, 520 by Wednesday and 800 by Thursday. On which day were the sales highest, and how many items were sold that day?",
        steps: [
          "Single-day sales: Monday 150, Tuesday \\(390 - 150 = 240\\), Wednesday \\(520 - 390 = 130\\), Thursday \\(800 - 520 = 280\\).",
          "The largest is 280, on Thursday.",
        ],
        answer: "Thursday, with 280 items",
      },
      practiceSet: [
        { prompt: "Four entries add up to 1,260. What is their average?", answer: "315" },
        { prompt: "Six entries average 85, and five of them add up to 430. Find the sixth.", answer: "80", method: "\\(6 \\times 85 = 510\\), and \\(510 - 430 = 80\\)." },
        { prompt: "A firm's figures for three years are 210, 196 and 224. In how many of these years is the figure more than 210?", answer: "One year", method: "Only 224; 210 is not more than 210." },
        { prompt: "Profit is income less investment. A store's income is ₹48 lakh and its profit ₹15 lakh. Find its investment.", answer: "₹33 lakh" },
      ],
      pyqExampleId: "596822e8-40c2-454b-95fd-eb4aaeafd615",
      traps: [
        {
          title: "Running totals are not single values",
          body:
            "In a cumulative table, the figure \"till Tuesday\" already includes Monday. Subtract the row above first; answering from the running totals gives numbers that are far too large.",
        },
        {
          title: "\"More than\" leaves out the limit",
          body:
            "When a question asks in how many cases a value is more than 4 lakh, a case of exactly 4 lakh does not count. Write each value down before counting.",
        },
        {
          title: "The average of group averages",
          body:
            "A true average over everyone weights each group by its size. When a table gives an average salary for each area and asks for the average across them, these papers have taken the plain mean of the listed figures; work that first, and weight by the group sizes only if it is not among the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugndita-percent",
      name: "Percentages: of, more than, less than, and the whole from a part",
      intuition:
        "Every percentage has a base, the value you divide by. \"A is what percent of B\" and \"A is how much more than B\" both divide by B, the value after \"of\" or \"than\".",
      definition:
        "- **A as a percentage of B** \\(= \\frac{A}{B} \\times 100\\).\n" +
        "- **More and less:** A is \\(\\frac{A - B}{B} \\times 100\\)% more than B, and A is \\(\\frac{B - A}{B} \\times 100\\)% less than B. The base is always the value after \"than\".\n" +
        "- **The whole from a part:** if p% of the whole is N, the whole is \\(N \\div \\frac{p}{100}\\). One actual count in a table of percentage shares gives every other count.\n" +
        "- **Shares of the same whole** compare directly: if two groups are 24% and 16% of one total, the first is \\(24 \\div 16 \\times 100 = 150\\)% of the second, with no total needed.\n" +
        "- **Two totals in one table:** when one column is a share of all students and another a share of the girls, work each count from its own total; boys in a row \\(=\\) all students in that row \\(-\\) girls in that row.\n" +
        "- **Spending tables:** a person's spending on an item is the item's percentage of that person's income, so equal incomes let you add the percentages first.\n" +
        "- **Profit percent** is profit as a percentage of the investment (the cost), never of the income.",
      formula: {
        label: "Percentage of, more than and less than",
        latex: "\\frac{A}{B} \\times 100 \\qquad \\text{more} = \\frac{A - B}{B} \\times 100 \\qquad \\text{less} = \\frac{B - A}{B} \\times 100",
        symbols: [
          { symbol: "A", meaning: "the value being described" },
          { symbol: "B", meaning: "the base, the value after \"of\" or \"than\"" },
        ],
      },
      authoredExample: {
        prompt:
          "A college has 4,000 students, of whom 1,600 are women. The table gives each course's share of all students and of the women.\n\n| Course | Share of all students | Share of the women |\n|---|---|---|\n| B.A. | 35% | 40% |\n| B.Sc. | 25% | 30% |\n| B.Com. | 40% | 30% |\n\n(a) How many men study B.Com.? (b) The number of women in B.Sc. is what percentage less than the number of men in B.Com.?",
        steps: [
          "B.Com. students \\(= 40\\%\\) of 4000 \\(= 1600\\). Women in B.Com. \\(= 30\\%\\) of 1600 \\(= 480\\). Men in B.Com. \\(= 1600 - 480 = 1120\\).",
          "Women in B.Sc. \\(= 30\\%\\) of 1600 \\(= 480\\).",
          "The base is the value after \"than\", the 1120 men: \\(\\frac{1120 - 480}{1120} \\times 100 = \\frac{640}{1120} \\times 100 \\approx 57.14\\%\\).",
        ],
        answer: "(a) 1,120 men (b) about 57.14% less",
      },
      selfCheckExample: {
        prompt:
          "In a town, 18% of the people are over 60, and that is 27,000 people. The group aged 0 to 14 makes up 22% of the town. How many people are aged 0 to 14?",
        steps: [
          "Whole \\(= 27000 \\div 0.18 = 150000\\).",
          "Aged 0 to 14 \\(= 22\\%\\) of 150000 \\(= 33000\\).",
          "Quicker: \\(27000 \\times \\frac{22}{18} = 33000\\), since both groups are shares of the same whole.",
        ],
        answer: "33,000 people",
      },
      practiceSet: [
        { prompt: "A store makes a profit of ₹12 lakh on an investment of ₹48 lakh. What is its profit percent?", answer: "25%" },
        { prompt: "A is 450 and B is 360. A is what percent more than B?", answer: "25%" },
        { prompt: "A is 450 and B is 360. B is what percent less than A?", answer: "20%" },
        { prompt: "Rent takes 15% of an income of ₹64,000. How much is the rent?", answer: "₹9,600" },
      ],
      pyqExampleId: "c95c31e9-bb0b-4c71-bcaf-d2ce49bac87e",
      traps: [
        {
          title: "More than and less than use different bases",
          body:
            "500 is 25% more than 400, but 400 is 20% less than 500. The options carry both figures, so name the value after \"than\" before you divide.",
        },
        {
          title: "Profit percent is on the investment",
          body:
            "A profit of 30% on ₹50 lakh invested means a profit of ₹15 lakh and an income of ₹65 lakh. Dividing the profit by the income, or reporting the investment as the income, gives a wrong option.",
        },
        {
          title: "Girls come from the girls' total",
          body:
            "When a column is headed \"girls enrolled, out of 3,500\", its percentages are of the 3,500 girls, not of all the students. Using the wrong total spoils every boy count that follows.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugndita-change",
      name: "Percentage change, growth and successive changes",
      intuition:
        "Growth is a change measured against the starting value. When a table gives each year's rise over the year before, the rises multiply; they never simply add.",
      definition:
        "- **Percentage change** \\(= \\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100\\). A fall gives a negative change, and \"the largest change\" means the largest in size, rise or fall.\n" +
        "- **Successive changes:** a rise of a% followed by b% multiplies the value by \\(\\left(1 + \\frac{a}{100}\\right)\\left(1 + \\frac{b}{100}\\right)\\). Ten per cent and then twenty per cent is a 32% rise, not 30%.\n" +
        "- **A ratio after growth:** if income is k times expenditure and they then grow by a% and b%, the new ratio is \\(k \\times \\frac{1 + a/100}{1 + b/100}\\).\n" +
        "- **Going back a year:** if this year's value V is r% more than last year's, last year's value is \\(V \\div \\left(1 + \\frac{r}{100}\\right)\\).\n" +
        "- **Repeating a growth rate:** multiply this year's value by \\(\\frac{\\text{this year}}{\\text{last year}}\\).\n" +
        "- **Average annual rate:** these papers take the total percentage change divided by the number of years between the two figures; 2018 to 2023 is 5 years.\n" +
        "- **Share after growth:** a company's new market share is its new sales divided by the new total.",
      formula: {
        label: "Percentage change and successive changes",
        latex: "\\%\\ \\text{change} = \\frac{\\text{new} - \\text{old}}{\\text{old}} \\times 100 \\qquad V_2 = V_0 \\left(1 + \\frac{a}{100}\\right)\\left(1 + \\frac{b}{100}\\right)",
        symbols: [
          { symbol: "V_0", meaning: "the starting value" },
          { symbol: "a, b", meaning: "the percentage rises in the two years" },
          { symbol: "V_2", meaning: "the value after both rises" },
        ],
      },
      authoredExample: {
        prompt:
          "A city's population was 2,00,000 in 2021. It rose by 10% in 2022 and by 5% in 2023. (a) What was the population in 2023? (b) What was the overall percentage rise from 2021 to 2023? (c) If 2024 repeats the growth rate of 2023, what will the population be in 2024?",
        steps: [
          "2022: \\(200000 \\times 1.10 = 220000\\). 2023: \\(220000 \\times 1.05 = 231000\\).",
          "Overall rise \\(= \\frac{231000 - 200000}{200000} \\times 100 = 15.5\\%\\), not \\(10 + 5 = 15\\%\\).",
          "2024: \\(231000 \\times 1.05 = 242550\\).",
        ],
        answer: "(a) 2,31,000 (b) 15.5% (c) 2,42,550",
      },
      selfCheckExample: {
        prompt: "A firm's expenditure this year is ₹6,90,000, which is 15% more than last year. What was last year's expenditure?",
        steps: [
          "This year \\(=\\) last year \\(\\times 1.15\\).",
          "Last year \\(= 690000 \\div 1.15 = 600000\\).",
        ],
        answer: "₹6,00,000",
      },
      practiceSet: [
        { prompt: "Sales rise from 640 to 800. What is the percentage rise?", answer: "25%" },
        { prompt: "A value rises by 20% and then falls by 20%. What is the net change?", answer: "A fall of 4%", method: "\\(1.2 \\times 0.8 = 0.96\\)." },
        { prompt: "Income is three times expenditure. Income then rises by 10% and expenditure by 20%. What is the new ratio of income to expenditure?", answer: "11 : 4", method: "\\(3 \\times \\frac{1.1}{1.2} = 2.75\\)." },
        { prompt: "Sales were ₹4,000 crore in 2019 and ₹5,200 crore in 2023. What is the average annual rate of increase, taking the total rise over the number of years?", answer: "7.5%", method: "A 30% rise over 4 years." },
      ],
      pyqExampleId: "245a3500-924f-4951-9bdd-7dca54a65f0f",
      traps: [
        {
          title: "Successive rises do not add",
          body:
            "A 10% rise followed by a 12% rise is a 23.2% rise, because \\(1.10 \\times 1.12 = 1.232\\). Adding them to 22% gives an option that is close but wrong.",
        },
        {
          title: "Going back a year is a division",
          body:
            "If this year is 25% above last year, last year is this year \\(\\div 1.25\\), which is 20% below this year. Taking 25% off this year's figure gives too small a value.",
        },
        {
          title: "The total rise is not the yearly rate",
          body:
            "When the question asks for an average annual rate, the total percentage change over the whole period is one of the options. Divide it by the number of years.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugndita-ratio",
      name: "Splitting a total in a ratio",
      intuition:
        "A ratio such as 5 : 3 cuts a total into 8 equal parts. Find the size of one part and every group follows; go the other way and one group's count gives the total.",
      definition:
        "- **Splitting a total T in a : b:** one part \\(= \\frac{T}{a + b}\\), and the groups are a parts and b parts. In 7 : 5 the second group's share is \\(\\frac{5}{12}\\), not \\(\\frac{5}{7}\\).\n" +
        "- **The gap between two groups** is \\(T \\times \\frac{a - b}{a + b}\\), found without working out either group.\n" +
        "- **From one group back to the total:** if the group of a parts has N members, one part is \\(N \\div a\\) and the total is \\((a + b)\\) parts. Chain two ratios this way: males in one stream give that stream's total, and the stream's share of the streams' ratio gives the others.\n" +
        "- **A percentage from a ratio alone:** with M : F = a : b, males are \\(\\frac{a - b}{b} \\times 100\\)% more than females, whatever the total.\n" +
        "- **Simplifying a ratio of totals:** divide both by their highest common factor; 1,350 : 1,200 is 9 : 8.\n" +
        "- **Reaching a new ratio:** if one quantity stays fixed, work out the other's new value from it, then compare with its old value.",
      formula: {
        label: "Splitting a total in a ratio",
        latex: "\\text{first} = T \\times \\frac{a}{a + b} \\qquad \\text{second} = T \\times \\frac{b}{a + b} \\qquad \\text{gap} = T \\times \\frac{a - b}{a + b}",
        symbols: [
          { symbol: "T", meaning: "the total being split" },
          { symbol: "a, b", meaning: "the terms of the ratio a : b" },
        ],
      },
      authoredExample: {
        prompt:
          "The table gives the students of three schools and the ratio of boys to girls in each.\n\n| School | Students | Boys : Girls |\n|---|---|---|\n| X | 1,260 | 4 : 3 |\n| Y | 1,500 | 7 : 8 |\n| Z | 990 | 5 : 6 |\n\n(a) How many girls are there in the three schools together? (b) By how many do the boys exceed the girls in school X?",
        steps: [
          "X: \\(1260 \\times \\frac{3}{7} = 540\\) girls. Y: \\(1500 \\times \\frac{8}{15} = 800\\). Z: \\(990 \\times \\frac{6}{11} = 540\\).",
          "Girls in all \\(= 540 + 800 + 540 = 1880\\).",
          "Gap in X \\(= 1260 \\times \\frac{4 - 3}{7} = 180\\) (720 boys against 540 girls).",
        ],
        answer: "(a) 1,880 girls (b) 180",
      },
      selfCheckExample: {
        prompt:
          "In a district, Arts, Science and Commerce graduates are in the ratio 3 : 4 : 5. Science has men and women in the ratio 9 : 7, and 1,260 of its graduates are women. How many Commerce graduates are there?",
        steps: [
          "Women are 7 parts of the Science ratio: one part \\(= 1260 \\div 7 = 180\\), so Science \\(= 16 \\times 180 = 2880\\).",
          "Science is 4 parts of 3 : 4 : 5: one part \\(= 2880 \\div 4 = 720\\).",
          "Commerce \\(= 5 \\times 720 = 3600\\).",
        ],
        answer: "3,600",
      },
      practiceSet: [
        { prompt: "Split 2,000 in the ratio 3 : 5.", answer: "750 and 1,250" },
        { prompt: "Men and women are in the ratio 11 : 9 in a group of 1,800. How many more men are there than women?", answer: "180", method: "\\(1800 \\times \\frac{2}{20}\\)." },
        { prompt: "Men and women are in the ratio 9 : 5. Men are what percent more than women?", answer: "80%", method: "\\(\\frac{4}{5} \\times 100\\)." },
        { prompt: "Simplify the ratio 2,450 : 1,750.", answer: "7 : 5" },
      ],
      pyqExampleId: "27b73e0b-450b-45f6-b223-9e53a4e5fba5",
      traps: [
        {
          title: "Divide by the sum of the terms",
          body:
            "A total split 7 : 5 has 12 parts. Taking the female share as \\(\\frac{5}{7}\\) instead of \\(\\frac{5}{12}\\) inflates the count, and that inflated figure is often an option.",
        },
        {
          title: "Know which group the given number belongs to",
          body:
            "If the question gives the number of males, divide it by the male term to get one part; dividing it by the sum of the terms treats a group as if it were the whole.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugndita-stats",
      name: "Coefficient of variation, R² and percentile order",
      intuition:
        "A standard deviation alone cannot compare spread between data sets with different means. Divide it by the mean and the comparison becomes fair.",
      definition:
        "- **Coefficient of variation:** \\(\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100\\). A smaller CV means the data are more consistent.\n" +
        "- **Ordering by CV:** work out \\(\\sigma \\div \\bar{x}\\) for each set to three decimal places; multiplying by 100 does not change the order.\n" +
        "- **R² of a regression model:** \\(R^2 = 1 - \\frac{\\text{RSS}}{\\text{TSS}}\\), the share of the total variation that the model explains. It lies between 0 and 1.\n" +
        "- **Percentile order:** the kth quartile is the \\(25k\\)th percentile, the kth decile the \\(10k\\)th, and the median the 50th.",
      formula: {
        label: "Coefficient of variation and R²",
        latex: "\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100 \\qquad R^2 = 1 - \\frac{\\text{RSS}}{\\text{TSS}}",
        symbols: [
          { symbol: "\\sigma", meaning: "the standard deviation" },
          { symbol: "\\bar{x}", meaning: "the mean" },
          { symbol: "RSS", meaning: "the residual sum of squares, the variation the model leaves unexplained" },
          { symbol: "TSS", meaning: "the total sum of squares" },
        ],
      },
      authoredExample: {
        prompt:
          "Arrange these data sets in increasing order of their coefficient of variation. P: mean 16, SD 4. Q: mean 45, SD 9. R: mean 24, SD 5.4. S: mean 50, SD 11.",
        steps: [
          "P: \\(4 \\div 16 = 0.250\\). Q: \\(9 \\div 45 = 0.200\\).",
          "R: \\(5.4 \\div 24 = 0.225\\). S: \\(11 \\div 50 = 0.220\\).",
          "Increasing: 0.200, 0.220, 0.225, 0.250, that is Q, S, R, P.",
        ],
        answer: "Q, S, R, P",
      },
      selfCheckExample: {
        prompt: "A regression model has a total sum of squares of 40 and a residual sum of squares of 6. Find its R².",
        steps: [
          "\\(\\frac{\\text{RSS}}{\\text{TSS}} = \\frac{6}{40} = 0.15\\).",
          "\\(R^2 = 1 - 0.15 = 0.85\\).",
        ],
        answer: "0.85",
      },
      practiceSet: [
        { prompt: "A data set has mean 60 and standard deviation 9. Find its coefficient of variation.", answer: "15%" },
        { prompt: "Which data set is more consistent, one with a CV of 12% or one with a CV of 18%?", answer: "The one with a CV of 12%" },
        { prompt: "A model has TSS = 60 and RSS = 15. Find R².", answer: "0.75" },
        { prompt: "Write the fourth decile and the third quartile as percentiles.", answer: "The 40th and the 75th percentiles" },
      ],
      pyqExampleId: "63e42262-f2e6-41b1-9445-aed0e867c40c",
      traps: [
        {
          title: "Do not order by the standard deviation alone",
          body:
            "The set with the largest SD can have the smallest CV when its mean is large: SD 12 on a mean of 80 is 15%, below SD 5 on a mean of 25 at 20%.",
        },
        {
          title: "Increasing or decreasing",
          body:
            "The papers ask for both orders, and the reverse order always sits among the options. Read the stem's word before you pick.",
        },
        {
          title: "R² is one minus the ratio",
          body:
            "RSS divided by TSS is the share left unexplained. R² is 1 minus that share, so RSS = 9 with TSS = 30 gives 0.7, not 0.3.",
        },
      ],
    },
  ],
};
