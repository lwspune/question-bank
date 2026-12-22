import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PR_ELEMENTARY_NOTE: SubtopicNote = {
  subtopicName: "Theoretical Probability and Elementary Events",
  title: "Equally Likely Outcomes and the Range of a Probability",
  oneLineDefinition:
    "When every outcome has the same chance, the probability of an event is the count of outcomes you want over the count of all outcomes, and the answer always sits from 0 to 1.",
  whyItMatters:
    "5 questions. Four are one-mark MCQs: a number that cannot be a probability (2024 and again in 2026), a month that is June or September (2025), and the range of p(E) (2026). The fifth is a short answer from 2026 on the chance of a 53rd Sunday in an ordinary year.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmpr-equally-likely",
      name: "Counting equally likely outcomes",
      intuition:
        "If no result is favoured, a probability is simply a share of the list. Write out what can happen, mark the results the question wants, and put the marked count over the full count.",
      definition:
        "- **Experiment:** an action whose result is not known in advance, such as picking a month or a letter.\n" +
        "- **Outcome:** one possible result. **Event:** the group of outcomes the question asks about.\n" +
        "- **Equally likely:** every outcome has the same chance. A fair die, a fair coin and a pick made at random all give equally likely outcomes.\n" +
        "- \\(P(E) = \\dfrac{\\text{outcomes favourable to } E}{\\text{all possible outcomes}}\\).\n" +
        "- **Elementary event:** an event with just one outcome. The probabilities of all the elementary events of an experiment add up to 1.",
      formula: {
        label: "Theoretical probability",
        latex: "P(E) = \\frac{\\text{number of outcomes favourable to } E}{\\text{number of all possible outcomes}}",
      },
      authoredExample: {
        prompt:
          "A letter is picked at random from the letters of the word MATHEMATICS. Find the probability that it is a vowel.",
        steps: [
          "MATHEMATICS has 11 letters, so there are 11 equally likely outcomes.",
          "Vowels: A, E, A, I. The letter A is printed twice, so it counts twice: 4 favourable outcomes.",
          "\\(P(\\text{vowel}) = \\dfrac{4}{11}\\).",
        ],
        answer: "\\(\\dfrac{4}{11}\\)",
      },
      selfCheckExample: {
        prompt: "A day of the week is picked at random. Find the probability that it is a Saturday or a Sunday.",
        steps: ["A week has 7 days; 2 of them are wanted."],
        answer: "\\(\\dfrac{2}{7}\\)",
      },
      practiceSet: [
        {
          prompt: "A number is picked at random from the twelve numbers on a clock face. Find the probability that it is a multiple of 4.",
          answer: "4, 8, 12: \\(\\dfrac{3}{12} = \\dfrac{1}{4}\\)",
        },
        {
          prompt:
            "A date is picked at random from February of a year that is not a leap year. Find the probability that it falls in the first 10 days.",
          answer: "February then has 28 days: \\(\\dfrac{10}{28} = \\dfrac{5}{14}\\)",
        },
      ],
      pyqExampleId: "02c608e2-9880-4ca2-874a-2e28f9096dd6",
      traps: [
        {
          title: "Counting a repeated letter only once",
          body: "Every printed letter is its own outcome. In MATHEMATICS the letter M appears twice, so \\(P(\\text{M}) = \\dfrac{2}{11}\\), not \\(\\dfrac{1}{11}\\).",
        },
        {
          title: "Forgetting the days left over after the full weeks",
          body: "A year does not split into whole weeks. An ordinary year has one day more than its full weeks, and a leap year has two. Those left-over days decide which weekdays come one time more, so work with them, not with the whole year.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpr-range",
      name: "A probability is never below 0 or above 1",
      intuition:
        "The outcomes you want are a part of all the outcomes. A part can be nothing or the whole, but never less than nothing and never more than the whole, so the fraction stays from 0 to 1.",
      definition:
        "- No outcome favourable: \\(P(E) = 0\\). Every outcome favourable: \\(P(E) = 1\\).\n" +
        "- Every event: \\(0 \\le P(E) \\le 1\\), with both ends allowed.\n" +
        "- A percentage is a probability too: change it to a decimal first (45% is 0.45).\n" +
        "- So a negative number, or a number above 1 (a decimal like 1.35 or a fraction like \\(\\tfrac{7}{6}\\)), can never be a probability.",
      formula: {
        label: "Range of a probability",
        latex: "0 \\le P(E) \\le 1",
      },
      authoredExample: {
        prompt: "Which of these can be the probability of an event: 0.85, \\(\\tfrac{7}{6}\\), 45%, \\(-0.2\\), 1?",
        steps: [
          "0.85 lies between 0 and 1: possible.",
          "\\(\\tfrac{7}{6}\\) is more than 1, since the top is bigger than the bottom: not possible.",
          "45% \\(= 0.45\\): possible.",
          "\\(-0.2\\) is below 0: not possible.",
          "1 is allowed: it is the probability of a sure event.",
        ],
        answer: "0.85, 45% and 1",
      },
      selfCheckExample: {
        prompt: "Can \\(\\tfrac{11}{10}\\) be the probability of an event? Give a reason.",
        steps: ["\\(\\tfrac{11}{10} = 1.1\\), which is more than 1."],
        answer: "No. A probability is never more than 1.",
      },
      practiceSet: [
        {
          prompt: "Write 65% as a decimal and say whether it can be a probability.",
          answer: "0.65, which lies from 0 to 1, so yes.",
        },
        {
          prompt: "True or false: \\(\\tfrac{13}{12}\\) can be the probability of an event.",
          answer: "False. \\(\\tfrac{13}{12}\\) is more than 1.",
        },
      ],
      pyqExampleId: "6fe08296-60bf-4e1c-96b3-2a6f86d35145",
      traps: [
        {
          title: "Rejecting a percentage",
          body: "A probability written as a percentage is fine if it is from 0% to 100%. Change it to a decimal, then check: 85% is 0.85 and can be a probability.",
        },
        {
          title: "Allowing a negative value",
          body: "An option like \\(-1 \\le p(E) \\le 1\\) is wrong. A count of outcomes is never negative, so a probability starts at 0, not at \\(-1\\).",
        },
      ],
    },
  ],
};
