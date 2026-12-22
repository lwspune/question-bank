import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_PR_CONDITIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conditional Probability",
  title: "Conditional Probability",
  oneLineDefinition:
    "The probability of A given B is the share of B's chance that A also takes: divide the chance of both by the chance of B.",
  whyItMatters:
    "8 questions, half the chapter: 2 in 2023, 1 in 2024, 2 in 2025 and 3 in 2026. Five are one-mark objective parts (P(A|B) when P(B) = 0, P(A/B) from two given numbers, P(B/A) when A is inside B, a true or false on P(B|A) = 1, and a defective 2025 MCQ on primes on two dice). Three are the 3-mark Q19: ten numbered cards given a number above 3 (2023), and in 2026 both the girls of class XII in a school of 1000 and the OR finding P(A ∩ B), P(A|B) and P(B|A) from P(A), P(B) and P(A ∪ B).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmpr-define",
      name: "The conditional probability formula",
      intuition:
        "Once you are told that B has happened, only the outcomes inside B are still possible. A can now happen only through the part it shares with B, so compare that shared part with the whole of B.",
      definition:
        "- \\(P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}\\), valid only when \\(P(B) \\neq 0\\). The paper also writes it \\(P(A/B)\\).\n" +
        "- \\(P(B \\mid A) = \\dfrac{P(A \\cap B)}{P(A)}\\), valid when \\(P(A) \\neq 0\\). The event after the bar always goes in the denominator.\n" +
        "- If \\(P(B) = 0\\), then \\(P(A \\mid B)\\) is **not defined**.\n" +
        "- When the question gives \\(P(A \\cup B)\\) instead of \\(P(A \\cap B)\\), first use the addition theorem: \\(P(A \\cap B) = P(A) + P(B) - P(A \\cup B)\\).\n" +
        "- A 3-mark answer shows the formula, the substitution and the simplified fraction for each part.",
      formula: {
        label: "Conditional probability",
        latex: "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\quad P(B) \\neq 0",
      },
      authoredExample: {
        prompt: "\\(P(A) = 0.8\\), \\(P(B) = 0.5\\) and \\(P(A \\cap B) = 0.3\\). Find \\(P(A \\mid B)\\) and \\(P(B \\mid A)\\).",
        steps: [
          "\\(P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{0.3}{0.5} = 0.6\\).",
          "\\(P(B \\mid A) = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{0.3}{0.8} = \\dfrac{3}{8}\\).",
          "The two answers differ because the given event changes the denominator.",
        ],
        answer: "\\(P(A \\mid B) = 0.6\\) and \\(P(B \\mid A) = \\dfrac{3}{8}\\)",
      },
      selfCheckExample: {
        prompt: "\\(P(A \\cap B) = 0.18\\) and \\(P(B) = 0.6\\). Find \\(P(A \\mid B)\\).",
        steps: ["\\(\\dfrac{0.18}{0.6}\\)."],
        answer: "0.3",
      },
      practiceSet: [
        { prompt: "\\(P(A) = 0.5\\) and \\(P(A \\cap B) = 0.2\\). Find \\(P(B \\mid A)\\).", answer: "0.4" },
        { prompt: "\\(P(A \\mid B) = 0.4\\) and \\(P(B) = 0.5\\). Find \\(P(A \\cap B)\\).", answer: "0.2" },
      ],
      pyqExampleId: "b5947ff6-e81d-4276-9d64-c32e50a95a24",
      traps: [
        {
          title: "The wrong denominator",
          body: "\\(P(A \\mid B)\\) divides by \\(P(B)\\) and \\(P(B \\mid A)\\) divides by \\(P(A)\\). Swapping them gives the other conditional probability, which is usually a printed wrong option.",
        },
        {
          title: "Not defined is not zero",
          body: "With \\(P(B) = 0\\) the formula divides by zero, so \\(P(A \\mid B)\\) is not defined. The 2023 MCQ printed 0 as an option to catch the student who writes 0.",
        },
        {
          title: "Multiplying to get the intersection",
          body: "\\(P(A \\cap B) = P(A)\\,P(B)\\) holds only for independent events. When \\(P(A \\cup B)\\) is given, find the intersection with the addition theorem instead.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmpr-reduced",
      name: "Counting inside the given event",
      intuition:
        "When the outcomes are equally likely, the given event becomes a smaller sample space. Count how many of its outcomes also belong to A, and divide by how many outcomes it has.",
      definition:
        "- With equally likely outcomes, \\(P(A \\mid B) = \\dfrac{n(A \\cap B)}{n(B)}\\).\n" +
        "- Step 1: name both events in words. Step 2: list B, the event that is known. Step 3: list the outcomes of B that are also in A. Step 4: divide the two counts.\n" +
        "- When the data is a percentage of a group (a percentage of the girls only), that percentage is taken of the group, so the count of both is the percentage times the size of the group.\n" +
        "- The answer is the same whether you divide counts or divide probabilities, because the total cancels.",
      formula: {
        label: "Equally likely outcomes",
        latex: "P(A \\mid B) = \\frac{n(A \\cap B)}{n(B)}",
      },
      authoredExample: {
        prompt: "A number is chosen at random from 1 to 20. Given that it is odd, find the probability that it is a prime.",
        steps: [
          "B: the number is odd, \\(B = \\{1, 3, 5, \\dots, 19\\}\\), so \\(n(B) = 10\\).",
          "A: the number is prime. Odd primes up to 20: \\(A \\cap B = \\{3, 5, 7, 11, 13, 17, 19\\}\\), so \\(n(A \\cap B) = 7\\).",
          "\\(P(A \\mid B) = \\dfrac{n(A \\cap B)}{n(B)} = \\dfrac{7}{10}\\).",
        ],
        answer: "\\(\\dfrac{7}{10}\\)",
      },
      selfCheckExample: {
        prompt: "A die is thrown. Given that the number is greater than 2, find the probability that it is a multiple of 3.",
        steps: ["Given event \\(\\{3, 4, 5, 6\\}\\); multiples of 3 inside it \\(\\{3, 6\\}\\)."],
        answer: "\\(\\dfrac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "A coin is tossed three times. Given that the first toss is a head, find the probability of exactly two heads.", answer: "\\(\\dfrac{1}{2}\\)" },
        { prompt: "A card is drawn from a pack of 52. Given that it is a face card, find the probability that it is a king.", answer: "\\(\\dfrac{1}{3}\\)" },
      ],
      pyqExampleId: "c8da049a-3a3a-4f3b-87f8-5c434ba18b98",
      traps: [
        {
          title: "Counting in the whole sample space",
          body: "With ten cards and a number above 3 known, only 7 cards remain possible, so the answer is \\(\\dfrac{4}{7}\\). Writing \\(\\dfrac{4}{10}\\) or \\(\\dfrac{5}{10}\\) ignores the given fact.",
        },
        {
          title: "A percentage of the wrong group",
          body: "\"Some percent of the girls\" is a part of the girls only. Take the percentage of the group named, never of the whole school, and divide by the size of the given group.",
        },
        {
          title: "1 is not a prime",
          body: "The primes on a die are 2, 3 and 5; the odd primes are 3 and 5 only. Counting 1 as prime gives three odd primes and a wrong answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmpr-props",
      name: "Properties of conditional probability",
      intuition:
        "Once F is given, conditional probabilities behave like ordinary ones on the smaller space F: the whole space has probability 1, unions follow the addition theorem, and an event and its complement share 1.",
      definition:
        "- \\(P(S \\mid F) = P(F \\mid F) = 1\\).\n" +
        "- \\(P((A \\cup B) \\mid F) = P(A \\mid F) + P(B \\mid F) - P((A \\cap B) \\mid F)\\); for disjoint A and B the last term is 0.\n" +
        "- \\(P(E' \\mid F) = 1 - P(E \\mid F)\\).\n" +
        "- If \\(A \\subset B\\) and \\(P(A) \\neq 0\\), then \\(A \\cap B = A\\), so \\(P(B \\mid A) = \\dfrac{P(A)}{P(A)} = 1\\).\n" +
        "- Read the other way, \\(P(B \\mid A) = 1\\) means \\(P(A \\cap B) = P(A)\\). It never makes A the empty set, because \\(P(A) \\neq 0\\).",
      formula: {
        label: "Complement rule given F",
        latex: "P(E' \\mid F) = 1 - P(E \\mid F)",
      },
      authoredExample: {
        prompt: "\\(P(F) = 0.5\\) and \\(P(E \\cap F) = 0.2\\). Find \\(P(E \\mid F)\\) and \\(P(E' \\mid F)\\).",
        steps: [
          "\\(P(E \\mid F) = \\dfrac{P(E \\cap F)}{P(F)} = \\dfrac{0.2}{0.5} = 0.4\\).",
          "\\(P(E' \\mid F) = 1 - P(E \\mid F) = 1 - 0.4 = 0.6\\).",
        ],
        answer: "0.4 and 0.6",
      },
      selfCheckExample: {
        prompt: "A and B are disjoint, \\(P(A \\mid F) = 0.3\\) and \\(P(B \\mid F) = 0.5\\). Find \\(P((A \\cup B) \\mid F)\\).",
        steps: ["Disjoint, so add: \\(0.3 + 0.5\\)."],
        answer: "0.8",
      },
      practiceSet: [
        { prompt: "True or false: \\(P(E' \\mid F) = 1 - P(E \\mid F)\\) for any event F with \\(P(F) \\neq 0\\).", answer: "True" },
        { prompt: "\\(P(A \\mid F) = 0.4\\), \\(P(B \\mid F) = 0.3\\) and \\(P((A \\cap B) \\mid F) = 0.1\\). Find \\(P((A \\cup B) \\mid F)\\).", answer: "0.6" },
      ],
      pyqExampleId: "be373590-06c7-4b62-b277-7467f8740f2d",
      traps: [
        {
          title: "P(B|A) = 1 does not mean A is empty",
          body: "The 2026 true or false item said \\(P(B \\mid A) = 1\\) forces \\(A = \\phi\\). It is false: the condition only says \\(P(A \\cap B) = P(A)\\), and \\(P(A) \\neq 0\\) rules out the empty set.",
        },
        {
          title: "Inside one way only",
          body: "\\(A \\subset B\\) gives \\(P(B \\mid A) = 1\\), but \\(P(A \\mid B) = \\dfrac{P(A)}{P(B)}\\), which is 1 only when the two events have equal probability.",
        },
        {
          title: "Complementing the given event",
          body: "Only the event before the bar may be complemented: \\(P(E' \\mid F) = 1 - P(E \\mid F)\\). \\(P(E \\mid F')\\) is a different number and is not \\(1 - P(E \\mid F)\\).",
        },
      ],
    },
  ],
};
