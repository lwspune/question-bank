import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_LE_METHODS_NOTE: SubtopicNote = {
  subtopicName: "Methods of Solving Linear Equations",
  title: "Linear Equations and the Elimination and Substitution Methods",
  oneLineDefinition:
    "A linear equation in two variables has the form ax + by + c = 0 with a and b not both zero; two such equations taken together are simultaneous equations, solved by eliminating one variable or by substituting one variable in terms of the other.",
  whyItMatters:
    "26 questions, fourteen of them from board papers between 2018 and 2026. The board asks for one solution of an equation (2018), the value of k when a point is a solution (2024), a short solve by elimination or substitution (2023 to 2026), and the value of x + y or x − y when the coefficients are interchanged (2018, 2019, 2020, 2022, 2024 and 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssale-linear-form",
      name: "A linear equation and its solutions",
      intuition:
        "An ordered pair is a solution when it makes the equation true. Put the two values in and see whether both sides come out equal.",
      definition:
        "- An equation with two variables in which the degree of each term containing a variable is one is a **linear equation in two variables**.\n" +
        "- General form: \\(ax + by + c = 0\\), where \\(a\\), \\(b\\), \\(c\\) are real numbers and \\(a\\), \\(b\\) are not both zero. For example \\(3x = 4y - 12\\) in general form is \\(3x - 4y + 12 = 0\\).\n" +
        "- A term like \\(x^2\\) or \\(xy\\) has degree two, so an equation containing it is not linear.\n" +
        "- A zero coefficient is allowed: \\(0x + 6y - 3 = 0\\) is still linear, because \\(a\\) and \\(b\\) are not both zero.\n" +
        "- An ordered pair \\((x, y)\\) that satisfies the equation is a **solution**. One equation has many solutions: choose any value of \\(x\\) and find \\(y\\).\n" +
        "- If a point is a solution of an equation with an unknown constant, put the point in and solve for the constant.",
      formula: {
        label: "General form",
        latex: "ax + by + c = 0 \\quad (a, b \\text{ not both zero})",
      },
      authoredExample: {
        prompt: "Is \\((2, -1)\\) a solution of \\(3x + 4y = 2\\)? Write one more solution of the equation.",
        steps: [
          "Put \\(x = 2\\), \\(y = -1\\): \\(3(2) + 4(-1) = 6 - 4 = 2\\).",
          "Both sides are equal, so \\((2, -1)\\) is a solution.",
          "Choose \\(x = 6\\): \\(18 + 4y = 2\\), so \\(4y = -16\\) and \\(y = -4\\).",
        ],
        answer: "Yes; another solution is \\((6, -4)\\)",
      },
      selfCheckExample: {
        prompt: "If \\((3, 1)\\) is a solution of \\(4x - 5y = k\\), find \\(k\\).",
        steps: [
          "Put \\(x = 3\\), \\(y = 1\\): \\(k = 4(3) - 5(1) = 12 - 5\\).",
        ],
        answer: "\\(k = 7\\)",
      },
      practiceSet: [
        { prompt: "Write any one solution of \\(2x + y = 9\\).", answer: "For example \\(x = 3\\) gives \\(y = 3\\): \\((3, 3)\\)" },
        { prompt: "Is \\(5x^2 + 2y = 7\\) a linear equation in two variables?", answer: "No: the term \\(5x^2\\) has degree 2" },
        { prompt: "If \\((-1, 2)\\) is a solution of \\(3x + ay = 9\\), find \\(a\\).", answer: "\\(-3 + 2a = 9\\), so \\(a = 6\\)" },
        { prompt: "Write \\(2x = 5y - 10\\) in general form.", answer: "\\(2x - 5y + 10 = 0\\)" },
      ],
      pyqExampleId: "52c3fe84-a376-40ae-b47f-5130154e43a1",
      traps: [
        {
          title: "Putting the coordinates in the wrong places",
          body: "In an ordered pair the first number is always \\(x\\). For \\((1, 4)\\) put \\(x = 1\\) and \\(y = 4\\); swapping them gives a wrong constant.",
        },
        {
          title: "Calling an equation with a zero coefficient not linear",
          body: "\\(0x + y = 2\\) is a linear equation in two variables: only one of \\(a\\), \\(b\\) is zero. Its graph is a line parallel to the X-axis.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssale-elimination",
      name: "Elimination and substitution",
      intuition:
        "Two unknowns cannot be found from one equation. Make one of them disappear, find the other, then put it back.",
      definition:
        "- **Elimination:** multiply one or both equations so that one variable has the same coefficient in both. **Add** the equations if its signs are opposite, **subtract** if they are the same.\n" +
        "- Find the remaining variable, then put its value in either given equation to find the other.\n" +
        "- **Substitution:** from the simpler equation write one variable in terms of the other (for example \\(y = 2 - 3x\\)) and put it in the other equation.\n" +
        "- Number the equations (I), (II), (III) and write each step on its own line: the board gives marks for the steps.\n" +
        "- Write the answer as \\((x, y) = (a, b)\\) and check it in the equation you did not use last.",
      formula: {
        label: "Simultaneous equations",
        latex: "a_1x + b_1y = c_1, \\qquad a_2x + b_2y = c_2",
      },
      authoredExample: {
        prompt: "Solve: \\(2x + 3y = 13\\); \\(5x - y = 7\\).",
        steps: [
          "\\(2x + 3y = 13\\) . . . (I) and \\(5x - y = 7\\) . . . (II)",
          "Multiply (II) by 3: \\(15x - 3y = 21\\) . . . (III)",
          "Add (I) and (III): \\(17x = 34\\), so \\(x = 2\\).",
          "Put \\(x = 2\\) in (I): \\(4 + 3y = 13\\), so \\(3y = 9\\) and \\(y = 3\\).",
          "Check in (II): \\(5(2) - 3 = 7\\).",
        ],
        answer: "\\((x, y) = (2, 3)\\)",
      },
      selfCheckExample: {
        prompt: "Solve by substitution: \\(x - 2y = 1\\); \\(2x + 7y = 24\\).",
        steps: [
          "From the first equation, \\(x = 1 + 2y\\).",
          "\\(2(1 + 2y) + 7y = 24\\), so \\(11y = 22\\) and \\(y = 2\\).",
          "\\(x = 1 + 4 = 5\\).",
        ],
        answer: "\\((x, y) = (5, 2)\\)",
      },
      practiceSet: [
        { prompt: "Solve: \\(x + y = 11\\); \\(x - y = 5\\).", answer: "\\((x, y) = (8, 3)\\)" },
        { prompt: "Solve: \\(3a + 2b = 16\\); \\(a - 2b = 0\\).", answer: "Add: \\(4a = 16\\), so \\(a = 4\\), \\(b = 2\\)" },
        { prompt: "Solve: \\(4m - 3n = 1\\); \\(2m + n = 13\\).", answer: "\\(m = 4\\), \\(n = 5\\)" },
        { prompt: "Solve: \\(\\dfrac{x}{2} + y = 6\\); \\(x - \\dfrac{y}{3} = 5\\).", answer: "Clear fractions: \\(x + 2y = 12\\), \\(3x - y = 15\\); \\((x, y) = (6, 3)\\)" },
      ],
      pyqExampleId: "81daa761-ebf2-46f8-af67-03b398bdeda0",
      traps: [
        {
          title: "Adding when the signs are the same",
          body: "In \\(2x + y = 8\\) and \\(2x - 3y = 0\\) the \\(x\\)-terms have the same sign, so subtract. Adding leaves \\(4x\\) in place and nothing is eliminated.",
        },
        {
          title: "Multiplying only part of an equation",
          body: "Multiply every term, the constant too: \\(4x - y = 7\\) times 2 is \\(8x - 2y = 14\\), not \\(8x - 2y = 7\\).",
        },
        {
          title: "Finding one variable and stopping",
          body: "A solution of simultaneous equations is a pair. After finding \\(x\\), put it back to get \\(y\\) and write both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssale-interchanged",
      name: "Coefficients interchanged: add and subtract",
      intuition:
        "When the coefficients of \\(x\\) and \\(y\\) swap places between the two equations, adding gives \\(x + y\\) and subtracting gives \\(x - y\\) in one step each.",
      definition:
        "- Look for pairs like \\(15x + 17y = 21\\) and \\(17x + 15y = 11\\): the coefficients of \\(x\\) and \\(y\\) are interchanged.\n" +
        "- **Add** the two equations and divide by the common number: you get \\(x + y\\).\n" +
        "- **Subtract** one from the other and divide: you get \\(x - y\\).\n" +
        "- Add and subtract these two simple equations to find \\(x\\) and \\(y\\).\n" +
        "- When the board asks only for \\(x + y\\) or \\(x - y\\), stop there: one addition or subtraction and one division.",
      formula: {
        label: "Interchanged coefficients",
        latex: "ax + by = c,\\; bx + ay = d \\;\\Rightarrow\\; x + y = \\frac{c + d}{a + b},\\; x - y = \\frac{c - d}{a - b}",
      },
      authoredExample: {
        prompt: "Solve: \\(23x + 27y = 127\\); \\(27x + 23y = 123\\).",
        steps: [
          "Add: \\(50x + 50y = 250\\), so \\(x + y = 5\\) . . . (III)",
          "Subtract the second from the first: \\(-4x + 4y = 4\\), so \\(-x + y = 1\\) . . . (IV)",
          "Add (III) and (IV): \\(2y = 6\\), so \\(y = 3\\) and \\(x = 2\\).",
        ],
        answer: "\\((x, y) = (2, 3)\\)",
      },
      selfCheckExample: {
        prompt: "If \\(7x + 4y = 26\\) and \\(4x + 7y = 29\\), find \\(x + y\\) and \\(x - y\\).",
        steps: [
          "Add: \\(11x + 11y = 55\\), so \\(x + y = 5\\).",
          "Subtract the second from the first: \\(3x - 3y = -3\\), so \\(x - y = -1\\).",
        ],
        answer: "\\(x + y = 5\\), \\(x - y = -1\\)",
      },
      practiceSet: [
        { prompt: "If \\(13x + 12y = 63\\) and \\(12x + 13y = 62\\), find \\(x - y\\).", answer: "Subtract: \\(x - y = 1\\)" },
        { prompt: "If \\(9x + 5y = 33\\) and \\(5x + 9y = 37\\), find \\(x + y\\).", answer: "Add: \\(14(x + y) = 70\\), so \\(x + y = 5\\)" },
        { prompt: "Solve: \\(41x + 53y = 135\\); \\(53x + 41y = 147\\).", answer: "\\(x + y = 3\\), \\(x - y = 1\\); \\((x, y) = (2, 1)\\)" },
      ],
      pyqExampleId: "9d68589b-339e-41a0-a7ff-cd3dced2b70d",
      traps: [
        {
          title: "Subtracting in the wrong order",
          body: "Equation (II) minus equation (I) gives \\(y - x\\), not \\(x - y\\). Say which equation you subtract from which, and keep the sign of the result.",
        },
        {
          title: "Solving fully when only x + y is asked",
          body: "A one-mark item asking for \\(x + y\\) needs only the addition and one division. Finding \\(x\\) and \\(y\\) separately wastes time and adds chances to slip.",
        },
      ],
    },
  ],
};
