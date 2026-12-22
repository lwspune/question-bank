import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_DI_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Quantitative and qualitative data",
  title: "Quantitative and qualitative data",
  oneLineDefinition:
    "What kind of data a variable gives (named categories, ranked categories or measured numbers) and the summary measures that suit each kind.",
  whyItMatters:
    "10 questions, all easy, from nine shifts. Six of them ask you to match the nominal, ordinal, interval and ratio scales with examples, or to pick out the variables of one scale. The rest ask which variables are continuous, which measures show spread, the order of quartiles, deciles and percentiles, and the variance of a binomial distribution.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugndity-scales",
      name: "The four scales of measurement",
      intuition:
        "Ask two things of a variable: do its values have an order, and does zero mean none of it? The two answers place it on one of four scales.",
      definition:
        "- **Nominal:** names categories with no order, such as gender, caste, religion, blood group, ethnicity or type of forest. Only counting and the mode make sense.\n" +
        "- **Ordinal:** categories with an order but unequal or unknown gaps, such as the rank of army personnel, anger or annoyance level, happiness level, or economic status (lower, middle, upper). The median and percentiles make sense.\n" +
        "- **Interval:** equal gaps but no true zero, such as temperature in Celsius or Fahrenheit, a calendar date or year of birth, and time of day. Differences make sense; ratios do not, so 40 °C is not twice as hot as 20 °C.\n" +
        "- **Ratio:** equal gaps and a true zero, where zero means none of the quantity, such as height, weight, crop yield, income, or temperature in Kelvin. Every comparison, ratios included, makes sense.\n" +
        "- **Qualitative (categorical) data** are nominal or ordinal; **quantitative data** are interval or ratio.",
      table: {
        columns: ["Scale", "Order", "Equal gaps", "True zero", "Examples the papers use"],
        rows: [
          {
            cells: ["Nominal", "No", "No", "No", "Gender, caste, religion, blood group, ethnicity"],
            pyqExampleId: "5a139883-719f-413f-880b-8e6f43e2da8e",
            noteAmber: "21 August 2024, Shift 2: gender and caste are nominal; annoyance level and economic status are ordinal.",
          },
          {
            cells: ["Ordinal", "Yes", "No", "No", "Rank of army personnel, anger level, happiness level"],
            pyqExampleId: "de316326-8502-404e-9b23-b3f20edbd530",
            noteAmber: "27 August 2024, Shift 2: rank and annoyance level are ordinal; temperature in Celsius is interval.",
          },
          {
            cells: ["Interval", "Yes", "Yes", "No", "Temperature in °C or °F, date of birth, time of day"],
            pyqExampleId: "fd799fbb-e84e-4044-b158-9b2056b147e1",
            noteAmber: "29 August 2024, Shift 1: time of day is interval, because midnight is a point on the clock, not an absence of time.",
          },
          {
            cells: ["Ratio", "Yes", "Yes", "Yes", "Height, weight, crop yield, temperature in Kelvin"],
            pyqExampleId: "bf7a644c-3532-461c-8b7d-56d9aa5d8699",
            noteAmber: "22 August 2024, Shift 2: crop yield is ratio, since a yield of zero means nothing was grown.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Place each variable on its scale: (i) the PIN code of a city, (ii) a runner's finishing position in a race, (iii) the year a student joined college, (iv) the distance a runner covers in metres.",
        steps: [
          "A PIN code only labels a place; its digits carry no order of size. Nominal.",
          "Finishing positions are ordered, but the gap between first and second need not equal the gap between second and third. Ordinal.",
          "Years have equal gaps, but year 0 does not mean no time. Interval.",
          "Distance has a true zero: 0 metres means no distance. Ratio.",
        ],
        answer: "(i) Nominal, (ii) ordinal, (iii) interval, (iv) ratio",
      },
      practiceSet: [
        { prompt: "On which scale is marital status measured?", answer: "Nominal" },
        { prompt: "Grades A, B, C and D in an examination are on which scale?", answer: "Ordinal" },
        { prompt: "Is temperature in Kelvin an interval or a ratio variable?", answer: "Ratio: 0 K is a true zero." },
        { prompt: "On which scale is a person's monthly income in rupees?", answer: "Ratio" },
      ],
      pyqExampleId: "034c331f-06f7-44ac-b53d-3814f0611280",
      traps: [
        {
          title: "Temperature sits on two scales",
          body:
            "Celsius and Fahrenheit are interval, because their zero is just a mark on the scale. Kelvin is ratio, because 0 K means no heat at all. The papers have set all three.",
        },
        {
          title: "Dates and years are interval, not ratio",
          body:
            "A year of birth or a calendar date has equal gaps, but its zero is a convention. Put it under interval, even though it is a number.",
        },
        {
          title: "Ordered categories are not nominal",
          body:
            "Economic status, annoyance level and army rank look like names, but they have a natural order, so they are ordinal. Nominal is only for categories with no order at all.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugndity-variables",
      name: "Discrete and continuous variables, and what each measure tells you",
      intuition:
        "A count moves in whole steps; a measurement can fall anywhere between two values. A summary measure either finds the centre of the data, tells how widely it spreads, or marks where one value stands.",
      definition:
        "- **Discrete variable:** separate, countable values, such as the number of tails in a hundred tosses, the number of children in a family, or marks in an objective test.\n" +
        "- **Continuous variable:** any value within a range, because it is measured, such as height, weight, time or temperature.\n" +
        "- **Central tendency** (the typical value): mean, median and mode.\n" +
        "- **Dispersion** (the spread): range, quartile deviation, mean deviation, standard deviation and variance. The coefficient of variation compares spread across data sets.\n" +
        "- **Position** (where one value stands): quartiles, deciles and percentiles. A quartile on its own is a position; the quartile deviation, \\(\\frac{Q_3 - Q_1}{2}\\), is the measure of spread built from quartiles.",
      table: {
        columns: ["Idea", "Examples", "What it tells you"],
        rows: [
          { cells: ["Central tendency", "Mean, median, mode", "The typical or middle value"] },
          {
            cells: ["Dispersion", "Range, quartile deviation, mean deviation, standard deviation, variance", "How widely the values spread"],
            pyqExampleId: "63f4c8e1-681c-4101-901d-1304c5827abe",
            noteAmber: "3 September 2024, Shift 2: mean deviation, standard deviation and range are measures of spread; the median and a quartile are not.",
          },
          { cells: ["Position", "Quartiles, deciles, percentiles", "Where one value stands in the ordered data"] },
          { cells: ["Discrete variable", "Number of tails, number of children, objective test marks", "Takes separate, countable values"] },
          { cells: ["Continuous variable", "Height, weight, time, temperature", "Can take any value in a range"] },
        ],
      },
      selfCheckExample: {
        prompt: "From this list, pick the measures of dispersion: mode, variance, third quartile, range, arithmetic mean.",
        steps: [
          "Mode and arithmetic mean find the centre, so they are measures of central tendency.",
          "The third quartile marks a position (the 75th percentile), not a spread.",
          "Variance and range both describe how far the values spread.",
        ],
        answer: "Variance and range",
      },
      practiceSet: [
        { prompt: "Is the number of students absent from a class on a day discrete or continuous?", answer: "Discrete" },
        { prompt: "Is the time a runner takes to finish a race discrete or continuous?", answer: "Continuous" },
        { prompt: "Is the median a measure of dispersion?", answer: "No. It is a measure of central tendency." },
        { prompt: "Which measure of spread uses only the largest and the smallest values?", answer: "The range" },
      ],
      pyqExampleId: "fb904bdf-e3df-4835-92cb-2c1e0297fcea",
      traps: [
        {
          title: "A quartile is not a spread",
          body:
            "The first or third quartile marks a place in the data. Only the quartile deviation (or the interquartile range) built from them measures spread, so a lone quartile is a wrong answer in a list of dispersion measures.",
        },
        {
          title: "Counts are discrete even when they are large",
          body:
            "The number of tails in a hundred tosses, or marks in an objective test, still moves in whole steps. Continuous is for what is measured, such as weight or height.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugndity-positions",
      name: "Quartiles, deciles and percentiles on one scale",
      intuition:
        "All three cut the ordered data into equal parts: quartiles into 4, deciles into 10, percentiles into 100. Write each one as a percentile and any list can be ordered at a glance.",
      definition:
        "- The **kth quartile** leaves \\(25k\\)% of the values below it: \\(Q_1 = P_{25}\\), \\(Q_3 = P_{75}\\).\n" +
        "- The **kth decile** leaves \\(10k\\)% below it: \\(D_3 = P_{30}\\), \\(D_7 = P_{70}\\).\n" +
        "- The **median** is the middle value: \\(Q_2 = D_5 = P_{50}\\).\n" +
        "- To order a mixed list, turn every item into a percentile, then sort the numbers.",
      formula: {
        label: "Quartiles and deciles as percentiles",
        latex: "Q_k = P_{25k} \\qquad D_k = P_{10k} \\qquad \\text{Median} = Q_2 = D_5 = P_{50}",
        symbols: [
          { symbol: "Q_k", meaning: "the kth quartile" },
          { symbol: "D_k", meaning: "the kth decile" },
          { symbol: "P_n", meaning: "the nth percentile" },
        ],
      },
      authoredExample: {
        prompt:
          "Arrange in increasing order: (A) eighth decile, (B) first quartile, (C) 45th percentile, (D) median, (E) third quartile.",
        steps: [
          "Eighth decile \\(= P_{80}\\); first quartile \\(= P_{25}\\); 45th percentile \\(= P_{45}\\); median \\(= P_{50}\\); third quartile \\(= P_{75}\\).",
          "Sort the percentiles: 25, 45, 50, 75, 80.",
          "Read back the letters: B, C, D, E, A.",
        ],
        answer: "B, C, D, E, A",
      },
      selfCheckExample: {
        prompt: "Which is higher in a data set, the fourth decile or the first quartile, and by how many percentile points?",
        steps: [
          "Fourth decile \\(= P_{40}\\); first quartile \\(= P_{25}\\).",
          "\\(40 - 25 = 15\\).",
        ],
        answer: "The fourth decile, by 15 percentile points",
      },
      practiceSet: [
        { prompt: "Write the ninth decile as a percentile.", answer: "The 90th percentile" },
        { prompt: "Which quartile is the 75th percentile?", answer: "The third quartile" },
        { prompt: "The fifth decile is the same as which familiar measure?", answer: "The median" },
        { prompt: "Order from the smallest: seventh decile, 65th percentile, third quartile.", answer: "65th percentile, seventh decile, third quartile", method: "65, 70, 75." },
      ],
      pyqExampleId: "043b2168-473c-4475-882f-b50c690cefd2",
      traps: [
        {
          title: "Deciles are tenths, not quarters",
          body:
            "The third decile is the 30th percentile, which sits just above the first quartile (25th). Reading \"third\" as if it were the third quartile pushes it to the top of the list by mistake.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugndity-binomial",
      name: "Mean and variance of a binomial distribution",
      intuition:
        "A binomial variable counts successes in n independent trials, each with the same chance p of success. Its spread is largest when p is one half and shrinks as p moves towards 0 or 1.",
      definition:
        "- **Conditions:** a fixed number of trials n, two outcomes on each trial, the same probability p of success every time, and trials independent of each other.\n" +
        "- **Mean** \\(= np\\); **variance** \\(= npq\\), where \\(q = 1 - p\\); **standard deviation** \\(= \\sqrt{npq}\\).\n" +
        "- The variance is always smaller than the mean, because q is less than 1.\n" +
        "- p and q enter as a product, so p = 0.4 and p = 0.6 give the same variance for the same n.",
      formula: {
        label: "Binomial mean and variance",
        latex: "\\text{Mean} = np \\qquad \\text{Variance} = npq, \\quad q = 1 - p \\qquad \\text{SD} = \\sqrt{npq}",
        symbols: [
          { symbol: "n", meaning: "the number of trials" },
          { symbol: "p", meaning: "the probability of success on one trial" },
          { symbol: "q", meaning: "the probability of failure, 1 minus p" },
        ],
      },
      authoredExample: {
        prompt: "A trial has a success probability of 0.25 and is repeated 12 times. Find the mean, variance and standard deviation of the number of successes.",
        steps: [
          "\\(n = 12\\), \\(p = 0.25\\), so \\(q = 0.75\\).",
          "Mean \\(= np = 12 \\times 0.25 = 3\\).",
          "Variance \\(= npq = 3 \\times 0.75 = 2.25\\).",
          "Standard deviation \\(= \\sqrt{2.25} = 1.5\\).",
        ],
        answer: "Mean 3, variance 2.25, standard deviation 1.5",
      },
      selfCheckExample: {
        prompt: "For a binomial distribution with n = 20 and p = 0.1, find the mean and the variance.",
        steps: [
          "Mean \\(= 20 \\times 0.1 = 2\\).",
          "\\(q = 0.9\\), so variance \\(= 2 \\times 0.9 = 1.8\\).",
        ],
        answer: "Mean 2, variance 1.8",
      },
      practiceSet: [
        { prompt: "Find the variance when n = 9 and \\(p = \\frac{1}{3}\\).", answer: "2", method: "\\(9 \\times \\frac{1}{3} \\times \\frac{2}{3} = 2\\)." },
        { prompt: "Find the variance when n = 4 and p = 0.5.", answer: "1" },
        { prompt: "A binomial distribution has mean 6 and variance 4.2. Find q.", answer: "0.7", method: "\\(q = \\frac{npq}{np} = \\frac{4.2}{6}\\)." },
        { prompt: "Find the standard deviation when n = 10 and p = 0.2.", answer: "About 1.26", method: "Variance \\(= 10 \\times 0.2 \\times 0.8 = 1.6\\), and \\(\\sqrt{1.6} \\approx 1.26\\)." },
      ],
      pyqExampleId: "25910d84-bcf6-4839-aaf9-e7d215b97285",
      traps: [
        {
          title: "np is the mean, not the variance",
          body:
            "The variance needs the extra factor q: npq. Stopping at np gives the mean, and taking the square root gives the standard deviation; options are built from both slips.",
        },
        {
          title: "A variance larger than the mean is impossible",
          body:
            "Since q is less than 1, npq is always below np. If a working gives a variance above the mean, a step has gone wrong.",
        },
      ],
    },
  ],
};
