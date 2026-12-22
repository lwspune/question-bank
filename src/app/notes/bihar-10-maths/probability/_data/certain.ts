import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PR_CERTAIN_NOTE: SubtopicNote = {
  subtopicName: "Sure, Impossible and Complementary Events",
  title: "Sure Events, Impossible Events and the Complement",
  oneLineDefinition:
    "An event that is certain has probability 1, an event that can never happen has probability 0, and the chance that E does not happen is 1 minus P(E).",
  whyItMatters:
    "6 questions, all one-mark MCQs. The probability of an impossible event was asked in 2024 and again in 2026, and of a sure event in 2026. P(E′) from P(E) came in 2024 (P(E) = 0.4) and 2025 (P(E) = 0.02), and in 2026 the same idea as the chance of losing a game.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmpr-sure-impossible",
      name: "Sure and impossible events",
      intuition:
        "Two events need no counting at all. One happens every single time, the other never happens, so they sit at the two ends of the scale.",
      definition:
        "- **Sure (certain) event:** it happens on every trial. All the outcomes favour it, so its probability is **1**.\n" +
        "- **Impossible event:** it can never happen. No outcome favours it, so its probability is **0**.\n" +
        "- A very likely event, such as one with probability 0.99, is still not sure. Only exactly 1 is sure.\n" +
        "- A written answer gives the meaning, one example and the value.",
      formula: {
        label: "The two ends",
        latex: "P(\\text{sure event}) = 1, \\quad P(\\text{impossible event}) = 0",
      },
      authoredExample: {
        prompt:
          "A die is thrown once. Find the probability of getting (i) a number less than 10, (ii) the number 0.",
        steps: [
          "(i) Every face, 1 to 6, is less than 10: a sure event, so the probability is 1.",
          "(ii) No face shows 0: an impossible event, so the probability is 0.",
        ],
        answer: "(i) 1, (ii) 0",
      },
      selfCheckExample: {
        prompt: "A month is picked at random. Find the probability that it has 32 days.",
        steps: ["No month has 32 days, so no outcome is favourable."],
        answer: "0 (an impossible event)",
      },
      practiceSet: [
        {
          prompt: "What is an impossible event? Give one example.",
          answer: "An event that can never happen, such as getting a 7 on one throw of a die. Its probability is 0.",
        },
        {
          prompt: "True or false: the probability of a sure event can be more than 1.",
          answer: "False. It is exactly 1, and no probability is more than 1.",
        },
      ],
      pyqExampleId: "46bb3b50-7d3b-4093-ab97-48b05592a169",
      traps: [
        {
          title: "Choosing a vague option",
          body: "0 is less than 1, but so is 0.3. An option that says less than 1 is not the value of an impossible event: the exact value is 0. In the same way, a sure event is exactly 1, not less than 1.",
        },
        {
          title: "Calling a likely event sure",
          body: "Rain on a cloudy day may have a high chance, but it can still fail to happen. Call an event sure only when every outcome favours it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpr-complement",
      name: "An event and its complement",
      intuition:
        "On every trial, either E happens or it does not, and never both at once. So P(E) and P(not E) split the whole 1 between them.",
      definition:
        "- **Not E** is the event that E does not happen. NCERT writes it \\(\\bar{E}\\); the Bihar paper writes \\(E'\\). E and not E are **complementary events**.\n" +
        "- \\(P(E) + P(\\bar{E}) = 1\\), so \\(P(\\bar{E}) = 1 - P(E)\\).\n" +
        "- With decimals, write 1 as 1.00 or 1.000 under the other number, then subtract place by place.\n" +
        "- Check every answer: the two values must add up to exactly 1.",
      formula: {
        label: "Complement rule",
        latex: "P(\\bar{E}) = 1 - P(E)",
      },
      authoredExample: {
        prompt: "If \\(P(E) = 0.35\\), find \\(P(\\bar{E})\\).",
        steps: [
          "\\(P(\\bar{E}) = 1 - P(E)\\).",
          "\\(= 1.00 - 0.35 = 0.65\\).",
          "Check: \\(0.35 + 0.65 = 1\\).",
        ],
        answer: "0.65",
      },
      selfCheckExample: {
        prompt: "If \\(P(E) = \\tfrac{3}{11}\\), find \\(P(E')\\).",
        steps: ["\\(1 - \\tfrac{3}{11} = \\tfrac{11 - 3}{11}\\)."],
        answer: "\\(\\tfrac{8}{11}\\)",
      },
      practiceSet: [
        {
          prompt: "If \\(P(\\bar{E}) = 0.27\\), find \\(P(E)\\).",
          answer: "\\(1 - 0.27 = 0.73\\)",
        },
        {
          prompt: "Fill in the blank: for any event E, \\(P(E) + P(E') =\\) ________.",
          answer: "1",
        },
      ],
      pyqExampleId: "be5baa83-fee8-4826-81aa-d77609eba32e",
      traps: [
        {
          title: "Losing the decimal place",
          body: "\\(1 - 0.7 = 0.3\\), while \\(1 - 0.07 = 0.93\\). Line up the decimal points before you subtract, or a wrong option that looks close will catch you.",
        },
        {
          title: "Writing P(E) again as the answer",
          body: "An option equal to P(E) itself is a trap. P(E′) equals P(E) only when P(E) is \\(\\tfrac{1}{2}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpr-win-lose",
      name: "Winning and losing",
      intuition:
        "If a game must end in a win or a loss for you, losing is just not winning. So the chance of losing is what is left of 1 after the chance of winning.",
      definition:
        "- When exactly one of two results must happen (win or lose, rain or no rain), the two events are complementary.\n" +
        "- \\(P(\\text{lose}) = 1 - P(\\text{win})\\).\n" +
        "- The rule needs no draw: if a draw is possible, win and lose do not cover every result.",
      formula: {
        label: "Win or lose, no draw",
        latex: "P(\\text{lose}) = 1 - P(\\text{win})",
      },
      authoredExample: {
        prompt:
          "The probability that Sonu wins a game of carrom is 0.68. The game cannot be drawn. Find the probability that Sonu loses.",
        steps: [
          "Sonu either wins or loses, so losing is the complement of winning.",
          "\\(P(\\text{lose}) = 1 - 0.68 = 0.32\\).",
        ],
        answer: "0.32",
      },
      selfCheckExample: {
        prompt: "The probability that a team loses a match with no draw is \\(\\tfrac{5}{12}\\). Find the probability that it wins.",
        steps: ["\\(1 - \\tfrac{5}{12} = \\tfrac{7}{12}\\)."],
        answer: "\\(\\tfrac{7}{12}\\)",
      },
      practiceSet: [
        {
          prompt: "The probability that it rains tomorrow is 0.15. Find the probability that it does not rain.",
          answer: "\\(1 - 0.15 = 0.85\\)",
        },
      ],
      pyqExampleId: "49ad222d-f5e2-4e00-b038-8ece7a3d838e",
      traps: [
        {
          title: "Taking 1 divided by the chance",
          body: "Losing is 1 minus the chance of winning, never 1 over it. For a chance of 0.8, \\(\\dfrac{1}{0.8} = 1.25\\), which is above 1 and so cannot be a probability at all.",
        },
        {
          title: "Using the rule when a draw is possible",
          body: "In a cricket match that can be tied or drawn, P(win) and P(lose) add up to less than 1. Use \\(1 - P\\) only when one of the two results must happen.",
        },
      ],
    },
  ],
};
