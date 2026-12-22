import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_PR_CARDS_NOTE: SubtopicNote = {
  subtopicName: "Probability with Cards, Dice and Coins",
  title: "One Die, Two Coins and a Deck of Cards",
  oneLineDefinition:
    "One die has 6 equally likely faces, two coins have 4 outcomes and a deck has 52 cards; write out the list, then count the outcomes you want.",
  whyItMatters:
    "8 questions, two from each year 2023 to 2026, and all but one of them 2-mark answers. One die: a prime number (2023, and the same question in 2025), a number greater than 4 and less than 4 (2024), the letter A on a die with letters on its faces (2026), and a one-word part on getting 8 (2023). Two coins: at least one head (2026). Cards: an ace and not an ace (2024), and a red face card (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmpr-one-die",
      name: "Throwing one die",
      intuition:
        "A die has only six faces, so you can write every favourable face in a line and count it. Nearly every mistake here comes from a word like prime or greater than, not from the fraction.",
      definition:
        "- Outcomes: 1, 2, 3, 4, 5, 6, all equally likely.\n" +
        "- Even: 2, 4, 6. Odd: 1, 3, 5. Prime: 2, 3, 5 (1 is not prime).\n" +
        "- **Greater than 4** is 5 and 6 only; **less than 4** is 1, 2, 3; **at most 2** is 1 and 2.\n" +
        "- A number the die does not carry, such as 0 or 8, has probability 0.\n" +
        "- A die with letters or repeated numbers still has 6 faces: count the faces that show the mark asked for.",
      formula: {
        label: "One die",
        latex: "P(E) = \\frac{\\text{favourable faces}}{6}",
      },
      authoredExample: {
        prompt:
          "A die is thrown once. Find the probability of getting (i) an even number, (ii) a number that is at most 2.",
        steps: [
          "Outcomes: 1, 2, 3, 4, 5, 6, which is 6.",
          "(i) Even: 2, 4, 6, so \\(P = \\dfrac{3}{6} = \\dfrac{1}{2}\\).",
          "(ii) At most 2: 1, 2, so \\(P = \\dfrac{2}{6} = \\dfrac{1}{3}\\).",
        ],
        answer: "(i) \\(\\dfrac{1}{2}\\), (ii) \\(\\dfrac{1}{3}\\)",
      },
      selfCheckExample: {
        prompt: "A die is thrown once. Find the probability of getting a multiple of 3.",
        steps: ["Multiples of 3 on a die: 3 and 6, two faces out of 6."],
        answer: "\\(\\dfrac{1}{3}\\)",
      },
      practiceSet: [
        {
          prompt: "A die is thrown once. Find the probability of a number between 1 and 6 (1 and 6 not included).",
          answer: "2, 3, 4, 5: \\(\\dfrac{4}{6} = \\dfrac{2}{3}\\)",
        },
        {
          prompt: "A die is thrown once. Find the probability of an odd prime number.",
          answer: "3 and 5: \\(\\dfrac{2}{6} = \\dfrac{1}{3}\\)",
        },
      ],
      pyqExampleId: "b6a29ebf-e081-43fb-b5ee-9853da760078",
      traps: [
        {
          title: "Counting 1 as a prime",
          body: "A prime has exactly two factors, and 1 has only one. The primes on a die are 2, 3 and 5, so the answer is \\(\\dfrac{3}{6}\\), not \\(\\dfrac{4}{6}\\).",
        },
        {
          title: "Taking 4 into greater than 4",
          body: "Greater than 4 means 5 and 6 only. If 4 is to be counted, the question says at least 4.",
        },
        {
          title: "Counting letters instead of faces",
          body: "On a die with letters, the total is still the 6 faces, not the number of different letters. A letter printed on two faces counts twice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmpr-two-coins",
      name: "Tossing two coins together",
      intuition:
        "Two coins are like a first coin and a second coin. Head on the first and tail on the second is a different outcome from tail on the first and head on the second, so there are four outcomes, not three.",
      definition:
        "- Outcomes: (H, H), (H, T), (T, H), (T, T), which is 4, all equally likely.\n" +
        "- **Exactly one head:** (H, T), (T, H). **No head:** (T, T) only.\n" +
        "- **At least one head** means one head or two heads; **at most one head** means no head or one head.\n" +
        "- Two dice work the same way: 6 faces on each give \\(6 \\times 6 = 36\\) pairs.",
      formula: {
        label: "Two coins",
        latex: "P(E) = \\frac{\\text{favourable outcomes}}{4}",
      },
      authoredExample: {
        prompt: "Two coins are tossed together. Find the probability of getting (i) exactly one tail, (ii) no tail.",
        steps: [
          "Outcomes: HH, HT, TH, TT, which is 4.",
          "(i) Exactly one tail: HT, TH, so \\(P = \\dfrac{2}{4} = \\dfrac{1}{2}\\).",
          "(ii) No tail: HH only, so \\(P = \\dfrac{1}{4}\\).",
        ],
        answer: "(i) \\(\\dfrac{1}{2}\\), (ii) \\(\\dfrac{1}{4}\\)",
      },
      selfCheckExample: {
        prompt: "Two coins are tossed together. Find the probability that both coins show the same face.",
        steps: ["Same face: HH and TT, two outcomes out of 4."],
        answer: "\\(\\dfrac{1}{2}\\)",
      },
      practiceSet: [
        {
          prompt: "Two coins are tossed together. Find the probability of two tails.",
          answer: "TT only: \\(\\dfrac{1}{4}\\)",
        },
      ],
      pyqExampleId: "7c6c8475-51c8-4cdf-ade6-d35aaaaca2f9",
      traps: [
        {
          title: "Counting HT and TH as one outcome",
          body: "Listing only two heads, one head, no head gives 3 outcomes that are not equally likely. Always list the 4 outcomes HH, HT, TH, TT.",
        },
        {
          title: "Leaving out two heads from at least one",
          body: "At least one head includes the outcome where both coins show heads. Only TT is left out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmpr-deck",
      name: "A deck of 52 playing cards",
      intuition:
        "Every card question is a count, and the counts come from how the deck is built: 4 suits, 13 cards in each, two red suits and two black.",
      definition:
        "- **4 suits of 13 cards:** spades and clubs are black, hearts and diamonds are red. So 26 red and 26 black.\n" +
        "- Each suit has ace, king, queen, jack, 10, 9, 8, 7, 6, 5, 4, 3, 2.\n" +
        "- **Face cards:** kings, queens and jacks, 3 in each suit, 12 in all.\n" +
        "- There are 4 of each kind: 4 aces, 4 kings; 2 red kings and 2 black kings.\n" +
        "- **Well-shuffled** means every card is equally likely to be drawn.",
      formula: {
        label: "One card from a deck",
        latex: "P(E) = \\frac{\\text{favourable cards}}{52}",
      },
      authoredExample: {
        prompt:
          "One card is drawn from a well-shuffled deck of 52 cards. Find the probability that it is (i) a black king, (ii) a diamond.",
        steps: [
          "(i) Black kings: king of spades and king of clubs, so \\(P = \\dfrac{2}{52} = \\dfrac{1}{26}\\).",
          "(ii) Diamonds: 13 cards, so \\(P = \\dfrac{13}{52} = \\dfrac{1}{4}\\).",
        ],
        answer: "(i) \\(\\dfrac{1}{26}\\), (ii) \\(\\dfrac{1}{4}\\)",
      },
      selfCheckExample: {
        prompt: "One card is drawn from a well-shuffled deck of 52 cards. Find the probability that it is not a face card.",
        steps: ["Face cards: 12, so other cards: \\(52 - 12 = 40\\).", "\\(P = \\dfrac{40}{52}\\)."],
        answer: "\\(\\dfrac{10}{13}\\)",
      },
      practiceSet: [
        {
          prompt: "One card is drawn from a deck of 52. Find the probability of a red card.",
          answer: "\\(\\dfrac{26}{52} = \\dfrac{1}{2}\\)",
        },
        {
          prompt: "One card is drawn from a deck of 52. Find the probability of the jack of clubs.",
          answer: "\\(\\dfrac{1}{52}\\)",
        },
      ],
      pyqExampleId: "fbff293f-20b3-4692-b02e-26043aa3b730",
      traps: [
        {
          title: "Counting the ace as a face card",
          body: "Face cards are only kings, queens and jacks. With aces added you would get 16; the right count is 12.",
        },
        {
          title: "Mixing up the colours of the suits",
          body: "Hearts and diamonds are red; spades and clubs are black. A red king is a king of hearts or of diamonds.",
        },
      ],
    },
  ],
};
