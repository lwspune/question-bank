import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_PR_CHANCE_NOTE: SubtopicNote = {
  subtopicName: "Probability of an Event",
  title: "Probability of an Event",
  oneLineDefinition:
    "Probability tells how likely an event is, as a number from 0 (impossible) to 1 (sure): the favourable outcomes divided by all the equally likely outcomes.",
  whyItMatters:
    "All eleven questions of the chapter are on this page. Three ask about experiments and events (a random experiment, an impossible event, tosses already made), five count outcomes for one draw (cards, marbles, balls, primes and squares), and three use two coins or two dice.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9prch-events",
      name: "Experiments, outcomes and events",
      intuition:
        "Toss a coin and you cannot say in advance whether it will land heads or tails. That is a random experiment. Each possible result is an outcome, and an event is the set of outcomes you are interested in. Something that can never happen has probability 0; something that must happen has probability 1.",
      definition:
        "- A **random experiment** has more than one possible result, and you cannot know the result in advance (tossing a coin, rolling a die, drawing a card).\n" +
        "- An action whose result is certain, like a stone dropping to the ground, is **not** a random experiment.\n" +
        "- An **impossible event** has probability **0** (a 7 on an ordinary die). A **sure event** has probability **1** (a number less than 7 on a die).\n" +
        "- Every probability lies **from 0 to 1**. It is never negative and never more than 1.\n" +
        "- **Probability from trials** (experimental probability) = number of times the event happened ÷ total number of trials.",
      formula: {
        label: "Probability from trials",
        latex: "P(E) = \\frac{\\text{number of times } E \\text{ happened}}{\\text{total number of trials}}, \\qquad 0 \\le P(E) \\le 1",
        symbols: [{ symbol: "E", meaning: "the event" }],
      },
      authoredExample: {
        prompt: "A die is thrown 50 times and a six comes up 9 times. Find the probability, from these throws, of not getting a six.",
        steps: [
          "A six did not come up in \\(50 - 9 = 41\\) throws.",
          "Probability of not getting a six \\(= \\frac{41}{50}\\).",
        ],
        answer: "41/50",
      },
      selfCheckExample: {
        prompt: "What is the probability of getting a number less than 7 in one throw of an ordinary die?",
        steps: ["Every face (1 to 6) is less than 7, so the event is sure."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "A coin is tossed 40 times and lands tails 18 times. Find the probability of heads from these tosses.", answer: "22/40 = 11/20" },
        { prompt: "What is the probability of getting a 0 in one throw of an ordinary die?", answer: "0, it is impossible" },
        { prompt: "Which of these cannot be a probability: 0.4, 3/2, 0, 1?", answer: "3/2, because it is more than 1" },
        { prompt: "Is switching on a working fan to see whether it turns a random experiment?", answer: "No, the result is known in advance" },
      ],
      pyqExampleId: "eda6dfee-b8a2-4037-8cee-8300692b0844",
      traps: [
        {
          title: "Using the theory answer for tosses already made",
          body: "When a question gives the results of real tosses, use them. A tail that came up 35 times in 60 tosses has probability 35/60, not 1/2.",
        },
        {
          title: "Using the given count instead of the asked one",
          body: "If heads came up 25 times and the question asks about tails, first find the tails: total tosses minus heads.",
        },
        {
          title: "Calling an impossible event unlikely",
          body: "An event that can never happen has probability exactly 0, not a small fraction like 1/6.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9prch-count",
      name: "Probability by counting",
      intuition:
        "A bag has 3 red and 7 blue balls, all alike. Every ball is equally likely to be picked, so the chance of red is 3 balls out of 10. Count all the outcomes, count the ones you want, and divide.",
      definition:
        "- **P(E) = favourable outcomes ÷ total outcomes**, when every outcome is equally likely.\n" +
        "- Add up **all** the items first: 5 red and 9 white balls make 14 balls.\n" +
        "- **P(not E) = 1 − P(E)**.\n" +
        "- **Primes** from 1 to 20: 2, 3, 5, 7, 11, 13, 17, 19 (1 is not a prime). **Perfect squares** from 1 to 50: 1, 4, 9, 16, 25, 36, 49.\n" +
        "- A **deck** has 52 cards in 4 suits of 13: hearts and diamonds are **red** (26 cards), spades and clubs are **black** (26). Each suit has one king, so there are 4 kings, 2 of them red.\n" +
        "- Always write the answer in its lowest terms: 6/40 = 3/20.",
      formula: {
        label: "Probability",
        latex: "P(E) = \\frac{\\text{favourable outcomes}}{\\text{total outcomes}}, \\qquad P(\\text{not } E) = 1 - P(E)",
        symbols: [{ symbol: "E", meaning: "the event" }],
      },
      authoredExample: {
        prompt: "Cards numbered 1 to 30 are put in a box and one card is drawn at random. Find the probability that the number on it is a prime.",
        steps: [
          "The primes from 1 to 30 are 2, 3, 5, 7, 11, 13, 17, 19, 23, 29: that is 10 of them.",
          "\\(P = \\frac{10}{30} = \\frac{1}{3}\\).",
        ],
        answer: "1/3",
      },
      selfCheckExample: {
        prompt: "A box has 5 green, 3 yellow and 2 pink pencils. One pencil is picked at random. Find the probability that it is not green.",
        steps: ["There are 10 pencils and 5 are not green: 5/10."],
        answer: "1/2",
      },
      practiceSet: [
        { prompt: "A card is drawn from a well-shuffled deck of 52 cards. Find the probability that it is a king.", answer: "4/52 = 1/13" },
        { prompt: "A card is drawn from a well-shuffled deck of 52 cards. Find the probability that it is black.", answer: "26/52 = 1/2" },
        { prompt: "Numbers 1 to 50 are written on cards and one card is drawn. Find the probability that it shows a perfect square.", answer: "7/50" },
        { prompt: "A bag has 9 red and 3 blue balls. One ball is drawn at random. Find the probability that it is blue.", answer: "3/12 = 1/4" },
      ],
      pyqExampleId: "8dd382b6-5310-45a5-b4a9-71d4dc7b8b7f",
      traps: [
        {
          title: "Dividing by one colour instead of the total",
          body: "With 4 black and 6 white balls, the chance of white is 6 out of all 10 balls, not 6 out of 4.",
        },
        {
          title: "Counting 1 as a prime",
          body: "1 is neither prime nor composite. The primes up to 16 are 2, 3, 5, 7, 11 and 13: six numbers.",
        },
        {
          title: "Counting a card twice",
          body: "The king of hearts is a heart and a red king at once. Hearts or red kings are 13 + 1 = 14 cards, not 15.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9prch-pairs",
      name: "Two coins and two dice",
      intuition:
        "Two coins can fall as HH, HT, TH or TT. HT and TH are different outcomes, because the first coin and the second coin are different coins. In the same way, two dice give 6 results for the first die and 6 for the second, so 36 pairs in all.",
      definition:
        "- **Two coins**: 4 outcomes, HH, HT, TH, TT. **Three coins**: 2 × 2 × 2 = 8 outcomes.\n" +
        "- **Two dice**: 6 × 6 = **36** outcomes, written as pairs like (2, 5).\n" +
        "- A **doublet** (both dice the same): (1, 1), (2, 2), up to (6, 6), so 6 outcomes.\n" +
        "- **At most one head** means 0 or 1 head. **At least one head** means 1 or 2 heads.\n" +
        "- List the outcomes, then count the ones that fit the event.",
      formula: {
        label: "Outcomes of two coins and two dice",
        latex: "\\text{two coins: } 2 \\times 2 = 4, \\qquad \\text{two dice: } 6 \\times 6 = 36",
        symbols: [],
      },
      authoredExample: {
        prompt: "Two dice are thrown together. Find the probability that the sum of the numbers is 5.",
        steps: [
          "There are \\(6 \\times 6 = 36\\) outcomes.",
          "Sum 5: (1, 4), (2, 3), (3, 2), (4, 1), that is 4 outcomes.",
          "\\(P = \\frac{4}{36} = \\frac{1}{9}\\).",
        ],
        answer: "1/9",
      },
      selfCheckExample: {
        prompt: "Two coins are tossed together. Find the probability of getting exactly one tail.",
        steps: ["HT and TH have exactly one tail: 2 of the 4 outcomes."],
        answer: "1/2",
      },
      practiceSet: [
        { prompt: "Two coins are tossed together. Find the probability of getting at least one head.", answer: "HH, HT, TH: 3/4" },
        { prompt: "Two coins are tossed together. Find the probability of getting no head.", answer: "Only TT: 1/4" },
        { prompt: "How many outcomes are there when three coins are tossed together?", answer: "2 × 2 × 2 = 8" },
        { prompt: "Two dice are thrown together. Find the probability that the sum is 12.", answer: "Only (6, 6): 1/36" },
      ],
      pyqExampleId: "c908ebc5-5db6-4a90-85f0-4b8e1d30f357",
      traps: [
        {
          title: "Taking 3 outcomes for two coins",
          body: "Two heads, one head and no head are not equally likely. One head comes up two ways, HT and TH, so there are 4 outcomes.",
        },
        {
          title: "Adding instead of multiplying",
          body: "Two dice give 6 × 6 = 36 outcomes, not 6 + 6 = 12.",
        },
        {
          title: "Mixing up at most and at least",
          body: "At most one head allows 0 or 1 head (TT, HT, TH). At least one head allows 1 or 2 heads (HT, TH, HH).",
        },
      ],
    },
  ],
};
