import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_MA_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Numbers in Figures",
  title: "Numbers in Figures",
  oneLineDefinition:
    "In a figure puzzle the numbers on the outside of each triangle, circle or cross make the number inside by one rule, the same in every figure; find it from the complete figures and use it on the one with the gap.",
  whyItMatters:
    "Six of the twenty questions, all MODERATE. Four use three numbers to make a fourth (a difference plus 4, two numbers multiplied and divided by a third, a product plus the third, half a product), and two use four numbers set round a centre or across a shape.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9mafi-three",
      name: "Three numbers make one",
      intuition:
        "Each figure is a small sum. Two or three numbers sit on the edges or in the outer parts, and the number in the middle (or below) is made from them. Try the simple ways of joining them on the first figure, check on the second, then use the rule on the figure with the gap.",
      definition:
        "- Name the places: **top**, **left**, **right**, **inside** (or **above** and **below**).\n" +
        "- Try: product, product \\(\\div\\) the third number, product \\(+\\) the third, half the product, difference \\(+\\) a fixed number, sum \\(\\times\\) a fixed number.\n" +
        "- A rule is right only if it works for **every** complete figure.\n" +
        "- The size of the answer is a clue: a number much bigger than the outer numbers usually comes from multiplying.",
      formula: {
        label: "Rules to try",
        latex: "a \\times b, \\quad \\frac{a \\times b}{c}, \\quad a \\times b + c, \\quad \\frac{a \\times b}{2}, \\quad (b - a) + k",
        symbols: [
          { symbol: "a, b, c", meaning: "the outer numbers of one figure" },
          { symbol: "k", meaning: "a fixed number, the same in every figure" },
        ],
      },
      authoredExample: {
        prompt: "Three triangles have their corner numbers as top, left, right and one number inside. Triangle 1: 2, 5, 4 with 18 inside. Triangle 2: 3, 6, 2 with 9 inside. Triangle 3: 4, 7, 5 with ? inside.",
        steps: [
          "Triangle 1: left \\(\\times\\) right is \\(5 \\times 4 = 20\\), and \\(20 - 2 = 18\\), the top taken away.",
          "Triangle 2 checks: \\(6 \\times 2 - 3 = 12 - 3 = 9\\).",
          "Triangle 3: \\(7 \\times 5 - 4 = 35 - 4 = 31\\).",
        ],
        answer: "31",
      },
      selfCheckExample: {
        prompt: "Three circles each have two numbers above and one below: 6 and 4 above 20; 5 and 8 above 26; 9 and 6 above ?.",
        steps: ["The lower number is twice the sum of the two above: \\((6 + 4) \\times 2 = 20\\), \\((5 + 8) \\times 2 = 26\\), so \\((9 + 6) \\times 2\\)."],
        answer: "30",
      },
      practiceSet: [
        { prompt: "In three trees, the middle number comes from the top number and the two bottom numbers. Top 3, bottom 4 and 6, middle 8. Top 2, bottom 5 and 4, middle 10. Top 6, bottom 9 and 4, middle ?.", answer: "6", method: "Multiply the bottom numbers and divide by the top: \\(36 \\div 6\\)." },
        { prompt: "Triangles with corners 9, 4, 2 and 7 inside; 12, 5, 3 and 10 inside; 15, 6, 4 and ? inside. Find the missing number.", answer: "13", method: "First − second + third: \\(15 - 6 + 4\\)." },
        { prompt: "Circles with 3 and 7 above 21; 4 and 9 above 36; 6 and 5 above ?. Find the missing number.", answer: "30", method: "The product of the two above." },
        { prompt: "Triangles with corners 2, 3, 4 and 24 inside; 1, 5, 6 and 30 inside; 3, 3, 2 and ? inside. Find the missing number.", answer: "18", method: "The product of the three corners." },
      ],
      pyqExampleId: "f6644bce-c552-495a-a13c-1fd5f38f78b2",
      traps: [
        {
          title: "Using different places in different figures",
          body: "If the rule is left times right minus top, use the same three places in every figure. Mixing up top and left breaks the rule.",
        },
        {
          title: "Forgetting the fixed number",
          body: "When the inside numbers are always a little more than a difference, the rule may add the same number each time, such as difference + 4. Check the leftover is equal in every figure.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9mafi-four",
      name: "Four numbers in one figure",
      intuition:
        "With four numbers round a centre, the numbers usually work in pairs: the two across from each other are joined first, then the two results. With four numbers in one shape, three of them often make the fourth by adding and taking away.",
      definition:
        "- In a **cross**, pair the opposite ends: **left with right**, **top with bottom**.\n" +
        "- Join each pair (often by multiplying), then join the two results (add or subtract).\n" +
        "- When **three** numbers make the **fourth**, try first + second − third in each order.\n" +
        "- Test the rule on every complete figure before using it.",
      formula: {
        label: "Cross rule to try",
        latex: "\\text{centre} = (\\text{left} \\times \\text{right}) - (\\text{top} \\times \\text{bottom})",
      },
      authoredExample: {
        prompt: "Cross 1: top 2, bottom 3, left 4, right 5, centre 14. Cross 2: top 1, bottom 6, left 7, right 2, centre 8. Cross 3: top 3, bottom 4, left 6, right 5, centre ?.",
        steps: [
          "Cross 1: left \\(\\times\\) right \\(= 20\\) and top \\(\\times\\) bottom \\(= 6\\); \\(20 - 6 = 14\\).",
          "Cross 2 checks: \\(14 - 6 = 8\\).",
          "Cross 3: \\(6 \\times 5 - 3 \\times 4 = 30 - 12 = 18\\).",
        ],
        answer: "18",
      },
      selfCheckExample: {
        prompt: "Cross 1 has 5, 2, 3 and 4 round a centre of 14. Cross 2 has 6, 1, 7 and 2 round 16. Cross 3 has 9, 3, 2 and 5 round ?.",
        steps: ["The centre is the sum of the four numbers: \\(5 + 2 + 3 + 4 = 14\\) and \\(6 + 1 + 7 + 2 = 16\\), so \\(9 + 3 + 2 + 5\\)."],
        answer: "19",
      },
      practiceSet: [
        { prompt: "Cross 1: top 3, bottom 2, left 4, right 1, middle 10. Cross 2: top 5, bottom 1, left 2, right 6, middle 17. Cross 3: top 4, bottom 3, left 2, right 2, middle ?.", answer: "16", method: "(top × bottom) + (left × right): 12 + 4." },
        { prompt: "Sets of four numbers: (4, 7, 2, 9), (6, 5, 3, 8), (9, 4, 6, ?). Find the missing number.", answer: "7", method: "First + second − third: \\(9 + 4 - 6\\)." },
        { prompt: "Four numbers round a square: 2, 4, 6, 8 with 20 inside; 1, 3, 5, 7 with 16 inside; 3, 5, 7, 9 with ? inside.", answer: "24", method: "The sum of the four." },
        { prompt: "Cross 1: top 8, bottom 2, left 6, right 3, middle 8. Cross 2: top 9, bottom 3, left 10, right 5, middle 6. Cross 3: top 12, bottom 4, left 8, right 2, middle ?.", answer: "12", method: "(top ÷ bottom) × (left ÷ right): 3 × 4." },
      ],
      pyqExampleId: "5828c945-2784-4dad-8a60-96f3e4805683",
      traps: [
        {
          title: "Pairing neighbours instead of opposites",
          body: "In a cross, left goes with right and top with bottom. Pairing top with left gives a rule that fails on the next figure.",
        },
        {
          title: "Subtracting the wrong way round",
          body: "If the first figure works as left × right minus top × bottom, take the products in that same order in every figure. Reversing them in one figure gives a minus answer or a wrong one.",
        },
      ],
    },
  ],
};
