import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_LE_SOLVE_NOTE: SubtopicNote = {
  subtopicName: "Solving Linear Systems",
  title: "Solving Linear Systems",
  oneLineDefinition:
    "A system of linear equations is solved by removing one unknown at a time until a single unknown is left, then working back.",
  whyItMatters:
    "Thirteen questions in the bank, ten of them MODERATE. Twelve give you three equations in three unknowns and four sets of values; one asks only how many solutions a system has. Elimination settles all of them, and putting the options back into the equations is often faster still.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrblesv-two",
      name: "Two equations in two unknowns",
      intuition:
        "Each equation is one fact about the two unknowns. One fact alone allows many pairs of values. Two separate facts pin down exactly one pair. To find it, combine the two facts so that one unknown cancels out.",
      definition:
        "- **Elimination:** multiply one or both equations so that one unknown has the same coefficient in both, then subtract (or add, if the signs are opposite). That unknown disappears.\n" +
        "- **Substitution:** when an equation already reads \\(y = \\ldots\\), or an unknown has coefficient 1, write that unknown in terms of the other and put it into the second equation.\n" +
        "- Solve for the one unknown left, then put it back into the simpler equation to get the other.\n" +
        "- **Check** both values in the equation you did not use last. A slip shows up at once.\n" +
        "- **Speed move:** before multiplying anything, add and subtract the two equations as printed. When the coefficients are swapped (like \\(2x + 3y\\) and \\(3x + 2y\\)) this gives \\(x + y\\) and \\(x - y\\) straight away.",
      formula: {
        label: "Elimination, done once in general",
        latex:
          "a_1x + b_1y = c_1,\\ a_2x + b_2y = c_2 \\;\\Rightarrow\\; x = \\frac{c_1b_2 - c_2b_1}{a_1b_2 - a_2b_1}",
      },
      authoredExample: {
        prompt: "Solve \\(4x + 3y = 26\\) and \\(3x + 2y = 19\\).",
        steps: [
          "Make the \\(y\\) coefficients equal: twice the first equation is \\(8x + 6y = 52\\); three times the second is \\(9x + 6y = 57\\).",
          "Subtract the first of these from the second: \\(x = 5\\).",
          "Put \\(x = 5\\) into the first equation: \\(20 + 3y = 26\\), so \\(y = 2\\).",
          "Check in the second equation: \\(15 + 4 = 19\\).",
        ],
        answer: "\\(x = 5,\\ y = 2\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(x + y = 15\\) and \\(x - y = 7\\).",
        steps: [
          "Add the equations: \\(2x = 22\\), so \\(x = 11\\).",
          "Then \\(y = 15 - 11 = 4\\). Check: \\(11 - 4 = 7\\).",
        ],
        answer: "\\(x = 11,\\ y = 4\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(2x + y = 11\\) and \\(x - y = 1\\).", answer: "Add: \\(3x = 12\\), so \\(x = 4\\) and \\(y = 3\\)" },
        { prompt: "Solve \\(5x + 2y = 24\\) and \\(3x + 2y = 16\\).", answer: "Subtract: \\(2x = 8\\), so \\(x = 4\\) and \\(y = 2\\)" },
        { prompt: "Solve \\(y = 2x - 1\\) and \\(3x + y = 19\\).", answer: "\\(5x - 1 = 19\\), so \\(x = 4\\) and \\(y = 7\\)" },
        {
          prompt: "Solve \\(2x + 3y = 13\\) and \\(3x + 2y = 12\\) by adding and subtracting the equations.",
          answer: "Adding gives \\(x + y = 5\\), subtracting gives \\(x - y = -1\\), so \\(x = 2\\) and \\(y = 3\\)",
        },
      ],
      traps: [
        {
          title: "Sign slips when subtracting",
          body:
            "Subtracting an equation changes the sign of every term in it, the right side too. \\((5x + 2y) - (3x - 2y)\\) is \\(2x + 4y\\), not \\(2x\\).",
        },
        {
          title: "Stopping after one unknown",
          body:
            "Two options often share the same \\(x\\) and differ only in \\(y\\) or in one sign. Find every unknown and check them all before you mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrblesv-three",
      name: "Three equations in three unknowns",
      intuition:
        "The same idea, one level up. Use two pairs of equations to remove the same unknown. That leaves two equations in two unknowns, which you already know how to solve. Then go back for the third unknown.",
      definition:
        "- Look first for an equation with a coefficient of 1, or with an unknown missing. It is the easiest one to rearrange or to use for substitution.\n" +
        "- Choose ONE unknown to remove and remove it twice: once from equations 1 and 2, once from equations 2 and 3 (or 1 and 3).\n" +
        "- Solve the pair that is left. Put both values into the simplest equation to get the third unknown.\n" +
        "- Check all three values in the equation you used least.\n" +
        "- **Speed move:** try adding or subtracting the equations as printed before multiplying. Two equations that differ in one coefficient only, like \\(x + 2y + 3z\\) and \\(x + 2y + z\\), subtract to a single unknown at once.\n" +
        "- **Speed move:** when each unknown appears in two of three equations (\\(p + q\\), \\(q + r\\), \\(r + p\\)), add all three. That gives the total, and each unknown is the total minus one equation.\n" +
        "- Once you know one unknown, look at the options. Often only one or two carry that value, and a quick check settles it.",
      authoredExample: {
        prompt: "Solve \\(x + y + z = 5\\), \\(2x - y + z = 9\\) and \\(x + 2y - z = -4\\).",
        steps: [
          "Remove \\(z\\) twice. First plus third: \\(2x + 3y = 1\\). Second plus third: \\(3x + y = 5\\).",
          "From \\(3x + y = 5\\), \\(y = 5 - 3x\\). Then \\(2x + 15 - 9x = 1\\), so \\(-7x = -14\\) and \\(x = 2\\), \\(y = -1\\).",
          "From the first equation, \\(z = 5 - 2 + 1 = 4\\).",
          "Check in the second equation: \\(4 + 1 + 4 = 9\\).",
        ],
        answer: "\\(x = 2,\\ y = -1,\\ z = 4\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(x + y + z = 9\\), \\(x - y = 1\\) and \\(y - z = 1\\).",
        steps: [
          "Write \\(x\\) and \\(z\\) from \\(y\\): \\(x = y + 1\\) and \\(z = y - 1\\).",
          "Then \\(3y = 9\\), so \\(y = 3\\), \\(x = 4\\) and \\(z = 2\\). Check: \\(4 + 3 + 2 = 9\\).",
        ],
        answer: "\\(x = 4,\\ y = 3,\\ z = 2\\)",
      },
      practiceSet: [
        {
          prompt: "Solve \\(x + y + z = 10\\), \\(x + y - z = 4\\) and \\(x - y + z = 6\\).",
          answer: "\\(x = 5,\\ y = 2,\\ z = 3\\) (first minus second gives \\(2z = 6\\); first minus third gives \\(2y = 4\\))",
        },
        {
          prompt: "Solve \\(2a + b = 5\\), \\(b + 2c = 7\\) and \\(a + c = 3\\).",
          answer: "\\(a = 1,\\ b = 3,\\ c = 2\\)",
        },
        {
          prompt: "Solve \\(x + 2y + 3z = 14\\), \\(x + 2y + z = 8\\) and \\(x - y = -1\\).",
          answer: "\\(x = 1,\\ y = 2,\\ z = 3\\) (the first two subtract to \\(2z = 6\\))",
        },
        {
          prompt: "Solve \\(p + q = 5\\), \\(q + r = 7\\) and \\(r + p = 6\\).",
          answer: "Adding all three gives \\(p + q + r = 9\\), so \\(p = 2,\\ q = 3,\\ r = 4\\)",
        },
      ],
      pyqExampleId: "263e5ce3-dd08-4bea-9790-7163f8c67170",
      traps: [
        {
          title: "Removing a different unknown from each pair",
          body:
            "If you remove \\(z\\) from one pair and \\(y\\) from the other, you are left with two equations that still hold three unknowns between them. Remove the same unknown both times.",
        },
        {
          title: "Checking only in the equation you used last",
          body:
            "The equation you finished with will always fit. Check in one you used least. Wrong options are often built to fit one or two of the three equations.",
        },
        {
          title: "Dropping a sign when rearranging",
          body:
            "From \\(x - 4z = -7\\), the rearranged form is \\(x = 4z - 7\\), not \\(4z + 7\\). Move a term across the equals sign and its sign flips.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrblesv-options",
      name: "Testing the options",
      intuition:
        "Every option is a ready-made answer. Putting one into an equation takes a few multiplications, and a wrong option usually fails early. With four options and three equations, testing is often quicker than solving.",
      definition:
        "- Start with the equation that has the smallest coefficients.\n" +
        "- Put each option into it and strike out every option that fails.\n" +
        "- Test the options that are left in the next equation. The answer is the option that fits EVERY equation.\n" +
        "- An equation may let every option through. That is normal: move to the next one.\n" +
        "- An equation with unknowns on both sides or with brackets needs no tidying. Put the numbers into both sides and compare.\n" +
        "- **When it is safe:** the options give the full set of values. It breaks when the question asks for something built from the answer, such as \\(x + y + z\\), because many sets of values give the same total. Then solve.",
      authoredExample: {
        prompt:
          "Which of these satisfies \\(x + y - z = 3\\), \\(2x - y + z = 6\\) and \\(x + 2y + 3z = 13\\)? (a) (3, 2, 2) (b) (3, 1, 1) (c) (2, 3, 2) (d) (4, 1, 2)",
        steps: [
          "First equation: every option gives 3, so nothing is struck out. Move on.",
          "Second equation: (c) gives \\(4 - 3 + 2 = 3\\) and (d) gives \\(8 - 1 + 2 = 9\\), so both go. (a) and (b) give 6.",
          "Third equation: (a) gives \\(3 + 4 + 6 = 13\\) and (b) gives \\(3 + 2 + 3 = 8\\). Only (a) fits all three.",
        ],
        answer: "(a) (3, 2, 2)",
      },
      selfCheckExample: {
        prompt:
          "Which of (1, 2, 3), (2, 1, 3), (3, 2, 1) and (1, 3, 2) satisfies \\(x + y + z = 6\\), \\(x - y + z = 2\\) and \\(2x + y - z = 1\\)?",
        steps: [
          "Every option adds to 6, so test the second equation: (2, 1, 3) gives 4 and (1, 3, 2) gives 0, so both go.",
          "Third equation: (1, 2, 3) gives \\(2 + 2 - 3 = 1\\), but (3, 2, 1) gives 7.",
        ],
        answer: "(1, 2, 3)",
      },
      practiceSet: [
        {
          prompt: "Does (3, −1, 2) satisfy \\(x + y + z = 4\\), \\(x - y = 4\\) and \\(y + z = 1\\)?",
          answer: "Yes: \\(3 - 1 + 2 = 4\\), \\(3 + 1 = 4\\) and \\(-1 + 2 = 1\\)",
        },
        {
          prompt: "Which of (1, 1, 2) and (2, 1, 1) satisfies \\(3a + b - c = 6\\), \\(a + 2b + c = 5\\) and \\(a - b + c = 2\\)?",
          answer: "(2, 1, 1). (1, 1, 2) gives 2 in the first equation",
        },
        {
          prompt: "Which of (4, 1) and (1, 4) satisfies \\(2x - y = 7\\) and \\(x + 3y = 7\\)?",
          answer: "(4, 1): \\(8 - 1 = 7\\) and \\(4 + 3 = 7\\)",
        },
        {
          prompt:
            "A question on three equations asks for \\(x + y + z\\), and its options are four single numbers. Can you find the answer by putting an option into the equations?",
          answer: "No. A total does not fix \\(x\\), \\(y\\) and \\(z\\), so solve the system (or add the equations if that gives the total directly)",
        },
      ],
      pyqExampleId: "e5988527-0342-45f9-bc5c-5e7e8625e4f2",
      traps: [
        {
          title: "Stopping at the first equation that fits",
          body:
            "An option that fits one equation is not yet the answer. Keep testing until only one option fits every equation.",
        },
        {
          title: "Rearranging before testing",
          body:
            "There is no need to rearrange an equation like \\(x = 2y + 3(z - 1)\\) before testing. Put the numbers into both sides as printed; rearranging only adds a chance of a sign slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrblesv-count",
      name: "One, none or infinitely many solutions",
      intuition:
        "Equations fix the unknowns only if each one adds new information. If one equation is just a mix of the others, it adds nothing and the unknowns are left free: infinitely many solutions. If the left sides mix that way but the right sides do not, the equations contradict each other: no solution at all.",
      definition:
        "- **Two unknowns**, \\(a_1x + b_1y = c_1\\) and \\(a_2x + b_2y = c_2\\): compare the ratios of the coefficients.\n" +
        "- \\(\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}\\): exactly one solution (the two lines cross once).\n" +
        "- \\(\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}\\): infinitely many (both equations are the same line).\n" +
        "- \\(\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}\\): no solution (parallel lines).\n" +
        "- **Three unknowns:** add or subtract two equations and compare with the third. If you get the third equation's left side (or a multiple of it) and the right sides match the same way, there are infinitely many solutions. If the left sides match and the right sides do not, there is no solution. If no such mix exists, there is exactly one.\n" +
        "- If you know determinants: a zero determinant of the coefficients means NOT exactly one solution. The right sides then decide between none and infinitely many.\n" +
        "- A linear system never has exactly two solutions. That option is always wrong.",
      formula: {
        label: "Two equations: the three cases",
        latex:
          "\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}:\\ \\text{one} \\qquad \\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}:\\ \\text{infinitely many} \\qquad \\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}:\\ \\text{none}",
      },
      authoredExample: {
        prompt:
          "How many solutions does this system have? \\(x + 2y - z = 3\\), \\(2x - y + 3z = 5\\) and \\(3x + y + 2z = 9\\).",
        steps: [
          "Add the first two equations: \\(3x + y + 2z = 8\\).",
          "That is the third equation's left side, but the third says it equals 9.",
          "The same expression cannot be both 8 and 9, so the equations contradict each other.",
        ],
        answer: "No solution",
      },
      selfCheckExample: {
        prompt: "How many solutions do \\(2x + 3y = 7\\) and \\(4x + 6y = 14\\) have?",
        steps: [
          "Ratios: \\(\\frac{2}{4} = \\frac{3}{6} = \\frac{7}{14} = \\frac{1}{2}\\).",
          "All three ratios are equal, so the second equation is the first one doubled.",
        ],
        answer: "Infinitely many",
      },
      practiceSet: [
        {
          prompt: "How many solutions do \\(3x - y = 4\\) and \\(6x - 2y = 9\\) have?",
          answer: "None: \\(\\frac{3}{6} = \\frac{-1}{-2}\\) but \\(\\frac{4}{9}\\) is different",
        },
        {
          prompt: "How many solutions do \\(x + y = 5\\) and \\(x - y = 1\\) have?",
          answer: "Exactly one (\\(x = 3,\\ y = 2\\)), since \\(\\frac{1}{1} \\ne \\frac{1}{-1}\\)",
        },
        { prompt: "Can a system of linear equations have exactly two solutions?", answer: "No. It has one, none or infinitely many" },
        {
          prompt: "How many solutions does the system \\(x + y + z = 3\\), \\(x - y + 2z = 4\\) and \\(2x + 3z = 7\\) have?",
          answer: "Infinitely many: the first two add to \\(2x + 3z = 7\\), which is the third equation exactly",
        },
      ],
      pyqExampleId: "8b691981-8a0f-49a9-b90b-0da6331aba20",
      traps: [
        {
          title: "Reading a zero determinant as no solution",
          body:
            "A zero determinant only says there is not exactly one solution. Whether there are none or infinitely many depends on the right sides, so check whether they combine the same way as the left sides.",
        },
        {
          title: "Letting the constants decide a unique solution",
          body:
            "For two equations, exactly one solution depends only on the \\(x\\) and \\(y\\) ratios. If \\(\\frac{a_1}{a_2} \\ne \\frac{b_1}{b_2}\\), there is one solution whatever the right sides are.",
        },
      ],
    },
  ],
};
