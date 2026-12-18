import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_PR_INDEPENDENT_NOTE: SubtopicNote = {
  subtopicName: "Independent Events",
  title: "Independent Events",
  oneLineDefinition:
    "A and B are independent when P(A ∩ B) = P(A) · P(B): knowing one has happened does not change the chance of the other.",
  whyItMatters:
    "24 questions: 5 in 2023, 6 in 2024, 7 in 2025 and 6 in 2026. Whether 'a multiple of 3' and 'an even number' on one die are independent came three times (twice in 2024, once in 2025); E and F independent implies E and F′ independent, twice in 2026; and a problem solved by A and B with chances 1/2 and 1/3, in 2023 and 2024. Nine questions ask for 'at least one' or 'none', usually through 1 − P(none).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmpr-indep-test",
      name: "Testing and proving independence",
      intuition:
        "Compute both sides: the chance that both happen, and the product of the separate chances. If they match, the events do not influence each other.",
      definition:
        "- A and B are independent \\(\\iff P(A \\cap B) = P(A)\\,P(B)\\).\n" +
        "- If only \\(P(A \\cup B)\\) is given, find \\(P(A \\cap B) = P(A) + P(B) - P(A \\cup B)\\) first.\n" +
        "- If A and B are independent, so are A and B′, A′ and B, and A′ and B′. For A and B′: \\(P(A \\cap B') = P(A) - P(A \\cap B) = P(A)[1 - P(B)] = P(A)\\,P(B')\\).\n" +
        "- Independent is not the same as mutually exclusive: exclusive events with non-zero chances are never independent.",
      formula: {
        label: "Independence",
        latex: "P(A \\cap B) = P(A)\\,P(B)",
      },
      authoredExample: {
        prompt: "A die is thrown once. A: an even number; B: a number at most 3. Are A and B independent?",
        steps: [
          "\\(P(A) = \\dfrac{1}{2}\\), \\(P(B) = \\dfrac{1}{2}\\), and \\(A \\cap B = \\{2\\}\\), so \\(P(A \\cap B) = \\dfrac{1}{6}\\).",
          "\\(P(A)P(B) = \\dfrac{1}{4} \\ne \\dfrac{1}{6}\\).",
        ],
        answer: "Not independent",
      },
      selfCheckExample: {
        prompt: "P(A) = 0.4, P(B) = 0.5 and P(A ∩ B) = 0.2. Are A and B independent?",
        steps: ["\\(0.4 \\times 0.5 = 0.2\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "P(A) = 1/4, P(B) = 1/3 and P(A ∪ B) = 1/2. Are A and B independent?", answer: "Yes: P(A ∩ B) = 1/12 = P(A)P(B)" },
        { prompt: "Two coins are tossed. A: the first is a head; B: both show the same face. Independent?", answer: "Yes: P(A ∩ B) = 1/4 = (1/2)(1/2)" },
      ],
      pyqExampleId: "9ea7f9ec-8925-4b5c-8470-60507e9806d5",
      traps: [
        {
          title: "Confusing with mutually exclusive",
          body: "Exclusive means \\(P(A \\cap B) = 0\\). Independent means \\(P(A \\cap B) = P(A)P(B)\\). They are different tests.",
        },
        {
          title: "Assuming instead of checking",
          body: "Two events on the same die can still be independent. Compute both sides; do not guess from the wording.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmpr-indep-use",
      name: "Calculating with independent events",
      intuition:
        "Once events are known to be independent, every joint probability is a product, and a conditional probability is just the plain one.",
      definition:
        "- \\(P(A \\cap B) = P(A)\\,P(B)\\).\n" +
        "- \\(P(A \\mid B) = P(A)\\) and \\(P(B \\mid A) = P(B)\\).\n" +
        "- \\(P(A \\cup B) = P(A) + P(B) - P(A)P(B)\\).\n" +
        "- \\(P(A' \\cap B') = P(A')\\,P(B')\\).",
      formula: {
        label: "Union of independent events",
        latex: "P(A \\cup B) = P(A) + P(B) - P(A)\\,P(B)",
      },
      authoredExample: {
        prompt: "A and B are independent with P(A) = 0.2 and P(B) = 0.5. Find P(A ∩ B), P(A ∪ B) and P(A|B).",
        steps: [
          "\\(P(A \\cap B) = 0.1\\).",
          "\\(P(A \\cup B) = 0.2 + 0.5 - 0.1 = 0.6\\), and \\(P(A \\mid B) = P(A)\\).",
        ],
        answer: "0.1, 0.6, 0.2",
      },
      selfCheckExample: {
        prompt: "With the same events, find P(A′ ∩ B′).",
        steps: ["\\(0.8 \\times 0.5\\)."],
        answer: "0.4",
      },
      practiceSet: [
        { prompt: "A and B are independent with P(A) = 0.6 and P(B) = 0.25. Find P(A ∪ B).", answer: "0.7" },
        { prompt: "For the same events, find P(B|A).", answer: "0.25" },
      ],
      pyqExampleId: "5e65f8ad-152b-45d2-9abe-ad34c832bb97",
      traps: [
        {
          title: "Adding instead of multiplying",
          body: "For 'both', multiply. Adding gives a number that can exceed 1.",
        },
        {
          title: "Dividing for P(A|B)",
          body: "You can divide, but for independent events the answer is simply P(A). Use it as a check.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmpr-atleast",
      name: "At least one, and exactly one",
      intuition:
        "\"At least one\" has many cases but its opposite, \"none\", has only one. Find the chance that everyone fails and subtract from 1.",
      definition:
        "- For independent events: \\(P(\\text{at least one}) = 1 - P(A')\\,P(B')\\,P(C')\\cdots\\).\n" +
        "- \"The problem is solved\" means at least one person solves it.\n" +
        "- Exactly one of A, B: \\(P(A)P(B') + P(A')P(B)\\).\n" +
        "- For several groups, add the probabilities of the separate ways the required result can happen.",
      formula: {
        label: "At least one",
        latex: "P(\\text{at least one}) = 1 - P(A')\\,P(B')\\,P(C')",
      },
      authoredExample: {
        prompt: "A, B, C hit a target with probabilities 1/2, 1/3 and 1/4, independently. Find the probability that the target is hit.",
        steps: [
          "\\(P(\\text{all miss}) = \\dfrac{1}{2} \\cdot \\dfrac{2}{3} \\cdot \\dfrac{3}{4} = \\dfrac{1}{4}\\).",
          "\\(1 - \\dfrac{1}{4}\\).",
        ],
        answer: "3/4",
      },
      selfCheckExample: {
        prompt: "Two coins are tossed. Find the probability of at least one head.",
        steps: ["\\(1 - \\dfrac{1}{4}\\)."],
        answer: "3/4",
      },
      practiceSet: [
        { prompt: "A die is thrown three times. Find the probability of at least one six.", answer: "91/216" },
        { prompt: "A and B solve a problem with probabilities 0.6 and 0.3, independently. Find the probability that exactly one solves it.", answer: "0.54" },
      ],
      pyqExampleId: "acf39cbc-03da-4e2e-baa9-fe37936ecaab",
      traps: [
        {
          title: "Adding the chances",
          body: "1/2 + 1/3 + 1/4 is more than 1. 'At least one' is 1 − P(none), not a sum.",
        },
        {
          title: "Exactly one has two cases",
          body: "A succeeds and B fails, or A fails and B succeeds. Add both.",
        },
      ],
    },
  ],
};
