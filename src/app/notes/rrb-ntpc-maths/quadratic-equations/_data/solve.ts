import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_QE_SOLVE_NOTE: SubtopicNote = {
  subtopicName: "Solving and Forming Quadratic Equations",
  title: "Solving and Forming Quadratic Equations",
  oneLineDefinition:
    "A quadratic equation has x² as its highest power; its two roots come from factorising, and their sum and product can be read straight off the coefficients.",
  whyItMatters:
    "Fourteen questions in the bank, seven EASY and seven MODERATE. Three ask whether an equation is quadratic at all, three ask for the roots, three use the sum and product of the roots, and five ask about a root two equations share. The sum and product rule settles most of them without finding a single root.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbqesf-recognise",
      name: "When an equation is quadratic",
      intuition:
        "An equation is quadratic when, after you tidy it up, the highest power of x left is 2. The tidying matters. Terms in x² on the two sides can cancel, and then what looked like a quadratic is only a linear equation. So never judge by the look of the printed equation.",
      definition:
        "- The **standard form** is \\(ax^2 + bx + c = 0\\) with \\(a \\ne 0\\). The x term or the constant may be missing; only \\(a\\) must stay.\n" +
        "- **Step 1:** expand every bracket and clear every fraction (multiply through by the denominator).\n" +
        "- **Step 2:** move every term to one side and collect like terms.\n" +
        "- **Step 3:** read the highest power left. Power 2 means quadratic. Power 1 means linear.\n" +
        "- If nothing is left at all (both sides are the same expression), the line is an **identity**, true for every x. It is not an equation to solve, so it is not a quadratic.\n" +
        "- If the coefficient of \\(x^2\\) holds an unknown such as \\(k\\), the equation is quadratic only when that coefficient is not zero. Set it equal to zero to find the one value to avoid.\n" +
        "- **Speed move:** in a \"which one is quadratic\" question, expand only the \\(x^2\\) terms first. If they cancel, that option is out at once.",
      formula: {
        label: "Standard form",
        latex: "ax^2 + bx + c = 0,\\quad a \\ne 0",
      },
      authoredExample: {
        prompt:
          "Which of these is a quadratic equation: (i) \\((x + 4)(x - 1) = x^2 + 7\\), (ii) \\((2x - 1)^2 = x^2 + 6x\\)?",
        steps: [
          "Expand (i): \\(x^2 + 3x - 4 = x^2 + 7\\). The \\(x^2\\) terms cancel and \\(3x = 11\\) is left. That is linear.",
          "Expand (ii): \\(4x^2 - 4x + 1 = x^2 + 6x\\).",
          "Collect on one side: \\(3x^2 - 10x + 1 = 0\\). The highest power is 2 and its coefficient is 3, not zero.",
        ],
        answer: "Only (ii) is quadratic",
      },
      selfCheckExample: {
        prompt: "For which value of p is \\((p - 4)x^2 + 3x - 2 = 0\\) not a quadratic equation?",
        steps: [
          "The equation stops being quadratic when the coefficient of \\(x^2\\) is zero.",
          "\\(p - 4 = 0\\) gives \\(p = 4\\). Then the equation is \\(3x - 2 = 0\\), which is linear.",
        ],
        answer: "\\(p = 4\\)",
      },
      practiceSet: [
        {
          prompt: "Is \\(x^3 - 2x = x^3 + x^2 - 5\\) a quadratic equation?",
          answer: "Yes. The \\(x^3\\) terms cancel and \\(x^2 + 2x - 5 = 0\\) is left",
        },
        {
          prompt: "Is \\((x - 3)^2 = x^2 - 9\\) a quadratic equation?",
          answer: "No. It becomes \\(-6x + 9 = -9\\), that is \\(x = 3\\), which is linear",
        },
        {
          prompt: "Which value must k avoid for \\((3k + 6)x^2 - x + 4 = 0\\) to be a quadratic equation?",
          answer: "\\(k = -2\\), since then \\(3k + 6 = 0\\)",
        },
        {
          prompt: "Is \\(\\frac{2x}{x + 1} = x\\) a quadratic equation once the fraction is cleared?",
          answer: "Yes. \\(2x = x^2 + x\\) gives \\(x^2 - x = 0\\)",
        },
      ],
      pyqExampleId: "688cf037-0ca0-4bc0-ae0f-4e534e0ce52a",
      traps: [
        {
          title: "Judging by the look of the equation",
          body:
            "An equation with \\(x^2\\) on both sides can lose it. \\((x + 5)(x - 2) = x^2 + 1\\) becomes \\(3x - 10 = 1\\), which is linear. Expand and collect first, then read the highest power.",
        },
        {
          title: "Calling an identity a quadratic",
          body:
            "\\((x + 2)^2 = x^2 + 4x + 4\\) is true for every x. Collecting leaves \\(0 = 0\\), with no x at all, so it is an identity and not a quadratic equation.",
        },
        {
          title: "Putting the condition on the wrong coefficient",
          body:
            "Only the \\(x^2\\) coefficient must be non-zero. \\(x^2 - 9 = 0\\) has no x term and is still quadratic, so a value that removes the x term does not stop the equation being quadratic.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbqesf-roots",
      name: "Finding the roots",
      intuition:
        "If a product of two brackets is zero, one of the brackets must be zero. So once a quadratic is written as two brackets multiplied together, each bracket gives one root. When the equation is not yet a quadratic in x, a substitution often turns it into one.",
      definition:
        "- **Factorising by splitting the middle term:** find two numbers whose product is \\(ac\\) and whose sum is \\(b\\). Split \\(bx\\) into those two parts, group in pairs and take out the common bracket.\n" +
        "- Set each bracket to zero to get the two roots. Check them: they must add to \\(-\\frac{b}{a}\\).\n" +
        "- **When no factors come**, use the formula below. A root with a square root in it is normal.\n" +
        "- **Substitution:** if the equation has \\(\\sqrt{m}\\) and \\(m\\), put \\(t = \\sqrt{m}\\), so \\(m = t^2\\). If it has \\(x^4\\) and \\(x^2\\), put \\(t = x^2\\). Solve for t, then go back. A square root cannot be negative, so throw away a negative t, and check each answer in the original equation.\n" +
        "- **Word problems:** call the unknown n, write the fact as an equation and solve. Two consecutive numbers are n and \\(n + 1\\); two consecutive even (or odd) numbers are n and \\(n + 2\\). Keep only the root that fits (a natural number, a positive length).\n" +
        "- **Speed move:** for \"two consecutive numbers multiply to N\", look at the whole numbers near \\(\\sqrt{N}\\). Or put each option back into the equation.",
      formula: {
        label: "The quadratic formula",
        latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
      },
      authoredExample: {
        prompt: "Solve \\(3x^2 - 10x + 8 = 0\\).",
        steps: [
          "\\(ac = 24\\) and \\(b = -10\\). Two numbers with product 24 and sum \\(-10\\): \\(-4\\) and \\(-6\\).",
          "Split: \\(3x^2 - 4x - 6x + 8 = x(3x - 4) - 2(3x - 4) = (x - 2)(3x - 4)\\).",
          "So \\(x = 2\\) or \\(x = \\frac{4}{3}\\).",
          "Check: \\(2 + \\frac{4}{3} = \\frac{10}{3}\\), which is \\(-\\frac{b}{a}\\).",
        ],
        answer: "\\(x = 2\\) or \\(x = \\frac{4}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(y - 5\\sqrt{y} + 6 = 0\\).",
        steps: [
          "Put \\(t = \\sqrt{y}\\): \\(t^2 - 5t + 6 = 0\\), so \\((t - 2)(t - 3) = 0\\).",
          "\\(t = 2\\) gives \\(y = 4\\); \\(t = 3\\) gives \\(y = 9\\).",
          "Check: \\(4 - 10 + 6 = 0\\) and \\(9 - 15 + 6 = 0\\).",
        ],
        answer: "\\(y = 4\\) or \\(y = 9\\)",
      },
      practiceSet: [
        {
          prompt: "Solve \\(2x^2 + 5x - 12 = 0\\).",
          answer: "\\((2x - 3)(x + 4) = 0\\), so \\(x = \\frac{3}{2}\\) or \\(x = -4\\)",
        },
        {
          prompt: "The product of two consecutive positive even numbers is 168. Find the larger number.",
          answer: "14 (\\(n(n + 2) = 168\\) gives \\(n = 12\\), and \\(12 \\times 14 = 168\\))",
        },
        {
          prompt: "Solve \\(x^4 - 13x^2 + 36 = 0\\).",
          answer: "With \\(t = x^2\\): \\((t - 4)(t - 9) = 0\\), so \\(x = \\pm 2\\) or \\(x = \\pm 3\\)",
        },
        {
          prompt: "Solve \\(x^2 - 4x - 1 = 0\\) using the quadratic formula.",
          answer: "\\(x = \\frac{4 \\pm \\sqrt{20}}{2} = 2 \\pm \\sqrt{5}\\)",
        },
      ],
      pyqExampleId: "41bf26b2-4940-4605-9f5c-b34b4522429e",
      traps: [
        {
          title: "Splitting with c instead of ac",
          body:
            "When \\(a\\) is not 1, the two numbers must multiply to \\(ac\\), not to \\(c\\). For \\(3x^2 + 7x - 6\\) the target product is \\(-18\\), which gives 9 and \\(-2\\).",
        },
        {
          title: "Keeping a root the question rules out",
          body:
            "A quadratic always gives two roots, but a count of people, a natural number or a square root cannot be negative. Drop the root that breaks the question's condition, and check the one you keep.",
        },
        {
          title: "Mixing up which root is which",
          body:
            "When a question names the roots with a condition such as the larger one first, sort the two roots before you put them into the expression. Swapping them gives a different answer, and that answer is usually an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbqesf-sumproduct",
      name: "Sum and product of the roots",
      intuition:
        "You often do not need the roots themselves. The coefficients already tell you what the two roots add up to and what they multiply to. Any expression that treats the two roots alike (their squares added, their reciprocals added) can be rebuilt from just those two numbers.",
      definition:
        "- For \\(ax^2 + bx + c = 0\\) with roots \\(\\alpha\\) and \\(\\beta\\): the sum is \\(-\\frac{b}{a}\\) and the product is \\(\\frac{c}{a}\\).\n" +
        "- **Forming an equation** from its roots: \\(x^2 - (\\text{sum})x + \\text{product} = 0\\). Multiply through to clear fractions.\n" +
        "- **One root known, the other wanted:** divide the product by the known root, or take the known root from the sum.\n" +
        "- **Symmetric expressions:** write S for the sum and P for the product. Then \\(\\alpha^2 + \\beta^2 = S^2 - 2P\\), \\((\\alpha - \\beta)^2 = S^2 - 4P\\) and \\(\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{S}{P}\\).\n" +
        "- If the roots are not real, the sum of their squares can come out negative. That is not a slip.\n" +
        "- **Speed move:** in a \"form the equation\" question, check each option's sum and product of roots. Only one option will have both right.",
      formula: {
        label: "Sum, product and forming the equation",
        latex:
          "\\alpha + \\beta = -\\frac{b}{a},\\quad \\alpha\\beta = \\frac{c}{a},\\quad x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0,\\quad \\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta",
        symbols: [
          { symbol: "\\(\\alpha, \\beta\\)", meaning: "the two roots" },
          { symbol: "\\(a, b, c\\)", meaning: "the coefficients of \\(x^2\\), x and the constant" },
        ],
      },
      authoredExample: {
        prompt:
          "The roots of \\(3x^2 - 6x + 2 = 0\\) are \\(\\alpha\\) and \\(\\beta\\). Find \\(\\frac{1}{\\alpha} + \\frac{1}{\\beta}\\) and \\(\\alpha^2 + \\beta^2\\).",
        steps: [
          "Sum \\(S = -\\frac{-6}{3} = 2\\). Product \\(P = \\frac{2}{3}\\).",
          "\\(\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{S}{P} = 2 \\div \\frac{2}{3} = 3\\).",
          "\\(\\alpha^2 + \\beta^2 = S^2 - 2P = 4 - \\frac{4}{3} = \\frac{8}{3}\\).",
        ],
        answer: "\\(3\\) and \\(\\frac{8}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Form the quadratic equation whose roots are 5 and \\(-\\frac{1}{2}\\).",
        steps: [
          "Sum \\(= \\frac{9}{2}\\), product \\(= -\\frac{5}{2}\\).",
          "\\(x^2 - \\frac{9}{2}x - \\frac{5}{2} = 0\\). Multiply by 2: \\(2x^2 - 9x - 5 = 0\\).",
          "Check: \\((x - 5)(2x + 1) = 2x^2 - 9x - 5\\).",
        ],
        answer: "\\(2x^2 - 9x - 5 = 0\\)",
      },
      practiceSet: [
        {
          prompt: "If \\(\\alpha\\) and \\(\\beta\\) are the roots of \\(x^2 - 7x + 10 = 0\\), find \\(\\alpha^2 + \\beta^2\\).",
          answer: "\\(49 - 20 = 29\\)",
        },
        { prompt: "Form the quadratic equation whose roots are 4 and 6.", answer: "\\(x^2 - 10x + 24 = 0\\)" },
        {
          prompt: "One root of \\(2x^2 - 9x + 4 = 0\\) is 4. Find the other root without solving the equation.",
          answer: "The product is 2, so the other root is \\(\\frac{2}{4} = \\frac{1}{2}\\)",
        },
        {
          prompt: "If \\(\\alpha\\) and \\(\\beta\\) are the roots of \\(x^2 + 3x - 4 = 0\\), find \\((\\alpha - \\beta)^2\\).",
          answer: "\\(S^2 - 4P = 9 + 16 = 25\\)",
        },
      ],
      pyqExampleId: "8e667e04-2496-4b02-b410-0ddea4c439e9",
      traps: [
        {
          title: "Dropping the minus sign in the sum",
          body:
            "The sum of the roots is \\(-\\frac{b}{a}\\). For \\(5x^2 - 4x + 1 = 0\\) the sum is \\(\\frac{4}{5}\\), not \\(-\\frac{4}{5}\\). The product, \\(\\frac{c}{a}\\), has no extra minus.",
        },
        {
          title: "Forgetting to divide by a",
          body:
            "When the \\(x^2\\) coefficient is not 1, both the sum and the product are divided by it. For \\(3x^2 + 6x - 9 = 0\\) the product is \\(-3\\), not \\(-9\\).",
        },
        {
          title: "Squaring the sum and stopping",
          body:
            "\\(\\alpha^2 + \\beta^2\\) is the sum squared minus twice the product. Leaving out the \\(-2P\\) gives \\((\\alpha + \\beta)^2\\), a different number, and it is often one of the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbqesf-common",
      name: "Common roots",
      intuition:
        "Two equations share a root when one number makes both of them true. If you can find the roots of one equation, just try each of them in the other. If the two equations share both roots, they are really the same equation written at two sizes.",
      definition:
        "- **One equation factorises:** find its two roots and put each into the other equation. A root that makes the other one zero is common.\n" +
        "- **One equation has an unknown coefficient:** put each root of the known equation into it and solve for the unknown. Each root can give a value, so check which value the options carry.\n" +
        "- **A known root in one equation:** substitute it to find the missing coefficient, then get the other root from the product (or the sum).\n" +
        "- **Both roots common:** the coefficients are in the same ratio, as in the formula below. Use two of the three ratios to find two unknowns.\n" +
        "- **A repeated root r** (both roots equal): the sum is \\(2r\\) and the product is \\(r^2\\), so \\(r = -\\frac{b}{2a}\\).\n" +
        "- **Speed move:** for both roots common, start with the ratio that has numbers on both sides. It gives the scale factor at once.",
      formula: {
        label: "Both roots common",
        latex: "\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}",
      },
      authoredExample: {
        prompt:
          "The equations \\(x^2 - 5x + 6 = 0\\) and \\(x^2 + kx - 12 = 0\\) have exactly one root in common. Find the possible values of k.",
        steps: [
          "\\(x^2 - 5x + 6 = (x - 2)(x - 3)\\), so its roots are 2 and 3.",
          "If 2 is common: \\(4 + 2k - 12 = 0\\), so \\(k = 4\\). Then \\(x^2 + 4x - 12 = (x + 6)(x - 2)\\): one root shared.",
          "If 3 is common: \\(9 + 3k - 12 = 0\\), so \\(k = 1\\). Then \\(x^2 + x - 12 = (x + 4)(x - 3)\\): one root shared.",
        ],
        answer: "\\(k = 4\\) or \\(k = 1\\)",
      },
      selfCheckExample: {
        prompt: "Find the common root of \\(x^2 - 7x + 12 = 0\\) and \\(x^2 + x - 20 = 0\\).",
        steps: [
          "\\(x^2 - 7x + 12 = (x - 3)(x - 4)\\): roots 3 and 4.",
          "\\(x^2 + x - 20 = (x + 5)(x - 4)\\): roots \\(-5\\) and 4.",
        ],
        answer: "4",
      },
      practiceSet: [
        {
          prompt: "The equations \\(2x^2 + bx + 6 = 0\\) and \\(x^2 + 4x + c = 0\\) have both roots common. Find b and c.",
          answer: "\\(\\frac{2}{1} = \\frac{b}{4} = \\frac{6}{c}\\), so \\(b = 8\\) and \\(c = 3\\)",
        },
        {
          prompt: "The equation \\(x^2 - 10x + q = 0\\) has equal roots. Find the repeated root and q.",
          answer: "The root is \\(\\frac{10}{2} = 5\\), so \\(q = 5^2 = 25\\)",
        },
        {
          prompt: "The equation \\(x^2 + mx + 8 = 0\\) has 2 as a root. Find m and the other root.",
          answer: "\\(4 + 2m + 8 = 0\\) gives \\(m = -6\\); the product is 8, so the other root is 4",
        },
        {
          prompt: "Which root do \\(x^2 - 9 = 0\\) and \\(x^2 + 2x - 15 = 0\\) share?",
          answer: "3 (the first has roots \\(\\pm 3\\), the second \\(3\\) and \\(-5\\))",
        },
      ],
      pyqExampleId: "835d567d-274e-4c30-ae64-7646a9d8e1e3",
      traps: [
        {
          title: "Testing only one root",
          body:
            "Each root of the known equation can be the common one, and each can give its own value of the unknown. Try both. The one you skip may be the only one among the options.",
        },
        {
          title: "Using the ratio rule for a single common root",
          body:
            "Equal ratios of all three coefficients mean both roots are shared. When the question says exactly one root is common, the ratios are not equal; substitute the root instead.",
        },
        {
          title: "Forgetting the second value of the unknown",
          body:
            "A squared unknown such as \\(a^2 = 64\\) gives \\(a = 8\\) or \\(a = -8\\). Check each against every given ratio and against the question's condition (a positive integer, say) before you choose.",
        },
      ],
    },
  ],
};
