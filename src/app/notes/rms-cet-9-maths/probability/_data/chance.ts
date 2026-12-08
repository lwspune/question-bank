import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_PR_CHANCE_NOTE: SubtopicNote = {
  subtopicName: "Probability",
  title: "Probability",
  oneLineDefinition:
    "Probability measures how likely an event is, as a number from 0 (impossible) to 1 (certain): favourable outcomes divided by all equally likely outcomes, or, from a survey, how often it happened divided by the number of trials.",
  whyItMatters:
    "All five questions of the chapter are on this page: three count outcomes (a prime on a die, a vowel from the alphabet, the sums of two throws), and two use survey data or the rule that a probability lies between 0 and 1.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9prch-outcomes",
      name: "Counting favourable outcomes",
      intuition:
        "A die has six faces, each as likely as the others. If you want an even number, three faces (2, 4, 6) work, so the chance is 3 out of 6, one half. List the outcomes, count the ones you want, and divide.",
      definition:
        "- **P(event) = number of favourable outcomes ÷ total number of equally likely outcomes**.\n" +
        "- A die: outcomes 1 to 6. Primes on it: **2, 3, 5**. A coin: H, T.\n" +
        "- The English alphabet has **26 letters, 5 vowels** (a, e, i, o, u) and 21 consonants.\n" +
        "- Two dice (or one die thrown twice) give **6 × 6 = 36** outcomes; their **sums** run from 2 to 12.\n" +
        "- **P(not E) = 1 − P(E)**.",
      formula: {
        label: "Probability",
        latex: "P(E) = \\frac{\\text{favourable outcomes}}{\\text{total outcomes}}",
        symbols: [
          { symbol: "E", meaning: "the event" },
        ],
      },
      authoredExample: {
        prompt: "A die is rolled. Find the probability of getting a number greater than 4.",
        steps: [
          "Favourable outcomes: 5 and 6, that is 2.",
          "\\(P = \\frac{2}{6} = \\frac{1}{3}\\).",
        ],
        answer: "1/3",
      },
      selfCheckExample: {
        prompt: "A letter is chosen at random from the alphabet. Find the probability that it is a consonant.",
        steps: ["21 consonants out of 26."],
        answer: "21/26",
      },
      practiceSet: [
        { prompt: "A die is rolled. Find the probability of a multiple of 3.", answer: "2/6 = 1/3" },
        { prompt: "Two coins are tossed. Find the probability of two heads.", answer: "1/4 (HH out of HH, HT, TH, TT)" },
        { prompt: "A bag has 4 red and 6 blue balls. Find the probability of drawing a red one.", answer: "4/10 = 2/5" },
        { prompt: "Two dice are thrown. Find the probability that the sum is 7.", answer: "6/36 = 1/6" },
      ],
      pyqExampleId: "9ec63262-e5e8-4add-ad07-b79e9fecdbab",
      traps: [
        {
          title: "Counting 1 as a prime",
          body: "1 is neither prime nor composite. The primes on a die are 2, 3 and 5 only.",
        },
        {
          title: "Counting sums as if they were equally likely",
          body: "With two dice the sum 7 comes up 6 ways but the sum 2 only 1 way. Count the 36 pairs, not the 11 sums, for a probability.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9prch-empirical",
      name: "Probability from data, and its range",
      intuition:
        "If 45 of 60 students in a survey walk to school, a student picked at random walks with probability 45 out of 60, three quarters. It can never be more than all of them or less than none, so every probability sits between 0 and 1.",
      definition:
        "- **Empirical probability** = number of times the event happened ÷ total number of trials.\n" +
        "- **0 ≤ P(E) ≤ 1**: 0 for an impossible event, 1 for a sure event.\n" +
        "- A probability can never be **negative** or **more than 1** (no 5/4, no 1.2, no −0.1).\n" +
        "- Write the answer as a fraction, a decimal or a percent: 3/4 = 0.75 = 75%.",
      formula: {
        label: "Empirical probability",
        latex: "P(E) = \\frac{\\text{times } E \\text{ happened}}{\\text{total trials}},\\qquad 0 \\le P(E) \\le 1",
        symbols: [],
      },
      authoredExample: {
        prompt: "In a survey of 250 families, 175 own a two-wheeler. A family is chosen at random. Find the probability that it owns a two-wheeler.",
        steps: [
          "\\(P = \\frac{175}{250}\\).",
          "Divide both by 25: \\(\\frac{7}{10} = 0.7\\).",
        ],
        answer: "0.7",
      },
      selfCheckExample: {
        prompt: "Which of these cannot be a probability: 0.35, 7/5, 0, 1?",
        steps: ["A probability is at most 1."],
        answer: "7/5",
      },
      practiceSet: [
        { prompt: "A coin is tossed 80 times and lands heads 44 times. Find the empirical probability of heads.", answer: "44/80 = 0.55" },
        { prompt: "Out of 300 bulbs, 12 are faulty. Find the probability that a bulb picked is faulty.", answer: "12/300 = 0.04" },
        { prompt: "Can −0.2 be a probability?", answer: "No, a probability is never negative" },
        { prompt: "The probability of rain is 0.3. Find the probability of no rain.", answer: "0.7" },
      ],
      pyqExampleId: "9d67bcc8-ba04-4f9c-805f-dbda53b8e672",
      traps: [
        {
          title: "Dividing the wrong way",
          body: "Favourable ÷ total, never total ÷ favourable: 30 out of 120 is 0.25, not 4.",
        },
        {
          title: "Accepting a probability above 1",
          body: "An answer like 1.2 or 6/5 is always wrong. Recheck which number goes on top.",
        },
      ],
    },
  ],
};
