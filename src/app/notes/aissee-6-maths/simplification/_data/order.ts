import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SI_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Order of Operations",
  title: "Order of Operations",
  oneLineDefinition:
    "BODMAS fixes the order of working: brackets, then of, then division and multiplication from left to right, then addition and subtraction from left to right.",
  whyItMatters:
    "Seven of the 11 questions are on this page, five EASY and two MODERATE. Four simplify a line of ÷, ×, + and − (one picks the only true statement), one has brackets inside brackets and the word \"of\", and two turn a word problem into a sum (what to take away to reach 4009, and the buckets of water for 48 rows of plants).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6sior-order",
      name: "BODMAS without brackets",
      intuition:
        "40 − 18 ÷ 3 × 2 can give very different answers depending on what you do first. Everyone agrees on one order, so that every person gets the same answer: divide and multiply first, going left to right, then add and subtract, going left to right.",
      definition:
        "- **B**rackets, **O**f, **D**ivision and **M**ultiplication, **A**ddition and **S**ubtraction.\n" +
        "- **Division and multiplication are equals**: do whichever comes first, reading **left to right**.\n" +
        "- **Addition and subtraction are equals** too: left to right.\n" +
        "- To test a statement, simplify its left side by BODMAS and compare it with the right side.",
      formula: {
        label: "Order",
        latex: "\\text{B} \\rightarrow \\text{O} \\rightarrow (\\div, \\times) \\rightarrow (+, -)",
        symbols: [
          { symbol: "÷, ×", meaning: "done together, left to right" },
          { symbol: "+, −", meaning: "done together, left to right, last" },
        ],
      },
      authoredExample: {
        prompt: "Simplify \\(40 - 18 \\div 3 \\times 2 + 7\\).",
        steps: [
          "Division first (it comes before the ×): \\(18 \\div 3 = 6\\).",
          "Then \\(6 \\times 2 = 12\\). The line is now \\(40 - 12 + 7\\).",
          "Left to right: \\(40 - 12 = 28\\), then \\(28 + 7 = 35\\).",
        ],
        answer: "35",
      },
      selfCheckExample: {
        prompt: "Simplify 50 + 36 ÷ 6 × 2.",
        steps: ["36 ÷ 6 = 6, then 6 × 2 = 12, then 50 + 12."],
        answer: "62",
      },
      practiceSet: [
        { prompt: "Simplify 72 ÷ 8 × 3 − 5.", answer: "9 × 3 − 5 = 22" },
        { prompt: "Simplify 18 + 24 ÷ 4 − 3 × 2.", answer: "18 + 6 − 6 = 18" },
        { prompt: "True or false: 12 + 30 ÷ 6 × 2 − 4 = 18.", answer: "True: 12 + 10 − 4 = 18" },
        { prompt: "Simplify 100 − 64 ÷ 8 × 5.", answer: "100 − 40 = 60" },
      ],
      pyqExampleId: "b0103c07-3cbc-43b7-b8f8-bdee3525ed27",
      traps: [
        {
          title: "Adding before dividing",
          body: "In 32 + 16 ÷ 4, divide first: 32 + 4 = 36. Adding first, 48 ÷ 4 = 12, is wrong.",
        },
        {
          title: "Multiplying before a division that comes first",
          body: "÷ and × go left to right. 144 ÷ 9 × 2 is 16 × 2 = 32, not 144 ÷ 18 = 8.",
        },
        {
          title: "Taking away a sum",
          body: "+ and − also go left to right. 20 − 5 + 3 is 15 + 3 = 18, not 20 − 8 = 12.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6sior-brackets",
      name: "Brackets and \"of\"",
      intuition:
        "Brackets are like boxes inside boxes. Open the smallest box first, work out what is inside it, then the next box out, until no boxes are left.",
      definition:
        "- Work the **innermost** brackets first: round ( ), then curly { }, then square [ ].\n" +
        "- **Inside a bracket, BODMAS still applies**: ÷ and × before + and −.\n" +
        "- **\"Of\" means multiply**: 7 of 3 = 21. It comes straight after brackets.\n" +
        "- A **minus sign before a bracket** takes away the whole value of the bracket.\n" +
        "- Moving brackets in a subtraction changes the answer: (20 − 8) − 4 = 8, but 20 − (8 − 4) = 16.",
      formula: {
        label: "Bracket order",
        latex: "\\text{round } (\\,) \\rightarrow \\text{curly } \\{\\,\\} \\rightarrow \\text{square } [\\,]",
        symbols: [
          { symbol: "( ), { }, [ ]", meaning: "round, curly and square brackets, innermost first" },
        ],
      },
      authoredExample: {
        prompt: "Simplify \\(20 - [4 + 2 \\text{ of } 5 - (8 - 6 \\div 2)]\\).",
        steps: [
          "Round bracket: \\(8 - 6 \\div 2 = 8 - 3 = 5\\).",
          "\\(2 \\text{ of } 5 = 10\\). Square bracket: \\(4 + 10 - 5 = 9\\).",
          "Last: \\(20 - 9 = 11\\).",
        ],
        answer: "11",
      },
      selfCheckExample: {
        prompt: "Simplify 3 of (4 + 2) − 5.",
        steps: ["Bracket: 6. Of: 3 × 6 = 18. Then 18 − 5."],
        answer: "13",
      },
      practiceSet: [
        { prompt: "Simplify 15 + [8 − (6 − 2)].", answer: "15 + 4 = 19" },
        { prompt: "Simplify 2 of 9 + 12 ÷ 3.", answer: "18 + 4 = 22" },
        { prompt: "Is (20 − 8) − 4 equal to 20 − (8 − 4)?", answer: "No: 8 and 16" },
        { prompt: "Simplify 50 − [10 + (12 ÷ 4 × 2)].", answer: "50 − 16 = 34" },
      ],
      pyqExampleId: "11bc20f7-319c-456c-a66e-f0ce17965668",
      traps: [
        {
          title: "Opening the outer bracket first",
          body: "Start with the innermost bracket. In 30 − [6 + (10 − 4)], first 10 − 4 = 6, then 6 + 6 = 12, then 30 − 12 = 18.",
        },
        {
          title: "Forgetting BODMAS inside a bracket",
          body: "(12 + 3 − 8 ÷ 4) is 12 + 3 − 2 = 13, not (15 − 8) ÷ 4. Divide first, even inside the bracket.",
        },
        {
          title: "Taking away only part of a bracket",
          body: "A minus before a bracket takes away its whole value. 20 − (8 − 4) = 20 − 4 = 16, not 20 − 8 − 4 = 8.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6sior-words",
      name: "Turning words into a sum",
      intuition:
        "A word problem is a sum written in sentences. Pick out the numbers, decide for each step whether to add, take away, multiply or divide, and then do the steps one at a time.",
      definition:
        "- **Sum** means add; **difference** means take away the smaller from the larger.\n" +
        "- **\"What should be taken away from A to get B?\"** The answer is **A − B**.\n" +
        "- **\"What should be added to A to get B?\"** The answer is **B − A**.\n" +
        "- **\"Each\" with \"all\"** means multiply: rows × plants in a row gives all the plants.\n" +
        "- Check by putting your answer back into the sentence.",
      authoredExample: {
        prompt: "What should be added to the difference of 5230 and 1875 to get 6000?",
        steps: [
          "Difference: \\(5230 - 1875 = 3355\\).",
          "Needed: \\(6000 - 3355 = 2645\\).",
          "Check: \\(3355 + 2645 = 6000\\).",
        ],
        answer: "2645",
      },
      selfCheckExample: {
        prompt: "A box holds 24 packets and each packet has 15 biscuits. How many biscuits are there in 6 boxes?",
        steps: ["One box: 24 × 15 = 360 biscuits; then 6 boxes."],
        answer: "2160",
      },
      practiceSet: [
        { prompt: "What should be taken away from 7,000 to get 4,385?", answer: "2615" },
        { prompt: "What should be added to the sum of 1,245 and 2,380 to get 5,000?", answer: "5000 − 3625 = 1375" },
        { prompt: "A hall has 25 rows of 18 seats and a ticket costs ₹ 50. How much money is collected when every seat is sold?", answer: "450 × 50 = ₹ 22,500" },
        { prompt: "A farmer plants 35 rows of 16 trees and gives each tree 2 litres of water. How many litres does he use?", answer: "560 × 2 = 1120" },
      ],
      pyqExampleId: "87c6de15-5223-4f46-a48f-89f62f6ac9fb",
      traps: [
        {
          title: "Taking away the wrong way round",
          body: "\"Taken away from 7,000 to get 4,385\" means 7000 − 4385. Working out 4385 − 7000 makes no sense here.",
        },
        {
          title: "Stopping one step short",
          body: "Rows × seats gives the number of seats, not the money. When a price or an amount for each one follows, multiply once more.",
        },
      ],
    },
  ],
};
