import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_AI_CUBES_NOTE: SubtopicNote = {
  subtopicName: "Cubes and Three Variables",
  title: "Cubes and Three Variables",
  oneLineDefinition:
    "Cube identities and three-letter identities both start the same way: find the product terms with a square identity first, then put them into one fixed formula.",
  whyItMatters:
    "Six questions in the bank, three EASY and three MODERATE, all from the 2025 shifts. Four are about two numbers, one of them built from surds: the sum or difference of their cubes, a product found from a difference of cubes, or a sum of cubes divided by the sum. Two are about three numbers: the square of a sum with a minus sign in it, and the sum of three cubes from the sum, the squares and the product.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslaicu-cube",
      name: "Cube of a sum or difference, and a sum of cubes",
      intuition:
        "Cubing a + b gives the two cubes plus some mixed terms, and the mixed terms always group into 3ab times (a + b). So if you know the sum and the product, you know everything: the cubes are the cube of the sum with that mixed part taken away.",
      definition:
        "- **Cube of a sum**: \\((a + b)^3 = a^3 + b^3 + 3ab(a + b)\\), so \\(a^3 + b^3 = (a + b)^3 - 3ab(a + b)\\).\n" +
        "- **Cube of a difference**: \\((a - b)^3 = a^3 - b^3 - 3ab(a - b)\\), so \\(a^3 - b^3 = (a - b)^3 + 3ab(a - b)\\).\n" +
        "- **As factors**: \\(a^3 + b^3 = (a + b)(a^2 - ab + b^2)\\) and \\(a^3 - b^3 = (a - b)(a^2 + ab + b^2)\\). So \\(\\frac{a^3 + b^3}{a + b} = a^2 - ab + b^2\\).\n" +
        "- **Missing product**: if the question gives \\(a + b\\) and \\(a^2 + b^2\\) instead of ab, get ab from the squares page first: \\(2ab = (a + b)^2 - (a^2 + b^2)\\).\n" +
        "- **Working backwards**: given \\(a - b\\) and \\(a^3 - b^3\\), the second line gives \\(3ab(a - b)\\) as the gap between them, and ab follows.\n" +
        "- **Surds**: for \\((\\sqrt{2} + 1)^3\\), use the cube of a sum with \\(a^3 = 2\\sqrt{2}\\) and \\(b^3 = 1\\), then collect the whole numbers and the surds separately.\n" +
        "- **Fast check**: when sum and difference are both given, solve for the two numbers and cube them. Safe every time; with a sum and product, it is safe only if you can see a whole-number pair.",
      formula: {
        label: "Cubes of a sum and a difference, and their factors",
        latex: "a^3 + b^3 = (a + b)^3 - 3ab(a + b) \\qquad a^3 - b^3 = (a - b)^3 + 3ab(a - b) \\qquad a^3 \\pm b^3 = (a \\pm b)(a^2 \\mp ab + b^2)",
        symbols: [
          { symbol: "a, b", meaning: "the two numbers" },
          { symbol: "3ab(a + b)", meaning: "the mixed part of the cube of a sum" },
        ],
      },
      authoredExample: {
        prompt: "If \\(a + b = 10\\) and \\(a^2 + b^2 = 58\\), find \\(a^3 + b^3\\).",
        steps: [
          "The product is missing, so find it first: \\(2ab = 100 - 58 = 42\\), so \\(ab = 21\\).",
          "\\(a^3 + b^3 = 10^3 - 3 \\times 21 \\times 10 = 1000 - 630 = 370\\).",
          "Check: 7 and 3 add to 10 and give \\(49 + 9 = 58\\), and \\(343 + 27 = 370\\).",
        ],
        answer: "370",
      },
      selfCheckExample: {
        prompt: "If \\(x - y = 3\\) and \\(xy = 10\\), find \\(x^3 - y^3\\).",
        steps: [
          "\\(x^3 - y^3 = (x - y)^3 + 3xy(x - y) = 27 + 3 \\times 10 \\times 3\\).",
          "\\(= 27 + 90 = 117\\). Check: 5 and 2 give \\(125 - 8 = 117\\).",
        ],
        answer: "117",
      },
      practiceSet: [
        { prompt: "If \\(p + q = 8\\) and \\(pq = 15\\), find \\(p^3 + q^3\\).", answer: "152 (\\(512 - 360\\))" },
        { prompt: "If \\(m - n = 5\\) and \\(m^3 - n^3 = 335\\), find mn.", answer: "14 (\\(335 = 125 + 15mn\\))" },
        {
          prompt: "If \\(x + y = 14\\) and \\(x - y = 2\\), find \\(\\frac{x^3 + y^3}{x + y}\\).",
          answer: "52 (\\(x = 8, y = 6\\): \\(64 - 48 + 36\\))",
        },
        { prompt: "Find the value of \\((\\sqrt{2} + 1)^3\\).", answer: "\\(7 + 5\\sqrt{2}\\)" },
      ],
      pyqExampleId: "d0d8b678-18ee-476d-849a-7b38e093af5d",
      traps: [
        {
          title: "Cubing a sum as the sum of the cubes",
          body:
            "\\((a + b)^3\\) is not \\(a^3 + b^3\\). The mixed part \\(3ab(a + b)\\) is always there, and it is usually the bigger piece: for 7 and 3 it is 630 out of 1000.",
        },
        {
          title: "Getting the sign wrong in a³ − b³",
          body:
            "\\(a^3 - b^3 = (a - b)^3 + 3ab(a - b)\\), with a PLUS. For \\(x - y = 2\\) and \\(xy = 15\\), a minus gives \\(8 - 90 = -82\\) where the right answer is \\(8 + 90 = 98\\).",
        },
        {
          title: "Mixing up the signs inside the factor",
          body:
            "\\(a^3 + b^3 = (a + b)(a^2 - ab + b^2)\\): the sum of cubes has a minus in the middle of its second factor. The difference of cubes has a plus there.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslaicu-three",
      name: "Three letters: the square of a sum and the sum of cubes",
      intuition:
        "Squaring a + b + c gives each square once and each pair product twice. Three numbers have three pair products, ab, bc and ca, and SSC questions on three numbers always pass through that pair sum on the way to the answer.",
      definition:
        "- **Square of three terms**: \\((a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)\\).\n" +
        "- So \\(ab + bc + ca = \\frac{(a + b + c)^2 - (a^2 + b^2 + c^2)}{2}\\).\n" +
        "- **A minus sign**: for \\((a + b - c)^2\\), replace c by \\(-c\\). Every pair that holds c changes sign: \\(a^2 + b^2 + c^2 + 2ab - 2bc - 2ca\\).\n" +
        "- **Sum of three cubes**: \\(a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)\\). So the sum of the cubes is \\(3abc\\) plus that product.\n" +
        "- **The zero case**: if \\(a + b + c = 0\\), the right side is 0, so \\(a^3 + b^3 + c^3 = 3abc\\). Use this only when the sum is exactly zero.\n" +
        "- **Order of work**: sum and squares give the pair sum, then the pair sum and the product give the cubes. Never try to find the three numbers themselves.",
      formula: {
        label: "Square of three terms and the sum of three cubes",
        latex: "(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca) \\qquad a^3 + b^3 + c^3 = 3abc + (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)",
      },
      authoredExample: {
        prompt:
          "Three numbers add to 12, the sum of their squares is 50 and their product is 60. Find the sum of their products taken two at a time, and then the sum of their cubes.",
        steps: [
          "Pair sum: \\(\\frac{144 - 50}{2} = 47\\).",
          "Sum of cubes: \\(3 \\times 60 + 12 \\times (50 - 47) = 180 + 36 = 216\\).",
          "Check: 3, 4 and 5 fit (sum 12, squares 50, product 60), and \\(27 + 64 + 125 = 216\\).",
        ],
        answer: "47, then 216",
      },
      selfCheckExample: {
        prompt: "If \\(a^2 + b^2 + c^2 = 90\\) and \\(ab + bc + ca = 27\\), find \\((a + b + c)^2\\).",
        steps: ["\\((a + b + c)^2 = 90 + 2 \\times 27\\).", "\\(= 144\\)."],
        answer: "144",
      },
      practiceSet: [
        { prompt: "If \\(x + y + z = 9\\) and \\(xy + yz + zx = 26\\), find \\(x^2 + y^2 + z^2\\).", answer: "29 (\\(81 - 52\\))" },
        { prompt: "If \\(a^2 + b^2 + c^2 = 100\\) and \\(ab - bc - ca = 18\\), find \\((a + b - c)^2\\).", answer: "136 (\\(100 + 36\\))" },
        { prompt: "If \\(p + q + r = 0\\) and \\(pqr = -4\\), find \\(p^3 + q^3 + r^3\\).", answer: "\\(-12\\) (\\(3pqr\\))" },
        {
          prompt: "Three numbers add to 6, the sum of their squares is 14 and their product is 6. Find the sum of their cubes.",
          answer: "36 (pair sum 11, then \\(18 + 6 \\times 3\\))",
        },
      ],
      pyqExampleId: "bd3fb4ac-2356-4ca4-92cc-52870df17eb3",
      traps: [
        {
          title: "Forgetting to halve for the pair sum",
          body:
            "\\((a + b + c)^2 - (a^2 + b^2 + c^2)\\) is TWICE \\(ab + bc + ca\\). With sum 12 and squares 50, the pair sum is 47, not 94.",
        },
        {
          title: "Adding the products inside the bracket",
          body:
            "The bracket in the sum of three cubes is \\(a^2 + b^2 + c^2 - (ab + bc + ca)\\), squares MINUS the pair sum. Adding the pair sum there gives a value far too big.",
        },
        {
          title: "Using 3abc when the sum is not zero",
          body:
            "\\(a^3 + b^3 + c^3 = 3abc\\) holds only when \\(a + b + c = 0\\). For any other sum, the extra product \\((a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)\\) has to be added.",
        },
      ],
    },
  ],
};
