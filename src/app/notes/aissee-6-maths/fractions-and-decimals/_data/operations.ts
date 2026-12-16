import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_FD_OPERATIONS_NOTE: SubtopicNote = {
  subtopicName: "Operations on Fractions",
  title: "Operations on Fractions",
  oneLineDefinition:
    "Fractions are added or taken away over a common denominator, multiplied top times top and bottom times bottom, and divided by multiplying by the reciprocal.",
  whyItMatters:
    "Nine questions, two EASY and seven MODERATE, the hardest page of the chapter. Six add or take away fractions (cloth or fruit left over, a missing number in a sum, the part of a pole still to paint), and three multiply or divide fractions or ask for a reciprocal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6fdop-addsub",
      name: "Adding and subtracting fractions",
      intuition:
        "You can only add pieces of the same size. Halves and thirds are different sizes, so first cut both into sixths: \\(\\frac{1}{2} = \\frac{3}{6}\\) and \\(\\frac{1}{3} = \\frac{2}{6}\\). Now 3 sixths and 2 sixths make 5 sixths.",
      definition:
        "- Change the fractions to a **common denominator** (the LCM), then add or take away the **numerators only**.\n" +
        "- **Mixed numbers**: change them to improper fractions first (\\(2\\frac{1}{3} = \\frac{7}{3}\\)), or work the whole numbers and the fractions apart.\n" +
        "- **What must be added** to A to get B: B − A.\n" +
        "- **The rest** of a whole: 1 − (the parts you know).\n" +
        "- A **missing number** in a sum: work out everything you know, then take it away from the answer.",
      formula: {
        label: "Adding two fractions",
        latex: "\\frac{a}{b} + \\frac{c}{d} = \\frac{a \\times d + b \\times c}{b \\times d}",
        symbols: [{ symbol: "a, b, c, d", meaning: "the numerators and denominators" }],
      },
      authoredExample: {
        prompt: "Rita had \\(5\\frac{1}{3}\\) m of ribbon. She used \\(1\\frac{3}{4}\\) m. How much ribbon is left?",
        steps: [
          "As improper fractions: \\(5\\frac{1}{3} = \\frac{16}{3}\\) and \\(1\\frac{3}{4} = \\frac{7}{4}\\).",
          "In twelfths: \\(\\frac{16}{3} = \\frac{64}{12}\\) and \\(\\frac{7}{4} = \\frac{21}{12}\\).",
          "\\(\\frac{64}{12} - \\frac{21}{12} = \\frac{43}{12} = 3\\frac{7}{12}\\).",
        ],
        answer: "\\(3\\frac{7}{12}\\) m",
      },
      selfCheckExample: {
        prompt: "Find \\(\\frac{2}{3} + \\frac{1}{4}\\).",
        steps: ["In twelfths: \\(\\frac{8}{12} + \\frac{3}{12}\\)."],
        answer: "\\(\\frac{11}{12}\\)",
      },
      practiceSet: [
        { prompt: "A tank is \\(\\frac{3}{8}\\) full of water. What fraction of the tank is empty?", answer: "\\(1 - \\frac{3}{8} = \\frac{5}{8}\\)" },
        { prompt: "Find \\(2\\frac{1}{2} + 1\\frac{2}{3}\\).", answer: "\\(3 + \\frac{7}{6} = 4\\frac{1}{6}\\)" },
        { prompt: "What should be added to \\(\\frac{3}{4}\\) to get \\(\\frac{5}{2}\\)?", answer: "\\(\\frac{10}{4} - \\frac{3}{4} = \\frac{7}{4}\\)" },
        { prompt: "Fill in the box: \\(4 - \\frac{1}{2} + \\square = 4\\frac{1}{4}\\).", answer: "\\(\\frac{3}{4}\\)" },
      ],
      pyqExampleId: "9ff35f17-5ed9-4c7f-ac10-32c4f316538c",
      traps: [
        {
          title: "Adding tops and bottoms",
          body: "\\(\\frac{1}{2} + \\frac{1}{3}\\) is not \\(\\frac{2}{5}\\). Make the denominators equal first: \\(\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}\\).",
        },
        {
          title: "Taking away in the wrong order",
          body: "What must be added to \\(\\frac{1}{4}\\) to get \\(\\frac{3}{2}\\) is \\(\\frac{3}{2} - \\frac{1}{4} = \\frac{5}{4}\\), the bigger number minus the smaller.",
        },
        {
          title: "Losing the whole number of a mixed number",
          body: "\\(3\\frac{1}{2}\\) is \\(\\frac{7}{2}\\), not \\(\\frac{1}{2}\\) or \\(\\frac{4}{2}\\). Multiply the whole number by the denominator and add the numerator.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6fdop-muldiv",
      name: "Multiplying and dividing fractions",
      intuition:
        "Half of a half is a quarter: \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\). Multiplying fractions means multiplying the tops and multiplying the bottoms. Dividing asks how many times one fraction fits into another, and it is done by turning the second fraction upside down and multiplying.",
      definition:
        "- **Multiply**: top × top and bottom × bottom. Cancel common factors first to keep numbers small.\n" +
        "- The **reciprocal** of \\(\\frac{a}{b}\\) is \\(\\frac{b}{a}\\). A number times its reciprocal is 1. The reciprocal of a whole number like 4 is \\(\\frac{1}{4}\\).\n" +
        "- **Divide**: multiply by the reciprocal of the second fraction.\n" +
        "- When ÷ and × come together, work **from left to right**.\n" +
        "- A big fraction with a fraction on top and a fraction below: work out the top and the bottom separately, then divide.",
      formula: {
        label: "Multiplying and dividing",
        latex: "\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}, \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}",
        symbols: [{ symbol: "d/c", meaning: "the reciprocal of c/d" }],
      },
      authoredExample: {
        prompt: "Find \\(\\frac{4}{9} \\div \\frac{2}{3} \\times \\frac{3}{8}\\).",
        steps: [
          "Left to right. First \\(\\frac{4}{9} \\div \\frac{2}{3} = \\frac{4}{9} \\times \\frac{3}{2} = \\frac{12}{18} = \\frac{2}{3}\\).",
          "Then \\(\\frac{2}{3} \\times \\frac{3}{8} = \\frac{6}{24} = \\frac{1}{4}\\).",
        ],
        answer: "\\(\\frac{1}{4}\\)",
      },
      selfCheckExample: {
        prompt: "What is the reciprocal of \\(2\\frac{1}{2}\\)?",
        steps: ["\\(2\\frac{1}{2} = \\frac{5}{2}\\); turn it upside down."],
        answer: "\\(\\frac{2}{5}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\frac{5}{6} \\times \\frac{3}{10}\\).", answer: "\\(\\frac{15}{60} = \\frac{1}{4}\\)" },
        { prompt: "Find \\(\\frac{7}{8} \\div \\frac{7}{4}\\).", answer: "\\(\\frac{7}{8} \\times \\frac{4}{7} = \\frac{1}{2}\\)" },
        { prompt: "Find the reciprocal of \\(\\frac{21}{10} \\times \\frac{5}{7}\\).", answer: "The product is \\(\\frac{3}{2}\\), so the reciprocal is \\(\\frac{2}{3}\\)" },
        { prompt: "Find \\(\\left(\\frac{3}{4} \\times \\frac{2}{5}\\right) \\div 1\\frac{1}{5}\\).", answer: "\\(\\frac{3}{10} \\times \\frac{5}{6} = \\frac{1}{4}\\)" },
      ],
      pyqExampleId: "f9d70496-f533-4f1b-8910-796fc2c61d69",
      traps: [
        {
          title: "Dividing without turning the second fraction over",
          body: "\\(\\frac{1}{2} \\div \\frac{1}{4}\\) is \\(\\frac{1}{2} \\times \\frac{4}{1} = 2\\), not \\(\\frac{1}{8}\\).",
        },
        {
          title: "Turning over the wrong fraction",
          body: "Only the fraction you divide by is turned over. In \\(\\frac{2}{3} \\div \\frac{4}{5}\\), keep \\(\\frac{2}{3}\\) and turn \\(\\frac{4}{5}\\) into \\(\\frac{5}{4}\\).",
        },
        {
          title: "Working right to left",
          body: "In \\(\\frac{1}{2} \\div \\frac{1}{4} \\times 2\\) do the division first: \\(2 \\times 2 = 4\\). Doing the multiplication first gives the wrong answer 1.",
        },
      ],
    },
  ],
};
