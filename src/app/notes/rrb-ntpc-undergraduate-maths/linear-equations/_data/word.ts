import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_LE_WORD_NOTE: SubtopicNote = {
  subtopicName: "Word Problems and Applications",
  title: "Word Problems and Applications",
  oneLineDefinition:
    "A word problem becomes a linear equation once you name one unknown, write every other quantity in terms of it, and turn the stem's last fact into an equals sign.",
  whyItMatters:
    "Seventeen questions in the bank, twelve EASY and five MODERATE. The algebra is short and the time goes on reading. Prices with a stated difference, notes and coins, money passed between two people, fixed plus variable bills and fractions of a whole are the shapes RRB repeats, and each has a route faster than writing two full equations.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrulewp-link",
      name: "One unknown, the rest written from it",
      intuition:
        "Most of these stems name two quantities but tie one to the other: ₹20 more than, 10 more boys than girls, 8 less than the denominator. Use that tie to write both with one letter, and a single equation finishes the question.",
      definition:
        "- Let the unknown be the quantity the tie is measured from. If a bat costs ₹150 more than a ball, let the ball be b and the bat \\(b + 150\\).\n" +
        "- Write the total as an equation: count times price for each item, added.\n" +
        "- **Fast route (all of the cheaper kind):** for a mix of two kinds with a known total count, pretend every item is the cheaper kind. The money left over, divided by the price gap, is the number of dearer items.\n" +
        "- **Fast route (marks with a penalty):** with +4 for a right answer and −1 for each wrong or unattempted one, moving one question from right to not right costs \\(4 + 1 = 5\\) marks. So the questions not right are (full marks − score) ÷ 5.\n" +
        "- **When the first route breaks:** it needs the total number of items. With only a money total and a count difference, write the one equation.",
      formula: {
        label: "All of the cheaper kind",
        latex: "\\text{dearer count} = \\frac{\\text{total value} - \\text{total count} \\times \\text{cheaper price}}{\\text{dearer price} - \\text{cheaper price}}",
      },
      authoredExample: {
        prompt: "A bag holds 30 sweets, some priced at ₹6 and the rest at ₹10, worth ₹236 in all. How many ₹10 sweets are there?",
        steps: [
          "If all 30 were ₹6 sweets they would be worth \\(30 \\times 6 = 180\\).",
          "The real worth is \\(236 - 180 = 56\\) more, and each ₹10 sweet adds \\(10 - 6 = 4\\).",
          "So there are \\(56 \\div 4 = 14\\) sweets at ₹10.",
          "Check: \\(14 \\times 10 + 16 \\times 6 = 140 + 96 = 236\\).",
        ],
        answer: "14",
      },
      selfCheckExample: {
        prompt:
          "A test has 60 questions, with 3 marks for a right answer and 1 mark taken off for each wrong or unattempted question. A student scores 116. How many did the student get right?",
        steps: [
          "Full marks are \\(60 \\times 3 = 180\\), so \\(180 - 116 = 64\\) marks were lost.",
          "Each question not right costs \\(3 + 1 = 4\\) marks, so \\(64 \\div 4 = 16\\) were not right.",
          "Right answers: \\(60 - 16 = 44\\). Check: \\(132 - 16 = 116\\).",
        ],
        answer: "44",
      },
      practiceSet: [
        {
          prompt: "A bat costs ₹150 more than a ball. Two bats and three balls cost ₹1,050. Find the cost of a ball.",
          answer: "₹150",
          method: "\\(2(b + 150) + 3b = 1050\\), so \\(5b = 750\\).",
        },
        {
          prompt: "A class has 6 more girls than boys. Each boy brings 4 books and each girl brings 3, and there are 102 books in all. How many boys are there?",
          answer: "12",
          method: "\\(4b + 3(b + 6) = 102\\), so \\(7b = 84\\).",
        },
        {
          prompt: "The denominator of a fraction is 5 more than its numerator. Adding 1 to both gives \\(\\frac{2}{3}\\). Find the fraction.",
          answer: "\\(\\frac{9}{14}\\)",
          method: "\\(3(n + 1) = 2(n + 6)\\), so \\(n = 9\\).",
        },
        {
          prompt: "A seller sold 50 mugs, some at ₹40 and the rest at ₹25, for ₹1,610 in all. How many ₹40 mugs did he sell?",
          answer: "24",
          method: "All at ₹25 makes ₹1,250; \\(360 \\div 15 = 24\\).",
        },
      ],
      pyqExampleId: "8dae6472-d381-417f-99f2-dd89ec6fd5d9",
      traps: [
        {
          title: "A dropped minus sign from the wrong base",
          body: "When a bat costs ₹150 more than a ball, letting the ball be b gives the bat as \\(b + 150\\), all plus signs. Starting from the bat makes the ball \\(t - 150\\), and a lost minus sign is the usual slip.",
        },
        {
          title: "Forgetting the unattempted questions",
          body: "When the penalty covers wrong and unattempted answers alike, the questions not right are the total minus the right ones. Counting only the wrong answers leaves out the blanks.",
        },
        {
          title: "Using the all-of-one route without a total count",
          body: "Pretending every item is the cheaper kind needs the number of items. With only a money total and a difference in counts, write the equation instead.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrulewp-notes",
      name: "Notes and coins",
      intuition:
        "A pile of notes has two totals: how many notes, and how much money. The money total is each count times its face value, added. The stem ties the counts to each other, so they can share one letter.",
      definition:
        "- Value of a pile = count × face value. Add the piles for the total amount.\n" +
        "- Let x be the count that the others are tied to. If there are 8 more ₹20 notes than ₹50 notes, let the ₹50 notes be x.\n" +
        "- Answer what is asked: the count of one kind, or the total number of notes.\n" +
        "- **Swapped counts:** when a stem swaps the counts of two kinds and gives the new amount, subtract the two amounts. The other kinds cancel, leaving (gap in face value) × (gap in count).\n" +
        "- **Check:** every count is a whole number. A fraction of a note means a slip.",
      formula: {
        label: "Amount in notes or coins",
        latex: "\\text{amount} = \\sum (\\text{count} \\times \\text{face value})",
      },
      authoredExample: {
        prompt: "A purse holds ₹1,560 in ₹50 and ₹20 notes. There are 8 more ₹20 notes than ₹50 notes. How many ₹50 notes are there?",
        steps: [
          "Let the ₹50 notes be x, so the ₹20 notes are \\(x + 8\\).",
          "\\(50x + 20(x + 8) = 1560\\), so \\(70x + 160 = 1560\\) and \\(x = 20\\).",
          "Check: \\(20 \\times 50 + 28 \\times 20 = 1000 + 560 = 1560\\).",
        ],
        answer: "20",
      },
      selfCheckExample: {
        prompt:
          "₹820 is made up of ₹10, ₹20 and ₹50 notes. There are twice as many ₹10 notes as ₹50 notes, and 5 more ₹20 notes than ₹50 notes. How many notes are there in all?",
        steps: [
          "Let the ₹50 notes be x: then \\(10(2x) + 20(x + 5) + 50x = 820\\).",
          "\\(90x + 100 = 820\\), so \\(x = 8\\).",
          "Notes: \\(16 + 13 + 8 = 37\\). Check: \\(160 + 260 + 400 = 820\\).",
        ],
        answer: "37",
      },
      practiceSet: [
        {
          prompt: "A box holds ₹180 in ₹5 and ₹2 coins, 48 coins in all. How many ₹5 coins are there?",
          answer: "28",
          method: "All ₹2 coins make ₹96; \\(84 \\div 3 = 28\\).",
        },
        {
          prompt: "₹3,800 is paid in ₹200 and ₹500 notes, with 5 more ₹200 notes than ₹500 notes. How many ₹500 notes are there?",
          answer: "4",
          method: "\\(500x + 200(x + 5) = 3800\\), so \\(700x = 2800\\).",
        },
        {
          prompt:
            "A bag holds ₹10 coins and ₹5 coins. Swapping the two counts raises the amount by ₹30. By how many does the number of ₹5 coins exceed the number of ₹10 coins?",
          answer: "6",
          method: "The change is \\(5 \\times (\\text{gap in count}) = 30\\).",
        },
      ],
      pyqExampleId: "d1ac7f2a-74d7-41d6-8a48-f991c9402c52",
      traps: [
        {
          title: "Adding counts as if they were money",
          body: "The amount is count × face value, added. Adding the counts gives the number of notes, which is a different total; read which one the stem asks for.",
        },
        {
          title: "Accepting a fractional count",
          body: "A number of notes is always whole. If the equation gives 18.5 notes, recheck which count the stem tied to which.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrulewp-total",
      name: "Transfers, changed rates and fixed charges",
      intuition:
        "Some stems describe one total twice, under two conditions: money passed one way and then the other, a wage per worker changed, a bill for two different numbers of people. Compare the two pictures, and the unknown comes out of the change between them.",
      definition:
        "- **Transfers:** money handed from one person to the other leaves their total T unchanged. If A gives some money and then has k times as much as B, B now holds \\(\\frac{T}{k + 1}\\).\n" +
        "- So write B's starting money from both conditions and set them equal: \\(\\frac{T}{k + 1} - x = \\frac{T}{m + 1} + y\\), when B received x in the first case and gave away y in the second.\n" +
        "- **Changed rate:** if the rate per head changes by r and the bill moves from p over a budget to q under it, there are \\(\\frac{p + q}{r}\\) heads. If both bills are on the same side of the budget, use \\(\\frac{p - q}{r}\\).\n" +
        "- **Fixed plus variable:** bill = fixed part + rate × count. Two bills give the rate as (change in bill) ÷ (change in count), and the fixed part follows.\n" +
        "- **When the transfer route breaks:** it needs the same two people both times. Money from a third person changes the pair's total.",
      formula: {
        label: "Changed rate and fixed plus variable",
        latex: "\\text{heads} = \\frac{p + q}{r} \\qquad \\text{rate} = \\frac{\\text{change in bill}}{\\text{change in count}}",
        symbols: [
          { symbol: "p, q", meaning: "the amounts over and under the budget" },
          { symbol: "r", meaning: "the change in the rate per head" },
        ],
      },
      authoredExample: {
        prompt:
          "Arun and Bela have some money. If Arun gives ₹20 to Bela, they have equal amounts. If Bela gives ₹15 to Arun, Arun has three times as much as Bela. How much do they have together?",
        steps: [
          "Let the total be T. Equal amounts means Bela then holds \\(\\frac{T}{2}\\), so she started with \\(\\frac{T}{2} - 20\\).",
          "Three times means Bela then holds \\(\\frac{T}{4}\\), so she started with \\(\\frac{T}{4} + 15\\).",
          "\\(\\frac{T}{2} - 20 = \\frac{T}{4} + 15\\), so \\(\\frac{T}{4} = 35\\) and \\(T = 140\\).",
          "Check: Bela has 50 and Arun 90. After the first gift, 70 and 70; after the second, 105 and 35.",
        ],
        answer: "₹140",
      },
      selfCheckExample: {
        prompt:
          "A taxi charges a fixed amount plus a rate per kilometre. A 12 km ride costs ₹220 and a 20 km ride costs ₹340. What does a 30 km ride cost?",
        steps: [
          "8 more kilometres cost ₹120 more, so the rate is ₹15 a kilometre.",
          "Fixed part \\(= 220 - 12 \\times 15 = 40\\).",
          "For 30 km: \\(40 + 30 \\times 15 = 490\\). Check: \\(40 + 300 = 340\\) for 20 km.",
        ],
        answer: "₹490",
      },
      practiceSet: [
        {
          prompt: "If each child in a group gets 6 toffees, 10 toffees are left over; if each gets 8, there are 14 too few. How many children are there?",
          answer: "12",
          method: "The share went up by 2 and the stock moved from 10 over to 14 short: \\((10 + 14) \\div 2\\).",
        },
        {
          prompt: "A gym charges a fixed monthly fee plus ₹50 a visit. A member paid ₹1,300 for 16 visits. What would 22 visits cost?",
          answer: "₹1,600",
          method: "Fixed fee \\(= 1300 - 800 = 500\\).",
        },
        {
          prompt: "P and Q have ₹180 together. If P gives ₹10 to Q, P has twice as much as Q. How much does Q have at first?",
          answer: "₹50",
          method: "Q then holds \\(180 \\div 3 = 60\\).",
        },
      ],
      pyqExampleId: "789afd39-1477-4bbe-ac33-8ed123fd1520",
      traps: [
        {
          title: "Changing the total after a transfer",
          body: "Money passed from one person to the other leaves their total unchanged. Only the split changes, so the total is the one number both conditions share.",
        },
        {
          title: "Subtracting the over and under amounts",
          body: "A bill ₹p over budget at one rate and ₹q under it at another has moved by \\(p + q\\), not \\(p - q\\). Subtract only when both bills sit on the same side of the budget.",
        },
        {
          title: "Dividing a bill with a fixed part by the count",
          body: "₹9,000 for 20 members is not ₹450 a member when part of the bill is fixed. The rate comes from the change between two bills.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrulewp-whole",
      name: "Fractions of a whole and what is left",
      intuition:
        "When a whole is split into named fractions and a stated leftover, the leftover is the fraction you have not named. Work out that fraction, and the leftover tells you the whole.",
      definition:
        "- Add the named fractions and take the result from 1: that is the leftover's share.\n" +
        "- Whole = leftover ÷ its share.\n" +
        "- Match the unit the options use: metres to kilometres, a month to a year.\n" +
        "- **Savings:** saving = income − every expense. Over a year, count only the months in which the saving is kept.\n" +
        "- **When it breaks:** a fraction \"of what remains\" is taken of the leftover, not of the whole. Multiply the leftover shares instead of adding the fractions.",
      formula: {
        label: "Whole from the leftover",
        latex: "\\text{whole} = \\frac{\\text{leftover}}{1 - (f_1 + f_2 + \\cdots)}",
        symbols: [{ symbol: "\\(f_1, f_2\\)", meaning: "the named fractions of the whole" }],
      },
      authoredExample: {
        prompt: "A runner covers one-half of a course jogging, one-third walking and the last 400 m sprinting. How long is the course in kilometres?",
        steps: [
          "Leftover share \\(= 1 - \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}\\).",
          "\\(\\frac{1}{6}\\) of the course is 400 m, so the course is \\(400 \\times 6 = 2400\\) m.",
          "In kilometres that is 2.4. Check: 1,200 m + 800 m + 400 m = 2,400 m.",
        ],
        answer: "2.4 km",
      },
      selfCheckExample: {
        prompt: "Two-fifths of a tank's water is used on Monday and three-tenths on Tuesday, leaving 90 litres. How much did the full tank hold?",
        steps: [
          "Leftover share \\(= 1 - \\frac{4}{10} - \\frac{3}{10} = \\frac{3}{10}\\).",
          "Whole \\(= 90 \\div \\frac{3}{10} = 300\\) litres.",
        ],
        answer: "300 litres",
      },
      practiceSet: [
        {
          prompt: "A man spends one-quarter of his salary on rent and three-eighths on food, and saves the remaining ₹9,000. Find his salary.",
          answer: "₹24,000",
          method: "Leftover share \\(\\frac{3}{8}\\); \\(9000 \\times \\frac{8}{3}\\).",
        },
        {
          prompt: "A girl spends one-third of her pocket money and then one-half of what remains, leaving ₹40. How much did she have at first?",
          answer: "₹120",
          method: "Leftover share \\(\\frac{2}{3} \\times \\frac{1}{2} = \\frac{1}{3}\\).",
        },
        {
          prompt:
            "Rita earns ₹22,000 a month and spends ₹15,500. She saves the rest every month except one, when she spends that month's saving on a trip. How much does she save in the year?",
          answer: "₹71,500",
          method: "\\(6500 \\times 11\\).",
        },
      ],
      pyqExampleId: "76ca9d0a-0578-403b-86fc-f337a69d3f4d",
      traps: [
        {
          title: "Adding fractions of what remains",
          body: "Spending one-third and then one-half of what remains leaves \\(\\frac{2}{3} \\times \\frac{1}{2} = \\frac{1}{3}\\) of the money, not \\(1 - \\frac{1}{3} - \\frac{1}{2} = \\frac{1}{6}\\).",
        },
        {
          title: "Answering in the wrong unit",
          body: "The leftover is often given in metres while the options are in kilometres. Convert before you mark: 2,400 m is 2.4 km.",
        },
        {
          title: "Counting all twelve months",
          body: "If one month's saving is spent, the year's saving is eleven months of it, not twelve.",
        },
      ],
    },
  ],
};
