import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_PR_CARDS_NOTE: SubtopicNote = {
  subtopicName: "Probability with Cards, Dice and Coins",
  title: "Cards, Dice and Coins",
  oneLineDefinition:
    "A deck of 52 cards, two dice with 36 ordered outcomes, and two or three coins with 4 or 8 outcomes are the standard experiments; count favourable outcomes from their full lists.",
  whyItMatters:
    "114 questions, ninety-two of them from the board papers. Every year from 2023 to 2026 the board set questions on a deck of cards, on two dice and on two or three coins.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmpr-cards",
      name: "A deck of cards",
      intuition:
        "Know the deck by heart: 4 suits of 13, half red and half black, 12 face cards and 4 aces. When cards are removed or lost, shrink both the total and the favourable count.",
      definition:
        "- 52 cards: 4 suits (spades and clubs black, hearts and diamonds red), 13 in each: A, 2 to 10, J, Q, K.\n" +
        "- 26 red, 26 black; 12 face cards (J, Q, K); 4 aces, 4 of each rank.\n" +
        "- 'A or B': add the two counts and subtract the cards that are both.\n" +
        "- Cards removed: new total \\(= 52 -\\) removed; recount what is left.\n" +
        "- A lost card of known colour: 51 cards remain, and it may or may not touch the event.",
      formula: {
        label: "Either event",
        latex: "n(A \\text{ or } B) = n(A) + n(B) - n(\\text{both})",
      },
      authoredExample: {
        prompt: "All four aces are removed from a deck. A card is drawn from the rest. Find the probability that it is (i) red, (ii) a face card.",
        steps: [
          "48 cards remain, 24 of them red.",
          "(i) \\(\\dfrac{24}{48} = \\dfrac{1}{2}\\).",
          "(ii) All 12 face cards remain: \\(\\dfrac{12}{48} = \\dfrac{1}{4}\\).",
        ],
        answer: "1/2 and 1/4",
      },
      selfCheckExample: {
        prompt: "A card is drawn from a full deck. Find the probability that it is a black king.",
        steps: [
          "King of spades and king of clubs.",
        ],
        answer: "2/52 = 1/26",
      },
      practiceSet: [
        { prompt: "Find the probability of a red card that is not a face card.", answer: "20/52 = 5/13" },
        { prompt: "The four kings are removed. Find P(queen).", answer: "4/48 = 1/12" },
        { prompt: "Find P(a heart or an ace).", answer: "13 + 4 − 1 = 16: 16/52 = 4/13" },
      ],
      pyqExampleId: "421e388f-a046-4bf3-9690-1bb23bb5aaff",
      traps: [
        {
          title: "Counting a card twice in 'or'",
          body: "Spade or king: 13 spades + 4 kings − 1 (the king of spades) = 16, so 4/13 (board 2025 MCQ).",
        },
        {
          title: "Keeping 52 after cards are removed",
          body: "Removing the three spade face cards leaves 49 cards and 9 face cards, so P(face card) = 9/49 (board 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpr-coins",
      name: "Two or three coins",
      intuition:
        "Write the outcomes out in full: 4 for two coins, 8 for three. Then 'at least', 'at most' and 'exactly' are just counts from that list.",
      definition:
        "- Two coins: HH, HT, TH, TT.\n" +
        "- Three coins: HHH, HHT, HTH, THH, HTT, THT, TTH, TTT.\n" +
        "- **At least** one head: every outcome except the all-tails one.\n" +
        "- **At most** one tail: no tail or exactly one tail.\n" +
        "- **Exactly** k heads: only outcomes with k heads.",
      formula: {
        label: "At least one head",
        latex: "P(\\text{at least one H}) = 1 - P(\\text{no H})",
      },
      authoredExample: {
        prompt: "Three coins are tossed. Find the probability of (i) exactly two heads, (ii) at least two heads.",
        steps: [
          "(i) HHT, HTH, THH: \\(\\dfrac{3}{8}\\).",
          "(ii) These three and HHH: \\(\\dfrac{4}{8} = \\dfrac{1}{2}\\).",
        ],
        answer: "3/8 and 1/2",
      },
      selfCheckExample: {
        prompt: "Two coins are tossed. Find the probability of at most one head.",
        steps: [
          "HT, TH, TT.",
        ],
        answer: "3/4",
      },
      practiceSet: [
        { prompt: "Three coins are tossed. Find P(no tail).", answer: "1/8" },
        { prompt: "Three coins are tossed. Find P(at least one tail).", answer: "7/8" },
        { prompt: "Two coins are tossed. Find P(both show the same face).", answer: "HH, TT: 1/2" },
      ],
      pyqExampleId: "54b75285-71d6-4e84-a8e2-1b62a1a3b875",
      traps: [
        {
          title: "Mixing up 'at most' and 'at least'",
          body: "With three coins, at most one tail means 0 or 1 tail: TTT is out, and 4 of 8 outcomes qualify, so 1/2 (board 2023 MCQ).",
        },
        {
          title: "Listing three outcomes for two coins",
          body: "HT and TH are different outcomes, so two coins have 4 outcomes and P(at least one tail) = 3/4 (board 2023 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpr-dice",
      name: "Two dice",
      intuition:
        "Two dice give 6 × 6 = 36 ordered pairs, all equally likely. Picture the 6 by 6 grid and count the cells that fit the condition.",
      definition:
        "- Outcomes \\((a, b)\\) with \\(a, b\\) from 1 to 6: 36 in all; \\((2, 6)\\) and \\((6, 2)\\) are different.\n" +
        "- Sums: 2 and 12 come one way each, 7 comes 6 ways.\n" +
        "- Doublets \\((1, 1)\\) to \\((6, 6)\\): 6 outcomes.\n" +
        "- 'More than 10' means a sum of 11 or 12; 'at most 10' is everything else.\n" +
        "- One die: 6 outcomes; primes 2, 3, 5; composites 4, 6.",
      formula: {
        label: "Two dice",
        latex: "P(E) = \\frac{\\text{favourable pairs}}{36}",
      },
      authoredExample: {
        prompt: "Two dice are thrown. Find the probability that the sum is 8.",
        steps: [
          "(2, 6), (3, 5), (4, 4), (5, 3), (6, 2): 5 pairs.",
          "\\(P = \\dfrac{5}{36}\\).",
        ],
        answer: "5/36",
      },
      selfCheckExample: {
        prompt: "Two dice are thrown. Find the probability of a doublet.",
        steps: [
          "6 of the 36 pairs.",
        ],
        answer: "1/6",
      },
      practiceSet: [
        { prompt: "Find P(sum = 9) with two dice.", answer: "4/36 = 1/9" },
        { prompt: "Find P(product = 6) with two dice.", answer: "(1,6), (6,1), (2,3), (3,2): 1/9" },
        { prompt: "Find P(the numbers differ by 1) with two dice.", answer: "10/36 = 5/18" },
      ],
      pyqExampleId: "c874ca86-ce96-4476-887b-3113b0a99580",
      traps: [
        {
          title: "Counting an ordered pair once",
          body: "A product of 12 comes from (2, 6), (6, 2), (3, 4), (4, 3): 4 outcomes, so 1/9 (board 2023 MCQ).",
        },
        {
          title: "Reading 'more than 10' as 10 or more",
          body: "A sum more than 10 is 11 or 12: (5, 6), (6, 5), (6, 6), so 3/36 = 1/12 (board 2023 and 2024 MCQ).",
        },
      ],
    },
  ],
};
