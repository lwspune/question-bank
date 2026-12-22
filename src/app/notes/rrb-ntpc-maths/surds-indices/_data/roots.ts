import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_SI_ROOTS_NOTE: SubtopicNote = {
  subtopicName: "Roots in Expressions",
  title: "Roots in Expressions",
  oneLineDefinition:
    "A square, cube or fourth root of a perfect power is a whole number you should know on sight, and once it is replaced the rest of the expression is plain BODMAS.",
  whyItMatters:
    "Fifteen questions in the bank, all EASY. Five are 'find y' equations built on a square root such as the root of 2025, four divide a cube root by a fourth root, one adds cube roots of decimals, and five take a percentage of a number and subtract a product of roots. Each one is quick if you know the squares to 60 and the cubes to 20 by heart.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbsiro-squares",
      name: "Square roots and the find-y equation",
      intuition:
        "A four-digit perfect square gives its root away in two looks. The last digit narrows the root's last digit to two choices, and the size of the number, set against a few squares you know, picks between them.",
      definition:
        "- **Last digit of the square, last digit of the root:** 1 gives 1 or 9; 4 gives 2 or 8; 9 gives 3 or 7; 6 gives 4 or 6; 5 gives 5; 0 gives 0.\n" +
        "- **Landmarks for size:** \\(30^2 = 900\\), \\(35^2 = 1225\\), \\(40^2 = 1600\\), \\(45^2 = 2025\\), \\(50^2 = 2500\\), \\(55^2 = 3025\\), \\(60^2 = 3600\\). Place the number between two landmarks, then pick the root that fits.\n" +
        "- **Method for 'find y':** replace the root by its value, work the left side by BODMAS, then \\(y\\) is the left side minus the number added to \\(y\\).\n" +
        "- **Fast route:** divide the root into the factor it goes into exactly before you multiply. In \\(13 \\times 6 \\times 480 \\div \\sqrt{576}\\), the root is 24 and \\(480 \\div 24 = 20\\), so the value is \\(13 \\times 6 \\times 20 = 1560\\). This is safe because the whole left side is a run of \\(\\times\\) and \\(\\div\\).",
      formula: {
        label: "The find-y equation",
        latex: "a \\times b \\times c \\div \\sqrt{N} = y + k \\;\\Rightarrow\\; y = a \\times b \\times \\frac{c}{\\sqrt{N}} - k",
      },
      authoredExample: {
        prompt: "Find \\(y\\) if \\(14 \\times 4 \\times 864 \\div \\sqrt{1296} = y + 650\\).",
        steps: [
          "1296 ends in 6, so its root ends in 4 or 6. It lies between \\(35^2 = 1225\\) and \\(40^2 = 1600\\), so the root is 36. Check: \\(36^2 = 1296\\).",
          "Divide the root into the factor it fits: \\(864 \\div 36 = 24\\).",
          "Left side: \\(14 \\times 4 \\times 24 = 56 \\times 24 = 1344\\).",
          "\\(y = 1344 - 650 = 694\\).",
        ],
        answer: "694",
      },
      selfCheckExample: {
        prompt: "Find \\(y\\) if \\(9 \\times 8 \\times 527 \\div \\sqrt{961} = y + 1000\\).",
        steps: [
          "961 ends in 1 and lies just above \\(30^2 = 900\\), so the root is 31. Check: \\(31^2 = 961\\).",
          "\\(527 \\div 31 = 17\\), so the left side is \\(9 \\times 8 \\times 17 = 1224\\).",
          "\\(y = 1224 - 1000 = 224\\).",
        ],
        answer: "224",
      },
      practiceSet: [
        { prompt: "What is \\(\\sqrt{2304}\\)?", answer: "48", method: "Ends in 4, so 42 or 48; it lies between 2025 and 2500, nearer 2500, so 48." },
        { prompt: "What is \\(\\sqrt{3481}\\)?", answer: "59", method: "Ends in 1, so 51 or 59; it lies between 3025 and 3600, close to 3600, so 59." },
        {
          prompt: "Find \\(y\\) if \\(5 \\times 3 \\times 420 \\div \\sqrt{1764} = y + 120\\).",
          answer: "30",
          method: "\\(\\sqrt{1764} = 42\\) and \\(420 \\div 42 = 10\\), so the left side is 150 and \\(y = 30\\).",
        },
      ],
      pyqExampleId: "864c36dc-4b9d-42e1-a81d-94ce58cf119f",
      traps: [
        {
          title: "Choosing the root from the last digit alone",
          body:
            "1521 ends in 1, so its root ends in 1 or 9. The size decides: 1521 lies between \\(35^2 = 1225\\) and \\(40^2 = 1600\\), so the root is 39, not 31 or 41.",
        },
        {
          title: "Stopping at the left side",
          body:
            "The question asks for \\(y\\), not for the value of the left side. If the left side works out to 900 and the equation reads \\(y + 350\\), the answer is \\(900 - 350 = 550\\). Writing 900 skips the last step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbsiro-cubes",
      name: "Cube and fourth roots in a chain of products",
      intuition:
        "A cube root asks which number, used three times in a product, gives this number. For the sizes RRB sets, the last digit of a cube gives away the last digit of its root and the size gives the tens digit, so a four-digit cube root takes a few seconds.",
      definition:
        "- **Cubes to know:** \\(11^3 = 1331\\), \\(12^3 = 1728\\), \\(13^3 = 2197\\), \\(14^3 = 2744\\), \\(15^3 = 3375\\), \\(16^3 = 4096\\), \\(17^3 = 4913\\), \\(18^3 = 5832\\), \\(19^3 = 6859\\), \\(20^3 = 8000\\).\n" +
        "- **Last-digit rule for cubes:** a cube ending in 2 has a root ending in 8, and 8 goes with 2; 3 goes with 7, and 7 with 3. The digits 0, 1, 4, 5, 6 and 9 keep themselves.\n" +
        "- **Fourth powers to know:** \\(2^4 = 16\\), \\(3^4 = 81\\), \\(4^4 = 256\\), \\(5^4 = 625\\), \\(6^4 = 1296\\), \\(10^4 = 10000\\).\n" +
        "- **Decimals:** a decimal with three decimal places has a cube root with one place. \\(\\sqrt[3]{0.343} = 0.7\\) and \\(\\sqrt[3]{0.027} = 0.3\\).\n" +
        "- **Fast route:** after replacing the roots, write the whole chain as one fraction and cancel the root value against the factor it divides before multiplying.",
      formula: {
        label: "Roots of perfect powers",
        latex: "\\sqrt[3]{a^3} = a \\qquad \\sqrt[4]{a^4} = a \\qquad \\sqrt[3]{\\frac{a^3}{1000}} = \\frac{a}{10}",
      },
      authoredExample: {
        prompt: "Simplify \\(\\frac{\\sqrt[3]{4913}}{\\sqrt[4]{81}} \\times \\frac{6}{51} \\times 45\\).",
        steps: [
          "4913 ends in 3, so its cube root ends in 7. It lies between \\(10^3 = 1000\\) and \\(20^3 = 8000\\), so the root is 17.",
          "\\(3^4 = 81\\), so the fourth root is 3.",
          "The chain is \\(\\frac{17}{3} \\times \\frac{6}{51} \\times 45\\). Cancel 17 into 51 (leaving 3) and 3 into 6 (leaving 2): \\(\\frac{1}{3} \\times 2 \\times 45\\).",
          "\\(\\frac{90}{3} = 30\\).",
        ],
        answer: "30",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\frac{\\sqrt[3]{3375}}{\\sqrt[4]{625}} \\times \\frac{4}{9} \\times 12\\).",
        steps: [
          "\\(\\sqrt[3]{3375} = 15\\) and \\(\\sqrt[4]{625} = 5\\), so the first part is 3.",
          "\\(3 \\times \\frac{4}{9} \\times 12 = \\frac{144}{9} = 16\\).",
        ],
        answer: "16",
      },
      practiceSet: [
        { prompt: "What is \\(\\sqrt[3]{1728}\\)?", answer: "12" },
        { prompt: "What is \\(\\sqrt[4]{1296}\\)?", answer: "6" },
        { prompt: "What is \\(\\sqrt[3]{0.125} + \\sqrt[3]{0.064}\\)?", answer: "0.9", method: "\\(0.5 + 0.4 = 0.9\\)." },
      ],
      pyqExampleId: "19a3294c-4ef5-46aa-87af-a590cd8e1afb",
      traps: [
        {
          title: "Too many decimal places in a cube root",
          body:
            "\\(\\sqrt[3]{0.008}\\) is \\(0.2\\), not \\(0.02\\). A cube root has one third as many decimal places as the number, so three places become one.",
        },
        {
          title: "Mixing up the 2 and 8 endings",
          body:
            "A cube that ends in 8 has a root that ends in 2: \\(\\sqrt[3]{1728} = 12\\), not 18. A cube that ends in 2 has a root that ends in 8.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbsiro-percent",
      name: "A percentage minus a product of roots",
      intuition:
        "These questions join two small jobs with one minus sign: a percentage of a number, and a fraction times two roots. Work each job on its own and then subtract. The answer is often negative, because the root product is usually the bigger part.",
      definition:
        "- **Percentage of a number:** \\(x\\%\\) of \\(N\\) is \\(\\frac{x \\times N}{100}\\). Split awkward ones: 15% of 60 is 10% plus 5%, that is \\(6 + 3 = 9\\).\n" +
        "- **The product part:** replace each root by its value, then cancel the fraction against one of the roots.\n" +
        "- **Grouping:** in 'x% of N minus a product = y', the percentage covers only \\(N\\). Take the percentage, work out the product, then subtract.\n" +
        "- **Fast check:** if the product is bigger than the percentage, \\(y\\) is negative, so every positive option is out.",
      formula: {
        label: "Percentage minus a root product",
        latex: "y = \\frac{x}{100} \\times N - \\frac{p}{q} \\times \\sqrt[3]{a^3} \\times \\sqrt{b^2} = \\frac{xN}{100} - \\frac{p}{q}ab",
      },
      authoredExample: {
        prompt: "If \\(35\\% \\text{ of } 60 - \\frac{3}{8} \\times \\sqrt[3]{512} \\times \\sqrt{81} = y\\), find \\(y\\).",
        steps: [
          "Percentage: \\(35\\%\\) of 60 is \\(\\frac{35 \\times 60}{100} = 21\\).",
          "Roots: \\(\\sqrt[3]{512} = 8\\) and \\(\\sqrt{81} = 9\\).",
          "Product: \\(\\frac{3}{8} \\times 8 \\times 9 = 27\\).",
          "\\(y = 21 - 27 = -6\\). The product is bigger, so a negative answer is expected.",
        ],
        answer: "\\(-6\\)",
      },
      selfCheckExample: {
        prompt: "If \\(12\\% \\text{ of } 150 - \\frac{2}{5} \\times \\sqrt[3]{125} \\times \\sqrt{64} = y\\), find \\(y\\).",
        steps: [
          "\\(12\\%\\) of 150 is 18.",
          "\\(\\frac{2}{5} \\times 5 \\times 8 = 16\\).",
          "\\(y = 18 - 16 = 2\\).",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "What is 15% of 140?", answer: "21", method: "10% is 14 and 5% is 7, so 21." },
        { prompt: "What is \\(\\frac{5}{9} \\times \\sqrt[3]{729} \\times \\sqrt{16}\\)?", answer: "20", method: "\\(\\frac{5}{9} \\times 9 \\times 4 = 20\\)." },
        {
          prompt: "If \\(40\\% \\text{ of } 45 - \\frac{1}{2} \\times \\sqrt[3]{64} \\times \\sqrt{100} = y\\), find \\(y\\).",
          answer: "\\(-2\\)",
          method: "\\(40\\%\\) of 45 is 18 and \\(\\frac{1}{2} \\times 4 \\times 10 = 20\\), so \\(y = -2\\).",
        },
      ],
      pyqExampleId: "6be096f3-d688-4867-9d70-97161833dd02",
      traps: [
        {
          title: "Taking the percentage of the whole line",
          body:
            "In '20% of 50 minus \\(3 \\times 2\\)', the percentage covers only the 50: \\(10 - 6 = 4\\). Taking 20% of \\(50 - 6 = 44\\) gives 8.8, which no option matches.",
        },
        {
          title: "Losing the minus sign of the answer",
          body:
            "When the product is the bigger part, \\(y\\) is negative: \\(6 - 14 = -8\\). Writing 8 drops the sign, and the sign is the whole point of the subtraction.",
        },
      ],
    },
  ],
};
