import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RA_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Ratio Basics",
  title: "Ratio Basics",
  oneLineDefinition:
    "A ratio says how many equal parts each quantity holds, and one part (the ratio unit) turns those parts into real amounts.",
  whyItMatters:
    "Twenty-one questions in the bank, seventeen EASY and four MODERATE, the biggest page of the chapter. Each one is settled by the ratio unit: find what one part is worth from the total, a difference or a price list, then multiply. RRB gives about 54 seconds a question, so the unit must come out in one line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrabs-share",
      name: "Sharing a total with the ratio unit",
      intuition:
        "A ratio of 2 : 3 does not say how much anyone has. It says the whole is cut into 5 equal parts and the first person takes 2 of them. Once you know what one part is worth, every share is one multiplication away.",
      definition:
        "- If the ratio is \\(a : b : c\\), write the amounts as \\(ak, bk, ck\\). The number \\(k\\) is the **ratio unit**, the value of one part.\n" +
        "- From a **total**: \\(k = \\text{total} \\div (a + b + c)\\).\n" +
        "- From **part of the information** (one amount, a difference, the sum of two amounts): match it with the same parts. A difference of 28 between \\(5k\\) and \\(9k\\) means \\(4k = 28\\).\n" +
        "- **Same ratio in two groups**: scale the known group. Boys : girls is 3 : 2 and there are 40 girls, so boys \\(= 40 \\times \\frac{3}{2} = 60\\).\n" +
        "- **Map scale** 1 : n means 1 cm on the map is n cm on the ground. Multiply, then divide by 100000 to turn centimetres into kilometres.\n" +
        "- **Fast route**: a share is a fraction of the total. In 2 : 3 : 4 the middle person gets \\(\\frac{3}{9} = \\frac{1}{3}\\) of the whole, so skip \\(k\\) when the fraction is easy.",
      formula: {
        label: "Share from the ratio unit",
        latex: "k = \\frac{\\text{Total}}{a + b + c} \\qquad \\text{Share of A} = a \\times k = \\frac{a}{a + b + c} \\times \\text{Total}",
      },
      authoredExample: {
        prompt: "₹4,500 is shared among P, Q and R in the ratio 2 : 3 : 4. How much does Q get?",
        steps: [
          "Full method: total parts \\(= 2 + 3 + 4 = 9\\), so one part \\(= \\frac{4500}{9} = 500\\).",
          "Q has 3 parts: \\(3 \\times 500 = 1500\\).",
          "Fast route: Q's fraction is \\(\\frac{3}{9} = \\frac{1}{3}\\), and a third of 4500 is 1500.",
          "Check: P gets 1000 and R gets 2000, and \\(1000 + 1500 + 2000 = 4500\\).",
        ],
        answer: "₹1,500",
      },
      selfCheckExample: {
        prompt: "Two numbers are in the ratio 5 : 9, and the second is 28 more than the first. What is the first number?",
        steps: [
          "The gap is \\(9 - 5 = 4\\) parts, so \\(4k = 28\\) and \\(k = 7\\).",
          "First number \\(= 5 \\times 7 = 35\\). Check: the second is 63, and \\(63 - 35 = 28\\).",
        ],
        answer: "35",
      },
      practiceSet: [
        { prompt: "Divide 360 in the ratio 7 : 5. What is the larger part?", answer: "210" },
        {
          prompt: "A map has the scale 1 : 250000. Two towns are 6 cm apart on the map. How far apart are they on the ground?",
          answer: "15 km (1500000 cm)",
        },
        { prompt: "Red and blue pens in a box are in the ratio 4 : 7. There are 28 red pens. How many blue pens are there?", answer: "49" },
        {
          prompt: "Three numbers are in the ratio 2 : 5 : 6, and the sum of the smallest and the largest is 48. What is the middle number?",
          answer: "30",
        },
      ],
      pyqExampleId: "f9995fef-24dd-4c5c-8583-01d8d186a1d7",
      traps: [
        {
          title: "Dividing by one term instead of the sum of the terms",
          body:
            "With boys : girls = 4 : 3 and 210 students, one part is \\(210 \\div 7 = 30\\), not \\(210 \\div 4\\). The total holds all the parts, so divide it by their sum.",
        },
        {
          title: "Turning centimetres into kilometres with 1000",
          body:
            "1 km is 1000 m and 1 m is 100 cm, so 1 km is 100000 cm. A map distance of 2500000 cm is 25 km, not 2500 km.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrabs-compare",
      name: "Comparing two or more ratios",
      intuition:
        "A ratio a : b is the fraction a over b. To see which ratio is largest, compare the fractions, not the numbers you see. Bigger numbers do not make a bigger ratio: 13 : 29 is less than 1 : 2.",
      definition:
        "- Write each ratio as a fraction \\(\\frac{a}{b}\\) and compare.\n" +
        "- **Two ratios, cross-multiply**: \\(\\frac{a}{b} > \\frac{c}{d}\\) exactly when \\(ad > bc\\) (all numbers positive).\n" +
        "- **Many ratios, benchmarks first**: sort them against \\(\\frac{1}{2}\\) or \\(\\frac{1}{3}\\) by eye, and cross-multiply only the close pair that is left.\n" +
        "- **Share of a group**: with boys : girls \\(= b : g\\), the share of boys is \\(\\frac{b}{b + g}\\). The class with the larger b : g also has the larger share of boys, so either comparison gives the same order.",
      formula: {
        label: "Cross-multiplication test",
        latex: "\\frac{a}{b} > \\frac{c}{d} \\text{ when } ad > bc",
      },
      authoredExample: {
        prompt: "Which is the greatest of 7 : 15, 9 : 20, 11 : 25 and 5 : 12?",
        steps: [
          "Benchmarks: every ratio is a little under \\(\\frac{1}{2}\\), so look closer.",
          "As decimals: \\(\\frac{7}{15} \\approx 0.467\\), \\(\\frac{9}{20} = 0.45\\), \\(\\frac{11}{25} = 0.44\\), \\(\\frac{5}{12} \\approx 0.417\\).",
          "Check the top two by cross-multiplying: \\(7 \\times 20 = 140 > 9 \\times 15 = 135\\), so \\(\\frac{7}{15} > \\frac{9}{20}\\).",
        ],
        answer: "7 : 15",
      },
      selfCheckExample: {
        prompt: "Which is smaller, 13 : 21 or 8 : 13?",
        steps: [
          "Cross-multiply: \\(13 \\times 13 = 169\\) and \\(8 \\times 21 = 168\\).",
          "\\(169 > 168\\), so \\(\\frac{13}{21} > \\frac{8}{13}\\) and the smaller ratio is 8 : 13.",
        ],
        answer: "8 : 13",
      },
      practiceSet: [
        { prompt: "Which is greater, 3 : 5 or 5 : 8?", answer: "5 : 8 (since \\(5 \\times 5 = 25 > 3 \\times 8 = 24\\))" },
        { prompt: "Which is the largest of 2 : 7, 3 : 11 and 4 : 13?", answer: "4 : 13" },
        {
          prompt: "Boys : girls is 7 : 8 in club A and 5 : 6 in club B. Which club has the higher share of boys?",
          answer: "Club A (\\(\\frac{7}{15} > \\frac{5}{11}\\))",
        },
        { prompt: "Is the ratio 9 : 19 more or less than one half?", answer: "Less (\\(2 \\times 9 = 18 < 19\\))" },
      ],
      pyqExampleId: "b0b667bb-f788-41d4-871a-59e7dda4d0c9",
      traps: [
        {
          title: "Picking the ratio with the biggest numbers",
          body:
            "21 : 47 has bigger numbers than 4 : 7, yet 4 : 7 is over one half and 21 : 47 is under it. Compare the value of each fraction, never the size of its terms.",
        },
        {
          title: "Cross-multiplying the wrong pair",
          body:
            "To compare \\(\\frac{a}{b}\\) with \\(\\frac{c}{d}\\), multiply a by d and c by b. Multiplying a by c and b by d tells you nothing about which fraction is larger.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrabs-convert",
      name: "Turning equal products, percentages and expressions into a ratio",
      intuition:
        "Many ratio questions hide the ratio inside a condition: three products that are equal, a percentage of one number equal to a percentage of another, or an expression to be valued. Each condition turns into a plain ratio in one or two lines.",
      definition:
        "- **Equal products** \\(pA = qB = rC\\): set every product equal to the LCM of p, q and r. Then \\(A : B : C = \\frac{1}{p} : \\frac{1}{q} : \\frac{1}{r}\\). The largest multiplier goes with the smallest quantity.\n" +
        "- **Fraction or percentage of each**: write the condition as one equation, put the A terms on one side and the B terms on the other, and read \\(\\frac{A}{B}\\). From \\(\\frac{A}{3} = \\frac{B}{2}\\), \\(A : B = 3 : 2\\).\n" +
        "- **An expression from a ratio**: put \\(a = 2k, b = 3k\\). If every term has the same power (all squares, or all cubes), \\(k\\) cancels, so put \\(a = 2, b = 3\\) at once. If a constant or a mixed power appears, \\(k\\) does not cancel: use the given total to find \\(k\\) first.\n" +
        "- **Pair sums** \\((x + y), (y + z), (z + x)\\) add up to \\(2(x + y + z)\\), which fixes the unit of their ratio.",
      formula: {
        label: "Equal products into a ratio",
        latex: "pA = qB = rC \\;\\Rightarrow\\; A : B : C = \\frac{1}{p} : \\frac{1}{q} : \\frac{1}{r}",
      },
      authoredExample: {
        prompt: "If 2P = 5Q = 6R, find P : Q : R.",
        steps: [
          "The LCM of 2, 5 and 6 is 30. Set \\(2P = 5Q = 6R = 30\\).",
          "Then \\(P = 15\\), \\(Q = 6\\), \\(R = 5\\).",
          "So P : Q : R \\(= 15 : 6 : 5\\). The largest multiplier, 6, belongs to the smallest quantity, R.",
        ],
        answer: "15 : 6 : 5",
      },
      selfCheckExample: {
        prompt: "30% of A is equal to 45% of B. Find A : B.",
        steps: ["\\(0.30A = 0.45B\\), so \\(\\frac{A}{B} = \\frac{0.45}{0.30} = \\frac{3}{2}\\).", "A : B \\(= 3 : 2\\)."],
        answer: "3 : 2",
      },
      practiceSet: [
        { prompt: "If x : y = 3 : 4, find \\((2x + y) : (x + 3y)\\).", answer: "2 : 3 (it is 10 : 15)" },
        { prompt: "If 4X = 6Y, find X : Y.", answer: "3 : 2" },
        { prompt: "If a : b : c = 2 : 3 : 4 and \\(3a + b - c = 20\\), find b.", answer: "12 (\\(5k = 20\\), so \\(k = 4\\))" },
        { prompt: "One-third of A is equal to one-half of B. Find A : B.", answer: "3 : 2" },
      ],
      pyqExampleId: "37b4bc7a-6695-43cb-ba1a-fe50a6561143",
      traps: [
        {
          title: "Copying the multipliers as the ratio",
          body:
            "From 5A = 7B the ratio A : B is 7 : 5, not 5 : 7. The quantity with the bigger multiplier must be the smaller one, so the multipliers swap sides.",
        },
        {
          title: "Putting a = 2, b = 3 into an expression with a constant",
          body:
            "The short cut works only when every term has the same power. In \\(a + 5\\) the constant stays 5 while a grows with k, so you must find k from the question before you can value it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrabs-value",
      name: "Number against value: coins, prices and pay",
      intuition:
        "Coins in the ratio 3 : 2 by number are not 3 : 2 by value, because each ₹5 coin is worth five ₹1 coins. The fix is to price one unit of the ratio: one set of 3 small coins and 2 big ones, then count how many such sets make the total.",
      definition:
        "- Numbers in the ratio \\(a : b : c\\) are \\(ak, bk, ck\\). With prices \\(p, q, r\\), the total value is \\(k(ap + bq + cr)\\).\n" +
        "- So \\(k = \\text{total value} \\div (ap + bq + cr)\\), the number of complete sets.\n" +
        "- Then answer what is asked: one type (\\(bk\\)), all the items (\\((a + b + c)k\\)), or the value of one type (\\(bqk\\)).\n" +
        "- **Two groups paid at two rates**: the ratio of their total pay is (number ratio) times (rate ratio), term by term. Clerks and officers in the ratio 4 : 3, paid 5 : 2 each, earn \\(20 : 6 = 10 : 3\\) in all.\n" +
        "- **Option check**: the count of a type is a multiple of its ratio term, so with the ratio 3 : 4 : 5 the second type's count must be a multiple of 4.",
      formula: {
        label: "Number of sets from the total value",
        latex: "k = \\frac{\\text{Total value}}{ap + bq + cr}",
      },
      authoredExample: {
        prompt: "A box holds ₹2, ₹5 and ₹10 coins in the ratio 5 : 3 : 2 by number. Their total value is ₹225. How many ₹5 coins are there?",
        steps: [
          "One set is five ₹2 coins, three ₹5 coins and two ₹10 coins, worth \\(10 + 15 + 20 = 45\\) rupees.",
          "Number of sets \\(k = \\frac{225}{45} = 5\\).",
          "₹5 coins \\(= 3 \\times 5 = 15\\).",
          "Check: 25 coins of ₹2, 15 of ₹5 and 10 of ₹10 give \\(50 + 75 + 100 = 225\\).",
        ],
        answer: "15",
      },
      selfCheckExample: {
        prompt: "Pens at ₹12 each and notebooks at ₹30 each are bought in the ratio 5 : 2 for ₹1,440. How many notebooks are bought?",
        steps: [
          "One set (5 pens and 2 notebooks) costs \\(60 + 60 = 120\\) rupees.",
          "\\(k = \\frac{1440}{120} = 12\\), so notebooks \\(= 2 \\times 12 = 24\\).",
        ],
        answer: "24",
      },
      practiceSet: [
        {
          prompt: "Men and women on a site are in the ratio 3 : 2, and a man's daily wage is to a woman's as 5 : 4. What is the ratio of the total daily wages of the men to the women?",
          answer: "15 : 8",
        },
        { prompt: "₹1 and ₹2 coins are in the ratio 3 : 1 by number, and they are worth ₹100. How many coins are there in all?", answer: "80" },
        {
          prompt: "Tickets at ₹50 and ₹80 are sold in the ratio 2 : 3, for ₹1,700 in all. How many ₹80 tickets are sold?",
          answer: "15",
        },
        { prompt: "A purse has equal numbers of ₹5 and ₹10 coins, worth ₹300 in all. How many ₹10 coins are there?", answer: "20" },
      ],
      pyqExampleId: "3c243a67-3763-4bb4-a8d3-75dad5312e38",
      traps: [
        {
          title: "Reading a ratio of numbers as a ratio of values",
          body:
            "₹1 and ₹5 coins in the ratio 2 : 1 by number are worth 2 : 5 by value. Price one set of the ratio before you divide the total.",
        },
        {
          title: "Stopping at k",
          body:
            "k is the number of sets, not the answer. If the question asks for one type, multiply k by that type's term; if it asks for all the items, multiply by the sum of the terms.",
        },
      ],
    },
  ],
};
