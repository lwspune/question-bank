import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_PL_ELIMINATION_NOTE: SubtopicNote = {
  subtopicName: "Elimination Method",
  title: "The Elimination Method, and Longer Word Problems",
  oneLineDefinition:
    "Multiply the equations so that one variable has the same coefficient in both, then add or subtract to remove it; when the coefficients are swapped, as in 37x + 63y and 63x + 37y, adding and subtracting the equations gives x + y and x − y at once.",
  whyItMatters:
    "49 questions, thirty-seven of them from the board papers. Long word problems and case studies (school prizes, coaching fees, an amusement park, a cultural event) came every year from 2023 to 2025, and equations with swapped coefficients in each of those years. These carry 3 to 5 marks, so the method has to be clean.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmpl-elimination",
      name: "Solving by elimination",
      intuition:
        "Make one unknown appear with the same coefficient in both equations, then subtract (or add) the equations so it cancels. What is left has a single unknown.",
      definition:
        "- **Step 1:** multiply one or both equations by suitable non-zero numbers so that the coefficients of one variable become **equal** (or **opposite**).\n" +
        "- **Step 2:** **subtract** the equations if the coefficients are equal, **add** them if they are opposite.\n" +
        "- **Step 3:** solve the one-variable equation, then substitute back to get the other variable.\n" +
        "- Multiply **every** term of an equation, the constant included.\n" +
        "- If both variables cancel and a **false** statement is left (such as \\(0 = 9\\)), there is no solution; a **true** one means infinitely many.",
      formula: {
        label: "Making coefficients equal",
        latex: "\\text{multiply by } \\frac{\\text{LCM of the coefficients}}{\\text{coefficient}}, \\text{ then add or subtract}",
      },
      authoredExample: {
        prompt: "Solve by elimination: \\(3x + 4y = 18\\) and \\(5x - 2y = 4\\).",
        steps: [
          "Multiply the second equation by 2: \\(10x - 4y = 8\\).",
          "Add it to the first: \\(13x = 26\\), so \\(x = 2\\).",
          "Then \\(3(2) + 4y = 18\\), so \\(y = 3\\).",
          "Check: \\(10 - 6 = 4\\).",
        ],
        answer: "x = 2, y = 3",
      },
      selfCheckExample: {
        prompt: "Solve by elimination: \\(2x + 3y = 12\\) and \\(3x - 2y = 5\\).",
        steps: [
          "Multiply by 2 and 3: \\(4x + 6y = 24\\) and \\(9x - 6y = 15\\).",
          "Add: \\(13x = 39\\), so \\(x = 3\\); then \\(3y = 6\\), \\(y = 2\\).",
        ],
        answer: "x = 3, y = 2",
      },
      practiceSet: [
        { prompt: "Solve: \\(x + 2y = 8\\) and \\(3x - 2y = 8\\).", answer: "x = 4, y = 2" },
        { prompt: "Solve: \\(4x + 3y = 24\\) and \\(2x - 3y = -6\\).", answer: "x = 3, y = 4" },
        { prompt: "Solve: \\(2x + 3y = 7\\) and \\(4x + 6y = 9\\).", answer: "Eliminating x leaves 0 = −5: no solution" },
        { prompt: "Solve: \\(5x - 4y = 7\\) and \\(3x + 2y = 13\\).", answer: "x = 3, y = 2" },
      ],
      pyqExampleId: "749dfe68-9b26-4806-b551-b1cfe064ad45",
      traps: [
        {
          title: "Multiplying only the x and y terms",
          body: "Multiplying 5x − 2y = 4 by 2 gives 10x − 4y = 8; leaving the 4 unchanged gives a wrong answer that still looks neat.",
        },
        {
          title: "Subtracting with the wrong signs",
          body: "When subtracting a whole equation, every sign in it changes: (3x + 4y) − (3x − 2y) = 6y. Adding is safer when the coefficients are opposite.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpl-swapped",
      name: "Swapped coefficients: add and subtract",
      intuition:
        "When the coefficients of x and y swap places between the two equations, adding them makes x and y appear equally, and subtracting does the same for their difference. Two short equations replace two ugly ones.",
      definition:
        "- For \\(ax + by = c\\) and \\(bx + ay = d\\):\n" +
        "- **Add:** \\((a + b)(x + y) = c + d\\), so \\(x + y = \\dfrac{c + d}{a + b}\\).\n" +
        "- **Subtract:** \\((a - b)(x - y) = c - d\\), so \\(x - y = \\dfrac{c - d}{a - b}\\).\n" +
        "- Then add and subtract these two simple equations to get \\(x\\) and \\(y\\).\n" +
        "- An MCQ asking only for \\(x + y\\) or \\(x - y\\) needs just one of the two steps.",
      formula: {
        label: "Swapped coefficients",
        latex: "(a + b)(x + y) = c + d, \\qquad (a - b)(x - y) = c - d",
      },
      authoredExample: {
        prompt: "Solve: \\(47x + 31y = 63\\) and \\(31x + 47y = 15\\).",
        steps: [
          "Add: \\(78x + 78y = 78\\), so \\(x + y = 1\\).",
          "Subtract: \\(16x - 16y = 48\\), so \\(x - y = 3\\).",
          "Adding these: \\(2x = 4\\), \\(x = 2\\); then \\(y = -1\\).",
          "Check: \\(94 - 31 = 63\\) and \\(62 - 47 = 15\\).",
        ],
        answer: "x = 2, y = −1",
      },
      selfCheckExample: {
        prompt: "Solve: \\(23x + 29y = 98\\) and \\(29x + 23y = 110\\).",
        steps: [
          "Add: \\(52(x + y) = 208\\), so \\(x + y = 4\\).",
          "Subtract (second minus first): \\(6(x - y) = 12\\), so \\(x - y = 2\\).",
          "So \\(x = 3\\), \\(y = 1\\).",
        ],
        answer: "x = 3, y = 1",
      },
      practiceSet: [
        { prompt: "Solve: \\(4x + 5y = 22\\) and \\(5x + 4y = 23\\).", answer: "x + y = 5, x − y = 1: x = 3, y = 2" },
        { prompt: "If \\(3x + 4y = 18\\) and \\(4x + 3y = 17\\), find \\(x - y\\).", answer: "Subtracting: −x + y = 1, so x − y = −1" },
        { prompt: "If \\(5x + 7y = 36\\) and \\(7x + 5y = 36\\), find \\(x + y\\).", answer: "12(x + y) = 72, so x + y = 6" },
      ],
      pyqExampleId: "ec921f9b-6d00-4b64-be6e-55df47797a9f",
      traps: [
        {
          title: "Subtracting in one order, reading in the other",
          body: "First minus second gives (a − b)(x − y) = c − d. Swapping the order flips the sign, so 2x + 3y = 15 and 3x + 2y = 25 give x − y = 10, not −10 (board 2023 MCQ).",
        },
        {
          title: "Solving fully when the MCQ wants one combination",
          body: "If only x − y or x + y is asked, one subtraction or addition is enough (board 2023 and 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpl-case-studies",
      name: "Longer word problems and case studies",
      intuition:
        "A case study is a word problem in parts. Set up the two equations once, solve them, then answer each part from the same two numbers.",
      definition:
        "- Name the unknowns, with units: 'let the cost of one chair be ₹x'.\n" +
        "- **Speeds:** walking towards each other, speeds **add**; in the same direction, they **subtract**.\n" +
        "- **Percent and interest:** 10% of \\(x\\) is \\(\\dfrac{x}{10}\\); clear decimals by multiplying the whole equation.\n" +
        "- **Ratios** \\(9 : 7\\): write the quantities as \\(9x\\) and \\(7x\\), so one letter carries the ratio.\n" +
        "- **Fixed charge plus a rate:** total \\(= \\text{fixed} + \\text{rate} \\times \\text{quantity}\\); two totals give two equations.\n" +
        "- **Marks for right and wrong answers:** marks \\(= (\\text{right}) \\times (\\text{plus}) - (\\text{wrong}) \\times (\\text{minus})\\).\n" +
        "- Answer **what each part asks** (income, not \\(x\\)), with units.",
      formula: {
        label: "Fixed charge plus a rate",
        latex: "\\text{total} = \\text{fixed charge} + \\text{rate} \\times \\text{quantity}",
      },
      authoredExample: {
        prompt: "In a test, 4 marks are given for each right answer and 1 mark taken off for each wrong one. Asha attempted 20 questions and scored 60. How many did she get right?",
        steps: [
          "Let \\(r\\) be right and \\(w\\) wrong. Then \\(r + w = 20\\).",
          "Marks: \\(4r - w = 60\\).",
          "Adding: \\(5r = 80\\), so \\(r = 16\\) and \\(w = 4\\).",
          "Check: \\(64 - 4 = 60\\).",
        ],
        answer: "16 right (and 4 wrong)",
      },
      selfCheckExample: {
        prompt: "A gym charges a joining fee plus a fixed monthly fee. 3 months cost ₹2,300 and 5 months cost ₹3,500. Find both fees.",
        steps: [
          "\\(J + 3m = 2300\\) and \\(J + 5m = 3500\\).",
          "Subtract: \\(2m = 1200\\), \\(m = 600\\); then \\(J = 500\\).",
        ],
        answer: "Joining fee ₹500, monthly fee ₹600",
      },
      practiceSet: [
        { prompt: "Two people 20 km apart meet in 2 hours walking towards each other, and in 10 hours walking the same way. Find their speeds.", answer: "u + v = 10, u − v = 2: 6 km/h and 4 km/h" },
        { prompt: "₹10,000 is lent, part at 8% and part at 10% a year. The year's interest is ₹900. Find each part.", answer: "₹5,000 at each rate" },
        { prompt: "Incomes are in the ratio 5 : 4 and expenditures 3 : 2. Each saves ₹2,000. Find the incomes.", answer: "₹5,000 and ₹4,000" },
        { prompt: "A taxi charges a fixed amount plus a rate per km. 8 km cost ₹105 and 12 km cost ₹145. Find the fixed charge and the rate.", answer: "Rate ₹10 per km, fixed charge ₹25" },
      ],
      pyqExampleId: "7e3970b9-bf4c-45f3-996f-ad63c685c4e2",
      traps: [
        {
          title: "Adding speeds when the people walk the same way",
          body: "Towards each other, the gap closes at the sum of the speeds; in the same direction, at their difference (board 2023).",
        },
        {
          title: "Reporting x when the question asks for the income",
          body: "With incomes 9x and 7x, finding x is not the answer; multiply back to give each income (board 2025).",
        },
        {
          title: "Using an earlier part's equation in a new part",
          body: "A case-study part may change a condition, such as spending ₹27,000 on 300 items, so write that part's own second equation (board 2025).",
        },
      ],
    },
  ],
};
