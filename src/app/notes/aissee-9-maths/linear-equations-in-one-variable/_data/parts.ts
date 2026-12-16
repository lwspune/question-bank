import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_LE_PARTS_NOTE: SubtopicNote = {
  subtopicName: "Sharing and Groups",
  title: "Sharing and Groups",
  oneLineDefinition:
    "When a total is split into two parts or two groups, call one part x and the other the total minus x, so the whole problem needs only one unknown.",
  whyItMatters:
    "Five of the chapter's 13 questions are on this page. Three split a total (200 into two parts, ₹300 between two people, a bag of marbles where red and green are fractions of the whole) and two mix two kinds (four-wheelers and six-wheelers counted by their wheels, boys and girls who come to school by bus).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9lepa-split",
      name: "Splitting a total into two parts",
      intuition:
        "If two parts make 200 and one part is x, the other part has to be 200 − x. That one idea turns every sharing problem into a single equation in x. Read the condition carefully and write it with both parts in it.",
      definition:
        "- Two parts of a total T: **x and T − x**.\n" +
        "- \"One-third of the first equals half of the second\": **x ÷ 3 = (T − x) ÷ 2**. Multiply by the LCM, then solve.\n" +
        "- \"A is less than B by k\" means **B − A = k**. \"A is k more than B\" means **A = B + k**.\n" +
        "- \"Half of the remaining\": first find what is left, then take half of THAT, not of the whole.\n" +
        "- Answer the part the question asks for: the larger, the smaller, or a named share.",
      formula: {
        label: "Two parts of a total",
        latex: "\\text{first part} = x, \\qquad \\text{second part} = T - x",
        symbols: [{ symbol: "T", meaning: "the total being split" }],
      },
      authoredExample: {
        prompt: "Divide 150 into two parts so that one-fourth of the first part is equal to one-sixth of the second part.",
        steps: [
          "Let the first part be \\(x\\); the second is \\(150 - x\\).",
          "\\(\\frac{x}{4} = \\frac{150 - x}{6}\\). Multiply both sides by 12: \\(3x = 2(150 - x) = 300 - 2x\\).",
          "So \\(5x = 300\\) and \\(x = 60\\). The parts are 60 and 90.",
          "Check: \\(60 \\div 4 = 15\\) and \\(90 \\div 6 = 15\\).",
        ],
        answer: "60 and 90",
      },
      selfCheckExample: {
        prompt: "₹500 is shared between P and Q so that Q gets ₹80 more than P. Find P's share.",
        steps: ["\\(x + (x + 80) = 500\\), so \\(2x = 420\\)."],
        answer: "₹210",
      },
      practiceSet: [
        { prompt: "Two numbers add up to 64, and one of them is 3 times the other. Find the smaller number.", answer: "x + 3x = 64, so 16" },
        { prompt: "₹400 is divided between A and B so that B's share is 4 times A's share. Find B's share.", answer: "5x = 400, x = 80, so B gets ₹320" },
        { prompt: "In a basket of fruit, one-third are apples and half of the rest are mangoes. There are 20 mangoes. How many fruits are in the basket?", answer: "Mangoes are ½ of ⅔ = ⅓ of all, so 60" },
        { prompt: "Divide 90 into two parts so that half of one part equals one-fourth of the other. Find the larger part.", answer: "x ÷ 2 = (90 − x) ÷ 4, x = 30: the larger part is 60" },
      ],
      pyqExampleId: "a0042361-8c79-4410-9dc7-711f963e2817",
      traps: [
        {
          title: "Reading \"less than ... by\" the wrong way round",
          body: "\"Four times A is less than five times B by 50\" means 5B − 4A = 50. The bigger amount comes first when you subtract.",
        },
        {
          title: "Taking a fraction of the whole instead of the rest",
          body: "If two-fifths are red and half of the REST are green, green is half of three-fifths, which is three-tenths of the whole.",
        },
        {
          title: "Stopping at x",
          body: "x is only the part you named first. If the question asks for the larger part or the other share, work it out from T − x.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9lepa-mix",
      name: "Two kinds mixed together",
      intuition:
        "Hens and cows, ₹2 and ₹5 coins, cars and bikes: two kinds of thing, with a count of each that you do not know. If there are 30 animals and x are cows, then 30 − x are hens. Now count what each kind brings (legs, rupees, wheels) and add them to get the second total.",
      definition:
        "- Let one kind be **x**; the other is **total − x** (or a given multiple of x, such as 3x).\n" +
        "- Multiply each kind by what it brings: legs, wheels, rupees, a fraction who come by bus.\n" +
        "- Add the two to get the given total, then solve.\n" +
        "- With fractions such as ¾ of the boys and ⅔ of the girls, **multiply the whole equation by the LCM** (here 12) to clear them.",
      formula: {
        label: "Two kinds",
        latex: "p \\cdot x + q \\cdot (N - x) = \\text{total}",
        symbols: [
          { symbol: "N", meaning: "how many things there are in all" },
          { symbol: "p, q", meaning: "what one thing of each kind brings (legs, wheels, rupees)" },
        ],
      },
      authoredExample: {
        prompt: "A farmer has some hens and some cows: 30 heads and 84 legs in all. How many cows are there?",
        steps: [
          "Let there be \\(c\\) cows; then there are \\(30 - c\\) hens.",
          "Legs: \\(4c + 2(30 - c) = 84\\), so \\(2c + 60 = 84\\).",
          "\\(2c = 24\\) and \\(c = 12\\). Check: 12 cows have 48 legs, 18 hens have 36 legs, 84 in all.",
        ],
        answer: "12 cows",
      },
      selfCheckExample: {
        prompt: "A purse holds only ₹2 and ₹5 coins: 20 coins worth ₹70 in all. How many ₹5 coins are there?",
        steps: ["\\(5f + 2(20 - f) = 70\\), so \\(3f = 30\\)."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "A car park has cars (4 wheels) and bikes (2 wheels): 25 vehicles and 70 wheels in all. How many cars are there?", answer: "4c + 2(25 − c) = 70, so c = 10" },
        { prompt: "A class of 40 has boys and girls. Half of the boys and one-quarter of the girls play chess, 14 students in all. How many boys are there?", answer: "b ÷ 2 + (40 − b) ÷ 4 = 14, so b = 16" },
        { prompt: "A shop has twice as many bicycles (2 wheels) as tricycles (3 wheels), with 63 wheels in all. How many tricycles are there?", answer: "3t + 2 × 2t = 7t = 63, so 9" },
        { prompt: "A test has 20 questions: 4 marks for a right answer and 1 mark lost for a wrong one. A student answers all 20 and scores 50. How many are right?", answer: "4r − (20 − r) = 50, so r = 14" },
      ],
      pyqExampleId: "5fb1d4d8-595b-424a-824a-5b1c29c6c271",
      traps: [
        {
          title: "Giving both kinds the same count",
          body: "If there are 25 vehicles and c are cars, the bikes are 25 − c, not c.",
        },
        {
          title: "Clearing only some fractions",
          body: "When you multiply by the LCM, multiply EVERY term, including the total on the other side.",
        },
        {
          title: "Answering the other kind",
          body: "x stands for the kind you named. If the question asks for the other kind, find it from total − x before choosing an option.",
        },
      ],
    },
  ],
};
