import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_MO_REASONING_NOTE: SubtopicNote = {
  subtopicName: "Arithmetic Reasoning",
  title: "Arithmetic Reasoning",
  oneLineDefinition:
    "To count the ways of choosing one thing and then another, multiply the choices; a word problem is solved by putting everything in one unit and taking it one step at a time.",
  whyItMatters:
    "Four of the fifteen questions, two EASY and two MODERATE, three of them in 2025. Two count ways (pairs of a girl and a boy, a three-letter locker code) and two are word problems about homework time and a trip to the market and a fair.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6moar-counting",
      name: "Counting the ways",
      intuition:
        "If there are 3 ways to do the first thing and, for each of them, 4 ways to do the second, there are 3 × 4 = 12 ways to do both. Arranging things in a row works the same way: fewer choices are left for each next place.",
      definition:
        "- **One thing and then another**: multiply the numbers of choices.\n" +
        "- **Arranging n different things in a row**: \\(n \\times (n - 1) \\times \\cdots \\times 1\\) (3 things: 6 ways; 4 things: 24 ways).\n" +
        "- **Handshakes** among n people, each pair once: \\(\\frac{n \\times (n - 1)}{2}\\).",
      formula: {
        label: "Multiply the choices",
        latex: "\\text{ways} = m \\times n",
        symbols: [
          { symbol: "m", meaning: "choices for the first step" },
          { symbol: "n", meaning: "choices for the second step" },
        ],
      },
      authoredExample: {
        prompt: "From 5 children a captain and a vice-captain are chosen. In how many ways?",
        steps: [
          "Captain: 5 choices. Vice-captain: 4 left.",
          "\\(5 \\times 4 = 20\\).",
        ],
        answer: "20",
      },
      selfCheckExample: {
        prompt: "With 3 shirts and 4 pairs of trousers, how many outfits can you make?",
        steps: ["3 × 4."],
        answer: "12",
      },
      practiceSet: [
        { prompt: "In how many ways can 4 different books stand in a row?", answer: "24" },
        { prompt: "There are 2 roads from A to B and 3 from B to C. How many routes from A to C through B?", answer: "6" },
        { prompt: "How many 3-digit numbers can be made from 1, 2, 3 and 4 with no digit repeated?", answer: "24" },
        { prompt: "5 friends each shake hands once with every other. How many handshakes?", answer: "10" },
      ],
      pyqExampleId: "c8b68d51-aa8c-4f4c-b3fd-7a699650d030",
      traps: [
        {
          title: "Adding instead of multiplying",
          body: "5 girls and 2 boys give 5 × 2 = 10 girl-boy pairs, not 7.",
        },
        {
          title: "Counting each handshake twice",
          body: "5 × 4 = 20 counts A with B and B with A separately; halve it to 10.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6moar-word",
      name: "Short word problems",
      intuition:
        "Read the story once, then write one line for each fact. Put everything in the same unit (minutes, or km) before adding or subtracting, and check what the question finally asks for.",
      definition:
        "- Change to **one unit** first: 3 hours = 180 minutes.\n" +
        "- Write **one line per fact**: 15 minutes less than History means History − 15.\n" +
        "- **Left over = total − the parts you know.**\n" +
        "- A trip **there and back** covers the distance twice.",
      formula: {
        label: "The part left",
        latex: "\\text{left} = \\text{total} - \\text{known parts}",
        symbols: [
          { symbol: "total", meaning: "in the same unit as the parts" },
        ],
      },
      authoredExample: {
        prompt: "Raj studies for 2 hours. Hindi takes 45 minutes and English 10 minutes more than Hindi. How long is left for Maths?",
        steps: [
          "2 hours = 120 minutes. English: \\(45 + 10 = 55\\).",
          "\\(120 - 45 - 55 = 20\\).",
        ],
        answer: "20 minutes",
      },
      selfCheckExample: {
        prompt: "A boy walks 3 km to school and back each day. How far does he walk in 5 days?",
        steps: ["6 km a day."],
        answer: "30 km",
      },
      practiceSet: [
        { prompt: "A tank holds 50 litres. 18 litres are used on Monday and 12 on Tuesday. How much is left?", answer: "20 litres" },
        { prompt: "A shop is 4 km from home and a library 3 km beyond it. Going to the library and back home, how far do you travel?", answer: "14 km" },
        { prompt: "Three tasks take 90 minutes. The first takes 25 minutes, the second 10 minutes more than the first. How long is the third?", answer: "30 minutes" },
        { prompt: "60 sweets are shared equally by 4 children, and each gives 5 away. How many does each have now?", answer: "10" },
      ],
      pyqExampleId: "dbafa488-2d4b-4e57-ae4d-09873a5b02a7",
      traps: [
        {
          title: "Mixing hours and minutes",
          body: "Taking 50 minutes from 2 hours as 2 − 50 makes no sense; use 120 − 50.",
        },
        {
          title: "Counting a round trip one way",
          body: "Going 9 km and coming back is 18 km.",
        },
      ],
    },
  ],
};
