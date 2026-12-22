import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_AI_THREE_NOTE: SubtopicNote = {
  subtopicName: "Identities in Three Variables",
  title: "Identities in Three Variables",
  oneLineDefinition:
    "With three letters, the square of a + b + c and one factorisation of a³ + b³ + c³ − 3abc do almost all the work, and the case a + b + c = 0 turns a sum of three cubes into three times a product.",
  whyItMatters:
    "Six questions in the bank: two EASY, three MODERATE and the chapter's only HARD row. Three have a sum of zero hiding in them, two use the full factorisation (one as a long decimal fraction that collapses to a + b + c), and one is a chain of three equal expressions. Spotting the pattern is the whole question; the arithmetic left after it is short.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbaith-factor",
      name: "The factor form of a³ + b³ + c³ − 3abc",
      intuition:
        "Squaring a + b + c gives the three squares plus twice the three pair products, so any two of sum, sum of squares and pair products give the third. The sum of three cubes then splits into two factors: the sum itself, and the sum of squares less the pair products. A fraction that puts one of those factors on top and the other underneath simply leaves a + b + c.",
      definition:
        "- **Square of three terms:** \\((a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)\\).\n" +
        "- So \\(ab + bc + ca = \\frac{(a + b + c)^2 - (a^2 + b^2 + c^2)}{2}\\).\n" +
        "- **Cube identity:** \\(a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)\\).\n" +
        "- To find the sum of the cubes, add the \\(3abc\\) back: \\(a^3 + b^3 + c^3 = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca) + 3abc\\).\n" +
        "- **Two-term cousins:** \\(\\frac{a^3 + b^3}{a^2 - ab + b^2} = a + b\\) and \\(\\frac{a^3 - b^3}{a^2 + ab + b^2} = a - b\\).\n" +
        "- **Speed move:** in a long decimal fraction, multiply one pair (say the first two numbers) and see whether that product is printed in the denominator. If it is, the answer is the plain sum of the numbers.",
      formula: {
        label: "Three-term square and the cube identity",
        latex:
          "(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca) \\qquad a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)",
      },
      authoredExample: {
        prompt:
          "If \\(a + b + c = 12\\), \\(a^2 + b^2 + c^2 = 50\\) and \\(abc = 60\\), find \\(a^3 + b^3 + c^3\\).",
        steps: [
          "Pair products: \\(ab + bc + ca = \\frac{144 - 50}{2} = 47\\).",
          "\\(a^3 + b^3 + c^3 - 3abc = 12 \\times (50 - 47) = 36\\).",
          "Add back \\(3abc = 180\\): \\(a^3 + b^3 + c^3 = 36 + 180 = 216\\).",
          "Check: 3, 4 and 5 fit all three givens, and \\(27 + 64 + 125 = 216\\).",
        ],
        answer: "216",
      },
      selfCheckExample: {
        prompt: "If \\(x + y + z = 8\\) and \\(xy + yz + zx = 19\\), find \\(x^2 + y^2 + z^2\\).",
        steps: ["\\(x^2 + y^2 + z^2 = 8^2 - 2 \\times 19 = 64 - 38 = 26\\)."],
        answer: "26",
      },
      practiceSet: [
        {
          prompt:
            "Simplify \\(\\frac{3.4^3 + 2.1^3 + 1.5^3 - 3 \\times 3.4 \\times 2.1 \\times 1.5}{3.4^2 + 2.1^2 + 1.5^2 - 3.4 \\times 2.1 - 2.1 \\times 1.5 - 1.5 \\times 3.4}\\).",
          answer: "\\(3.4 + 2.1 + 1.5 = 7\\)",
        },
        {
          prompt: "If \\(a + b + c = 9\\) and \\(ab + bc + ca = 26\\), find \\(a^2 + b^2 + c^2\\).",
          answer: "\\(81 - 52 = 29\\)",
        },
        {
          prompt: "If \\(a + b + c = 6\\), \\(a^2 + b^2 + c^2 = 14\\) and \\(abc = 6\\), find \\(a^3 + b^3 + c^3\\).",
          answer: "Pair products 11, so \\(6 \\times 3 + 18 = 36\\)",
        },
        {
          prompt: "Simplify \\(\\frac{7.3^3 + 2.7^3}{7.3^2 - 7.3 \\times 2.7 + 2.7^2}\\).",
          answer: "\\(7.3 + 2.7 = 10\\)",
        },
      ],
      pyqExampleId: "90fc7615-2954-4a46-8f57-4efc17d8684c",
      traps: [
        {
          title: "Stopping before adding 3abc back",
          body:
            "The factor form gives \\(a^3 + b^3 + c^3 - 3abc\\). To report the sum of the cubes alone, add \\(3abc\\) to it; the unfinished number is often among the options.",
        },
        {
          title: "Mixing up the signs of the pair products",
          body:
            "The square of \\(a + b + c\\) has \\(+2(ab + bc + ca)\\), while the second factor of the cube identity has \\(-ab - bc - ca\\) with no 2.",
        },
        {
          title: "Not halving to get the pair products",
          body:
            "\\((a + b + c)^2 - (a^2 + b^2 + c^2)\\) is twice \\(ab + bc + ca\\). With a sum of 9 and squares adding to 29, the pair products are 26, not 52.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbaith-zero",
      name: "When a + b + c = 0, a³ + b³ + c³ = 3abc",
      intuition:
        "Put a + b + c = 0 into the cube identity. The right side has a + b + c as a factor, so it becomes zero, and a³ + b³ + c³ − 3abc = 0. A sum of three big cubes then shrinks to three times one product, which is much easier to work out.",
      definition:
        "- **Rule:** if \\(a + b + c = 0\\), then \\(a^3 + b^3 + c^3 = 3abc\\).\n" +
        "- **Spot it:** add the three bases before anything else. Numbers like 55, \\(-30\\), \\(-25\\), or expressions like \\((x - y), (y - z), (z - x)\\), add to zero.\n" +
        "- **Hidden cubes:** \\(8k^3 = (2k)^3\\) and \\(27k^3 = (3k)^3\\). If the right side reads \\(6 \\times\\) a product, the 2 belongs inside one of the bases.\n" +
        "- **In an equation:** \\(a^3 + b^3 + c^3 = 3abc\\) holds when \\(a + b + c = 0\\) or when \\(a = b = c\\). Set the sum to zero and solve, then test the equal case so you do not miss a root or keep a false one.\n" +
        "- **Speed move:** the sign of \\(3abc\\) follows the count of negative bases. One or three negative bases make it negative; two make it positive.",
      formula: {
        label: "Sum of three cubes when the sum is zero",
        latex: "a + b + c = 0 \\;\\Rightarrow\\; a^3 + b^3 + c^3 = 3abc",
      },
      authoredExample: {
        prompt: "Find \\(40^3 - 25^3 - 15^3\\).",
        steps: [
          "Take \\(a = 40\\), \\(b = -25\\), \\(c = -15\\). Their sum is 0.",
          "So the value is \\(3abc = 3 \\times 40 \\times (-25) \\times (-15) = 3 \\times 15000 = 45000\\).",
          "Check: \\(64000 - 15625 - 3375 = 45000\\).",
        ],
        answer: "45000",
      },
      selfCheckExample: {
        prompt: "If \\(a = 5\\), \\(b = 3\\) and \\(c = 2\\), find \\((a - b)^3 + (b - c)^3 + (c - a)^3\\).",
        steps: [
          "The bases are 2, 1 and \\(-3\\), which add to 0.",
          "So the value is \\(3 \\times 2 \\times 1 \\times (-3) = -18\\).",
        ],
        answer: "\\(-18\\)",
      },
      practiceSet: [
        { prompt: "Find \\(12^3 - 7^3 - 5^3\\).", answer: "\\(3 \\times 12 \\times 7 \\times 5 = 1260\\)" },
        {
          prompt: "If \\(x + y + z = 0\\) and none of them is 0, find \\(\\frac{x^3 + y^3 + z^3}{xyz}\\).",
          answer: "3",
        },
        {
          prompt:
            "Solve \\((2x - 3)^3 + (x + 1)^3 + (4 - 6x)^3 = 3(2x - 3)(x + 1)(4 - 6x)\\).",
          answer: "The sum \\(2 - 3x = 0\\) gives \\(x = \\frac{2}{3}\\); the equal case has no solution",
        },
        {
          prompt: "Find \\(\\frac{0.6^3 + 0.2^3 - 0.8^3}{0.6 \\times 0.2 \\times 0.8}\\).",
          answer: "\\(0.6 + 0.2 - 0.8 = 0\\), so the top is \\(3 \\times 0.6 \\times 0.2 \\times (-0.8)\\) and the value is \\(-3\\)",
        },
      ],
      pyqExampleId: "22438ec8-7957-474b-a99e-3695a94cd43b",
      traps: [
        {
          title: "Missing a hidden cube",
          body:
            "\\(8(3x - 4)^3\\) is \\((6x - 8)^3\\). The base to add is \\(6x - 8\\), and the 6 in front of the product on the right is \\(3 \\times 2\\).",
        },
        {
          title: "Getting the sign of the product wrong",
          body:
            "In \\(40^3 - 25^3 - 15^3\\) two bases are negative, so \\(3abc\\) is positive. Check the sign before picking between two options that differ only by it.",
        },
        {
          title: "Using 3abc when the sum is not zero",
          body:
            "For 4, 3 and 2 the sum is 9, not 0. The sum of cubes is 99, while \\(3abc\\) is 72. Add the bases first, every time.",
        },
        {
          title: "Forgetting the equal case in an equation",
          body:
            "\\(a^3 + b^3 + c^3 = 3abc\\) is also true when \\(a = b = c\\). Test that case after solving the sum, and keep its root only if all three bases really are equal there.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbaith-cyclic",
      name: "A chain of three equal expressions",
      intuition:
        "When three expressions that cycle through the same letters are all equal, subtract them two at a time. Each difference of letters turns into another difference of letters divided by a product. Multiply the three results and the same three differences appear on both sides, so they cancel and only the product of the letters is left.",
      definition:
        "- **Setup:** \\(x + \\frac{k}{y} = y + \\frac{k}{z} = z + \\frac{k}{x}\\), with \\(x, y, z\\) all different.\n" +
        "- **Step 1:** from the first two, \\(x - y = \\frac{k}{z} - \\frac{k}{y} = \\frac{k(y - z)}{yz}\\). Write the other two pairs the same way.\n" +
        "- **Step 2:** multiply the three lines. The product \\((x - y)(y - z)(z - x)\\) appears on both sides and is not 0, because the letters are all different.\n" +
        "- **Result:** \\((xyz)^2 = k^3\\), so \\(xyz = \\pm\\sqrt{k^3}\\). With \\(k = 1\\), \\(xyz = \\pm 1\\).\n" +
        "- **Speed move:** remember the result, not the algebra: product squared equals k cubed. Then pick the option with both signs.\n" +
        "- **When it breaks:** if two letters are equal, a difference is 0 and you cannot cancel it. The rule needs all three different.",
      formula: {
        label: "Three equal cyclic expressions",
        latex: "x + \\frac{k}{y} = y + \\frac{k}{z} = z + \\frac{k}{x} \\;\\Rightarrow\\; (xyz)^2 = k^3",
      },
      authoredExample: {
        prompt:
          "If \\(a + \\frac{4}{b} = b + \\frac{4}{c} = c + \\frac{4}{a}\\) and a, b, c are all different, find \\(abc\\).",
        steps: [
          "\\(a - b = \\frac{4}{c} - \\frac{4}{b} = \\frac{4(b - c)}{bc}\\). Likewise \\(b - c = \\frac{4(c - a)}{ca}\\) and \\(c - a = \\frac{4(a - b)}{ab}\\).",
          "Multiply: \\((a - b)(b - c)(c - a) = \\frac{64(b - c)(c - a)(a - b)}{a^2b^2c^2}\\).",
          "The three differences are not 0, so they cancel: \\(a^2b^2c^2 = 64\\) and \\(abc = \\pm 8\\).",
        ],
        answer: "\\(\\pm 8\\)",
      },
      selfCheckExample: {
        prompt:
          "If \\(x + \\frac{9}{y} = y + \\frac{9}{z} = z + \\frac{9}{x}\\) for three different numbers x, y, z, find \\((xyz)^2\\).",
        steps: ["\\((xyz)^2 = 9^3 = 729\\)."],
        answer: "729",
      },
      practiceSet: [
        {
          prompt:
            "If \\(x + \\frac{16}{y} = y + \\frac{16}{z} = z + \\frac{16}{x}\\) for three different numbers x, y, z, find \\(xyz\\).",
          answer: "\\((xyz)^2 = 4096\\), so \\(\\pm 64\\)",
        },
        {
          prompt:
            "If \\(x + \\frac{25}{y} = y + \\frac{25}{z} = z + \\frac{25}{x}\\) for three different numbers x, y, z, find \\((xyz)^2\\).",
          answer: "\\(25^3 = 15625\\)",
        },
        {
          prompt:
            "If \\(x + \\frac{1}{4y} = y + \\frac{1}{4z} = z + \\frac{1}{4x}\\) for three different numbers x, y, z, find \\(xyz\\).",
          answer: "\\((xyz)^2 = \\frac{1}{64}\\), so \\(\\pm \\frac{1}{8}\\)",
        },
      ],
      pyqExampleId: "ee47c743-1ad0-49bb-bd86-db50afe5db96",
      traps: [
        {
          title: "Cancelling differences that could be zero",
          body:
            "The cancelling step divides by \\((x - y)(y - z)(z - x)\\). That is allowed only because the stem says the three letters are all different.",
        },
        {
          title: "Keeping only the plus sign",
          body:
            "\\((xyz)^2 = 1\\) gives \\(xyz = 1\\) or \\(-1\\). The option written with \\(\\pm\\) is the one that matches.",
        },
        {
          title: "Squaring k instead of cubing it",
          body:
            "Each of the three lines brings one k, so their product carries \\(k^3\\). With k = 4, \\((abc)^2 = 64\\), not 16.",
        },
      ],
    },
  ],
};
