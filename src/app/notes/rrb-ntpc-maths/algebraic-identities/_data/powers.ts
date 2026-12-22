import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_AI_POWERS_NOTE: SubtopicNote = {
  subtopicName: "Cubes and Higher Powers of x ± 1/x",
  title: "Cubes and Higher Powers of x ± 1/x",
  oneLineDefinition:
    "When a number and its reciprocal are added or subtracted, their product is 1, so every higher power of the pair can be built from the first one by squaring, cubing and multiplying.",
  whyItMatters:
    "The biggest page of the chapter: nine questions from nine different shifts, one EASY and eight MODERATE. Four first make you find x + 1/x or x − 1/x from an equation, a surd or a fourth power, three cube the pair, and two climb to the fifth or sixth power. The same three lines of working solve all nine.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbaipo-square",
      name: "Squares of x ± 1/x, and finding x + 1/x",
      intuition:
        "x and 1/x multiply to 1. So when you square x + 1/x, the middle term 2 times x times 1/x is just 2, and the square is the sum of the two squares plus 2. Take the 2 away and you have the next rung of the ladder. Squaring again climbs one more rung. Most stems do not hand you x + 1/x directly, so the first job is to dig it out.",
      definition:
        "- **Squaring:** \\(x^2 + \\frac{1}{x^2} = \\left(x + \\frac{1}{x}\\right)^2 - 2 = \\left(x - \\frac{1}{x}\\right)^2 + 2\\).\n" +
        "- **Next rung:** \\(x^4 + \\frac{1}{x^4} = \\left(x^2 + \\frac{1}{x^2}\\right)^2 - 2\\).\n" +
        "- **Coming down:** from \\(x^2 + \\frac{1}{x^2} = k\\), \\(x + \\frac{1}{x} = \\pm\\sqrt{k + 2}\\) and \\(x - \\frac{1}{x} = \\pm\\sqrt{k - 2}\\). A condition such as \\(x > 0\\) or \\(x \\ge 1\\) picks the sign: for \\(x > 1\\), \\(x - \\frac{1}{x}\\) is positive.\n" +
        "- **From an equation:** \\(x^2 - kx + 1 = 0\\) divided by \\(x\\) gives \\(x + \\frac{1}{x} = k\\). \\(x^4 - kx^2 + 1 = 0\\) divided by \\(x^2\\) gives \\(x^2 + \\frac{1}{x^2} = k\\). This works only when the first and last numbers are equal.\n" +
        "- **From a surd:** if \\(x = 3 + 2\\sqrt{2}\\), then \\(\\frac{1}{x} = 3 - 2\\sqrt{2}\\), because \\((3 + 2\\sqrt{2})(3 - 2\\sqrt{2}) = 9 - 8 = 1\\). So \\(x + \\frac{1}{x} = 6\\). The swap is safe only when that product is 1.\n" +
        "- **Shifted letter:** if the stem asks about \\(p + 4\\) but the equation is in \\(p\\), put \\(y = p + 4\\), rewrite the equation in \\(y\\), and then divide by \\(y\\).",
      formula: {
        label: "Squares of x plus or minus its reciprocal",
        latex:
          "x^2 + \\frac{1}{x^2} = \\left(x + \\frac{1}{x}\\right)^2 - 2 = \\left(x - \\frac{1}{x}\\right)^2 + 2 \\qquad x^4 + \\frac{1}{x^4} = \\left(x^2 + \\frac{1}{x^2}\\right)^2 - 2",
      },
      authoredExample: {
        prompt: "If \\(x^2 - 8x + 1 = 0\\), find \\(x^2 + \\frac{1}{x^2}\\) and \\(x^4 + \\frac{1}{x^4}\\).",
        steps: [
          "Divide by \\(x\\) (x cannot be 0 here): \\(x - 8 + \\frac{1}{x} = 0\\), so \\(x + \\frac{1}{x} = 8\\).",
          "\\(x^2 + \\frac{1}{x^2} = 8^2 - 2 = 62\\).",
          "\\(x^4 + \\frac{1}{x^4} = 62^2 - 2 = 3844 - 2 = 3842\\).",
        ],
        answer: "62 and 3842",
      },
      selfCheckExample: {
        prompt: "If \\(x = 5 + 2\\sqrt{6}\\), find \\(x + \\frac{1}{x}\\).",
        steps: [
          "\\((5 + 2\\sqrt{6})(5 - 2\\sqrt{6}) = 25 - 24 = 1\\), so \\(\\frac{1}{x} = 5 - 2\\sqrt{6}\\).",
          "\\(x + \\frac{1}{x} = 10\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "If \\(x + \\frac{1}{x} = 7\\), find \\(x^2 + \\frac{1}{x^2}\\).", answer: "\\(49 - 2 = 47\\)" },
        { prompt: "If \\(x - \\frac{1}{x} = 3\\), find \\(x^2 + \\frac{1}{x^2}\\).", answer: "\\(9 + 2 = 11\\)" },
        {
          prompt: "If \\(x^2 + \\frac{1}{x^2} = 27\\) and \\(x > 1\\), find \\(x - \\frac{1}{x}\\).",
          answer: "\\(\\sqrt{27 - 2} = 5\\)",
        },
        {
          prompt: "If \\(x^2 + \\frac{1}{x^2} = 14\\) and \\(x > 0\\), find \\(x + \\frac{1}{x}\\).",
          answer: "\\(\\sqrt{14 + 2} = 4\\)",
        },
      ],
      pyqExampleId: "2e2530ac-1ff3-4c8c-ab5d-e31379f59534",
      traps: [
        {
          title: "Subtracting 2 for the minus form",
          body:
            "From \\(x - \\frac{1}{x} = 3\\), the sum of the squares is \\(9 + 2 = 11\\). The minus 2 belongs to the plus form only.",
        },
        {
          title: "Dividing an equation whose ends do not match",
          body:
            "\\(x^2 - 6x + 4 = 0\\) divided by \\(x\\) gives \\(x + \\frac{4}{x} = 6\\), not \\(x + \\frac{1}{x} = 6\\). The reciprocal rules need the first and last numbers to be equal.",
        },
        {
          title: "Ignoring the sign condition",
          body:
            "A square root has two signs. For a number between 0 and 1, \\(x - \\frac{1}{x}\\) is negative, so a stem that says \\(x \\ge 1\\) is telling you to take the positive root.",
        },
        {
          title: "Using the conjugate as the reciprocal when the product is not 1",
          body:
            "For \\(x = 3 + \\sqrt{5}\\), the product with \\(3 - \\sqrt{5}\\) is 4, so \\(\\frac{1}{x} = \\frac{3 - \\sqrt{5}}{4}\\), not \\(3 - \\sqrt{5}\\). Multiply the pair first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbaipo-cube",
      name: "Cubing x + 1/x and x − 1/x",
      intuition:
        "This is the cube of a sum with ab equal to 1. The middle part 3ab(a + b) becomes just 3 times the first value, so the cube of the pair minus 3 times the pair gives the sum of the cubes. For the minus form the sign flips and you add instead.",
      definition:
        "- **Plus form:** \\(x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right)\\). If \\(x + \\frac{1}{x} = k\\), the answer is \\(k^3 - 3k\\).\n" +
        "- **Minus form:** \\(x^3 - \\frac{1}{x^3} = \\left(x - \\frac{1}{x}\\right)^3 + 3\\left(x - \\frac{1}{x}\\right)\\). If \\(x - \\frac{1}{x} = k\\), the answer is \\(k^3 + 3k\\).\n" +
        "- **Factor form (a check):** \\(x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)\\left(x^2 + \\frac{1}{x^2} - 1\\right)\\) and \\(x^3 - \\frac{1}{x^3} = \\left(x - \\frac{1}{x}\\right)\\left(x^2 + \\frac{1}{x^2} + 1\\right)\\).\n" +
        "- **Read backwards:** if \\(x = a - \\frac{1}{a}\\), then \\(x^3 + 3x = a^3 - \\frac{1}{a^3}\\). If \\(x = a + \\frac{1}{a}\\), then \\(x^3 - 3x = a^3 + \\frac{1}{a^3}\\).\n" +
        "- **Partner that is not 1/x:** for \\(x + \\frac{1}{kx}\\), the product of the two parts is \\(\\frac{1}{k}\\), not 1. Use the general line \\(a^3 + b^3 = (a + b)^3 - 3ab(a + b)\\) with that product.\n" +
        "- **Speed table:** \\(k^3 - 3k\\) is 18, 52, 110, 198 for \\(k\\) = 3, 4, 5, 6. \\(k^3 + 3k\\) is 14, 36, 76, 140 for \\(k\\) = 2, 3, 4, 5.",
      formula: {
        label: "Cubes of x plus or minus its reciprocal",
        latex:
          "x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)^3 - 3\\left(x + \\frac{1}{x}\\right) \\qquad x^3 - \\frac{1}{x^3} = \\left(x - \\frac{1}{x}\\right)^3 + 3\\left(x - \\frac{1}{x}\\right)",
      },
      authoredExample: {
        prompt: "If \\(x + \\frac{1}{x} = 7\\), find \\(x^3 + \\frac{1}{x^3}\\).",
        steps: [
          "\\(x^3 + \\frac{1}{x^3} = 7^3 - 3 \\times 7 = 343 - 21 = 322\\).",
          "Check by the factor form: \\(x^2 + \\frac{1}{x^2} = 49 - 2 = 47\\), and \\(7 \\times (47 - 1) = 322\\).",
        ],
        answer: "322",
      },
      selfCheckExample: {
        prompt: "If \\(x - \\frac{1}{x} = 2\\), find \\(x^3 - \\frac{1}{x^3}\\).",
        steps: ["Minus form, so add: \\(2^3 + 3 \\times 2 = 8 + 6 = 14\\)."],
        answer: "14",
      },
      practiceSet: [
        {
          prompt: "If \\(a + \\frac{1}{a} = -4\\), find \\(a^3 + \\frac{1}{a^3}\\).",
          answer: "\\(-64 + 12 = -52\\)",
        },
        {
          prompt: "If \\(x = 2 + \\sqrt{3}\\), find \\(x^3 + \\frac{1}{x^3}\\).",
          answer: "\\(x + \\frac{1}{x} = 4\\), so \\(64 - 12 = 52\\)",
        },
        { prompt: "If \\(y - \\frac{1}{y} = 3\\), find \\(y^3 - \\frac{1}{y^3}\\).", answer: "\\(27 + 9 = 36\\)" },
        {
          prompt: "If \\(x + \\frac{1}{4x} = 2\\), find \\(4x^3 + \\frac{1}{16x^3}\\).",
          answer: "The parts multiply to \\(\\frac{1}{4}\\): \\(4\\left(8 - 3 \\times \\frac{1}{4} \\times 2\\right) = 4 \\times 6.5 = 26\\)",
        },
      ],
      pyqExampleId: "f51c5263-546b-4e85-b01e-ace8f2712323",
      traps: [
        {
          title: "Subtracting in the minus form",
          body:
            "\\(x^3 - \\frac{1}{x^3} = k^3 + 3k\\) when \\(x - \\frac{1}{x} = k\\). With \\(k = 3\\) the answer is 36; subtracting gives 18, which is the plus form's value.",
        },
        {
          title: "Cubing only the given number",
          body:
            "If \\(x + \\frac{1}{x} = 4\\), the sum of the cubes is \\(64 - 12 = 52\\), not 64. The \\(3k\\) part is always there.",
        },
        {
          title: "Treating x + 1/(kx) as x + 1/x",
          body:
            "In \\(x + \\frac{1}{4x}\\) the two parts multiply to \\(\\frac{1}{4}\\). The \\(k^3 - 3k\\) shortcut assumes a product of 1, so use \\((a + b)^3 - 3ab(a + b)\\) with \\(ab = \\frac{1}{4}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbaipo-higher",
      name: "Fifth and sixth powers",
      intuition:
        "An even power is a square of a smaller one, so square and take 2 away, as on the ladder. An odd power is reached by multiplying two smaller rungs whose powers add up to it. The product overshoots by one extra pair, the one whose power is the difference, and you take that pair away.",
      definition:
        "- **Even powers:** \\(x^6 + \\frac{1}{x^6} = \\left(x^3 + \\frac{1}{x^3}\\right)^2 - 2\\), and \\(x^8 + \\frac{1}{x^8} = \\left(x^4 + \\frac{1}{x^4}\\right)^2 - 2\\).\n" +
        "- **Sixth power, second route:** put \\(m = x^2 + \\frac{1}{x^2}\\). Then \\(x^6 + \\frac{1}{x^6} = m^3 - 3m\\), the cube rule with \\(x^2\\) in place of \\(x\\). Two routes, one answer: use one to check the other.\n" +
        "- **Odd powers:** \\(x^5 + \\frac{1}{x^5} = \\left(x^2 + \\frac{1}{x^2}\\right)\\left(x^3 + \\frac{1}{x^3}\\right) - \\left(x + \\frac{1}{x}\\right)\\). In general, the product of the rungs for powers m and n is the rung for \\(m + n\\) plus the rung for \\(m - n\\).\n" +
        "- **From a minus form:** \\(x^6 + \\frac{1}{x^6} = \\left(x^3 - \\frac{1}{x^3}\\right)^2 + 2\\). Squaring a minus form means adding 2.\n" +
        "- **Speed move:** write the rungs in a row (power 1, 2, 3) before you start. Every higher power is one square or one product of numbers already in that row.",
      formula: {
        label: "Fifth and sixth powers",
        latex:
          "x^6 + \\frac{1}{x^6} = \\left(x^3 + \\frac{1}{x^3}\\right)^2 - 2 \\qquad x^5 + \\frac{1}{x^5} = \\left(x^2 + \\frac{1}{x^2}\\right)\\left(x^3 + \\frac{1}{x^3}\\right) - \\left(x + \\frac{1}{x}\\right)",
      },
      authoredExample: {
        prompt: "If \\(x + \\frac{1}{x} = 6\\), find \\(x^6 + \\frac{1}{x^6}\\) and \\(x^5 + \\frac{1}{x^5}\\).",
        steps: [
          "The rungs: power 1 is 6, power 2 is \\(36 - 2 = 34\\), power 3 is \\(216 - 18 = 198\\).",
          "Sixth: \\(198^2 - 2 = 39204 - 2 = 39202\\). Check: \\(34^3 - 3 \\times 34 = 39304 - 102 = 39202\\).",
          "Fifth: \\(34 \\times 198 - 6 = 6732 - 6 = 6726\\).",
        ],
        answer: "39202 and 6726",
      },
      selfCheckExample: {
        prompt: "If \\(x^3 + \\frac{1}{x^3} = 7\\), find \\(x^6 + \\frac{1}{x^6}\\).",
        steps: ["Square and take 2 away: \\(49 - 2 = 47\\)."],
        answer: "47",
      },
      practiceSet: [
        { prompt: "If \\(x^2 + \\frac{1}{x^2} = 6\\), find \\(x^4 + \\frac{1}{x^4}\\).", answer: "\\(36 - 2 = 34\\)" },
        {
          prompt: "If \\(x - \\frac{1}{x} = 1\\), find \\(x^4 + \\frac{1}{x^4}\\).",
          answer: "\\(x^2 + \\frac{1}{x^2} = 3\\), so \\(9 - 2 = 7\\)",
        },
        {
          prompt: "If \\(x^2 + \\frac{1}{x^2} = 4\\), find \\(x^6 + \\frac{1}{x^6}\\).",
          answer: "\\(4^3 - 3 \\times 4 = 52\\)",
        },
        {
          prompt: "If \\(x + \\frac{1}{x} = 3\\), find \\(x^5 + \\frac{1}{x^5}\\).",
          answer: "Rungs 3, 7, 18, so \\(7 \\times 18 - 3 = 123\\)",
        },
      ],
      pyqExampleId: "dce48806-3d95-4630-b9da-9ec46cb23c9d",
      traps: [
        {
          title: "Raising the given value to the power",
          body:
            "If \\(x + \\frac{1}{x} = 3\\), the fifth power sum is 123, not \\(3^5 = 243\\). Each rung must be built from the ones below it.",
        },
        {
          title: "Forgetting the leftover pair in an odd power",
          body:
            "The product of the second and third rungs is the fifth rung plus the first rung. With rungs 3, 7 and 18, the product 126 is not the answer; 123 is.",
        },
        {
          title: "Taking 2 away after squaring a minus form",
          body:
            "If \\(x^3 - \\frac{1}{x^3} = 5\\), then \\(x^6 + \\frac{1}{x^6} = 25 + 2 = 27\\), not 23.",
        },
      ],
    },
  ],
};
