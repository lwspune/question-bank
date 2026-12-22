import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_PR_SURE_NOTE: SubtopicNote = {
  subtopicName: "Sure, Impossible and Complementary Events",
  title: "Sure Events, Impossible Events and Not E",
  oneLineDefinition:
    "An event that must happen has probability 1, one that cannot happen has probability 0, and the chance that E does not happen is 1 minus the chance that it does.",
  whyItMatters:
    "9 questions, the busiest page of the chapter. Four are one-mark parts: true or false on a sure event (2024) and on P(E) + P(not E) = 1 (2026), and blanks on that same sum (2025) and on an impossible event (2026). The 2-mark answers ask what an impossible event is (2024), the chance of not E when P(E) is 0.95 (2024) or 0.995 (2026), and a tennis match where one player's chance of winning is given (2023 and 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmpr-sure-impossible",
      name: "Sure and impossible events",
      intuition:
        "Some events cannot fail and some cannot happen at all. Their probabilities are the two ends of the scale, 1 and 0, so you can write them without any counting.",
      definition:
        "- **Impossible event:** an event that can never happen. No outcome suits it, so its probability is **0**.\n" +
        "- **Sure (certain) event:** an event that always happens. Every outcome suits it, so its probability is **1**.\n" +
        "- A likely event is not a sure event: a probability of 0.9 is likely, only 1 is sure.\n" +
        "- A 2-mark answer on either one gives three things: what it means, one example, and its probability.",
      formula: {
        label: "The two ends of the scale",
        latex: "P(\\text{impossible event}) = 0, \\quad P(\\text{sure event}) = 1",
      },
      authoredExample: {
        prompt:
          "A bag has only green balls. One ball is drawn at random. Find the probability that it is (i) green, (ii) red.",
        steps: [
          "(i) Every ball is green, so this is a sure event: probability 1.",
          "(ii) There is no red ball, so this is an impossible event: probability 0.",
        ],
        answer: "(i) 1, (ii) 0",
      },
      selfCheckExample: {
        prompt: "A number is picked at random from 2, 4, 6 and 8. Find the probability that it is (i) even, (ii) odd.",
        steps: [
          "(i) All four numbers are even: a sure event.",
          "(ii) None of them is odd: an impossible event.",
        ],
        answer: "(i) 1, (ii) 0",
      },
      practiceSet: [
        {
          prompt: "What is a sure event? Give one example and its probability.",
          answer:
            "An event that always happens, such as getting a number less than 7 on one die. Its probability is 1.",
        },
        {
          prompt: "Two coins are tossed together. What is the probability of getting three heads?",
          answer: "0, since two coins can show at most two heads (an impossible event).",
        },
      ],
      pyqExampleId: "6fbccf71-40ba-4345-925b-5ddbdce76178",
      traps: [
        {
          title: "Answering only half of a two-part question",
          body: "\"What is an impossible event? What is its probability?\" asks two things. Write the meaning with an example, then write that the probability is 0.",
        },
        {
          title: "Calling a very likely event sure",
          body: "An event with probability 0.98 can still fail. Only an event with probability exactly 1 is a sure event.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmpr-complement",
      name: "An event and its complement",
      intuition:
        "Each time, either E happens or it does not, and never both. So the chance of E and the chance of not E share the whole 1 between them.",
      definition:
        "- **Not E** (written \\(\\bar{E}\\)) is the event that E does not happen. E and \\(\\bar{E}\\) are **complementary events**.\n" +
        "- Together they cover every outcome, with no outcome in both, so \\(P(E) + P(\\bar{E}) = 1\\).\n" +
        "- Hence \\(P(\\bar{E}) = 1 - P(E)\\) and \\(P(E) = 1 - P(\\bar{E})\\).\n" +
        "- With decimals, write 1 with as many places as the other number before you subtract: \\(1.000 - 0.875 = 0.125\\).",
      formula: {
        label: "Complement rule",
        latex: "P(E) + P(\\bar{E}) = 1",
      },
      authoredExample: {
        prompt: "If \\(P(E) = 0.48\\), find the probability of not E.",
        steps: [
          "\\(P(\\bar{E}) = 1 - P(E)\\).",
          "\\(= 1.00 - 0.48 = 0.52\\).",
          "Check: \\(0.48 + 0.52 = 1\\).",
        ],
        answer: "0.52",
      },
      selfCheckExample: {
        prompt: "If \\(P(E) = \\tfrac{2}{9}\\), find \\(P(\\bar{E})\\).",
        steps: ["\\(1 - \\tfrac{2}{9} = \\tfrac{9 - 2}{9}\\)."],
        answer: "\\(\\tfrac{7}{9}\\)",
      },
      practiceSet: [
        {
          prompt: "Fill in the blank: if \\(P(\\bar{E}) = 0.6\\), then \\(P(E) =\\) ________.",
          answer: "0.4",
        },
        {
          prompt: "True or false: if \\(P(E) = 0.3\\), then \\(P(\\text{not } E) = 0.3\\).",
          answer: "False. \\(P(\\text{not } E) = 1 - 0.3 = 0.7\\).",
        },
      ],
      pyqExampleId: "c7d8806c-b5d4-45f9-9e6f-9ed23548b79f",
      traps: [
        {
          title: "Losing a decimal place",
          body: "\\(1 - 0.975\\) is 0.025, not 0.25 or 0.035. Write 1 as 1.000 under the other number and subtract place by place.",
        },
        {
          title: "Taking the sum as anything but 1",
          body: "For every event, \\(P(E) + P(\\bar{E})\\) is exactly 1, never 0 and never 2. A true or false on this sum is true.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmpr-two-players",
      name: "When one of two must happen",
      intuition:
        "In a match that cannot end in a draw, one player wins exactly when the other does not. So the second player's chance is what is left of the 1.",
      definition:
        "- If exactly one of two results must happen (A wins or B wins, no draw), the two events are complementary.\n" +
        "- So \\(P(\\text{B wins}) = 1 - P(\\text{A wins})\\).\n" +
        "- In a 2-mark answer, first write why the events are complementary, then subtract.\n" +
        "- The rule fails if a draw or a tie is possible: then the two chances add to less than 1.",
      formula: {
        label: "Two players, no draw",
        latex: "P(\\text{B wins}) = 1 - P(\\text{A wins})",
      },
      authoredExample: {
        prompt:
          "Kavya and Arjun play a badminton match, which cannot end in a draw. The probability that Kavya wins is 0.54. Find the probability that Arjun wins.",
        steps: [
          "Arjun wins exactly when Kavya does not, so the two events are complementary.",
          "\\(P(\\text{Arjun wins}) = 1 - 0.54 = 0.46\\).",
        ],
        answer: "0.46",
      },
      selfCheckExample: {
        prompt:
          "In a table tennis game with no draw, the probability that Ravi loses is 0.71. Find the probability that Ravi wins.",
        steps: ["Ravi either wins or loses, so \\(P(\\text{wins}) = 1 - 0.71\\)."],
        answer: "0.29",
      },
      practiceSet: [
        {
          prompt:
            "In a badminton final, the probability that player X wins is \\(\\tfrac{5}{8}\\). Find the probability that player Y wins.",
          answer: "\\(1 - \\tfrac{5}{8} = \\tfrac{3}{8}\\)",
        },
      ],
      pyqExampleId: "6071be75-9aa2-4edd-a316-da29c60be238",
      traps: [
        {
          title: "Subtracting without the reason",
          body: "Write \"one of the two players must win, so the events are complementary\" before \\(1 - P\\). The reason is part of a full 2-mark answer.",
        },
        {
          title: "Using the rule when a draw can happen",
          body: "If a game can be drawn, B's chance of winning is less than 1 minus A's chance. Use the rule only when exactly one of the two results must happen.",
        },
      ],
    },
  ],
};
