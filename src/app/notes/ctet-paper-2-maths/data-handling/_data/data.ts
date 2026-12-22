import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_DH_DATA_NOTE: SubtopicNote = {
  subtopicName: "Data Handling",
  title: "Data Handling",
  oneLineDefinition:
    "Data handling means summing up a set of numbers by its mean, median, mode and range, showing it as a pie chart, and measuring the chance of an event as a probability.",
  whyItMatters:
    "17 questions: two from August 2023, two from January 2024, two from July 2024, four from December 2024 (two on 14 Dec, two on 15 Dec) and seven from the 2026 papers (7 Feb, 8 Feb, 1 Mar). Most ask for two averages at once, such as the mean of the median and the mode, or the difference of the mean and the range. Pie charts come next (a sector's angle, or the marks or hours a sector stands for), then probability with numbered cards, slips and a deck of playing cards.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2mdhda-mean",
      name: "Mean and range",
      intuition:
        "The mean shares the total out equally, as if every value were the same. The range tells how spread out the values are: the gap between the biggest and the smallest.",
      definition:
        "- **Mean** (arithmetic mean, average) = sum of all observations ÷ number of observations. It can be a fraction or a decimal even when every value is a whole number.\n" +
        "- Count **every** observation, zeros too.\n" +
        "- **Range** = highest observation − lowest observation. Look for the extremes; they need not be the first and last numbers written.\n" +
        "- **Missing value:** sum = mean × number of observations. Add the known values and take them away from this sum.\n" +
        "- If the same number is added to every observation, the mean goes up by that number and the range does not change.",
      formula: {
        label: "Mean and range",
        latex: "\\bar{x} = \\frac{\\text{sum of observations}}{\\text{number of observations}},\\qquad \\text{range} = \\text{highest} - \\text{lowest}",
      },
      authoredExample: {
        prompt:
          "A batter's runs in eight innings were 45, 12, 30, 0, 27, 51, 18 and 33. Find the mean, the range and the difference between them.",
        steps: [
          "Sum = \\(45 + 12 + 30 + 0 + 27 + 51 + 18 + 33 = 216\\). There are 8 innings (the 0 counts).",
          "Mean = \\(216 \\div 8 = 27\\) runs.",
          "Range = \\(51 - 0 = 51\\) runs.",
          "Difference = \\(51 - 27 = 24\\).",
        ],
        answer: "Mean 27, range 51, difference 24",
      },
      selfCheckExample: {
        prompt:
          "The mean of five numbers is 20. Four of them are 17, 22, 18 and 25. Find the fifth number.",
        steps: [
          "Sum of all five = \\(20 \\times 5 = 100\\).",
          "Sum of the four = \\(17 + 22 + 18 + 25 = 82\\), so the fifth = \\(100 - 82 = 18\\).",
        ],
        answer: "18",
      },
      practiceSet: [
        { prompt: "Find the mean of 4, 7, 9, 12 and 13.", answer: "9" },
        { prompt: "Find the range of 56, 23, 81, 40 and 19.", answer: "62" },
        { prompt: "Find the mean of the goals 2, 0, 3, 1 and 1.", answer: "1.4", method: "\\(7 \\div 5\\)." },
        { prompt: "Six numbers have mean 14. If 5 is added to each number, what is the new mean?", answer: "19" },
      ],
      pyqExampleId: "25cf06b3-8a13-4bab-a618-190786b4dc2d",
      traps: [
        {
          title: "Range needs the extremes",
          body: "The range is the highest value minus the lowest, wherever they stand in the list. Last minus first is wrong unless the data are in order.",
        },
        {
          title: "Zeros are observations",
          body: "A match with 0 wickets still counts. Leaving it out makes the number of observations too small and the mean too big.",
        },
        {
          title: "Do not round a fraction mean",
          body: "A mean like \\(\\frac{19}{11}\\) is exact. Options often differ only in such a fraction, so keep it as it is until the last step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mdhda-median-mode",
      name: "Median and mode",
      intuition:
        "Line the values up from smallest to largest: the median stands in the middle of the line. The mode is the value you meet most often.",
      definition:
        "- **Always arrange the data in order first** (ascending or descending).\n" +
        "- **Median**, with \\(n\\) observations: if \\(n\\) is odd, the median is the \\(\\frac{n+1}{2}\\)th value. If \\(n\\) is even, it is the mean of the \\(\\frac{n}{2}\\)th and the \\(\\left(\\frac{n}{2} + 1\\right)\\)th values, so it may be a value not in the data.\n" +
        "- **Mode** = the observation that occurs most often. Give the value, not how many times it occurs. A set can have more than one mode.\n" +
        "- The median does not change when the largest value is made even larger; the mean does.\n" +
        "- **Unknown in ordered data:** if the middle values are written with a letter (\\(a\\), \\(a + 3\\)), set their median equal to the given median and solve for the letter.",
      formula: {
        label: "Median of an even number of observations",
        latex: "\\text{median} = \\frac{1}{2}\\left[\\left(\\tfrac{n}{2}\\right)^{\\text{th}} + \\left(\\tfrac{n}{2} + 1\\right)^{\\text{th}} \\text{ value}\\right]",
        symbols: [{ symbol: "n", meaning: "number of observations, arranged in order" }],
      },
      authoredExample: {
        prompt:
          "Find the median and the mode of 9, 4, 7, 12, 4, 10, 15, 4 and 8. Then say what happens to the median if 15 is replaced by 50.",
        steps: [
          "In order: 4, 4, 4, 7, 8, 9, 10, 12, 15. There are 9 values, an odd number.",
          "Median = the \\(\\frac{9+1}{2} = 5\\)th value = 8.",
          "4 occurs three times, more than any other value, so the mode is 4.",
          "With 50 in place of 15, the order is 4, 4, 4, 7, 8, 9, 10, 12, 50. The 5th value is still 8.",
        ],
        answer: "Median 8, mode 4; the median stays 8",
      },
      selfCheckExample: {
        prompt: "Find the median of 21, 14, 30, 18, 25 and 16.",
        steps: [
          "In order: 14, 16, 18, 21, 25, 30. There are 6 values, an even number.",
          "Median = mean of the 3rd and 4th values = \\((18 + 21) \\div 2 = 19.5\\).",
        ],
        answer: "19.5",
      },
      practiceSet: [
        { prompt: "Find the median of 3, 9, 5, 11 and 7.", answer: "7" },
        { prompt: "Find the mode of 2, 5, 3, 5, 2, 5 and 6.", answer: "5" },
        { prompt: "The data 10, 12, \\(b\\), \\(b + 2\\), 20, 24 are in ascending order and their median is 15. Find \\(b\\).", answer: "14", method: "\\(\\frac{b + (b + 2)}{2} = 15\\)." },
        { prompt: "Find the median of the numbers 1, 2, 3, 4, 5, 6, 7 and 8.", answer: "4.5" },
      ],
      pyqExampleId: "24d1c231-0782-4982-bb4e-826489ba8c73",
      traps: [
        {
          title: "Arrange before you pick the middle",
          body: "The middle number of the list as printed is not the median. Write the data in order first, then count to the middle.",
        },
        {
          title: "Even count: two middle values",
          body: "With 10 or 12 observations there is no single middle value. Take the mean of the two middle values.",
        },
        {
          title: "The mode is a value, not a count",
          body: "If 1 occurs four times, the mode is 1, not 4.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mdhda-pie",
      name: "Pie charts and central angles",
      intuition:
        "A pie chart cuts a whole circle, 360°, into slices in proportion to the data. A slice that holds a quarter of the data gets a quarter of the circle.",
      definition:
        "- A **pie chart** (circle graph) shows how a whole is divided into parts. Each part is a **sector**, and its **central angle** is a fraction of 360°.\n" +
        "- **Central angle** = (value of the part ÷ total of all parts) × 360°. The angles of all sectors add up to 360°.\n" +
        "- **Going back:** value of a part = (central angle ÷ 360°) × total. Each degree stands for total ÷ 360.\n" +
        "- The **difference** of two sectors: (difference of the values ÷ total) × 360°, or the difference of the angles × (total ÷ 360).\n" +
        "- A day of 24 hours on a pie chart: 360° ÷ 24 = 15° for each hour.",
      formula: {
        label: "Central angle of a sector",
        latex: "\\theta = \\frac{\\text{value of the part}}{\\text{total}} \\times 360^\\circ",
      },
      authoredExample: {
        prompt:
          "A family spends ₹ 12000 a month: food ₹ 4800, rent ₹ 3000, education ₹ 1800 and other items ₹ 2400. Find the central angle of each sector of a pie chart.",
        steps: [
          "Total = ₹ 12000. Food: \\(\\frac{4800}{12000} \\times 360^\\circ = 144^\\circ\\).",
          "Rent: \\(\\frac{3000}{12000} \\times 360^\\circ = 90^\\circ\\). Education: \\(\\frac{1800}{12000} \\times 360^\\circ = 54^\\circ\\).",
          "Other items: \\(\\frac{2400}{12000} \\times 360^\\circ = 72^\\circ\\).",
          "Check: \\(144 + 90 + 54 + 72 = 360\\).",
        ],
        answer: "Food 144°, rent 90°, education 54°, other items 72°",
      },
      selfCheckExample: {
        prompt:
          "A pie chart shows the 900 students of a school by their way of coming to school. The sector for 'walk' has a central angle of 72°. How many students walk?",
        steps: [
          "Students = \\(\\frac{72}{360} \\times 900\\).",
          "\\(\\frac{72}{360} = \\frac{1}{5}\\), and \\(\\frac{1}{5} \\times 900 = 180\\).",
        ],
        answer: "180 students",
      },
      practiceSet: [
        { prompt: "In a pie chart of a 24-hour day, what central angle stands for one hour?", answer: "15°" },
        { prompt: "A part is 25% of the whole. What is its central angle?", answer: "90°" },
        { prompt: "Of 600 votes, a candidate got 200. What is the central angle of the candidate's sector?", answer: "120°" },
        { prompt: "A pie chart shows 720 marks. Mathematics has a 100° sector and English an 80° sector. How many more marks are in Mathematics?", answer: "40 marks", method: "Each degree stands for 2 marks; \\(20 \\times 2\\)." },
      ],
      pyqExampleId: "a2489967-6a7c-47c9-8a34-e1c656c6b763",
      traps: [
        {
          title: "Divide by the total, not by 100",
          body: "Unless the data are already in per cent, the fraction is value ÷ total. Find the total first and check it.",
        },
        {
          title: "An angle is not a mark or an hour",
          body: "A difference of 30° between two sectors is not 30 marks or 30 hours. Turn degrees into the data's unit with total ÷ 360.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mdhda-probability",
      name: "Chance and probability",
      intuition:
        "When every outcome is equally likely, the probability of an event is the share of outcomes that give it: how many ways it can happen out of how many ways anything can happen.",
      definition:
        "- An **outcome** is one possible result of an experiment; an **event** is one outcome or a collection of outcomes.\n" +
        "- Outcomes are **equally likely** when each has the same chance, as the two faces of a fair coin or the six faces of a die. A train being on time or late, or a waitlisted ticket being confirmed, depends on many things, so those outcomes are not equally likely.\n" +
        "- **Probability** of an event = number of outcomes that make the event ÷ total number of equally likely outcomes. It lies from 0 to 1.\n" +
        "- Probability of an event **not** happening = 1 − probability that it happens.\n" +
        "- **Counting numbers from \\(a\\) to \\(b\\), both included:** \\(b - a + 1\\) numbers.\n" +
        "- A **deck of playing cards** has 52 cards: four suits (hearts and diamonds red, spades and clubs black) of 13 cards each (ace, 2 to 10, jack, queen, king). So there are 4 cards of each kind, 26 red and 26 black, and 2 red kings.\n" +
        "- 1 is not a prime number. The primes below 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.",
      formula: {
        label: "Probability of an event E",
        latex: "P(E) = \\frac{\\text{number of outcomes that make E}}{\\text{total number of equally likely outcomes}}",
      },
      authoredExample: {
        prompt:
          "A bag has 5 red, 3 blue and 4 green balls, alike except for colour. One ball is drawn without looking. What is the probability that it is not blue?",
        steps: [
          "Total outcomes = \\(5 + 3 + 4 = 12\\), all equally likely.",
          "Balls that are not blue = \\(5 + 4 = 9\\).",
          "Probability = \\(\\frac{9}{12} = \\frac{3}{4}\\). (Or: \\(1 - \\frac{3}{12} = \\frac{3}{4}\\).)",
        ],
        answer: "\\(\\frac{3}{4}\\)",
      },
      selfCheckExample: {
        prompt:
          "Discs numbered 21 to 40 are put in a box and one is drawn without looking. What is the probability that its number is even?",
        steps: [
          "Number of discs = \\(40 - 21 + 1 = 20\\).",
          "Even numbers 22, 24, ..., 40: there are 10.",
          "Probability = \\(\\frac{10}{20} = \\frac{1}{2}\\).",
        ],
        answer: "\\(\\frac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "A die is thrown once. What is the probability of getting a prime number?", answer: "\\(\\frac{1}{2}\\)", method: "2, 3 and 5: three of six outcomes." },
        { prompt: "A card is drawn from a well-shuffled deck of 52. What is the probability that it is a heart?", answer: "\\(\\frac{1}{4}\\)" },
        { prompt: "How many whole numbers are there from 15 to 64, both included?", answer: "50" },
        { prompt: "Which has equally likely outcomes: tossing a fair coin, or rain or no rain tomorrow?", answer: "Tossing a fair coin" },
      ],
      pyqExampleId: "4b39b7e8-28fd-4590-8c0c-2bf763840031",
      traps: [
        {
          title: "Count both ends",
          body: "Numbers from 10 to 30 are 21 numbers, not 20. Forgetting the +1 makes the total one too small and gives a wrong option.",
        },
        {
          title: "Use 'not' to save work",
          body: "For 'not a prime', count the primes and take them away from the total. Remember that 1 is not a prime.",
        },
        {
          title: "Real-life events are rarely equally likely",
          body: "Only outcomes like a fair coin's faces or a die's faces have the same chance. A train being late, or a student getting a question from the chapters she prepared, does not.",
        },
      ],
    },
  ],
};
