import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_PR_THEORETICAL_NOTE: SubtopicNote = {
  subtopicName: "Theoretical Probability and Elementary Events",
  title: "Theoretical Probability and Elementary Events",
  oneLineDefinition:
    "If all outcomes are equally likely, the probability of an event is the number of outcomes that suit it divided by the number of all outcomes, so it is always a number from 0 to 1.",
  whyItMatters:
    "3 questions, all one-mark objective parts: a blank on the probability of a sure event (2023), a true or false on the elementary events adding up to 1 (2024), and a true or false on every probability lying from 0 to 1 (2025). The same counting rule runs every written question in the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmpr-favourable-total",
      name: "Favourable outcomes over all outcomes",
      intuition:
        "When no outcome is more likely than another, a probability is just a share. Count how many outcomes you want, count how many there are in all, and write the first over the second.",
      definition:
        "- **Outcome:** one possible result of the experiment. **Event:** the outcomes you are asked about.\n" +
        "- **Equally likely:** no outcome has a better chance than any other. A fair die, a fair coin and a well-shuffled deck all give equally likely outcomes.\n" +
        "- \\(P(E) = \\dfrac{\\text{number of outcomes favourable to } E}{\\text{number of all possible outcomes}}\\).\n" +
        "- **Elementary event:** an event with only one outcome. The probabilities of all the elementary events of an experiment add up to 1.",
      formula: {
        label: "Theoretical (classical) probability",
        latex: "P(E) = \\frac{\\text{outcomes favourable to } E}{\\text{all possible outcomes}}",
      },
      authoredExample: {
        prompt:
          "A box holds four cards marked P, Q, R and S. One card is drawn at random. Write the elementary events, find the probability of each, and show that they add up to 1.",
        steps: [
          "The outcomes are P, Q, R, S: 4 in all, equally likely.",
          "Each elementary event has 1 favourable outcome, so each probability is \\(\\dfrac{1}{4}\\).",
          "Sum: \\(\\dfrac{1}{4} + \\dfrac{1}{4} + \\dfrac{1}{4} + \\dfrac{1}{4} = 1\\).",
        ],
        answer: "Each is \\(\\dfrac{1}{4}\\); the four add up to 1.",
      },
      selfCheckExample: {
        prompt:
          "A spinner has 5 equal parts numbered 1 to 5. Find the probability that it stops on an odd number.",
        steps: [
          "All outcomes: 1, 2, 3, 4, 5, which is 5.",
          "Odd numbers: 1, 3, 5, which is 3.",
        ],
        answer: "\\(\\dfrac{3}{5}\\)",
      },
      practiceSet: [
        {
          prompt:
            "A spinner has 10 equal parts numbered 1 to 10. Find the probability that it stops on a multiple of 3.",
          answer: "3, 6, 9: \\(\\dfrac{3}{10}\\)",
        },
        {
          prompt:
            "An experiment has three elementary events. Two of them have probabilities 0.2 and 0.5. Find the probability of the third.",
          answer: "\\(1 - 0.2 - 0.5 = 0.3\\)",
        },
      ],
      pyqExampleId: "a27a44a2-dfaa-4abc-b2f9-d913cc688eef",
      traps: [
        {
          title: "Using the rule when outcomes are not equally likely",
          body: "A bag with 4 red balls and 1 blue ball has two colours, but red is not as likely as blue. The chance of red is \\(\\dfrac{4}{5}\\), not \\(\\dfrac{1}{2}\\). Count every ball as one outcome.",
        },
        {
          title: "Writing the fraction upside down",
          body: "All the outcomes go at the bottom. The favourable count is never larger than the total, so a top bigger than the bottom means the fraction is the wrong way up.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmpr-range",
      name: "Every probability lies from 0 to 1",
      intuition:
        "The favourable outcomes can be none of the outcomes or all of them, but never fewer than none and never more than all. So the fraction can never drop below 0 or rise above 1.",
      definition:
        "- No favourable outcome: \\(P(E) = 0\\). This is an **impossible event**.\n" +
        "- Every outcome favourable: \\(P(E) = 1\\). This is a **sure (certain) event**.\n" +
        "- Every other event lies between: \\(0 \\le P(E) \\le 1\\).\n" +
        "- So a negative number, or a number above 1 such as \\(\\tfrac{5}{4}\\) or 1.02, can never be a probability.",
      formula: {
        label: "Range of a probability",
        latex: "0 \\le P(E) \\le 1",
      },
      authoredExample: {
        prompt: "Which of these can be the probability of an event: 0.7, \\(-0.3\\), \\(\\tfrac{5}{4}\\), 0, 1.02?",
        steps: [
          "0.7 lies between 0 and 1: possible.",
          "\\(-0.3\\) is below 0: not possible.",
          "\\(\\tfrac{5}{4} = 1.25\\) and 1.02 are above 1: not possible.",
          "0 is allowed: it is the probability of an impossible event.",
        ],
        answer: "Only 0.7 and 0",
      },
      selfCheckExample: {
        prompt: "A student writes the probability of an event as \\(\\tfrac{9}{8}\\). Can this be right? Give a reason.",
        steps: ["\\(\\tfrac{9}{8}\\) is more than 1, so the favourable count would be more than the total."],
        answer: "No. A probability is never more than 1.",
      },
      practiceSet: [
        {
          prompt: "One die is thrown. Give an event with probability 1 and an event with probability 0.",
          answer: "A number from 1 to 6 has probability 1; a 9 has probability 0.",
        },
        {
          prompt: "True or false: a probability of 0.000 is not allowed.",
          answer: "False. 0 is allowed; it belongs to an impossible event.",
        },
      ],
      pyqExampleId: "b582a3e8-190c-4fcd-b90c-418173c66c84",
      traps: [
        {
          title: "Reading the signs as strictly less than",
          body: "The rule is \\(0 \\le P(E) \\le 1\\), with the equal signs. Both ends are allowed: 0 for an impossible event and 1 for a sure event.",
        },
        {
          title: "Thinking many favourable outcomes can push P above 1",
          body: "The favourable outcomes are part of all the outcomes, so their count can at most equal the total. The largest probability is exactly 1.",
        },
      ],
    },
  ],
};
