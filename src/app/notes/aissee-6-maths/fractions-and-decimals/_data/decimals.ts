import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_FD_DECIMALS_NOTE: SubtopicNote = {
  subtopicName: "Decimals and Fractions",
  title: "Decimals and Fractions",
  oneLineDefinition:
    "A decimal is a fraction with denominator 10, 100 or 1000 written with a point; any fraction becomes a decimal by dividing its top by its bottom.",
  whyItMatters:
    "Five questions, all EASY. Four change fractions into decimals (a mixed number, an eighth, the sum of two fractions, a sum of hundredths and thousandths), and one asks which comparison of two decimals is wrong.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6fdde-convert",
      name: "Changing fractions into decimals",
      intuition:
        "The places after the decimal point are tenths, hundredths and thousandths. So a fraction over 10, 100 or 1000 can be written straight away: \\(\\frac{7}{100}\\) is 7 hundredths, 0.07. Any other fraction can first be changed to one of these denominators, or its top divided by its bottom.",
      definition:
        "- Places after the point: **tenths** (0.1), **hundredths** (0.01), **thousandths** (0.001).\n" +
        "- Over **10, 100 or 1000**: the number of zeros is the number of places after the point (\\(\\frac{43}{1000} = 0.043\\)).\n" +
        "- Otherwise make the denominator 10, 100 or 1000 (\\(\\frac{3}{20} = \\frac{15}{100} = 0.15\\)), or **divide the top by the bottom**.\n" +
        "- A **mixed number**: the whole number goes before the point, the fraction after it.\n" +
        "- Worth knowing: \\(\\frac{1}{2} = 0.5\\), \\(\\frac{1}{4} = 0.25\\), \\(\\frac{3}{4} = 0.75\\), \\(\\frac{1}{5} = 0.2\\), \\(\\frac{1}{8} = 0.125\\), \\(\\frac{1}{20} = 0.05\\), \\(\\frac{1}{25} = 0.04\\).",
      formula: {
        label: "Fraction to decimal",
        latex: "\\frac{a}{b} = a \\div b, \\qquad \\frac{a}{100} = a \\text{ hundredths}",
        symbols: [{ symbol: "a, b", meaning: "the numerator and the denominator" }],
      },
      authoredExample: {
        prompt: "Write \\(7\\frac{3}{20}\\) as a decimal.",
        steps: [
          "Make the denominator 100: \\(\\frac{3}{20} = \\frac{3 \\times 5}{20 \\times 5} = \\frac{15}{100} = 0.15\\).",
          "Put the whole number in front: \\(7 + 0.15 = 7.15\\).",
        ],
        answer: "7.15",
      },
      selfCheckExample: {
        prompt: "Write \\(\\frac{3}{4}\\) as a decimal.",
        steps: ["\\(\\frac{3}{4} = \\frac{75}{100}\\)."],
        answer: "0.75",
      },
      practiceSet: [
        { prompt: "Write \\(\\frac{9}{25}\\) as a decimal.", answer: "\\(\\frac{36}{100} = 0.36\\)" },
        { prompt: "Write \\(4 + \\frac{3}{10} + \\frac{7}{1000}\\) as a decimal.", answer: "4.307" },
        { prompt: "Write the sum of \\(\\frac{3}{4}\\) and \\(\\frac{1}{5}\\) as a decimal.", answer: "0.75 + 0.2 = 0.95" },
        { prompt: "Write \\(\\frac{1}{8}\\) as a decimal.", answer: "0.125" },
      ],
      pyqExampleId: "8f166e86-d6d8-4a18-910a-52bba2997266",
      traps: [
        {
          title: "Writing the fraction's digits after the point",
          body: "\\(\\frac{2}{5}\\) is not 0.25. Divide: \\(\\frac{2}{5} = \\frac{4}{10} = 0.4\\).",
        },
        {
          title: "Losing a zero in thousandths",
          body: "\\(\\frac{43}{1000}\\) is 0.043, not 0.43. Thousandths need three places after the point.",
        },
        {
          title: "Dropping the whole number",
          body: "\\(12\\frac{1}{4}\\) is 12.25, not 0.25 or 1.225. The whole number stays in front of the point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6fdde-compare",
      name: "Comparing decimals",
      intuition:
        "Is 0.5 bigger or smaller than 0.45? Give them the same number of places: 0.50 and 0.45. Now it is 50 hundredths against 45 hundredths, so 0.5 is bigger. Extra digits after the point do not make a decimal bigger.",
      definition:
        "- First compare the **whole number** parts.\n" +
        "- If they are equal, **add zeros** at the end so both have the same number of decimal places, then compare as whole numbers.\n" +
        "- Adding zeros at the **end** of a decimal does not change it: 0.5 = 0.50 = 0.500.\n" +
        "- To compare a fraction with a decimal, change the fraction into a decimal first.",
      formula: {
        label: "Equal places",
        latex: "0.5 = 0.50 = 0.500",
        symbols: [{ symbol: "0.500", meaning: "the same number with zeros added at the end" }],
      },
      authoredExample: {
        prompt: "Arrange 0.7, 0.68, 0.705 and 0.07 in descending order.",
        steps: [
          "Give each three places: 0.700, 0.680, 0.705, 0.070.",
          "As thousandths: 700, 680, 705, 70.",
          "Largest first: 705, 700, 680, 70.",
        ],
        answer: "0.705, 0.7, 0.68, 0.07",
      },
      selfCheckExample: {
        prompt: "Which is greater: 2.45 or 2.405?",
        steps: ["Compare 2.450 with 2.405."],
        answer: "2.45",
      },
      practiceSet: [
        { prompt: "Which is smaller: 0.5 or 0.45?", answer: "0.45" },
        { prompt: "Is the statement 4.09 > 4.1 true or false?", answer: "False: 4.09 < 4.10" },
        { prompt: "Arrange 1.2, 1.02, 1.22 and 1.202 in ascending order.", answer: "1.02, 1.2, 1.202, 1.22" },
        { prompt: "Which is greater: \\(\\frac{3}{4}\\) or 0.7?", answer: "\\(\\frac{3}{4}\\), because 0.75 > 0.70" },
      ],
      pyqExampleId: "f3f5cdb5-e823-4d92-aee4-8792ea77e055",
      traps: [
        {
          title: "Thinking more digits means a bigger decimal",
          body: "5.125 is smaller than 5.2: as thousandths they are 5.125 and 5.200.",
        },
        {
          title: "Adding zeros in the wrong place",
          body: "Zeros go at the end after the point: 0.7 = 0.70. A zero straight after the point changes the value: 0.07 is ten times smaller than 0.7.",
        },
      ],
    },
  ],
};
