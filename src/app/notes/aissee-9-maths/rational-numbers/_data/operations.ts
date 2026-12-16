import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RN_OPERATIONS_NOTE: SubtopicNote = {
  subtopicName: "Operations on Rational Numbers",
  title: "Operations on Rational Numbers",
  oneLineDefinition:
    "Fractions are added over a common denominator, divided by multiplying by the reciprocal, worked in the BODMAS order, compared by cross-multiplying, and a recurring decimal becomes a fraction over 9s.",
  whyItMatters:
    "Ten of the chapter's 14 questions are here. Five simplify an expression in the right order (with \"of\", division by fractions, a fraction inside a fraction, and \"what should be added\"), three compare numbers (fractions, decimals, a percent and powers of ten), and two add recurring decimals.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9rnop-order",
      name: "Simplifying in the right order",
      intuition:
        "An expression is read like a recipe with a fixed order of steps. Brackets first, then \"of\", then division and multiplication from left to right, then addition and subtraction. Do the steps in a different order and the same numbers give a different answer.",
      definition:
        "- **BODMAS**: Brackets, Of, Division and Multiplication (left to right), Addition and Subtraction (left to right).\n" +
        "- **\"Of\" means multiply**, and it is done before ÷ and ×: ⅓ of 12 = 4.\n" +
        "- **Dividing by a fraction** = multiplying by its reciprocal.\n" +
        "- **Adding fractions**: bring them to a common denominator (the LCM), then add the numerators.\n" +
        "- **A fraction inside a fraction**: start at the bottom and work up.\n" +
        "- **\"What should be added to a to get b?\"** means b − a. Subtracting a negative is adding.",
      formula: {
        label: "Fraction rules",
        latex: "\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} \\qquad \\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}",
        symbols: [
          { symbol: "a, b, c, d", meaning: "whole numbers, b, c, d not zero" },
        ],
      },
      authoredExample: {
        prompt: "Evaluate \\(6 \\div \\frac{3}{4} - \\frac{1}{2} \\text{ of } 10 \\times \\frac{2}{5}\\).",
        steps: [
          "\"Of\" first: \\(\\frac{1}{2}\\) of \\(10 = 5\\).",
          "Division and multiplication: \\(6 \\div \\frac{3}{4} = 6 \\times \\frac{4}{3} = 8\\), and \\(5 \\times \\frac{2}{5} = 2\\).",
          "Subtraction last: \\(8 - 2 = 6\\).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "Simplify \\(1 + \\cfrac{1}{2 + \\cfrac{1}{3}}\\).",
        steps: ["Bottom first: \\(2 + \\frac{1}{3} = \\frac{7}{3}\\), so the value is \\(1 + \\frac{3}{7}\\)."],
        answer: "\\(\\frac{10}{7}\\)",
      },
      practiceSet: [
        { prompt: "What should be added to \\(-\\frac{5}{6}\\) to get \\(\\frac{1}{4}\\)?", answer: "\\(\\frac{1}{4} + \\frac{5}{6} = \\frac{13}{12}\\)" },
        { prompt: "Evaluate \\(\\frac{3}{4} \\times \\left(-\\frac{8}{9}\\right) + \\frac{1}{3}\\).", answer: "\\(-\\frac{2}{3} + \\frac{1}{3} = -\\frac{1}{3}\\)" },
        { prompt: "Evaluate \\(\\frac{1}{3}\\) of \\(12 \\div \\frac{2}{5}\\).", answer: "\\(4 \\div \\frac{2}{5} = 10\\)" },
        { prompt: "Evaluate \\(\\frac{5}{6} \\div \\frac{5}{12} - \\frac{1}{2}\\).", answer: "\\(2 - \\frac{1}{2} = \\frac{3}{2}\\)" },
      ],
      pyqExampleId: "5105437f-c924-46b3-82df-1343f88f19c2",
      traps: [
        {
          title: "Adding before dividing",
          body: "In 2 + 6 ÷ ⅔, divide first: 6 ÷ ⅔ = 9, so the answer is 11, not 8 ÷ ⅔ = 12.",
        },
        {
          title: "Leaving \"of\" until later",
          body: "\"Of\" is done straight after brackets. In 9 ÷ ⅓ of 6, work out ⅓ of 6 = 2 first, giving 4.5, not 27 × 6 = 162.",
        },
        {
          title: "Subtracting a negative",
          body: "½ − (−½) = ½ + ½ = 1. Two minus signs together make a plus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9rnop-compare",
      name: "Comparing rational numbers",
      intuition:
        "Fractions with different bottoms are hard to compare by eye. Put them in the same form first, all as decimals or all over one denominator, and the order is obvious.",
      definition:
        "- **Same denominator**: the larger numerator is the larger fraction.\n" +
        "- **Cross-multiply** for two positive fractions: a⁄b is greater than c⁄d when a × d is greater than b × c.\n" +
        "- Or turn every number into a **decimal**: a percent p% is p ÷ 100 (6% = 0.06), and 8 × 10⁻³ = 0.008.\n" +
        "- Every negative number is less than every positive number.\n" +
        "- If p is between 0 and 1, then p − 1 is negative and 1⁄p is greater than 1.",
      formula: {
        label: "Cross-multiplying",
        latex: "\\frac{a}{b} > \\frac{c}{d} \\text{ exactly when } ad > bc \\quad (b, d > 0)",
        symbols: [
          { symbol: "a⁄b, c⁄d", meaning: "the two fractions, denominators positive" },
        ],
      },
      authoredExample: {
        prompt: "Arrange \\(\\frac{3}{5}, \\frac{5}{8}, \\frac{4}{7}\\) in ascending order and find the difference between the greatest and the smallest.",
        steps: [
          "As decimals: \\(\\frac{3}{5} = 0.6\\), \\(\\frac{5}{8} = 0.625\\), \\(\\frac{4}{7} \\approx 0.571\\).",
          "Ascending: \\(\\frac{4}{7}, \\frac{3}{5}, \\frac{5}{8}\\).",
          "Difference \\(= \\frac{5}{8} - \\frac{4}{7} = \\frac{35 - 32}{56} = \\frac{3}{56}\\).",
        ],
        answer: "\\(\\frac{4}{7} < \\frac{3}{5} < \\frac{5}{8}\\); difference \\(\\frac{3}{56}\\)",
      },
      selfCheckExample: {
        prompt: "Which is greater: \\(\\frac{7}{9}\\) or \\(\\frac{4}{5}\\)?",
        steps: ["Cross-multiply: \\(7 \\times 5 = 35\\) and \\(9 \\times 4 = 36\\)."],
        answer: "\\(\\frac{4}{5}\\)",
      },
      practiceSet: [
        { prompt: "Which is smaller: 0.4 or \\(\\frac{3}{8}\\)?", answer: "\\(\\frac{3}{8} = 0.375\\) is smaller" },
        { prompt: "Write \\(2.5 \\times 10^{-2}\\) as a decimal.", answer: "0.025" },
        { prompt: "Is 12% greater than 0.2?", answer: "No: 12% = 0.12" },
        { prompt: "If \\(p = \\frac{3}{4}\\), is \\(\\frac{p - 1}{p}\\) positive or negative?", answer: "Negative: \\(-\\frac{1}{4} \\div \\frac{3}{4} = -\\frac{1}{3}\\)" },
      ],
      pyqExampleId: "d9a3afbd-60c1-4a95-910a-9866951f0e54",
      traps: [
        {
          title: "Comparing the numerators alone",
          body: "4⁄7 is smaller than 2⁄3 even though 4 is bigger than 2. Compare whole fractions, not their tops.",
        },
        {
          title: "Reading a percent as a decimal",
          body: "6% is 0.06, not 0.6. Divide a percent by 100.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9rnop-recurring",
      name: "Recurring decimals as fractions",
      intuition:
        "1 ÷ 9 = 0.111..., so 0.111... is ⅑, and 0.444... is four times that, 4⁄9. When two digits repeat, the bottom becomes 99 instead.",
      definition:
        "- **One repeating digit**: 0.aaa... = a⁄9.\n" +
        "- **Two repeating digits**: 0.ababab... = ab⁄99.\n" +
        "- A whole-number part is added on: 3.777... = 3 + 7⁄9 = 34⁄9.\n" +
        "- Why: if x = 0.777..., then 10x = 7.777..., so 9x = 7 and x = 7⁄9.\n" +
        "- To add recurring decimals, turn each into a fraction first.",
      formula: {
        label: "Recurring decimals",
        latex: "0.\\overline{a} = \\frac{a}{9} \\qquad 0.\\overline{ab} = \\frac{ab}{99}",
        symbols: [
          { symbol: "a, ab", meaning: "the repeating digit, or the repeating pair of digits" },
        ],
      },
      authoredExample: {
        prompt: "Write \\(0.\\overline{45}\\) as a fraction, and add it to \\(0.\\overline{6}\\).",
        steps: [
          "Two digits repeat: \\(0.\\overline{45} = \\frac{45}{99} = \\frac{5}{11}\\).",
          "One digit repeats: \\(0.\\overline{6} = \\frac{6}{9} = \\frac{2}{3}\\).",
          "Sum \\(= \\frac{15}{33} + \\frac{22}{33} = \\frac{37}{33}\\).",
        ],
        answer: "\\(\\frac{5}{11}\\); sum \\(\\frac{37}{33}\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(2.\\overline{5}\\) as a fraction.",
        steps: ["\\(2 + \\frac{5}{9}\\)."],
        answer: "\\(\\frac{23}{9}\\)",
      },
      practiceSet: [
        { prompt: "Write \\(0.\\overline{7}\\) as a fraction.", answer: "\\(\\frac{7}{9}\\)" },
        { prompt: "Write \\(0.\\overline{12}\\) as a fraction in lowest terms.", answer: "\\(\\frac{12}{99} = \\frac{4}{33}\\)" },
        { prompt: "Find \\(0.\\overline{4} + 0.\\overline{3}\\) as a fraction.", answer: "\\(\\frac{7}{9}\\)" },
        { prompt: "Find \\(1.\\overline{3} + 2.\\overline{6}\\).", answer: "\\(1 + \\frac{3}{9} + 2 + \\frac{6}{9} = 4\\)" },
      ],
      pyqExampleId: "bc1503a5-f596-4631-833a-afc3fc91e04e",
      traps: [
        {
          title: "Putting a recurring digit over 10",
          body: "0.555... is 5⁄9, not 5⁄10. Over 10 is only right for a decimal that stops, like 0.5.",
        },
        {
          title: "Using 99 for one repeating digit",
          body: "Count the digits that repeat: one digit goes over 9, two digits over 99. 0.888... is 8⁄9, not 8⁄99.",
        },
      ],
    },
  ],
};
