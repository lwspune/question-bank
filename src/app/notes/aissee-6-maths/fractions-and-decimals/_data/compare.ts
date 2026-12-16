import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_FD_COMPARE_NOTE: SubtopicNote = {
  subtopicName: "Comparing Fractions",
  title: "Comparing Fractions",
  oneLineDefinition:
    "With the same denominator the bigger numerator wins; with the same numerator the smaller denominator wins; otherwise give the fractions a common denominator first.",
  whyItMatters:
    "The biggest page of the chapter: eleven questions, six EASY and five MODERATE. Four compare fractions with the same numerator, and seven compare fractions with different tops and bottoms (put them in order, name the largest, or say which comes second last or third).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6fdco-same",
      name: "Same numerator or same denominator",
      intuition:
        "If a cake is cut into 7 pieces and you take 5, you have more than if you take 3, so \\(\\frac{5}{7} > \\frac{3}{7}\\). But if you take 3 pieces, they are bigger when the cake is cut into 4 than when it is cut into 10. So with the same top, the smaller bottom gives the bigger fraction.",
      definition:
        "- **Same denominator**: the bigger numerator gives the bigger fraction (\\(\\frac{7}{9} > \\frac{5}{9}\\)).\n" +
        "- **Same numerator**: the **smaller** denominator gives the **bigger** fraction (\\(\\frac{3}{4} > \\frac{3}{10}\\)).\n" +
        "- **Ascending** order is smallest first; **descending** is largest first.\n" +
        "- With the same numerator, ascending order puts the denominators from **largest to smallest**.",
      formula: {
        label: "Same numerator",
        latex: "\\frac{a}{b} > \\frac{a}{c} \\text{ when } b < c",
        symbols: [
          { symbol: "a", meaning: "the shared numerator" },
          { symbol: "b, c", meaning: "the two denominators" },
        ],
      },
      authoredExample: {
        prompt: "Arrange \\(\\frac{3}{7}, \\frac{3}{4}, \\frac{3}{10}, \\frac{3}{5}\\) in ascending order.",
        steps: [
          "All the numerators are 3, so the biggest denominator gives the smallest fraction.",
          "Denominators from largest to smallest: 10, 7, 5, 4.",
          "Ascending order: \\(\\frac{3}{10}, \\frac{3}{7}, \\frac{3}{5}, \\frac{3}{4}\\).",
        ],
        answer: "\\(\\frac{3}{10}, \\frac{3}{7}, \\frac{3}{5}, \\frac{3}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Which is greater: \\(\\frac{5}{9}\\) or \\(\\frac{7}{9}\\)?",
        steps: ["The denominators are the same, so compare the numerators."],
        answer: "\\(\\frac{7}{9}\\)",
      },
      practiceSet: [
        { prompt: "Which is the greatest: \\(\\frac{4}{15}, \\frac{4}{7}, \\frac{4}{9}, \\frac{4}{11}\\)?", answer: "\\(\\frac{4}{7}\\)" },
        { prompt: "Arrange \\(\\frac{8}{13}, \\frac{3}{13}, \\frac{11}{13}, \\frac{5}{13}\\) in descending order.", answer: "\\(\\frac{11}{13}, \\frac{8}{13}, \\frac{5}{13}, \\frac{3}{13}\\)" },
        { prompt: "Which is smaller: \\(\\frac{9}{10}\\) or \\(\\frac{9}{14}\\)?", answer: "\\(\\frac{9}{14}\\)" },
        { prompt: "Arrange \\(\\frac{5}{6}, \\frac{5}{12}, \\frac{5}{8}\\) in descending order.", answer: "\\(\\frac{5}{6}, \\frac{5}{8}, \\frac{5}{12}\\)" },
      ],
      pyqExampleId: "b0d625e0-8c6c-41fb-bdd6-f851068beeb5",
      traps: [
        {
          title: "Thinking a bigger denominator means a bigger fraction",
          body: "\\(\\frac{2}{9}\\) is smaller than \\(\\frac{2}{5}\\): the same 2 pieces are smaller when the whole is cut into 9.",
        },
        {
          title: "Mixing up ascending and descending",
          body: "Ascending starts with the smallest fraction. A list whose fractions get smaller from left to right is descending.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6fdco-unlike",
      name: "Fractions with different tops and bottoms",
      intuition:
        "You cannot compare \\(\\frac{3}{4}\\) and \\(\\frac{5}{8}\\) by looking, because the pieces are different sizes. Cut both wholes into the same number of pieces first. \\(\\frac{3}{4}\\) is the same as \\(\\frac{6}{8}\\), and now it is clear that 6 eighths is more than 5 eighths.",
      definition:
        "- **Common denominator**: change every fraction to the same denominator (the LCM of the denominators), then compare the numerators.\n" +
        "- **Two fractions**: cross multiply. \\(\\frac{a}{b} > \\frac{c}{d}\\) when \\(a \\times d > b \\times c\\).\n" +
        "- **Fractions of an hour**: change them to minutes (\\(\\frac{1}{4}\\) hour = 15 minutes) and compare.\n" +
        "- After ordering, read the place the question asks for carefully: \"second last\" is the one just before the last.",
      formula: {
        label: "Cross multiplying",
        latex: "\\frac{a}{b} > \\frac{c}{d} \\text{ when } a \\times d > b \\times c",
        symbols: [{ symbol: "a, b, c, d", meaning: "the numerators and denominators of the two fractions" }],
      },
      authoredExample: {
        prompt: "Arrange \\(\\frac{3}{4}, \\frac{5}{8}, \\frac{2}{3}, \\frac{7}{12}\\) in ascending order.",
        steps: [
          "The LCM of 4, 8, 3 and 12 is 24.",
          "\\(\\frac{3}{4} = \\frac{18}{24}\\), \\(\\frac{5}{8} = \\frac{15}{24}\\), \\(\\frac{2}{3} = \\frac{16}{24}\\), \\(\\frac{7}{12} = \\frac{14}{24}\\).",
          "Numerators in ascending order: 14, 15, 16, 18.",
        ],
        answer: "\\(\\frac{7}{12}, \\frac{5}{8}, \\frac{2}{3}, \\frac{3}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Which is greater: \\(\\frac{3}{5}\\) or \\(\\frac{4}{7}\\)?",
        steps: ["Cross multiply: \\(3 \\times 7 = 21\\) and \\(5 \\times 4 = 20\\)."],
        answer: "\\(\\frac{3}{5}\\)",
      },
      practiceSet: [
        { prompt: "Which is the largest: \\(\\frac{2}{3}, \\frac{3}{5}, \\frac{5}{8}, \\frac{7}{10}\\)?", answer: "\\(\\frac{7}{10}\\) (in 120ths: 80, 72, 75, 84)" },
        { prompt: "Arrange \\(\\frac{1}{2}, \\frac{2}{5}, \\frac{3}{10}, \\frac{4}{5}\\) in descending order.", answer: "\\(\\frac{4}{5}, \\frac{1}{2}, \\frac{2}{5}, \\frac{3}{10}\\)" },
        { prompt: "Arrange \\(\\frac{5}{12}, \\frac{1}{4}, \\frac{2}{3}\\) in ascending order.", answer: "\\(\\frac{1}{4}, \\frac{5}{12}, \\frac{2}{3}\\)" },
        { prompt: "Mohan walked \\(\\frac{4}{5}\\) km and Sita walked \\(\\frac{7}{10}\\) km. Who walked farther?", answer: "Mohan (\\(\\frac{8}{10} > \\frac{7}{10}\\))" },
      ],
      pyqExampleId: "7e132800-fd47-47a8-9aa5-288f6e923034",
      traps: [
        {
          title: "Comparing the numerators alone",
          body: "\\(\\frac{5}{9}\\) is not bigger than \\(\\frac{4}{7}\\) just because 5 > 4. In sixty-thirds they are 35 and 36, so \\(\\frac{4}{7}\\) is bigger.",
        },
        {
          title: "Changing the bottom but not the top",
          body: "To write \\(\\frac{2}{3}\\) in twenty-fourths, multiply the top by 8 too: \\(\\frac{16}{24}\\).",
        },
        {
          title: "Answering the wrong place in the order",
          body: "When a question asks for the second last or the third fraction, write the full order first, then count the places.",
        },
      ],
    },
  ],
};
