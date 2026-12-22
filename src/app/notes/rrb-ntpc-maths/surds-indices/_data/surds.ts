import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_SI_SURDS_NOTE: SubtopicNote = {
  subtopicName: "Surds and Identity Shortcuts",
  title: "Surds and Identity Shortcuts",
  oneLineDefinition:
    "When the numbers are large or carry a square root, an algebra identity usually cancels most of the work, so spot the pattern before you start calculating.",
  whyItMatters:
    "Six questions in the bank, two EASY and four MODERATE, the hardest corner of the chapter. Three use a factor identity to cancel a large denominator, two work with conjugate surds, and one finds the square root of a surd. Worked digit by digit, any of them takes minutes; with the right identity each takes a few lines.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbsisu-identity",
      name: "Factor identities that cancel a denominator",
      intuition:
        "A fraction such as (a³ + b³) over (a² − ab + b²) looks like heavy arithmetic, but the top is exactly the bottom times (a + b). Once you see the pattern, a page of multiplication becomes one addition.",
      definition:
        "- **The three factor identities:** \\(a^3 + b^3 = (a + b)(a^2 - ab + b^2)\\), \\(a^3 - b^3 = (a - b)(a^2 + ab + b^2)\\) and \\(a^2 - b^2 = (a - b)(a + b)\\).\n" +
        "- **So** \\(\\frac{a^3 + b^3}{a^2 - ab + b^2} = a + b\\) and \\(\\frac{a^3 - b^3}{a^2 + ab + b^2} = a - b\\).\n" +
        "- **Match the signs:** a sum of cubes cancels with minus \\(ab\\) in the middle; a difference of cubes with plus \\(ab\\). Read the middle sign first: if it does not match, nothing cancels and you must calculate.\n" +
        "- **A scaled denominator:** if the bottom is written with \\(\\frac{a}{10}\\) and \\(\\frac{b}{10}\\), every term in it is a hundredth of the matching term, so the answer is \\(100(a + b)\\).\n" +
        "- **Decimals squared:** \\(0.9^2 - 0.5^2 = (0.9 - 0.5)(0.9 + 0.5) = 0.4 \\times 1.4 = 0.56\\).",
      formula: {
        label: "Factor identities",
        latex: "\\frac{a^3 + b^3}{a^2 - ab + b^2} = a + b \\qquad \\frac{a^3 - b^3}{a^2 + ab + b^2} = a - b \\qquad a^2 - b^2 = (a - b)(a + b)",
      },
      authoredExample: {
        prompt: "Simplify \\(\\frac{643^3 - 357^3}{643^2 + 643 \\times 357 + 357^2} \\div 13\\).",
        steps: [
          "The top is a difference of cubes and the middle term of the bottom is plus \\(ab\\), so the identity cancels.",
          "The fraction is \\(a - b = 643 - 357 = 286\\).",
          "\\(286 \\div 13 = 22\\).",
        ],
        answer: "22",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\frac{1.3^2 - 0.7^2}{0.12}\\).",
        steps: [
          "\\(1.3^2 - 0.7^2 = (1.3 - 0.7)(1.3 + 0.7) = 0.6 \\times 2 = 1.2\\).",
          "\\(\\frac{1.2}{0.12} = 10\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "What is \\(\\frac{48^3 + 52^3}{48^2 - 48 \\times 52 + 52^2}\\)?", answer: "100" },
        { prompt: "What is \\(101^2 - 99^2\\)?", answer: "400", method: "\\((101 - 99)(101 + 99) = 2 \\times 200 = 400\\)." },
        { prompt: "What is \\(\\frac{61^3 - 39^3}{61^2 + 61 \\times 39 + 39^2}\\)?", answer: "22" },
      ],
      pyqExampleId: "218cf750-05c0-4136-8481-da95bec9626c",
      traps: [
        {
          title: "Pairing a sum of cubes with plus ab",
          body:
            "\\(a^3 + b^3\\) cancels only with \\(a^2 - ab + b^2\\). Over \\(a^2 + ab + b^2\\) there is no shortcut, and writing \\(a + b\\) there gives a wrong answer.",
        },
        {
          title: "Missing the factor of 100",
          body:
            "If the top is \\(46^3 + 54^3\\) but the bottom is \\(4.6^2 - 4.6 \\times 5.4 + 5.4^2\\), each term in the bottom is a hundredth of the matching term, so the value is \\(100 \\times (46 + 54) = 10000\\), not 100.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbsisu-conjugate",
      name: "Conjugate surds: their sum and product",
      intuition:
        "Two surds like 4 + √7 and 4 − √7 are conjugates. Multiply them and the root terms cancel; add them and the root terms cancel again. Most surd questions turn easy once you work with that sum and that product instead of the two separate values.",
      definition:
        "- **Product of conjugates:** \\((p + \\sqrt{q})(p - \\sqrt{q}) = p^2 - q\\), a number with no root.\n" +
        "- **Rationalising:** \\(\\frac{1}{p + \\sqrt{q}} = \\frac{p - \\sqrt{q}}{p^2 - q}\\).\n" +
        "- **A fraction and its reciprocal:** if \\(a = \\frac{p + \\sqrt{q}}{p - \\sqrt{q}}\\) and \\(b = \\frac{p - \\sqrt{q}}{p + \\sqrt{q}}\\), then \\(ab = 1\\) and \\(a + b = \\frac{2(p^2 + q)}{p^2 - q}\\).\n" +
        "- **From the sum and product to squares:** \\(a^2 + b^2 = (a + b)^2 - 2ab\\).\n" +
        "- **Under a cube root:** if \\(x^3\\) and \\(y^3\\) are conjugates, then \\(x^3 + y^3\\) and \\(x^3 y^3\\) are plain numbers, so work with them and never find \\(x\\) itself.\n" +
        "- **Fast route:** rewrite what the question asks in terms of \\(a + b\\) and \\(ab\\) before you calculate anything.",
      formula: {
        label: "Conjugate surds",
        latex: "(p + \\sqrt{q})(p - \\sqrt{q}) = p^2 - q \\qquad \\frac{1}{p + \\sqrt{q}} = \\frac{p - \\sqrt{q}}{p^2 - q} \\qquad a^2 + b^2 = (a + b)^2 - 2ab",
      },
      authoredExample: {
        prompt: "If \\(a = \\frac{2 + \\sqrt{3}}{2 - \\sqrt{3}}\\) and \\(b = \\frac{2 - \\sqrt{3}}{2 + \\sqrt{3}}\\), find \\(a^2 + b^2\\).",
        steps: [
          "\\(b\\) is \\(a\\) upside down, so \\(ab = 1\\).",
          "\\(a + b = \\frac{(2 + \\sqrt{3})^2 + (2 - \\sqrt{3})^2}{(2 - \\sqrt{3})(2 + \\sqrt{3})} = \\frac{(7 + 4\\sqrt{3}) + (7 - 4\\sqrt{3})}{4 - 3} = 14\\).",
          "\\(a^2 + b^2 = 14^2 - 2 \\times 1 = 194\\).",
        ],
        answer: "194",
      },
      selfCheckExample: {
        prompt: "Find \\((5 + 2\\sqrt{6})(5 - 2\\sqrt{6}) + (5 + 2\\sqrt{6}) + (5 - 2\\sqrt{6})\\).",
        steps: [
          "Product: \\(25 - 24 = 1\\).",
          "Sum: the root terms cancel, leaving 10.",
          "Total: \\(1 + 10 = 11\\).",
        ],
        answer: "11",
      },
      practiceSet: [
        { prompt: "What is \\((6 + \\sqrt{11})(6 - \\sqrt{11})\\)?", answer: "25" },
        { prompt: "Write \\(\\frac{1}{3 + \\sqrt{8}}\\) with no root in the denominator.", answer: "\\(3 - \\sqrt{8}\\)", method: "\\(\\frac{3 - \\sqrt{8}}{9 - 8} = 3 - \\sqrt{8}\\)." },
        { prompt: "If \\(a + b = 9\\) and \\(ab = 2\\), what is \\(a^2 + b^2\\)?", answer: "77", method: "\\(81 - 4 = 77\\)." },
      ],
      pyqExampleId: "64b01315-f0e3-4ac8-8f81-8f9b0c54e3b3",
      traps: [
        {
          title: "Taking the square of the sum for the sum of squares",
          body:
            "\\(a^2 + b^2\\) is \\((a + b)^2 - 2ab\\). Using \\((a + b)^2\\) alone overshoots by \\(2ab\\).",
        },
        {
          title: "Forgetting the new denominator when rationalising",
          body:
            "\\(\\frac{1}{3 + \\sqrt{5}} = \\frac{3 - \\sqrt{5}}{9 - 5} = \\frac{3 - \\sqrt{5}}{4}\\). Writing just \\(3 - \\sqrt{5}\\) is right only when \\(p^2 - q = 1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbsisu-sqrt",
      name: "The square root of a surd",
      intuition:
        "A number like 11 + 6√2 is often a perfect square in disguise: (3 + √2)² = 9 + 2 + 6√2. Once you write it that way, the outer square root comes off at once.",
      definition:
        "- **The pattern:** \\((\\sqrt{x} + \\sqrt{y})^2 = x + y + 2\\sqrt{xy}\\). So to find \\(\\sqrt{A + 2\\sqrt{B}}\\), look for two numbers that add to \\(A\\) and multiply to \\(B\\).\n" +
        "- **Bring the root term to the form \\(2\\sqrt{B}\\) first:** \\(6\\sqrt{2} = 2\\sqrt{18}\\) and \\(4\\sqrt{3} = 2\\sqrt{12}\\).\n" +
        "- **Example:** \\(11 + 6\\sqrt{2} = 11 + 2\\sqrt{18}\\); \\(9 + 2 = 11\\) and \\(9 \\times 2 = 18\\), so \\(\\sqrt{11 + 6\\sqrt{2}} = 3 + \\sqrt{2}\\).\n" +
        "- **With a minus:** \\(\\sqrt{A - 2\\sqrt{B}} = \\sqrt{x} - \\sqrt{y}\\), with the larger number first so the result is positive.\n" +
        "- **Then rationalise** with the conjugate: \\(\\frac{1}{\\sqrt{x} + \\sqrt{y}} = \\frac{\\sqrt{x} - \\sqrt{y}}{x - y}\\).\n" +
        "- **Fast check:** square your answer and see that it gives the number back.",
      formula: {
        label: "Square root of a surd",
        latex: "\\sqrt{x + y + 2\\sqrt{xy}} = \\sqrt{x} + \\sqrt{y} \\qquad \\sqrt{x + y - 2\\sqrt{xy}} = \\sqrt{x} - \\sqrt{y}\\ (x > y)",
      },
      authoredExample: {
        prompt: "If \\(t - 5 = 2\\sqrt{6}\\), find \\(\\sqrt{t} + \\frac{1}{\\sqrt{t}}\\).",
        steps: [
          "\\(t = 5 + 2\\sqrt{6}\\). Two numbers that add to 5 and multiply to 6 are 3 and 2, so \\(t = (\\sqrt{3} + \\sqrt{2})^2\\) and \\(\\sqrt{t} = \\sqrt{3} + \\sqrt{2}\\).",
          "\\(\\frac{1}{\\sqrt{3} + \\sqrt{2}} = \\frac{\\sqrt{3} - \\sqrt{2}}{3 - 2} = \\sqrt{3} - \\sqrt{2}\\).",
          "Add: \\((\\sqrt{3} + \\sqrt{2}) + (\\sqrt{3} - \\sqrt{2}) = 2\\sqrt{3}\\).",
        ],
        answer: "\\(2\\sqrt{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sqrt{8 + 2\\sqrt{15}}\\).",
        steps: [
          "Two numbers that add to 8 and multiply to 15 are 5 and 3.",
          "So the root is \\(\\sqrt{5} + \\sqrt{3}\\). Check: \\((\\sqrt{5} + \\sqrt{3})^2 = 8 + 2\\sqrt{15}\\).",
        ],
        answer: "\\(\\sqrt{5} + \\sqrt{3}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\sqrt{7 + 2\\sqrt{10}}\\).", answer: "\\(\\sqrt{5} + \\sqrt{2}\\)" },
        { prompt: "Find \\(\\sqrt{12 - 2\\sqrt{35}}\\).", answer: "\\(\\sqrt{7} - \\sqrt{5}\\)", method: "7 and 5 add to 12 and multiply to 35; the larger goes first." },
        { prompt: "Find \\(\\sqrt{6 + 4\\sqrt{2}}\\).", answer: "\\(2 + \\sqrt{2}\\)", method: "\\(4\\sqrt{2} = 2\\sqrt{8}\\); 4 and 2 add to 6 and multiply to 8, so \\(\\sqrt{4} + \\sqrt{2}\\)." },
      ],
      pyqExampleId: "fe58bbd5-0fdc-4ba5-9f22-0a20360d4a4a",
      traps: [
        {
          title: "Taking the root of each part separately",
          body:
            "\\(\\sqrt{7 + 2\\sqrt{10}}\\) is not \\(\\sqrt{7} + \\sqrt{2\\sqrt{10}}\\). A square root does not split over a plus sign; find two numbers that add to 7 and multiply to 10, which gives \\(\\sqrt{5} + \\sqrt{2}\\).",
        },
        {
          title: "Putting the smaller number first after a minus",
          body:
            "\\(\\sqrt{9 - 2\\sqrt{14}}\\) is \\(\\sqrt{7} - \\sqrt{2}\\), not \\(\\sqrt{2} - \\sqrt{7}\\). A square root is never negative, so the larger number goes first.",
        },
      ],
    },
  ],
};
