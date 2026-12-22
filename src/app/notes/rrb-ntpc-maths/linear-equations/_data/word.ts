import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_LE_WORD_NOTE: SubtopicNote = {
  subtopicName: "Word Problems and Applications",
  title: "Word Problems and Applications",
  oneLineDefinition:
    "A word problem becomes a linear equation once you name the unknown and write each sentence of the question as an equation.",
  whyItMatters:
    "Fourteen questions in the bank, eleven of them EASY: five about money, counts and fractions, and nine about ages. Six of the age questions follow one pattern, the sum of three family members' ages a few years ago, so one careful setup earns them all.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrblewp-total",
      name: "Income, spending and savings over many months",
      intuition:
        "Many easy questions are a short chain. Income, less each spending, gives the saving for one period. Then multiply by the number of periods that really count. The only trick is a period that does not count.",
      definition:
        "- Work out the amount for ONE period first (a month, a day): income minus each spending.\n" +
        "- Then count the periods that add to the total. A month whose saving is spent, a day the shop is shut: leave it out.\n" +
        "- **Speed move:** find the full-year figure and take away only the missing periods' savings, or multiply by the right count at once.\n" +
        "- When the income or a spending is the unknown, call it \\(x\\) and write the same chain as an equation.",
      formula: {
        label: "Saving over many periods",
        latex:
          "\\text{Total saving} = (\\text{Income} - \\text{Spending}) \\times \\text{periods that count}",
      },
      authoredExample: {
        prompt:
          "Meera earns ₹24000 a month. She pays ₹7500 rent and ₹4500 for food and bills, and saves the rest. In two months of the year she spends her whole saving on travel. How much does she save in the year?",
        steps: [
          "Saving in one month: \\(24000 - 7500 - 4500 = 12000\\).",
          "Two months' savings are spent, so only 10 months count: \\(12000 \\times 10 = 120000\\).",
          "Check: a full year is \\(144000\\), and \\(144000 - 2 \\times 12000 = 120000\\).",
        ],
        answer: "₹120000",
      },
      selfCheckExample: {
        prompt:
          "Ravi spends ₹9000 on rent and ₹6000 on other things every month. He saves ₹90000 in a year, saving the same amount every month. What is his monthly income?",
        steps: [
          "Monthly saving: \\(90000 \\div 12 = 7500\\).",
          "Income \\(= 7500 + 9000 + 6000 = 22500\\).",
        ],
        answer: "₹22500",
      },
      practiceSet: [
        { prompt: "A clerk earns ₹21000 a month and spends ₹15000. How much does he save in 6 months?", answer: "₹36000" },
        {
          prompt: "A shop makes a profit of ₹2500 a day and is shut on 4 days of a 30-day month. What is its profit for the month?",
          answer: "\\(26 \\times 2500 = 65000\\), so ₹65000",
        },
        {
          prompt:
            "Asha usually saves ₹3000 a month. In one month of the year she spends her whole saving, and in another she saves double. What does she save in the year?",
          answer: "\\(10 \\times 3000 + 0 + 6000 = 36000\\), so ₹36000",
        },
        {
          prompt: "A woman spends ₹8000 a month and saves ₹5000 a month. What is her monthly income?",
          answer: "₹13000",
        },
      ],
      pyqExampleId: "23a96013-6e56-4c8b-aeb1-9007aab78468",
      traps: [
        {
          title: "Counting all twelve months",
          body:
            "If one month's saving is spent, the year has only 11 months of saving. Multiplying by 12 gives the full-year figure, and that number is often printed as a wrong option.",
        },
        {
          title: "Taking away a whole month's income",
          body:
            "When one month's saving is spent, the yearly total loses that month's saving only. Taking away the month's full income gives a figure that is too small.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrblewp-pair",
      name: "Two totals: a count and a value",
      intuition:
        "When a question gives a number of items AND their money value (tickets and takings, coins and rupees), it gives two equations. The count lets you write one unknown in terms of the other, and the value then settles it.",
      definition:
        "- Name one unknown: if there are \\(N\\) items in all and \\(x\\) of one kind, there are \\(N - x\\) of the other.\n" +
        "- Write the value equation: price times number for each kind, added, equals the total value. Solve for \\(x\\).\n" +
        "- **Speed move (suppose all are the cheaper kind):** the shortfall from the real total, divided by the price difference, is the number of dearer items. It is the same equation, solved in one line.\n" +
        "- A third kind linked to another (for example, twice as many of one coin as another) is written with the same unknown, so the problem still has only two unknowns.\n" +
        "- **Fractions:** write the fraction as \\(\\frac{a}{b}\\). \"2 taken from each of the numerator and the denominator\" means \\(\\frac{a - 2}{b - 2}\\). Cross-multiply to get a linear equation.\n" +
        "- **Read what is asked:** a question may want a mix like \\(3a - b\\) that one condition gives directly. Rearrange that condition first; you may not need the other one at all.",
      formula: {
        label: "A count and a value",
        latex: "x + y = N,\\quad px + qy = V \\;\\Rightarrow\\; x = \\frac{V - qN}{p - q}",
        symbols: [
          { symbol: "N", meaning: "the total number of items" },
          { symbol: "V", meaning: "their total value" },
          { symbol: "p and q", meaning: "the prices of the two kinds; x counts the kind priced p" },
        ],
      },
      authoredExample: {
        prompt:
          "A school sells 120 tickets for a play. Adult tickets cost ₹50 and child tickets ₹20. The takings are ₹3900. How many adult tickets were sold?",
        steps: [
          "Let \\(a\\) adult tickets be sold, so \\(120 - a\\) child tickets.",
          "Value: \\(50a + 20(120 - a) = 3900\\), so \\(30a + 2400 = 3900\\) and \\(a = 50\\).",
          "Quick way: if all 120 were child tickets, the takings would be ₹2400. The shortfall is ₹1500, and each adult ticket adds ₹30, so \\(1500 \\div 30 = 50\\).",
          "Check: \\(50 \\times 50 + 70 \\times 20 = 2500 + 1400 = 3900\\).",
        ],
        answer: "50 adult tickets",
      },
      selfCheckExample: {
        prompt: "A purse holds 40 coins, all ₹2 or ₹5, worth ₹110 in all. How many ₹5 coins are there?",
        steps: [
          "If all 40 were ₹2 coins, they would be worth ₹80. The shortfall is ₹30.",
          "Each ₹5 coin adds ₹3, so there are \\(30 \\div 3 = 10\\) of them. Check: \\(50 + 30 \\times 2 = 110\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        {
          prompt: "Pens cost ₹10 and pencils ₹4. A box of 30 pens and pencils costs ₹180. How many pens are in it?",
          answer: "All pencils would cost ₹120; the extra ₹60 \\(\\div\\) ₹6 gives 10 pens",
        },
        {
          prompt:
            "If 3 is added to both the numerator and the denominator of a fraction, it becomes \\(\\frac{1}{2}\\). If 1 is taken from both, it becomes \\(\\frac{1}{3}\\). Find the fraction.",
          answer: "\\(\\frac{5}{13}\\) (from \\(b = 2a + 3\\) and \\(b = 3a - 2\\))",
        },
        {
          prompt:
            "A bag holds 50 coins of ₹1, ₹2 and ₹5, worth ₹110 in all. It has twice as many ₹2 coins as ₹5 coins. How many ₹1 coins are there?",
          answer: "20 (10 coins of ₹5, 20 of ₹2 and 20 of ₹1)",
        },
        {
          prompt: "Given \\(2(a - 3) = b - 4\\), find \\(2a - b\\) without finding \\(a\\) or \\(b\\).",
          answer: "\\(2a - 6 = b - 4\\), so \\(2a - b = 2\\)",
        },
      ],
      pyqExampleId: "79169d4d-8d94-43a5-85a8-15b5276d5559",
      traps: [
        {
          title: "Counting the wrong kind with the shortcut",
          body:
            "When you suppose every item is the cheaper kind, the shortfall divided by the price difference counts the DEARER items. The cheaper ones are the total minus that.",
        },
        {
          title: "Changing only the numerator",
          body:
            "\"2 taken from each of the numerator and the denominator\" changes both, giving \\(\\frac{a - 2}{b - 2}\\). Writing \\(\\frac{a - 2}{b}\\) gives a different equation and a wrong answer.",
        },
        {
          title: "Answering the unknown you solved for",
          body:
            "The question may ask for the other kind of item, or for a mix of the unknowns. Read the last line again before you choose an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrblewp-agesum",
      name: "Ages of a family at an earlier time",
      intuition:
        "Write every present age in terms of one person, usually the youngest one named. Going back some years takes the same number of years off EACH person, so a sum of three ages drops by three times that number.",
      definition:
        "- Pick one unknown (the son, the younger brother) and write every other present age from it: \"three times as old\" is \\(3s\\), \"3 years younger\" is \\(s - 3\\).\n" +
        "- \\(n\\) years ago, the sum of \\(k\\) people's ages was the present sum minus \\(kn\\). In \\(n\\) years it will be the present sum plus \\(kn\\).\n" +
        "- **Speed move:** turn the past sum into the present sum first (add \\(kn\\)), then solve one short equation.\n" +
        "- The gap between two people's ages never changes: a sister 6 years older than her brother is 6 years older at every age.\n" +
        "- Finish with what is asked: the unknown you solved for is often not the person in the question.\n" +
        "- Check: write all the ages at the stated time and add them.",
      formula: {
        label: "A sum of ages over time",
        latex:
          "\\text{Sum } n \\text{ years ago} = \\text{Sum now} - kn \\qquad \\text{Sum in } n \\text{ years} = \\text{Sum now} + kn",
        symbols: [
          { symbol: "k", meaning: "the number of people in the sum" },
          { symbol: "n", meaning: "the number of years" },
        ],
      },
      authoredExample: {
        prompt:
          "A mother is four times as old as her daughter, and her son is 2 years older than the daughter. Five years ago the three ages added up to 47. How old is the mother now?",
        steps: [
          "Let the daughter be \\(d\\). The mother is \\(4d\\) and the son \\(d + 2\\), so the present sum is \\(6d + 2\\).",
          "Five years ago three people were each 5 years younger, so the present sum is \\(47 + 15 = 62\\).",
          "\\(6d + 2 = 62\\) gives \\(d = 10\\), and the mother is \\(4 \\times 10 = 40\\).",
          "Check: now 40, 10 and 12; five years ago 35, 5 and 7, which add to 47.",
        ],
        answer: "40 years",
      },
      selfCheckExample: {
        prompt: "Two brothers and their sister are now 9, 13 and 17 years old. What was the sum of their ages 4 years ago?",
        steps: ["The present sum is 39.", "Three people each lose 4 years: \\(39 - 12 = 27\\)."],
        answer: "27",
      },
      practiceSet: [
        {
          prompt:
            "A man is twice as old as his elder son, and his younger son is 4 years younger than the elder. In 2 years the three ages will add up to 62. How old is the man now?",
          answer: "30 (elder son 15, younger son 11)",
        },
        { prompt: "The present ages of four friends add up to 80. What was the sum 5 years ago?", answer: "\\(80 - 20 = 60\\)" },
        { prompt: "A girl is 6 years older than her brother. How old will she be when he is 20?", answer: "26" },
        {
          prompt: "A grandfather is five times as old as his grandson. Four years ago their ages added up to 52. How old is the grandson now?",
          answer: "\\(6g - 8 = 52\\), so 10",
        },
      ],
      pyqExampleId: "c9451977-5ee3-4517-b69b-ab20693d6b08",
      traps: [
        {
          title: "Taking the years off the sum only once",
          body:
            "Going back 4 years with three people takes 12 years off their sum, not 4. Each of the three is 4 years younger.",
        },
        {
          title: "Stopping at the unknown",
          body:
            "If you let the son be \\(s\\), solving gives the son's age. A question about the father wants \\(3s\\), so finish the last step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrblewp-ageratio",
      name: "Age ratios and conditions at two times",
      intuition:
        "A ratio of ages fixes the ages up to one multiplier: 3 to 4 means \\(3x\\) and \\(4x\\). A second fact at another time gives one equation for that multiplier. When the facts are \"so many times as old\" at two different times, write each one as an equation in the present ages.",
      definition:
        "- Ages in the ratio \\(p : q\\) now: take them as \\(px\\) and \\(qx\\).\n" +
        "- After \\(n\\) years the ratio becomes \\(r : s\\): \\(\\frac{px + n}{qx + n} = \\frac{r}{s}\\). Cross-multiply and solve for \\(x\\). For \\(n\\) years ago, subtract \\(n\\) instead.\n" +
        "- \"In \\(n\\) years A will be \\(k\\) times B\" is \\(A + n = k(B + n)\\). \"\\(n\\) years ago A was \\(m\\) times B\" is \\(A - n = m(B - n)\\). Two such sentences give two equations in A and B.\n" +
        "- People of the same age (twins) share one unknown.\n" +
        "- **Speed move (equal differences):** the difference of two ages never changes. If \\(q - p\\) equals \\(s - r\\), one ratio part is the same number of years at both times, and \\(n\\) years is \\(r - p\\) parts. Example: 5 : 7 becoming 7 : 9 in 8 years means 2 parts \\(= 8\\), so 1 part is 4.\n" +
        "- **When it breaks:** if the differences are not equal, scale the ratios first so they are (2 : 3 becoming 5 : 7: write 2 : 3 as 4 : 6), or use the equation.\n" +
        "- Testing the options also works: the right pair fits both sentences.",
      formula: {
        label: "Ratios and times as old",
        latex: "\\frac{px + n}{qx + n} = \\frac{r}{s} \\qquad A + n = k(B + n)",
      },
      authoredExample: {
        prompt:
          "The ages of Anil and Sunil are in the ratio 5 : 7. Eight years from now the ratio will be 7 : 9. How old is Anil now?",
        steps: [
          "Take the ages as \\(5x\\) and \\(7x\\). Then \\(\\frac{5x + 8}{7x + 8} = \\frac{7}{9}\\).",
          "Cross-multiply: \\(45x + 72 = 49x + 56\\), so \\(4x = 16\\) and \\(x = 4\\). Anil is 20 and Sunil 28.",
          "Quick way: both ratios differ by 2 parts, so 8 years is \\(7 - 5 = 2\\) parts and 1 part is 4. Anil is \\(5 \\times 4 = 20\\).",
          "Check: in 8 years they are 28 and 36, and \\(28 : 36 = 7 : 9\\).",
        ],
        answer: "20 years",
      },
      selfCheckExample: {
        prompt:
          "In 10 years, a woman will be twice as old as her daughter. Ten years ago she was 4 times as old as her. How old is the daughter now?",
        steps: [
          "\\(W + 10 = 2(D + 10)\\) gives \\(W = 2D + 10\\). \\(W - 10 = 4(D - 10)\\) gives \\(2D = 4D - 40\\).",
          "So \\(D = 20\\) and \\(W = 50\\). Check: in 10 years 60 and 30; ten years ago 40 and 10.",
        ],
        answer: "20 years",
      },
      practiceSet: [
        {
          prompt: "Two cousins' ages are in the ratio 2 : 3. In 5 years the ratio will be 3 : 4. How old is the younger cousin now?",
          answer: "10 (both ratios differ by 1 part, so 1 part is 5 years)",
        },
        {
          prompt: "Two ages are in the ratio 5 : 6 now. Four years ago they were in the ratio 4 : 5. What is the elder's present age?",
          answer: "24 (\\(x = 4\\); the ages are 20 and 24)",
        },
        { prompt: "In 3 years, A will be twice as old as B. A is 15 now. How old is B now?", answer: "\\(18 = 2(B + 3)\\), so 6" },
        { prompt: "Two people's ages differ by 12 years now. By how much will they differ 20 years from now?", answer: "12 years" },
      ],
      pyqExampleId: "714cbd54-6796-44c1-921d-39dd9e875af8",
      traps: [
        {
          title: "Adding the years to the ratio numbers",
          body:
            "After 5 years, 2 : 3 does not become 7 : 8. The years are added to the ages \\(2x\\) and \\(3x\\), not to the numbers of the ratio.",
        },
        {
          title: "Using the parts shortcut when the differences differ",
          body:
            "The one-part shortcut works only when both ratios differ by the same number of parts. For 2 : 3 becoming 5 : 7, rewrite 2 : 3 as 4 : 6 first; then the years equal \\(5 - 4 = 1\\) part.",
        },
        {
          title: "Applying \"times as old\" to the present age",
          body:
            "\"In 5 years A will be 3 times B\" means \\(A + 5 = 3(B + 5)\\), not \\(A + 5 = 3B\\). Both people get older.",
        },
      ],
    },
  ],
};
