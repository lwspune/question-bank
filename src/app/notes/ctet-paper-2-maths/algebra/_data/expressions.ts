import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_AL_EXPRESSIONS_NOTE: SubtopicNote = {
  subtopicName: "Introduction to Algebra",
  title: "Algebraic Expressions, Identities, Factorisation and Linear Equations",
  oneLineDefinition:
    "Letters stand for numbers: like terms are added, products are expanded, the standard identities are used both ways, expressions are factorised, and a linear equation is solved by doing the same to both sides.",
  whyItMatters:
    "27 questions, from all eight CTET Paper II papers, the August 2023 paper to the 1 March 2026 paper, three or four in each. Factorisation and linear equations carry most of them: finding one factor of a long expression, and solving an equation with fractions to give the value of another expression. Then the identities, adding and multiplying expressions, and statements about terms, equations and the properties of addition.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2malex-language",
      name: "Terms, expressions, equations and properties",
      intuition:
        "An expression is a phrase; an equation is a sentence that says two things are equal. CTET asks which statements about them are true, so the exact meaning of each word matters.",
      definition:
        "- A **variable** is a letter that can take different values; a **constant** has a fixed value.\n" +
        "- **Terms** are added to form an expression. In \\(-7xy\\) the **numerical coefficient** is \\(-7\\). **Like terms** have the same letters with the same powers: \\(3x^2y\\) and \\(-5yx^2\\) are like terms, \\(x^2\\) and \\(x^2y^2\\) are not.\n" +
        "- An expression made only of numbers, such as \\(3 + 4 \\times 5\\), is a **numerical expression**. It is still an expression.\n" +
        "- An **equation** is an equality that contains a variable; at least one side has the variable. A value of the variable that makes the equality true is a **solution**.\n" +
        "- An equality stays true when the same number is added to or subtracted from both sides, and when both sides are multiplied or divided by the same **non-zero** number.\n" +
        "- Addition is **commutative** (order can change) and **associative** (grouping can change). Multiplication **distributes** over addition.",
      formula: {
        label: "Properties used to rewrite expressions",
        latex: "a + b = b + a, \\qquad (a + b) + c = a + (b + c), \\qquad a(b + c) = ab + ac",
      },
      authoredExample: {
        prompt:
          "\\((a + 3) + b\\) is rewritten as \\(a + (b + 3)\\). Which property or properties of addition are used?",
        steps: [
          "Change the grouping: \\((a + 3) + b = a + (3 + b)\\). This is the associative property.",
          "Change the order inside the bracket: \\(3 + b = b + 3\\). This is the commutative property.",
          "No multiplication is involved, so the distributive property is not used.",
        ],
        answer: "Both the associative and the commutative property",
      },
      selfCheckExample: {
        prompt: "Is \\(2x + 5 = 11\\) an expression or an equation? Is \\(7 \\times 3 + 4\\) an expression?",
        steps: [
          "\\(2x + 5 = 11\\) is an equality with a variable, so it is an equation.",
          "\\(7 \\times 3 + 4\\) has only numbers and operations, so it is a numerical expression.",
        ],
        answer: "An equation; yes, a numerical expression",
      },
      practiceSet: [
        { prompt: "What is the numerical coefficient of \\(xy\\) in \\(-7xy\\)?", answer: "\\(-7\\)" },
        { prompt: "Are \\(3x^2y\\) and \\(-5yx^2\\) like terms?", answer: "Yes", method: "Same letters with the same powers." },
        { prompt: "Which property gives \\(6(p + q) = 6p + 6q\\)?", answer: "The distributive property" },
        { prompt: "Can both sides of an equation be divided by 0?", answer: "No. Division is allowed by any non-zero number only." },
      ],
      pyqExampleId: "b828ee1c-5e07-46c7-af52-24778f113195",
      traps: [
        {
          title: "0 is a whole number",
          body: "'Multiply or divide both sides by the same whole number' is not true as worded, because the whole numbers include 0 and division by 0 is not allowed. Watch for 'whole number' where 'non-zero number' is meant.",
        },
        {
          title: "A numerical expression is still an expression",
          body: "\\(3 + 4 \\times 5\\) has no variable, but it is a numerical expression. A statement calling it 'not a mathematical expression' is false.",
        },
        {
          title: "Count every step of a rewrite",
          body: "When both the order and the grouping change, two properties are used. Read the rewrite one step at a time before choosing a single property.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2malex-like-terms",
      name: "Adding, subtracting and multiplying expressions",
      intuition:
        "Collect like terms the way you would collect coins of the same value. Multiplying two brackets means every term of one meets every term of the other.",
      definition:
        "- To **add**, write like terms together and add their coefficients.\n" +
        "- To **subtract** an expression, change the sign of **every** term of it, then add.\n" +
        "- To **multiply** two binomials, multiply each term of the first by each term of the second, then combine like terms.\n" +
        "- To find **one coefficient** in a long product, work out only the terms that give it.",
      formula: {
        label: "Product of two binomials",
        latex: "(a + b)(c + d) = ac + ad + bc + bd",
      },
      authoredExample: {
        prompt:
          "If \\(A = 4x^2-3x+7\\), \\(B = -x^2+5x-2\\) and \\(C = 2x^2-9\\), find \\(A-B+C\\) and the sum of its coefficients.",
        steps: [
          "Change every sign of \\(B\\): \\(-B = x^2-5x+2\\).",
          "\\(x^2\\) terms: \\(4 + 1 + 2 = 7\\).",
          "\\(x\\) terms: \\(-3-5 = -8\\).",
          "Constants: \\(7 + 2-9 = 0\\). So \\(A-B+C = 7x^2-8x\\), and \\(7-8 = -1\\).",
        ],
        answer: "\\(7x^2-8x\\); the sum of the coefficients is \\(-1\\)",
      },
      selfCheckExample: {
        prompt: "Find the coefficient of \\(xy\\) in \\((2x + 3y)(x-4y)\\).",
        steps: ["The \\(xy\\) terms are \\(2x \\times (-4y) = -8xy\\) and \\(3y \\times x = 3xy\\).", "\\(-8 + 3\\)."],
        answer: "\\(-5\\)",
      },
      practiceSet: [
        { prompt: "Add \\(3a-2b\\) and \\(-a+5b\\).", answer: "\\(2a+3b\\)" },
        { prompt: "Subtract \\(2x^2-x+4\\) from \\(5x^2+3x-1\\).", answer: "\\(3x^2+4x-5\\)" },
        { prompt: "Multiply \\((x+3)(x-5)\\).", answer: "\\(x^2-2x-15\\)" },
        { prompt: "Find the coefficient of \\(x^2\\) in \\(x(2x-3)-3x(x+1)\\).", answer: "\\(-1\\)", method: "\\(2x^2-3x^2\\)." },
      ],
      pyqExampleId: "9b1b0c26-53bd-40c5-baa6-84f940705822",
      traps: [
        {
          title: "Change every sign of the expression subtracted",
          body: "Subtracting \\(x^2-x-11\\) adds \\(-x^2+x+11\\). Changing only the first sign is the usual slip, and its result is among the options.",
        },
        {
          title: "\\(x^2\\) and \\(x^2y^2\\) are not like terms",
          body: "Group terms by their exact letters and powers. Mixing \\(x^2\\) with \\(x^2y^2\\) gives wrong values of the coefficients asked for.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2malex-identities",
      name: "Standard identities",
      intuition:
        "An identity is true for every value of the letters. Learn four of them and the two that follow from them, and many long simplifications become one line.",
      definition:
        "- The four identities of Class 8: \\((a+b)^2 = a^2+2ab+b^2\\), \\((a-b)^2 = a^2-2ab+b^2\\), \\((a+b)(a-b) = a^2-b^2\\) and \\((x+a)(x+b) = x^2+(a+b)x+ab\\).\n" +
        "- Subtracting the first two: \\((a+b)^2-(a-b)^2 = 4ab\\). So \\((a+b)^2 = (a-b)^2+4ab\\) and \\((a-b)^2 = (a+b)^2-4ab\\).\n" +
        "- A difference of two squares of long brackets: put \\(u\\) and \\(v\\) for the brackets and use \\(u^2-v^2 = (u-v)(u+v)\\).\n" +
        "- A square root gives two values, \\(+\\) and \\(-\\). Use the condition in the question (such as \\(a > b\\)) to choose.",
      formula: {
        label: "Identities",
        latex: "(a+b)^2 = a^2+2ab+b^2, \\quad (a-b)^2 = a^2-2ab+b^2, \\quad a^2-b^2 = (a-b)(a+b), \\quad (a+b)^2-(a-b)^2 = 4ab",
      },
      authoredExample: {
        prompt: "If \\(a+b = 7\\) and \\(ab = 10\\), find \\(a-b\\), where \\(a > b\\).",
        steps: [
          "\\((a-b)^2 = (a+b)^2-4ab = 49-40 = 9\\).",
          "So \\(a-b = 3\\) or \\(-3\\).",
          "Since \\(a > b\\), \\(a-b\\) is positive. Check: \\(a = 5\\), \\(b = 2\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\dfrac{(p+2q)^2-(p-2q)^2}{2p}\\).",
        steps: ["The numerator is \\(4 \\times p \\times 2q = 8pq\\).", "\\(8pq \\div 2p\\)."],
        answer: "\\(4q\\)",
      },
      practiceSet: [
        { prompt: "Find \\(103^2\\) using \\((a+b)^2\\).", answer: "10609", method: "\\(10000+600+9\\)." },
        { prompt: "Find \\(98 \\times 102\\) using \\((a-b)(a+b)\\).", answer: "9996", method: "\\(100^2-2^2\\)." },
        { prompt: "Expand \\((x+4)(x+6)\\).", answer: "\\(x^2+10x+24\\)" },
        { prompt: "If \\(a-b = 3\\) and \\(ab = 4\\), find the values of \\(a+b\\).", answer: "\\(5\\) or \\(-5\\)", method: "\\((a+b)^2 = 9+16 = 25\\)." },
      ],
      pyqExampleId: "755d5fac-9c0b-4410-9172-36b1b0229d2a",
      traps: [
        {
          title: "\\((a+b)^2\\) is not \\(a^2+b^2\\)",
          body: "The middle term \\(2ab\\) is always there. Dropping it is the commonest error in these questions.",
        },
        {
          title: "Watch a reversed bracket in the denominator",
          body: "\\(b-a = -(a-b)\\) and \\(z-y = -(y-z)\\). A denominator written the other way round turns the answer negative, and the positive answer is printed as an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2malex-factorising",
      name: "Factorisation",
      intuition:
        "Factorising is multiplication run backwards. Look for a common factor, a pair of groups, an identity, or a block such as \\(2x+3y\\) that keeps coming back.",
      definition:
        "- **Common factor:** take out what every term shares: \\(10x^2-18x^3 = 2x^2(5-9x)\\).\n" +
        "- **Regrouping:** pair the terms so that each pair has a common factor, then take out the common bracket: \\(2xy+2y+3x+3 = 2y(x+1)+3(x+1) = (x+1)(2y+3)\\).\n" +
        "- **Identities:** a perfect square \\(a^2 \\pm 2ab+b^2\\), or a difference of two squares \\(a^2-b^2\\).\n" +
        "- **\\(x^2+px+q\\):** find two numbers with product \\(q\\) and sum \\(p\\).\n" +
        "- **A repeated block:** when the first three terms are the square of a bracket and the next terms are a multiple of the same bracket, put \\(t\\) for the bracket and factorise in \\(t\\).\n" +
        "- Multiply a factor back to check it. A factor times a number is still a factor.",
      formula: {
        label: "Factor forms",
        latex: "x^2+(a+b)x+ab = (x+a)(x+b), \\qquad a^2-b^2 = (a-b)(a+b)",
      },
      authoredExample: {
        prompt: "Factorise \\(4x^2-12xy+9y^2+10x-15y+6\\).",
        steps: [
          "The first three terms are a perfect square: \\(4x^2-12xy+9y^2 = (2x-3y)^2\\).",
          "The next two are a multiple of the same bracket: \\(10x-15y = 5(2x-3y)\\).",
          "Put \\(t = 2x-3y\\): the expression is \\(t^2+5t+6\\). Two numbers with product 6 and sum 5 are 2 and 3, so it is \\((t+2)(t+3)\\).",
          "Put the bracket back.",
        ],
        answer: "\\((2x-3y+2)(2x-3y+3)\\)",
      },
      selfCheckExample: {
        prompt: "Factorise \\(6ab+9b+4a+6\\).",
        steps: ["Group: \\(3b(2a+3)+2(2a+3)\\).", "Take out \\((2a+3)\\)."],
        answer: "\\((2a+3)(3b+2)\\)",
      },
      practiceSet: [
        { prompt: "Factorise \\(12x^2y-18xy^2\\).", answer: "\\(6xy(2x-3y)\\)" },
        { prompt: "Factorise \\(49a^2-16b^2\\).", answer: "\\((7a-4b)(7a+4b)\\)" },
        { prompt: "Factorise \\(x^2-3x-28\\).", answer: "\\((x-7)(x+4)\\)", method: "Product \\(-28\\), sum \\(-3\\)." },
        { prompt: "Factorise \\((a+b)^2-9c^2\\).", answer: "\\((a+b-3c)(a+b+3c)\\)" },
      ],
      pyqExampleId: "e55f3767-6c0c-40b1-9dac-69894284f4ff",
      traps: [
        {
          title: "One changed letter makes a false factor",
          body: "Options often copy the true factor with one letter or one sign changed, such as \\(10p-15r+2\\) for \\(10q-15r+2\\). Multiply your factor back before you choose.",
        },
        {
          title: "A factor times a number is still a factor",
          body: "If \\(6x-12y-2\\) is a factor, so is \\(3x-6y-1\\), because \\(6x-12y-2 = 2(3x-6y-1)\\). Take out any common number before matching the options.",
        },
        {
          title: "Keep track of the sign of the middle term",
          body: "\\(81x^2-126xy+49y^2\\) is \\((9x-7y)^2\\), not \\((9x+7y)^2\\). A wrong sign there gives factors with the wrong signs, and those are printed too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2malex-equations",
      name: "Linear equations in one variable",
      intuition:
        "An equation is a balance. Whatever you do to one side, do to the other, and the balance holds until the variable stands alone.",
      definition:
        "- **Clear fractions** by multiplying every term on both sides by the LCM of the denominators.\n" +
        "- **Open brackets carefully.** A minus sign in front of a bracket or a fraction changes the sign of every term inside.\n" +
        "- **Transpose:** a term moved to the other side changes its sign.\n" +
        "- For \\(\\dfrac{px+q}{rx+s} = \\dfrac{m}{n}\\), **cross-multiply**: \\(n(px+q) = m(rx+s)\\).\n" +
        "- Many questions ask for the value of another expression in \\(x\\). Find \\(x\\), then put it in, or find the needed block (such as \\(11x\\)) directly.\n" +
        "- **Word problems:** name the unknown, write every other quantity in terms of it, and take all ages at the same time.",
      formula: {
        label: "Cross-multiplication",
        latex: "\\dfrac{px+q}{rx+s} = \\dfrac{m}{n} \\ \\Rightarrow \\ n(px+q) = m(rx+s)",
      },
      authoredExample: {
        prompt: "If \\(\\dfrac{x-2}{3}-\\dfrac{x+1}{4} = 1\\), find the value of \\(\\dfrac{x+1}{x-11}\\).",
        steps: [
          "Multiply every term by 12: \\(4(x-2)-3(x+1) = 12\\).",
          "The minus before \\(3(x+1)\\) changes both signs: \\(4x-8-3x-3 = 12\\).",
          "So \\(x-11 = 12\\) and \\(x = 23\\).",
          "Then \\(\\dfrac{x+1}{x-11} = \\dfrac{24}{12} = 2\\).",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt:
          "Meena is 4 years older than Ravi. Six years ago, twice Ravi's age was equal to Meena's age. Find Ravi's present age.",
        steps: [
          "Let Ravi be \\(x\\) now; Meena is \\(x+4\\).",
          "Six years ago: Ravi \\(x-6\\), Meena \\(x-2\\). So \\(2(x-6) = x-2\\).",
          "\\(2x-12 = x-2\\), so \\(x = 10\\). Check: 4 and 8 six years ago.",
        ],
        answer: "10 years",
      },
      practiceSet: [
        { prompt: "Solve \\(5(x-2) = 3(x+4)\\).", answer: "\\(x = 11\\)" },
        { prompt: "Solve \\(\\dfrac{x+3}{2x-1} = \\dfrac{2}{3}\\).", answer: "\\(x = 11\\)", method: "\\(3x+9 = 4x-2\\)." },
        { prompt: "The sum of three consecutive integers is 51. Find them.", answer: "16, 17 and 18", method: "\\(3n+3 = 51\\)." },
        { prompt: "Solve \\(\\dfrac{x}{2}+\\dfrac{x}{3} = 10\\).", answer: "\\(x = 12\\)", method: "\\(\\tfrac{5x}{6} = 10\\)." },
      ],
      pyqExampleId: "fe3ab7f8-3cfb-4a82-ac98-ee02135342cc",
      traps: [
        {
          title: "Answer what is asked",
          body: "Many questions want \\(3x+4\\) or a fraction in \\(x\\), not \\(x\\) itself. The value of \\(x\\) is often printed as an option to catch the student who stops early.",
        },
        {
          title: "A minus before a bracket changes every sign",
          body: "\\((x+1)-(2x+4) = -x-3\\), not \\(-x+5\\). The same holds for a minus in front of a fraction once the denominators are cleared.",
        },
        {
          title: "Take every age at the same time",
          body: "If Varun is \\(x\\) now and Arun is 3 years older, eight years ago they were \\(x-8\\) and \\(x-5\\). Options swap the two ages; match each person to the right expression.",
        },
      ],
    },
  ],
};
