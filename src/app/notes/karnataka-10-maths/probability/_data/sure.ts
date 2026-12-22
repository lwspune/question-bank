import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_PR_SURE_NOTE: SubtopicNote = {
  subtopicName: "Sure, Impossible and Complementary Events",
  title: "The Probability Scale: Sure Events, Impossible Events and Not E",
  oneLineDefinition:
    "A probability is favourable outcomes over all outcomes, so it runs from 0 for an event that cannot happen to 1 for one that must, and the chance of not E is 1 minus the chance of E.",
  whyItMatters:
    "4 questions, all of one mark: P(not E) when P(E) is 0.75 (2023, an MCQ), the probability of a sure event (2024, an MCQ) and the probability of an impossible event (2025 as a one-line answer, 2026 as an MCQ).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmpr-chance-formula",
      name: "Probability as favourable over total",
      intuition:
        "If no outcome is favoured over another, your chance is just the part of the outcomes that you are hoping for. Hoping for 3 of 8 equal outcomes gives a chance of 3 out of 8.",
      definition:
        "- An **experiment** has outcomes; an **event** is the set of outcomes you want.\n" +
        "- With equally likely outcomes: \\(P(E) = \\dfrac{\\text{number of outcomes favourable to } E}{\\text{total number of possible outcomes}}\\).\n" +
        "- The top can never be more than the bottom, and neither is negative, so \\(0 \\le P(E) \\le 1\\).\n" +
        "- So a probability can never be negative and never more than 1.",
      formula: {
        label: "Theoretical probability",
        latex: "P(E) = \\dfrac{\\text{favourable outcomes}}{\\text{total outcomes}}, \\quad 0 \\le P(E) \\le 1",
      },
      authoredExample: {
        prompt: "A spinner has 8 equal sectors numbered 1 to 8. Find the probability that it stops on a number greater than 5.",
        steps: [
          "Total outcomes: 8, all equally likely.",
          "Favourable: 6, 7, 8, that is 3 outcomes.",
          "\\(P = \\dfrac{3}{8}\\).",
        ],
        answer: "\\(\\dfrac{3}{8}\\)",
      },
      selfCheckExample: {
        prompt: "Which of these cannot be a probability: \\(\\dfrac{2}{3}\\), \\(-0.2\\), \\(1.3\\), \\(0\\)?",
        steps: ["A probability lies from 0 to 1, both included."],
        answer: "\\(-0.2\\) and \\(1.3\\)",
      },
      practiceSet: [
        { prompt: "A letter is chosen at random from the word ENGLAND. Find the probability that it is N.", answer: "7 letters, 2 of them N: \\(\\dfrac{2}{7}\\)" },
        { prompt: "Can the probability of an event be \\(\\dfrac{7}{5}\\)? Why?", answer: "No: it is more than 1, and a probability never is" },
      ],
      traps: [
        {
          title: "Outcomes that are not equally likely",
          body: "The formula needs equally likely outcomes. \"Rain or no rain\" are two outcomes, but the chance of rain is not \\(\\tfrac{1}{2}\\) just because of that.",
        },
        {
          title: "A probability above 1",
          body: "If your answer is more than 1 or below 0, you have counted wrong. Recount the favourable outcomes and the total.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmpr-sure-impossible",
      name: "The two ends: sure and impossible events",
      intuition:
        "An event that can never happen has no favourable outcomes, so its fraction is 0 over the total. An event that always happens has every outcome favourable, so its fraction is the total over itself, which is 1.",
      definition:
        "- **Impossible event:** it can never happen. Its probability is **0**.\n" +
        "- **Sure (certain) event:** it always happens. Its probability is **1**.\n" +
        "- A probability of 0.99 is very likely, but only 1 is sure.\n" +
        "- In an MCQ, strike out any negative option and any option above 1 first: neither can be a probability.",
      formula: {
        label: "The ends of the scale",
        latex: "P(\\text{impossible}) = 0, \\quad P(\\text{sure}) = 1",
      },
      authoredExample: {
        prompt: "A die is rolled once. What is the chance of getting (i) a number below 7, (ii) an 8?",
        steps: [
          "(i) Every face, 1 to 6, is less than 7: a sure event.",
          "(ii) No face shows 8: an impossible event.",
        ],
        answer: "(i) 1, (ii) 0",
      },
      selfCheckExample: {
        prompt: "A bag holds only blue pens. A pen is taken out without looking. What is the probability that it is (i) blue, (ii) black?",
        steps: ["(i) Every pen is blue: sure. (ii) There is no black pen: impossible."],
        answer: "(i) 1, (ii) 0",
      },
      practiceSet: [
        { prompt: "A month is picked at random. What is the probability that it has 32 days?", answer: "0, since no month has 32 days" },
        { prompt: "Write one example of a sure event when a coin is tossed once.", answer: "Getting a head or a tail: probability 1" },
      ],
      pyqExampleId: "2ef12bbf-6356-4d0f-b069-2d22c62a21d1",
      traps: [
        {
          title: "Sure and impossible swapped",
          body: "Sure means it always happens, so 1. Impossible means it never happens, so 0. Say the meaning to yourself before you pick the number.",
        },
        {
          title: "A negative answer for an impossible event",
          body: "\"Never happens\" does not mean a minus sign. No probability is negative; the lowest any event can have is 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmpr-complement",
      name: "An event and its complement",
      intuition:
        "Either E happens or it does not; there is no third way. So the two chances together make the whole, 1. Knowing one, take it away from 1 for the other.",
      definition:
        "- \\(\\overline{E}\\) (read \"not E\") is the event that \\(E\\) does not happen. \\(E\\) and \\(\\overline{E}\\) are **complementary** events.\n" +
        "- \\(P(E) + P(\\overline{E}) = 1\\), so \\(P(\\overline{E}) = 1 - P(E)\\).\n" +
        "- With decimals, line up the decimal points when you subtract from 1.000.",
      formula: {
        label: "Complementary events",
        latex: "P(\\overline{E}) = 1 - P(E)",
      },
      authoredExample: {
        prompt: "The probability that a train is late is 0.15. What is the probability that it is not late?",
        steps: [
          "Late and not late are complementary.",
          "\\(P(\\text{not late}) = 1 - 0.15 = 0.85\\).",
        ],
        answer: "0.85",
      },
      selfCheckExample: {
        prompt: "If \\(P(E) = \\dfrac{3}{8}\\), find \\(P(\\overline{E})\\).",
        steps: ["\\(1 - \\dfrac{3}{8} = \\dfrac{8 - 3}{8}\\)."],
        answer: "\\(\\dfrac{5}{8}\\)",
      },
      practiceSet: [
        { prompt: "If \\(P(E) = 0.08\\), find \\(P(\\overline{E})\\).", answer: "\\(1 - 0.08 = 0.92\\)" },
        { prompt: "Sana and Ravi play a game that one of them must win. Sana's chance of winning is \\(\\dfrac{5}{9}\\). Find Ravi's.", answer: "\\(1 - \\dfrac{5}{9} = \\dfrac{4}{9}\\)" },
      ],
      pyqExampleId: "edd80199-5b0e-4180-ba3b-7a2a33b5c3ac",
      traps: [
        {
          title: "A slip in the decimal",
          body: "\\(1 - 0.08\\) is 0.92, not 0.2 or 0.02. Write 1 as 1.00 and subtract digit by digit.",
        },
        {
          title: "Adding instead of subtracting",
          body: "\\(P(\\overline{E})\\) is what is LEFT of 1, so it is \\(1 - P(E)\\). Adding 1 gives an answer above 1, which no probability can be.",
        },
      ],
    },
  ],
};
