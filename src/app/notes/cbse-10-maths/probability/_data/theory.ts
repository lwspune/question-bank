import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_PR_THEORY_NOTE: SubtopicNote = {
  subtopicName: "Theoretical Probability and Elementary Events",
  title: "Theoretical Probability: The Formula and Equally Likely Outcomes",
  oneLineDefinition:
    "When all outcomes of an experiment are equally likely, the probability of an event is the number of outcomes favourable to it divided by the number of all possible outcomes.",
  whyItMatters:
    "41 questions, twenty-one of them from the board papers; the rest are NCERT exercises. Board items here include a spinner case study in 2023, 53 Sundays or Mondays in a year in 2023 and 2026, and two birthday questions in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmpr-classical",
      name: "The probability formula",
      intuition:
        "Count, do not guess. List or count every possible outcome, check they are equally likely, count the ones that make the event happen, and divide.",
      definition:
        "- \\(P(E) = \\dfrac{\\text{number of outcomes favourable to } E}{\\text{number of all possible outcomes}}\\).\n" +
        "- An **elementary event** has exactly one outcome; the probabilities of all elementary events add to 1.\n" +
        "- \\(0 \\le P(E) \\le 1\\) for every event.\n" +
        "- A repeated item counts once for each copy: the letter A on two faces of a die is 2 favourable outcomes.\n" +
        "- Turned round: favourable count \\(= P(E) \\times\\) total.",
      formula: {
        label: "Theoretical probability",
        latex: "P(E) = \\frac{\\text{favourable outcomes}}{\\text{all possible outcomes}}",
      },
      authoredExample: {
        prompt: "A letter is chosen at random from the word PROBABILITY. Find the probability that it is (i) B, (ii) a vowel.",
        steps: [
          "PROBABILITY has 11 letters.",
          "(i) B appears twice: \\(\\dfrac{2}{11}\\).",
          "(ii) Vowels O, A, I, I: \\(\\dfrac{4}{11}\\).",
        ],
        answer: "2/11 and 4/11",
      },
      selfCheckExample: {
        prompt: "A number is chosen at random from 1 to 12. Find the probability that it is a multiple of 3.",
        steps: [
          "3, 6, 9, 12 out of 12.",
        ],
        answer: "1/3",
      },
      practiceSet: [
        { prompt: "A letter is chosen from the word MATHEMATICS. Find P(M).", answer: "2/11" },
        { prompt: "A spinner shows 1 to 10 equally likely. Find P(prime).", answer: "2, 3, 5, 7: 4/10 = 2/5" },
        { prompt: "How many elementary events does one throw of a die have, and what is each one's probability?", answer: "6, each 1/6" },
      ],
      pyqExampleId: "598d7d6d-877f-4ea2-b52e-3504aee5c35e",
      traps: [
        {
          title: "Counting a repeated item once",
          body: "A die with faces A, B, C, D, E, A shows A on two faces, so P(A) = 2/6 = 1/3, not 1/6.",
        },
        {
          title: "Dividing when you should multiply",
          body: "If P(winning) = 0.08 and 800 tickets were sold, the tickets bought are 0.08 × 800 = 64 (board 2026 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpr-equally-likely",
      name: "Equally likely outcomes",
      intuition:
        "The formula only works when every listed outcome has the same chance. Grouping outcomes (like 'one of each' for two coins) can hide outcomes that happen in more than one way.",
      definition:
        "- Outcomes are **equally likely** when none is favoured over another: a fair coin, a fair die, a well-shuffled deck.\n" +
        "- Before using the formula, list outcomes so that each one really is equally likely.\n" +
        "- Two coins: HH, HT, TH, TT. 'One of each' is two of these, so it is twice as likely as HH.\n" +
        "- Two dice: the 11 sums 2 to 12 are not equally likely; the 36 ordered pairs are.\n" +
        "- Real events (a car starting, a basket scored) are often not equally likely at all.",
      formula: {
        label: "Two coins",
        latex: "P(\\text{one head, one tail}) = \\frac{2}{4} = \\frac{1}{2}",
      },
      authoredExample: {
        prompt: "A student says that with two coins the outcomes are two heads, two tails or one of each, so each has probability \\(\\dfrac{1}{3}\\). Check this.",
        steps: [
          "The equally likely outcomes are HH, HT, TH, TT.",
          "'One of each' is HT or TH: \\(\\dfrac{2}{4} = \\dfrac{1}{2}\\); HH and TT are \\(\\dfrac{1}{4}\\) each.",
        ],
        answer: "Incorrect: the three groups are not equally likely",
      },
      selfCheckExample: {
        prompt: "Two dice are thrown. Is the probability of a sum of 2 equal to \\(\\dfrac{1}{11}\\)?",
        steps: [
          "Only (1, 1) gives 2, out of 36 equally likely pairs.",
        ],
        answer: "No: it is 1/36",
      },
      practiceSet: [
        { prompt: "A die is thrown. Are 'odd' and 'even' equally likely?", answer: "Yes: 3 outcomes each" },
        { prompt: "A driver tries to start a car. Are 'starts' and 'does not start' equally likely?", answer: "No: it depends on the car" },
        { prompt: "With two dice, which sum is most likely?", answer: "7, with 6 of the 36 outcomes" },
      ],
      pyqExampleId: "d64f0a53-a742-40df-ab39-50453ab515c9",
      traps: [
        {
          title: "Using grouped outcomes in the formula",
          body: "The sums on two dice are 11 values, but P(7) = 6/36 while P(2) = 1/36; none of them is 1/11.",
        },
        {
          title: "Treating HT and TH as one outcome",
          body: "Two coins (or two dice) are told apart, so HT and TH are two outcomes; there are 4, not 3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpr-calendar",
      name: "Days of the week and birthdays",
      intuition:
        "A year or month is some full weeks plus a few extra days. Each extra day could start on any of 7 weekdays, so count how many of those 7 starts give the event.",
      definition:
        "- Non-leap year: 365 days \\(= 52\\) weeks \\(+ 1\\) day; P(53 Sundays) \\(= \\dfrac{1}{7}\\).\n" +
        "- Leap year: 366 days \\(= 52\\) weeks \\(+ 2\\) days; P(53 Sundays) \\(= \\dfrac{2}{7}\\).\n" +
        "- A 31-day month has 3 extra days, a 30-day month 2, February 28 days none.\n" +
        "- Two people in a period of \\(n\\) days: P(same birthday) \\(= \\dfrac{1}{n}\\), P(different) \\(= \\dfrac{n - 1}{n}\\).",
      formula: {
        label: "Same birthday in n days",
        latex: "P(\\text{same}) = \\frac{1}{n}, \\qquad P(\\text{different}) = \\frac{n - 1}{n}",
      },
      authoredExample: {
        prompt: "Find the probability that a month of 31 days has 5 Sundays.",
        steps: [
          "31 days \\(= 4\\) weeks \\(+ 3\\) extra days.",
          "The 3 extra days run on from the month's first day, which can be any of 7 weekdays; Sunday is among them in 3 of the 7 cases.",
        ],
        answer: "3/7",
      },
      selfCheckExample: {
        prompt: "Two friends were both born in February 2023. Find the probability that they share a birthday.",
        steps: [
          "February 2023 has 28 days.",
        ],
        answer: "1/28",
      },
      practiceSet: [
        { prompt: "Find the probability that a leap year has 53 Fridays.", answer: "2/7" },
        { prompt: "Find the probability that a 30-day month has 5 Mondays.", answer: "2/7" },
        { prompt: "Two people were born in 2023. Find the probability that their birthdays differ.", answer: "364/365" },
      ],
      pyqExampleId: "33307b90-5de9-41ea-8267-7ebfd5fccadc",
      traps: [
        {
          title: "Getting the non-leap year wrong",
          body: "365 days is 52 weeks and 1 day, so 53 Sundays has probability 1/7, not 5/7 (board 2023 assertion-reason; 2026 asked the same about Mondays).",
        },
        {
          title: "Using 365 days for a leap year",
          body: "Born in 2000, a leap year: the chance of the same birthday is 1/366 (board 2025).",
        },
      ],
    },
  ],
};
