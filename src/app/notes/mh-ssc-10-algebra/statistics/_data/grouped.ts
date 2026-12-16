import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_ST_GROUPED_NOTE: SubtopicNote = {
  subtopicName: "Mean, Median and Mode of Grouped Data",
  title: "Mean, Median and Mode of Grouped Data",
  oneLineDefinition:
    "In grouped data every class is represented by its class mark; the mean comes by the direct, assumed mean or step deviation method, and the median and mode by the book's formulas on the median class and the modal class.",
  whyItMatters:
    "65 questions, twenty-nine of them from board papers. A mean of grouped data came in every board year except 2019, by the direct or the assumed mean method, and short items asked for a class mark (2016, 2017, 2025) or the mean from given totals (2017, 2025, 2026). The median came in 2017, 2019, 2023, 2024, 2025 and 2026, and the mode in 2019, 2020, 2024 and 2026, once as a complete-the-activity item (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssast-direct",
      name: "Class mark and the direct method",
      intuition:
        "A grouped table does not tell us each score, only how many scores fall in each class. So every score of a class is taken to be its class mark, the middle of the class. The mean found this way is approximate, a number near the true mean.",
      definition:
        "- **Class mark** \\(x_i = \\dfrac{\\text{lower class limit} + \\text{upper class limit}}{2}\\). The class mark of 15-19 is 17.\n" +
        "- Making the classes continuous does **not** change a class mark: 6-10 and 5.5-10.5 both have class mark 8.\n" +
        "- **Direct method:** write the columns class, class mark \\(x_i\\), frequency \\(f_i\\) and \\(x_i f_i\\). Total the frequency column, \\(\\sum f_i = N\\), and the last column, \\(\\sum x_i f_i\\).\n" +
        "- Then \\(\\overline{X} = \\dfrac{\\sum x_i f_i}{\\sum f_i}\\).\n" +
        "- In a short item the two totals may be given: divide one by the other.",
      formula: {
        label: "Direct method",
        latex: "\\overline{X} = \\frac{\\sum x_i f_i}{\\sum f_i}, \\qquad x_i = \\frac{\\text{lower limit} + \\text{upper limit}}{2}",
        symbols: [
          { symbol: "\\(x_i\\)", meaning: "class mark of the i th class" },
          { symbol: "\\(f_i\\)", meaning: "frequency of the i th class" },
          { symbol: "\\(N = \\sum f_i\\)", meaning: "total frequency" },
        ],
      },
      authoredExample: {
        prompt: "Find the mean by the direct method: classes 10-20, 20-30, 30-40, 40-50 with frequencies 4, 8, 6, 2.",
        steps: [
          "Class marks \\(x_i\\): 15, 25, 35, 45.",
          "\\(x_i f_i\\): \\(15 \\times 4 = 60\\), \\(25 \\times 8 = 200\\), \\(35 \\times 6 = 210\\), \\(45 \\times 2 = 90\\).",
          "\\(\\sum f_i = 20\\) and \\(\\sum x_i f_i = 560\\).",
          "\\(\\overline{X} = \\dfrac{\\sum x_i f_i}{\\sum f_i} = \\dfrac{560}{20} = 28\\)",
        ],
        answer: "\\(\\overline{X} = 28\\)",
      },
      selfCheckExample: {
        prompt: "Find the mean by the direct method: classes 0-4, 4-8, 8-12 with frequencies 3, 5, 2.",
        steps: [
          "Class marks: 2, 6, 10. \\(x_i f_i\\): 6, 30, 20.",
          "\\(\\sum f_i = 10\\), \\(\\sum x_i f_i = 56\\), so \\(\\overline{X} = \\dfrac{56}{10}\\).",
        ],
        answer: "\\(\\overline{X} = 5.6\\)",
      },
      practiceSet: [
        { prompt: "Find the class mark of the class 45-49.", answer: "\\(\\dfrac{45 + 49}{2} = 47\\)" },
        { prompt: "If \\(\\sum x_i f_i = 1440\\) and \\(\\sum f_i = 40\\), find \\(\\overline{X}\\).", answer: "\\(\\dfrac{1440}{40} = 36\\)" },
        { prompt: "Find the mean: classes 0-10, 10-20, 20-30 with frequencies 5, 10, 5.", answer: "\\(\\dfrac{25 + 150 + 125}{20} = 15\\)" },
        { prompt: "Find the class mark of the class 9.5-14.5.", answer: "\\(\\dfrac{9.5 + 14.5}{2} = 12\\)" },
      ],
      pyqExampleId: "acc820ac-a4b1-4a3d-a826-2e0064fe3d4d",
      traps: [
        {
          title: "Multiplying by a class limit",
          body: "Each frequency is multiplied by the class mark, the middle of the class. Using the lower limit (10 for 10-20 instead of 15) makes the mean too small.",
        },
        {
          title: "Dividing by the number of classes",
          body: "Divide \\(\\sum x_i f_i\\) by the total frequency \\(\\sum f_i\\), not by the number of classes. Five classes holding 50 scores means dividing by 50.",
        },
        {
          title: "Changing the class mark when classes are made continuous",
          body: "The class mark of 25-29 is 27, and the class mark of 24.5-29.5 is also 27. There is no need to make classes continuous just to find the mean.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssast-assumed",
      name: "Assumed mean method",
      intuition:
        "When the products \\(x_i f_i\\) are large, guess a mean A near the middle of the table. Find how far each class mark is from A, take the mean of these deviations, and correct A by it. Whichever convenient number is taken as A, the mean comes out the same.",
      definition:
        "- Choose the **assumed mean** \\(A\\). Generally the class mark of the class with the **maximum frequency** is chosen.\n" +
        "- **Deviation** \\(d_i = x_i - A\\). Class marks below \\(A\\) give negative deviations.\n" +
        "- Columns: class, \\(x_i\\), \\(d_i = x_i - A\\), \\(f_i\\), \\(f_i d_i\\).\n" +
        "- Mean of the deviations: \\(\\overline{d} = \\dfrac{\\sum f_i d_i}{\\sum f_i}\\).\n" +
        "- \\(\\overline{X} = A + \\overline{d}\\): mean = assumed mean + mean of the deviations.",
      formula: {
        label: "Assumed mean method",
        latex: "\\overline{X} = A + \\overline{d}, \\qquad \\overline{d} = \\frac{\\sum f_i d_i}{\\sum f_i}, \\qquad d_i = x_i - A",
        symbols: [
          { symbol: "\\(A\\)", meaning: "assumed mean" },
          { symbol: "\\(d_i\\)", meaning: "deviation of the class mark from A" },
          { symbol: "\\(\\overline{d}\\)", meaning: "mean of the deviations" },
        ],
      },
      authoredExample: {
        prompt: "Find the mean by the assumed mean method: classes 250-300, 300-350, 350-400, 400-450 with frequencies 8, 12, 15, 5.",
        steps: [
          "Class marks: 275, 325, 375, 425. The maximum frequency 15 is in 350-400, so take \\(A = 375\\).",
          "\\(d_i = x_i - 375\\): \\(-100, -50, 0, 50\\).",
          "\\(f_i d_i\\): \\(-800, -600, 0, 250\\), so \\(\\sum f_i d_i = -1150\\) and \\(\\sum f_i = 40\\).",
          "\\(\\overline{d} = \\dfrac{-1150}{40} = -28.75\\)",
          "\\(\\overline{X} = A + \\overline{d} = 375 - 28.75 = 346.25\\)",
        ],
        answer: "\\(\\overline{X} = 346.25\\)",
      },
      selfCheckExample: {
        prompt: "For a frequency distribution, \\(A = 450\\), \\(\\sum f_i d_i = -600\\) and \\(\\sum f_i = 60\\). Find the mean.",
        steps: [
          "\\(\\overline{d} = \\dfrac{-600}{60} = -10\\)",
          "\\(\\overline{X} = 450 + (-10)\\)",
        ],
        answer: "\\(\\overline{X} = 440\\)",
      },
      practiceSet: [
        { prompt: "If \\(A = 25\\), \\(\\sum f_i d_i = 150\\) and \\(\\sum f_i = 50\\), find \\(\\overline{X}\\).", answer: "\\(25 + \\dfrac{150}{50} = 28\\)" },
        { prompt: "Find the mean by the assumed mean method: classes 20-25, 25-30, 30-35, 35-40 with frequencies 4, 6, 7, 3.", answer: "\\(A = 32.5\\): \\(\\sum f_i d_i = -55\\), \\(\\overline{d} = -2.75\\), \\(\\overline{X} = 29.75\\)" },
        { prompt: "Taking \\(A = 50\\), what is \\(d_i\\) for the class 60-80?", answer: "Class mark 70, so \\(d_i = 70 - 50 = 20\\)" },
      ],
      pyqExampleId: "f0abc0df-428f-4c39-a1d3-199445162187",
      traps: [
        {
          title: "Losing the minus signs",
          body: "\\(d_i = x_i - A\\), so every class mark below A gives a negative deviation. When \\(\\sum f_i d_i\\) is negative, the mean is less than A.",
        },
        {
          title: "Stopping at the mean of the deviations",
          body: "\\(\\overline{d}\\) is only the correction. The answer is \\(A + \\overline{d}\\): with \\(A = 1200\\) and \\(\\overline{d} = 7\\) the mean is 1207, not 7 (board 2017).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssast-step",
      name: "Step deviation method",
      intuition:
        "When all the deviations share a common factor, divide them by it. The new numbers are small, like −2, −1, 0, 1, 2, so the products are easy, and the factor is multiplied back at the end.",
      definition:
        "- Find \\(d_i = x_i - A\\) as in the assumed mean method.\n" +
        "- \\(g\\) is the **G.C.D. of all the \\(d_i\\)**. With equal classes it is usually the class width.\n" +
        "- \\(u_i = \\dfrac{d_i}{g} = \\dfrac{x_i - A}{g}\\). Columns: class, \\(x_i\\), \\(d_i\\), \\(u_i\\), \\(f_i\\), \\(f_i u_i\\).\n" +
        "- \\(\\overline{u} = \\dfrac{\\sum f_i u_i}{\\sum f_i}\\) and \\(\\overline{X} = A + \\overline{u}\\,g\\).\n" +
        "- The direct, assumed mean and step deviation methods all give the same mean.\n" +
        "- If two consecutive classes hold very few scores, the book clubs them into one class first (0-500 and 500-1000 became 0-1000).",
      formula: {
        label: "Step deviation method",
        latex: "\\overline{X} = A + \\overline{u}\\,g, \\qquad u_i = \\frac{x_i - A}{g}, \\qquad \\overline{u} = \\frac{\\sum f_i u_i}{\\sum f_i}",
        symbols: [
          { symbol: "\\(g\\)", meaning: "G.C.D. of all the deviations" },
          { symbol: "\\(u_i\\)", meaning: "deviation divided by g" },
          { symbol: "\\(\\overline{u}\\)", meaning: "mean of the u values" },
        ],
      },
      authoredExample: {
        prompt: "Find the mean by the step deviation method: classes 0-20, 20-40, 40-60, 60-80, 80-100 with frequencies 5, 8, 12, 10, 5.",
        steps: [
          "Class marks: 10, 30, 50, 70, 90. Take \\(A = 50\\); the deviations \\(-40, -20, 0, 20, 40\\) give \\(g = 20\\).",
          "\\(u_i\\): \\(-2, -1, 0, 1, 2\\). \\(f_i u_i\\): \\(-10, -8, 0, 10, 10\\).",
          "\\(\\sum f_i u_i = 2\\) and \\(\\sum f_i = 40\\), so \\(\\overline{u} = \\dfrac{2}{40} = 0.05\\).",
          "\\(\\overline{X} = A + \\overline{u}\\,g = 50 + 0.05 \\times 20 = 50 + 1 = 51\\)",
        ],
        answer: "\\(\\overline{X} = 51\\)",
      },
      selfCheckExample: {
        prompt: "If \\(A = 75\\), \\(g = 10\\), \\(\\sum f_i u_i = -12\\) and \\(\\sum f_i = 60\\), find the mean.",
        steps: [
          "\\(\\overline{u} = \\dfrac{-12}{60} = -0.2\\)",
          "\\(\\overline{X} = 75 + (-0.2)(10) = 75 - 2\\)",
        ],
        answer: "\\(\\overline{X} = 73\\)",
      },
      practiceSet: [
        { prompt: "Find \\(u_i\\) for the class mark 340 when \\(A = 300\\) and \\(g = 20\\).", answer: "\\(u_i = \\dfrac{340 - 300}{20} = 2\\)" },
        { prompt: "If \\(\\overline{u} = -0.3\\), \\(g = 50\\) and \\(A = 400\\), find \\(\\overline{X}\\).", answer: "\\(400 + (-0.3)(50) = 385\\)" },
        { prompt: "The class marks are 12, 17, 22 and \\(A = 17\\). Find \\(g\\).", answer: "Deviations \\(-5, 0, 5\\), so \\(g = 5\\)" },
      ],
      pyqExampleId: "be8a214f-e5cf-46d9-a1c5-cd9e67202390",
      traps: [
        {
          title: "Forgetting to multiply by g",
          body: "The formula is \\(\\overline{X} = A + \\overline{u}\\,g\\). Adding \\(\\overline{u}\\) alone gives a mean almost equal to A, which is wrong.",
        },
        {
          title: "Dividing the class limit, not the deviation",
          body: "\\(u_i = \\dfrac{x_i - A}{g}\\) uses the class mark \\(x_i\\). Subtract A first, then divide by g.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssast-median",
      name: "Median of grouped data",
      intuition:
        "The median is the \\(\\dfrac{N}{2}\\)th score. A 'less than' cumulative frequency column shows which class holds that score. Inside that class the scores are taken as spread evenly, and that gives the formula.",
      definition:
        "- If the classes are **not continuous**, make them continuous: with a gap of 1, subtract 0.5 from each lower limit and add 0.5 to each upper limit (200-209 becomes 199.5-209.5).\n" +
        "- Write the **'less than' cumulative frequency** of each class: the total of all frequencies up to its upper limit.\n" +
        "- Find \\(\\dfrac{N}{2}\\). The class that contains the \\(\\dfrac{N}{2}\\)th score is the **median class**: the first class whose cumulative frequency reaches \\(\\dfrac{N}{2}\\).\n" +
        "- \\(L\\) = lower class limit of the median class, \\(f\\) = its frequency, \\(cf\\) = cumulative frequency of the class **preceding** the median class, \\(h\\) = class interval.\n" +
        "- A table of 'less than 10, less than 20, ...' is already cumulative: subtract the cumulative frequencies to get each class frequency. A first class written 'less than 20' means 0-20.",
      formula: {
        label: "Median of grouped data",
        latex: "\\text{Median} = L + \\left[\\frac{\\frac{N}{2} - cf}{f}\\right] \\times h",
        symbols: [
          { symbol: "\\(L\\)", meaning: "lower class limit of the median class" },
          { symbol: "\\(N\\)", meaning: "sum of frequencies" },
          { symbol: "\\(cf\\)", meaning: "cumulative frequency of the class preceding the median class" },
          { symbol: "\\(f\\)", meaning: "frequency of the median class" },
          { symbol: "\\(h\\)", meaning: "class interval of the median class" },
        ],
      },
      authoredExample: {
        prompt: "Find the median: classes 0-10, 10-20, 20-30, 30-40, 40-50 with frequencies 4, 10, 16, 6, 4.",
        steps: [
          "Cumulative frequencies (less than): 4, 14, 30, 36, 40. So \\(N = 40\\) and \\(\\dfrac{N}{2} = 20\\).",
          "The 20th score is past 14 and within 30, so the median class is 20-30.",
          "\\(L = 20\\), \\(cf = 14\\), \\(f = 16\\), \\(h = 10\\).",
          "Median \\(= 20 + \\left[\\dfrac{20 - 14}{16}\\right] \\times 10 = 20 + \\dfrac{60}{16} = 20 + 3.75 = 23.75\\)",
        ],
        answer: "Median = 23.75",
      },
      selfCheckExample: {
        prompt: "For a distribution, \\(N = 60\\). The median class is 40-50 with frequency 15, and the cumulative frequency of the class before it is 24. Find the median.",
        steps: [
          "\\(\\dfrac{N}{2} = 30\\), \\(L = 40\\), \\(cf = 24\\), \\(f = 15\\), \\(h = 10\\).",
          "Median \\(= 40 + \\dfrac{30 - 24}{15} \\times 10 = 40 + 4\\)",
        ],
        answer: "Median = 44",
      },
      practiceSet: [
        { prompt: "Make the classes 20-29, 30-39, 40-49 continuous.", answer: "19.5-29.5, 29.5-39.5, 39.5-49.5" },
        { prompt: "The classes 0-5, 5-10, 10-15, 15-20 have frequencies 3, 6, 7, 4. Which is the median class?", answer: "Cumulative frequencies 3, 9, 16, 20; \\(\\dfrac{N}{2} = 10\\), so 10-15" },
        { prompt: "A 'less than' table reads: less than 10: 4, less than 20: 11, less than 30: 20. Find the frequencies of 10-20 and 20-30.", answer: "\\(11 - 4 = 7\\) and \\(20 - 11 = 9\\)" },
        { prompt: "Find the median if \\(L = 60\\), \\(N = 80\\), \\(cf = 32\\), \\(f = 16\\) and \\(h = 10\\).", answer: "\\(60 + \\dfrac{40 - 32}{16} \\times 10 = 65\\)" },
      ],
      pyqExampleId: "7b3cced9-520a-4891-9a4f-3a850c4ab061",
      traps: [
        {
          title: "Using the cumulative frequency of the median class itself",
          body: "\\(cf\\) in the formula belongs to the class **before** the median class. The median class's own frequency is \\(f\\).",
        },
        {
          title: "Taking the class with the most scores as the median class",
          body: "That is the modal class. The median class is the one holding the \\(\\dfrac{N}{2}\\)th score, found from the cumulative frequencies.",
        },
        {
          title: "L from the printed, not the continuous, class",
          body: "When the classes have gaps, L is the lower limit of the continuous class: for the class 70-74 it is 69.5 (board 2019).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssast-mode",
      name: "Mode of grouped data",
      intuition:
        "The mode is the score that repeats most often, so it lies in the class with the highest frequency, the modal class. Inside that class it is pulled towards whichever neighbouring class has more scores.",
      definition:
        "- The **modal class** is the class with the **maximum frequency**.\n" +
        "- \\(L\\) = lower class limit of the modal class, \\(f_1\\) = its frequency, \\(f_0\\) = frequency of the class **preceding** it, \\(f_2\\) = frequency of the class **succeeding** it, \\(h\\) = class interval.\n" +
        "- Make the classes continuous first if they have gaps (1-3, 4-6 become 0.5-3.5, 3.5-6.5).\n" +
        "- The mode must lie inside the modal class: use this to check the answer.\n" +
        "- **Which measure?** The book says: the mean to compare the performance of divisions, the median to split students into two groups by marks, and the mode to find the chalk colour most in demand.\n" +
        "- The 2018 board paper asked for the mode from a given mean and median (\\(\\text{mean} - \\text{mode} = 3(\\text{mean} - \\text{median})\\)). The present book does not teach this relation, so give it little time.",
      formula: {
        label: "Mode of grouped data",
        latex: "\\text{Mode} = L + \\left[\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right] \\times h",
        symbols: [
          { symbol: "\\(L\\)", meaning: "lower class limit of the modal class" },
          { symbol: "\\(f_1\\)", meaning: "frequency of the modal class" },
          { symbol: "\\(f_0\\)", meaning: "frequency of the class preceding the modal class" },
          { symbol: "\\(f_2\\)", meaning: "frequency of the class succeeding the modal class" },
          { symbol: "\\(h\\)", meaning: "class interval of the modal class" },
        ],
      },
      authoredExample: {
        prompt: "Find the mode: classes 0-10, 10-20, 20-30, 30-40, 40-50 with frequencies 6, 10, 20, 14, 5.",
        steps: [
          "The maximum frequency 20 is in 20-30, so the modal class is 20-30.",
          "\\(L = 20\\), \\(f_1 = 20\\), \\(f_0 = 10\\), \\(f_2 = 14\\), \\(h = 10\\).",
          "Mode \\(= 20 + \\left[\\dfrac{20 - 10}{2(20) - 10 - 14}\\right] \\times 10 = 20 + \\dfrac{10}{16} \\times 10\\)",
          "\\(= 20 + 6.25 = 26.25\\)",
        ],
        answer: "Mode = 26.25",
      },
      selfCheckExample: {
        prompt: "If \\(L = 40\\), \\(f_1 = 25\\), \\(f_0 = 15\\), \\(f_2 = 10\\) and \\(h = 5\\), find the mode.",
        steps: [
          "Mode \\(= 40 + \\left[\\dfrac{25 - 15}{50 - 15 - 10}\\right] \\times 5 = 40 + \\dfrac{10}{25} \\times 5\\)",
        ],
        answer: "Mode = 42",
      },
      practiceSet: [
        { prompt: "The classes 0-5, 5-10, 10-15, 15-20 have frequencies 4, 9, 7, 3. Name the modal class, \\(f_0\\) and \\(f_2\\).", answer: "Modal class 5-10; \\(f_0 = 4\\), \\(f_2 = 7\\)" },
        { prompt: "Find the mode: classes 10-20, 20-30, 30-40, 40-50 with frequencies 5, 15, 25, 10.", answer: "Modal class 30-40: \\(30 + \\dfrac{10}{25} \\times 10 = 34\\)" },
        { prompt: "Make the classes 1-5, 6-10, 11-15 continuous and write \\(h\\).", answer: "0.5-5.5, 5.5-10.5, 10.5-15.5; \\(h = 5\\)" },
        { prompt: "A shop wants the shirt size that sells the most. Which measure should it find?", answer: "The mode" },
      ],
      pyqExampleId: "96c66b53-213d-4ddd-8c40-3f685d738b5f",
      traps: [
        {
          title: "Swapping f₀ and f₂",
          body: "\\(f_0\\) is the frequency of the class **before** the modal class and \\(f_2\\) of the class **after** it. Swapping them moves the mode to the wrong side.",
        },
        {
          title: "Writing f₁ instead of 2f₁ in the denominator",
          body: "The denominator is \\(2f_1 - f_0 - f_2\\). With \\(f_1 = 70\\), \\(f_0 = 58\\), \\(f_2 = 42\\) it is \\(140 - 100 = 40\\) (board 2020).",
        },
        {
          title: "A mode outside the modal class",
          body: "If the answer does not lie between the limits of the modal class, recheck L, the frequencies and h.",
        },
      ],
    },
  ],
};
