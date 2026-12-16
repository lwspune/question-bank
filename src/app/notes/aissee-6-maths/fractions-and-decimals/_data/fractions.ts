import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_FD_FRACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Fractions and Equivalent Fractions",
  title: "Fractions and Equivalent Fractions",
  oneLineDefinition:
    "A fraction tells how many equal parts of a whole are taken; multiplying or dividing its top and bottom by the same number gives an equivalent fraction.",
  whyItMatters:
    "Four questions, three EASY and one MODERATE. Three ask for a fraction of a whole or of an amount (shaded parts of two circles, parts of a strip to shade, a fraction of a book's pages), and one asks which fraction is not equivalent to a given one.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6fdfr-part",
      name: "A fraction of a whole or of an amount",
      intuition:
        "In \\(\\frac{3}{4}\\), the bottom number says the whole is cut into 4 equal parts, and the top number says 3 of them are taken. To find \\(\\frac{3}{4}\\) of 20 sweets, first share the 20 into 4 equal groups of 5, then take 3 groups: 15 sweets.",
      definition:
        "- **Denominator** (bottom): how many **equal** parts the whole is cut into.\n" +
        "- **Numerator** (top): how many of those parts are taken.\n" +
        "- **Fraction of an amount**: divide the amount by the denominator, then multiply by the numerator.\n" +
        "- Shaded parts of **two** wholes can add to **more than 1**: \\(\\frac{9}{8} = 1\\frac{1}{8}\\).\n" +
        "- To compare two amounts given in different ways (a number and a fraction), change both to numbers first.",
      formula: {
        label: "Fraction of an amount",
        latex: "\\frac{a}{b} \\text{ of } N = \\frac{N}{b} \\times a",
        symbols: [
          { symbol: "N", meaning: "the whole amount" },
          { symbol: "a, b", meaning: "the numerator and the denominator" },
        ],
      },
      authoredExample: {
        prompt: "A strip is cut into 18 equal parts. How many parts must be shaded to show \\(\\frac{5}{6}\\) of the strip?",
        steps: [
          "Share the 18 parts into 6 equal groups: \\(18 \\div 6 = 3\\) parts in each group.",
          "Take 5 groups: \\(3 \\times 5 = 15\\) parts.",
        ],
        answer: "15 parts",
      },
      selfCheckExample: {
        prompt: "Find \\(\\frac{3}{4}\\) of 60 rupees.",
        steps: ["\\(60 \\div 4 = 15\\), then \\(15 \\times 3\\)."],
        answer: "45 rupees",
      },
      practiceSet: [
        { prompt: "A class has 40 students and \\(\\frac{3}{8}\\) of them are girls. How many girls are there?", answer: "\\(40 \\div 8 \\times 3 = 15\\)" },
        { prompt: "A figure is cut into 12 equal parts. How many parts show \\(\\frac{2}{3}\\) of it?", answer: "8" },
        { prompt: "Two pizzas are each cut into 8 equal slices. 5 slices of the first and 6 slices of the second are eaten. What fraction of a pizza is eaten in all?", answer: "\\(\\frac{11}{8} = 1\\frac{3}{8}\\)" },
        { prompt: "What is \\(\\frac{2}{5}\\) of 35 kg?", answer: "14 kg" },
      ],
      pyqExampleId: "5012e879-5e0f-4216-a3a9-bb0ce5382013",
      traps: [
        {
          title: "Dividing by the numerator",
          body: "\\(\\frac{3}{4}\\) of 60 is \\(60 \\div 4 \\times 3 = 45\\). Divide by the bottom number, then multiply by the top.",
        },
        {
          title: "Counting parts that are not equal",
          body: "A fraction counts equal parts only. Count how many equal parts make the whole before you write the denominator.",
        },
        {
          title: "Stopping at 1 when two wholes are shaded",
          body: "Shaded parts from two circles can come to more than one whole: 7 twelfths and 8 twelfths make \\(\\frac{15}{12} = 1\\frac{3}{12}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6fdfr-equivalent",
      name: "Equivalent fractions",
      intuition:
        "Cut a cake into 2 halves and take 1, or cut it into 4 quarters and take 2: you get the same amount of cake. So \\(\\frac{1}{2}\\) and \\(\\frac{2}{4}\\) are equivalent. Multiplying the top and the bottom by the same number cuts the pieces smaller without changing the amount.",
      definition:
        "- **Equivalent fractions** name the same amount: \\(\\frac{2}{3} = \\frac{4}{6} = \\frac{6}{9}\\).\n" +
        "- Make one by **multiplying** (or dividing) the top and the bottom by the **same** number.\n" +
        "- A fraction is in **lowest terms** when its top and bottom have no common factor except 1.\n" +
        "- To test two fractions, reduce both to lowest terms, or **cross multiply**: \\(\\frac{a}{b} = \\frac{c}{d}\\) when \\(a \\times d = b \\times c\\).",
      formula: {
        label: "Equivalent fraction",
        latex: "\\frac{a}{b} = \\frac{a \\times k}{b \\times k}",
        symbols: [{ symbol: "k", meaning: "any non-zero whole number" }],
      },
      authoredExample: {
        prompt: "Write \\(\\frac{3}{8}\\) with denominator 56, and reduce \\(\\frac{45}{60}\\) to its lowest terms.",
        steps: [
          "\\(56 = 8 \\times 7\\), so multiply the top by 7 too: \\(\\frac{3 \\times 7}{8 \\times 7} = \\frac{21}{56}\\).",
          "45 and 60 share the factor 15: \\(\\frac{45 \\div 15}{60 \\div 15} = \\frac{3}{4}\\).",
        ],
        answer: "\\(\\frac{21}{56}\\) and \\(\\frac{3}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(\\frac{14}{20}\\) equivalent to \\(\\frac{7}{10}\\)?",
        steps: ["Divide the top and bottom of \\(\\frac{14}{20}\\) by 2."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Fill in the box: \\(\\frac{4}{9} = \\frac{\\square}{45}\\).", answer: "20" },
        { prompt: "Reduce \\(\\frac{36}{48}\\) to its lowest terms.", answer: "\\(\\frac{3}{4}\\)" },
        { prompt: "Which of these is not equivalent to \\(\\frac{3}{5}\\): \\(\\frac{6}{10}\\), \\(\\frac{9}{15}\\), \\(\\frac{12}{25}\\)?", answer: "\\(\\frac{12}{25}\\) (\\(\\frac{3}{5} = \\frac{15}{25}\\))" },
        { prompt: "Write two fractions equivalent to \\(\\frac{2}{7}\\).", answer: "For example \\(\\frac{4}{14}\\) and \\(\\frac{6}{21}\\)" },
      ],
      pyqExampleId: "f71e183a-6111-45ea-8ea7-46667785f974",
      traps: [
        {
          title: "Adding the same number to top and bottom",
          body: "\\(\\frac{2}{3}\\) and \\(\\frac{3}{4}\\) are not equivalent, even though 1 was added to both. Only multiplying or dividing keeps the amount the same.",
        },
        {
          title: "Changing only one term",
          body: "To change \\(\\frac{3}{8}\\) into fifty-sixths, multiply the top by 7 as well: \\(\\frac{21}{56}\\), not \\(\\frac{3}{56}\\).",
        },
      ],
    },
  ],
};
