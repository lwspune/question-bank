import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RA_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Ratio Basics",
  title: "Ratio Basics",
  oneLineDefinition:
    "A ratio splits an amount into equal parts: find the size of one part once, and every share, difference or comparison follows from it.",
  whyItMatters:
    "Nineteen questions in the bank, 15 EASY and 4 MODERATE. Most ask for one share from a total or from the gap between two shares; five ask which ratio is greatest or which group has the biggest share, and three take money out of each share before the ratio applies.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruraba-share",
      name: "Sharing a total in a given ratio",
      intuition:
        "A ratio such as 4 : 6 : 11 says the money is cut into 21 equal parts, with 4 going to the first person, 6 to the second and 11 to the third. Once you know what one part is worth, every share is a quick multiplication.",
      definition:
        "- A ratio a : b compares two amounts by division and has no unit. Multiplying or dividing every term by the same number gives the same ratio: 6 : 4 = 3 : 2.\n" +
        "- **To share a total T in a : b : c:** add the terms, then one part \\(= T \\div (a + b + c)\\), and each share is its term times one part.\n" +
        "- **Given one share or a gap:** divide by the matching number of parts. If the shares are 9 : 5 and they differ by ₹200, then 4 parts are ₹200.\n" +
        "- **Given a sum of squares:** write the numbers as 3k, 5k, ... and add the squares of the terms to find \\(k^2\\) first.\n" +
        "- **Fast route:** the share of A is \\(\\frac{a}{a + b + c}\\) of the total, in one step. Use it when only one share is asked.",
      formula: {
        label: "One part and one share",
        latex: "\\text{one part} = \\frac{T}{a + b + c} \\qquad \\text{share of A} = \\frac{a}{a + b + c} \\times T",
      },
      authoredExample: {
        prompt: "₹6,300 is shared among P, Q and R in the ratio 4 : 6 : 11. Find Q's share.",
        steps: [
          "The ratio has \\(4 + 6 + 11 = 21\\) parts.",
          "One part \\(= 6300 \\div 21 = 300\\).",
          "Q gets \\(6 \\times 300 = 1800\\).",
          "Check: \\(1200 + 1800 + 3300 = 6300\\).",
        ],
        answer: "₹1,800",
      },
      selfCheckExample: {
        prompt: "Two numbers are in the ratio 9 : 4, and the larger is 35 more than the smaller. Find the smaller number.",
        steps: ["The gap is \\(9 - 4 = 5\\) parts, so 5 parts \\(= 35\\) and one part \\(= 7\\).", "The smaller number is \\(4 \\times 7 = 28\\)."],
        answer: "28",
      },
      practiceSet: [
        { prompt: "A sum is shared between X and Y in the ratio 5 : 3, and Y gets ₹1,260. Find the whole sum.", answer: "₹3,360 (one part is ₹420, and there are 8 parts)" },
        { prompt: "Boys and girls in a school are in the ratio 8 : 7, and there are 525 girls. How many boys are there?", answer: "600" },
        { prompt: "Three numbers are in the ratio 1 : 2 : 4 and the sum of their squares is 189. Find the largest number.", answer: "12 (21k² = 189, so k = 3)" },
        { prompt: "Red, green and blue beads are in the ratio 6 : 5 : 2, and there are 12 more red beads than blue ones. How many green beads are there?", answer: "15 (4 parts = 12, so one part is 3)" },
      ],
      pyqExampleId: "1f8b062f-13c0-42ed-acb5-5cc80650f9c7",
      traps: [
        {
          title: "Dividing by the total number of parts when a gap is given",
          body:
            "When the question gives the difference between two shares, divide it by the difference of their terms, not by the sum of all the terms. Shares 9 : 5 that differ by ₹200 give one part of ₹50, not ₹200 ÷ 14.",
        },
        {
          title: "Stopping at one part",
          body:
            "One part is a working step, not the answer. Multiply it by the term of the person the question asks about; the value of one part, and the other person's share, are usually printed as wrong options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruraba-convert",
      name: "Turning fractions, decimals and equations into a ratio",
      intuition:
        "A ratio written with fractions or decimals is still a ratio. Multiply every term by the same number to clear them, and you get whole numbers you can share or compare.",
      definition:
        "- **Fractions:** multiply every term by the LCM of the denominators. \\(\\frac{1}{2} : \\frac{1}{3} : \\frac{3}{4}\\) times 12 gives 6 : 4 : 9.\n" +
        "- **Decimals:** multiply by 10, 100 or 1000 until the terms are whole, then cancel the common factor: 0.6 : 1.5 = 6 : 15 = 2 : 5.\n" +
        "- **An equation such as px = qy:** the coefficients swap sides, so x : y = q : p. Check by putting x = q and y = p.\n" +
        "- **Equal ratios:** two ratios are equal when they reduce to the same lowest terms. Divide each by the HCF of its terms.\n" +
        "- **Value of an expression from a ratio:** put x and y equal to the two terms of the ratio and work it out. It is safe when every term of the expression has the same power, so a common multiplier cancels.",
      formula: {
        label: "Ratio from an equation",
        latex: "px = qy \\Rightarrow x : y = q : p",
      },
      authoredExample: {
        prompt: "₹8,100 is divided among A, B and C in the ratio \\(\\frac{1}{3} : \\frac{1}{4} : \\frac{1}{6}\\). Find C's share.",
        steps: [
          "The LCM of 3, 4 and 6 is 12. Multiply every term by 12: the ratio becomes 4 : 3 : 2, a total of 9 parts.",
          "One part \\(= 8100 \\div 9 = 900\\).",
          "C gets \\(2 \\times 900 = 1800\\).",
          "Check: \\(3600 + 2700 + 1800 = 8100\\).",
        ],
        answer: "₹1,800",
      },
      selfCheckExample: {
        prompt: "If \\(0.6a = 0.9b\\), find \\((a - b) : (a + b)\\).",
        steps: [
          "The coefficients swap: a : b = 0.9 : 0.6 = 3 : 2.",
          "Put a = 3 and b = 2: \\((3 - 2) : (3 + 2) = 1 : 5\\).",
        ],
        answer: "1 : 5",
      },
      practiceSet: [
        { prompt: "Write 0.75 : 1.25 in its lowest terms.", answer: "3 : 5" },
        { prompt: "If 4m = 7n, find m : n.", answer: "7 : 4" },
        { prompt: "Which of these equals 4 : 5: 36 : 48, 48 : 60 or 50 : 60?", answer: "48 : 60 (divide by 12)" },
        { prompt: "Write \\(\\frac{2}{5} : \\frac{3}{4}\\) as a ratio of whole numbers.", answer: "8 : 15 (multiply both by 20)" },
      ],
      pyqExampleId: "e60c33e5-8f9e-4c65-b098-33b6b820f258",
      traps: [
        {
          title: "Keeping the coefficients in place",
          body:
            "3x = 5y means x : y = 5 : 3, not 3 : 5. Put x = 5 and y = 3 to check: both sides are 15.",
        },
        {
          title: "Clearing the fractions of only some terms",
          body:
            "Every term must be multiplied by the same LCM. Clearing \\(\\frac{1}{3}\\) by 3 and \\(\\frac{1}{4}\\) by 4 separately turns the ratio into 1 : 1, which is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruraba-deduct",
      name: "Shares after money is taken out",
      intuition:
        "When a fixed amount is taken from each share before the ratio applies, the ratio describes what is left. Take all the deductions from the total first, then share the remainder.",
      definition:
        "- **Money left** = total minus the sum of the deductions. Share that remainder in the given ratio.\n" +
        "- Read what is asked: the share **after** the deduction is its term times one part; the **original** share adds that person's own deduction back.\n" +
        "- If amounts are **added** to each share instead, add them to the total first, and subtract them at the end for the original share.",
      formula: {
        label: "One part after deductions",
        latex: "\\text{one part} = \\frac{T - (d_1 + d_2 + d_3)}{a + b + c}",
      },
      authoredExample: {
        prompt: "₹3,050 is divided among L, M and N so that if ₹30, ₹40 and ₹20 are taken from their shares, what is left is in the ratio 3 : 4 : 1. Find M's original share.",
        steps: [
          "Money left \\(= 3050 - (30 + 40 + 20) = 2960\\).",
          "One part \\(= 2960 \\div 8 = 370\\), so M has \\(4 \\times 370 = 1480\\) after the deduction.",
          "M's original share \\(= 1480 + 40 = 1520\\).",
          "Check: \\(1140 + 1520 + 390 = 3050\\).",
        ],
        answer: "₹1,520",
      },
      selfCheckExample: {
        prompt: "₹1,000 is shared between P and Q so that if ₹40 is taken from P's share and ₹60 from Q's, the amounts left are in the ratio 7 : 5. Find P's share before the deduction.",
        steps: [
          "Money left \\(= 1000 - 100 = 900\\), in 12 parts of 75.",
          "P has \\(7 \\times 75 = 525\\) left, so P's share was \\(525 + 40 = 565\\).",
        ],
        answer: "₹565",
      },
      practiceSet: [
        { prompt: "₹850 is shared between A and B. If ₹10 is taken from A's share and ₹40 from B's, what is left is in the ratio 3 : 1. Find B's amount after the deduction.", answer: "₹200" },
        { prompt: "₹2,100 is shared among X, Y and Z. If ₹50 is added to each share, the amounts are in the ratio 2 : 3 : 4. Find Z's original share.", answer: "₹950 (₹2,250 in 9 parts of ₹250; Z has ₹1,000, less ₹50)" },
      ],
      pyqExampleId: "51e7b927-acb0-45a1-9bef-f6749200a8f2",
      traps: [
        {
          title: "Sharing the full total",
          body:
            "The ratio is about the money left, so share the total minus every deduction. Sharing the full total gives a near miss that is often printed as an option.",
        },
        {
          title: "Giving the wrong version of the share",
          body:
            "Check whether the question wants the share after the deduction or before it. The two differ by that person's own deduction, and both are usually among the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruraba-compare",
      name: "Comparing ratios",
      intuition:
        "A ratio a : b is the fraction a ÷ b, so comparing ratios is comparing fractions. Bigger terms do not make a bigger ratio: only the value of the fraction counts.",
      definition:
        "- **Turn each into a decimal:** two or three decimal places usually settle it.\n" +
        "- **Cross-multiply a close pair:** for positive numbers, \\(\\frac{a}{b} > \\frac{c}{d}\\) exactly when \\(ad > bc\\).\n" +
        "- **Fast route:** first compare each ratio with an easy mark such as \\(\\frac{1}{2}\\) or \\(\\frac{2}{3}\\) to drop the clear ones, then cross-multiply only the close pair.\n" +
        "- **Share of a group:** if a bag has red to blue in the ratio a : b, the share of red is \\(\\frac{a}{a + b}\\). Ranking bags by a : b or by this share gives the same order.\n" +
        "- **Ascending order:** place the far-apart ratios first, then settle each close pair by cross-multiplying.",
      formula: {
        label: "Cross-multiplication test",
        latex: "\\frac{a}{b} > \\frac{c}{d} \\text{ when } ad > bc \\quad (a, b, c, d > 0)",
      },
      authoredExample: {
        prompt: "Which is the greatest: 5 : 9, 4 : 7, 6 : 11 or 7 : 12?",
        steps: [
          "As decimals: \\(\\frac{5}{9} \\approx 0.556\\), \\(\\frac{4}{7} \\approx 0.571\\), \\(\\frac{6}{11} \\approx 0.545\\), \\(\\frac{7}{12} \\approx 0.583\\).",
          "The top two are 7 : 12 and 4 : 7. Cross-multiply: \\(7 \\times 7 = 49 > 4 \\times 12 = 48\\).",
        ],
        answer: "7 : 12",
      },
      selfCheckExample: {
        prompt: "Arrange 2 : 3, 5 : 8 and 7 : 10 in ascending order.",
        steps: ["As decimals: 0.667, 0.625 and 0.7.", "Smallest first: 5 : 8, then 2 : 3, then 7 : 10."],
        answer: "5 : 8, 2 : 3, 7 : 10",
      },
      practiceSet: [
        { prompt: "Which is smaller, 8 : 13 or 3 : 5?", answer: "3 : 5 (\\(8 \\times 5 = 40 > 3 \\times 13 = 39\\))" },
        { prompt: "In shop P, red to white roses are in the ratio 3 : 4; in shop Q the ratio is 5 : 7. Which shop has the larger share of red roses?", answer: "Shop P (\\(\\frac{3}{7} \\approx 0.429\\) against \\(\\frac{5}{12} \\approx 0.417\\))" },
        { prompt: "Which is the greatest: 11 : 20, 6 : 11 or 5 : 9?", answer: "5 : 9 (0.556 against 0.55 and 0.545)" },
      ],
      pyqExampleId: "8879588f-1dcc-43c0-a8c7-8110864e9813",
      traps: [
        {
          title: "Bigger terms, bigger ratio",
          body:
            "13 : 24 has bigger terms than 4 : 7, yet \\(\\frac{13}{24} \\approx 0.542\\) is smaller than \\(\\frac{4}{7} \\approx 0.571\\). Always compare the values, never the sizes of the terms.",
        },
        {
          title: "Calling the ratio term the share",
          body:
            "If science to arts students are in the ratio 5 : 8, the share of science students is \\(\\frac{5}{13}\\), not \\(\\frac{5}{8}\\). Use a ÷ (a + b) whenever the question asks for a share or a percentage of the whole group.",
        },
      ],
    },
  ],
};
