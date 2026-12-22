import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_PR_INDEPENDENT_NOTE: SubtopicNote = {
  subtopicName: "Independent Events",
  title: "Independent Events",
  oneLineDefinition:
    "Two events are independent when one happening does not change the chance of the other, and then the chance of both is the product of their chances.",
  whyItMatters:
    "8 questions: 2 in 2023, 3 in 2025 and 3 in 2026, the busiest page of the chapter. Six are one-mark parts: the even prime on each of two dice MCQ (printed in 2023 and again in 2026), P(A ∩ B) for independent events (2025), the chance a problem is solved by one of two students (2025), P(A ∪ B) for independent events (2026), and a very short answer checking two throws of a die for independence (2023). Two are the written Q17: the 2025 main question proving the at least one rule, and the 2026 OR testing two events on one die.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmpr-bothchance",
      name: "The chance of both, and of either",
      intuition:
        "If A tells you nothing about B, the chance of B stays the same after A. The multiplication rule then becomes a plain product, and the addition theorem uses that product for the overlap.",
      definition:
        "- A and B are **independent** when \\(P(A \\cap B) = P(A)\\,P(B)\\).\n" +
        "- In words of conditional probability: \\(P(B \\mid A) = P(B)\\) when \\(P(A) \\neq 0\\).\n" +
        "- Either or both: \\(P(A \\cup B) = P(A) + P(B) - P(A)\\,P(B)\\).\n" +
        "- Two separate experiments (two dice, two throws, a die and a coin) give independent events: multiply the chances.\n" +
        "- If A and B are independent, so are \\(A'\\) and \\(B\\), \\(A\\) and \\(B'\\), and \\(A'\\) and \\(B'\\).\n" +
        "- Three events are mutually independent only when each pair obeys the product rule and also \\(P(A \\cap B \\cap C) = P(A)\\,P(B)\\,P(C)\\).",
      formula: {
        label: "Independent events",
        latex: "P(A \\cap B) = P(A)\\,P(B)",
      },
      authoredExample: {
        prompt: "A and B are independent with \\(P(A) = 0.9\\) and \\(P(B) = 0.2\\). Find \\(P(A \\cap B)\\), \\(P(A \\cup B)\\) and \\(P(A' \\cap B')\\).",
        steps: [
          "\\(P(A \\cap B) = 0.9 \\times 0.2 = 0.18\\).",
          "\\(P(A \\cup B) = 0.9 + 0.2 - 0.18 = 0.92\\).",
          "\\(A'\\) and \\(B'\\) are independent too: \\(P(A' \\cap B') = 0.1 \\times 0.8 = 0.08\\), which is \\(1 - 0.92\\), as it must be.",
        ],
        answer: "0.18, 0.92 and 0.08",
      },
      selfCheckExample: {
        prompt: "A and B are independent with \\(P(A) = \\dfrac{2}{5}\\) and \\(P(B) = \\dfrac{1}{4}\\). Find \\(P(A \\cap B)\\).",
        steps: ["\\(\\dfrac{2}{5} \\times \\dfrac{1}{4}\\)."],
        answer: "\\(\\dfrac{1}{10}\\)",
      },
      practiceSet: [
        { prompt: "A die is thrown and a coin is tossed. Find the probability of a number greater than 4 on the die and a tail on the coin.", answer: "\\(\\dfrac{1}{6}\\)" },
        { prompt: "A and B are independent with \\(P(A) = 0.25\\) and \\(P(A \\cap B) = 0.05\\). Find \\(P(B)\\).", answer: "0.2" },
        { prompt: "A and B are independent with \\(P(A) = P(B) = 0.5\\). Find \\(P(A \\cup B)\\).", answer: "0.75" },
      ],
      pyqExampleId: "57eeca37-ae2a-4208-861f-fe5403df53e6",
      traps: [
        {
          title: "The sum is not the product",
          body: "In 2025, with \\(P(A) = \\dfrac{4}{7}\\) and \\(P(B) = \\dfrac{3}{7}\\), the chance of both was \\(\\dfrac{12}{49}\\). The printed option 1 is the sum of the two chances, the wrong rule.",
        },
        {
          title: "Only one even prime",
          body: "\"An even prime on each die\" means a 2 on both dice: \\(\\dfrac{1}{6} \\times \\dfrac{1}{6} = \\dfrac{1}{36}\\). Counting 2, 3 and 5 answers \"a prime\", not \"an even prime\".",
        },
        {
          title: "Independent is not mutually exclusive",
          body: "Mutually exclusive events cannot happen together, so their overlap is 0. Independent events with nonzero chances always have an overlap, the product of their chances.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmpr-checkind",
      name: "Checking whether two events are independent",
      intuition:
        "You cannot tell independence from the words. Work out the chance of both, work out the product of the two chances, and compare the two numbers.",
      definition:
        "- Step 1: write the sample space and list A, B and \\(A \\cap B\\).\n" +
        "- Step 2: find \\(P(A)\\), \\(P(B)\\) and \\(P(A \\cap B)\\). If only \\(P(A \\cup B)\\) is given, use the addition theorem for the overlap.\n" +
        "- Step 3: work out \\(P(A)\\,P(B)\\) and put it beside \\(P(A \\cap B)\\).\n" +
        "- Step 4: end with a sentence. Equal: A and B are independent. Not equal: A and B are **dependent**.",
      formula: {
        label: "Test",
        latex: "P(A \\cap B) \\overset{?}{=} P(A)\\,P(B)",
      },
      authoredExample: {
        prompt: "A card is drawn from a well shuffled pack of 52. E: the card is a heart. F: the card is a face card (jack, queen or king). Are E and F independent?",
        steps: [
          "\\(P(E) = \\dfrac{13}{52} = \\dfrac{1}{4}\\).",
          "There are 12 face cards, so \\(P(F) = \\dfrac{12}{52} = \\dfrac{3}{13}\\).",
          "\\(E \\cap F\\) is the jack, queen and king of hearts, so \\(P(E \\cap F) = \\dfrac{3}{52}\\).",
          "\\(P(E)\\,P(F) = \\dfrac{1}{4} \\times \\dfrac{3}{13} = \\dfrac{3}{52} = P(E \\cap F)\\).",
        ],
        answer: "Yes, E and F are independent.",
      },
      selfCheckExample: {
        prompt: "\\(P(A) = 0.4\\), \\(P(B) = 0.5\\) and \\(P(A \\cap B) = 0.25\\). Are A and B independent?",
        steps: ["\\(0.4 \\times 0.5 = 0.2\\), not 0.25."],
        answer: "No, they are dependent.",
      },
      practiceSet: [
        { prompt: "Three coins are tossed. A: the first coin shows a head. B: exactly two heads appear. Are A and B independent?", answer: "No: \\(P(A \\cap B) = \\dfrac{1}{4}\\) but \\(P(A)\\,P(B) = \\dfrac{3}{16}\\)" },
        { prompt: "\\(P(A) = 0.3\\), \\(P(B) = 0.5\\) and \\(P(A \\cup B) = 0.65\\). Are A and B independent?", answer: "Yes: \\(P(A \\cap B) = 0.15 = 0.3 \\times 0.5\\)" },
      ],
      pyqExampleId: "96711313-416c-49f1-bbc5-ead45f755313",
      traps: [
        {
          title: "A bare yes or no",
          body: "The written answer must show \\(P(A \\cap B)\\) and \\(P(A)\\,P(B)\\) side by side and end with the sentence naming the result. \"Yes, independent\" alone gets little of the marks.",
        },
        {
          title: "One draw does not mean dependent",
          body: "Two events on a single throw or a single draw can still be independent, as a heart and a face card from one pack are. Only the comparison of the numbers decides.",
        },
        {
          title: "Two throws need 36 outcomes",
          body: "For odd on the first throw and odd on the second, both odd is 9 outcomes of 36, so \\(\\dfrac{1}{4}\\), equal to \\(\\dfrac{1}{2} \\times \\dfrac{1}{2}\\). Using a sample space of 6 for two throws gives nonsense.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmpr-atleastone",
      name: "At least one of two independent events",
      intuition:
        "At least one happens unless both fail. If the events are independent, so are their failures, so the chance that both fail is a product, and one minus it is the answer.",
      definition:
        "- **Rule:** for independent A and B, \\(P(\\text{at least one}) = 1 - P(A')\\,P(B')\\).\n" +
        "- **Proof, one step a line:**\n" +
        "- \\(P(\\text{at least one of A and B}) = P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\).\n" +
        "- A and B are independent, so \\(P(A \\cap B) = P(A)\\,P(B)\\), and the sum is \\(P(A) + P(B) - P(A)\\,P(B)\\).\n" +
        "- Take out \\(P(B)\\): \\(P(A) + P(B)\\,[1 - P(A)] = P(A) + P(B)\\,P(A')\\).\n" +
        "- Write \\(P(A) = 1 - P(A')\\): \\(1 - P(A') + P(B)\\,P(A') = 1 - P(A')\\,[1 - P(B)]\\).\n" +
        "- Hence \\(P(\\text{at least one}) = 1 - P(A')\\,P(B')\\).\n" +
        "- \"The problem is solved\" or \"the target is hit\" by one of two people is this rule.",
      formula: {
        label: "At least one of two independent events",
        latex: "P(A \\cup B) = 1 - P(A')\\,P(B')",
      },
      authoredExample: {
        prompt: "A hits a target with probability \\(\\dfrac{3}{5}\\) and B with probability \\(\\dfrac{1}{4}\\), independently. Both fire once. Find the probability that the target is hit.",
        steps: [
          "\\(P(A') = 1 - \\dfrac{3}{5} = \\dfrac{2}{5}\\) and \\(P(B') = 1 - \\dfrac{1}{4} = \\dfrac{3}{4}\\).",
          "Both miss: \\(\\dfrac{2}{5} \\times \\dfrac{3}{4} = \\dfrac{6}{20} = \\dfrac{3}{10}\\).",
          "Target hit: \\(1 - \\dfrac{3}{10}\\).",
        ],
        answer: "\\(\\dfrac{7}{10}\\)",
      },
      selfCheckExample: {
        prompt: "A and B are independent with \\(P(A) = 0.2\\) and \\(P(B) = 0.5\\). Find the probability that at least one of them happens.",
        steps: ["\\(1 - 0.8 \\times 0.5\\)."],
        answer: "0.6",
      },
      practiceSet: [
        { prompt: "Three people hit a target independently with probabilities \\(\\dfrac{1}{2}\\), \\(\\dfrac{1}{3}\\) and \\(\\dfrac{1}{4}\\). Each fires once. Find the probability that the target is hit.", answer: "\\(\\dfrac{3}{4}\\)" },
        { prompt: "A and B are independent with \\(P(A) = 0.5\\) and \\(P(B) = 0.4\\). Find the probability that exactly one of them happens.", answer: "0.5" },
      ],
      pyqExampleId: "7f9a8dbc-de14-4578-8d79-73515115f45d",
      traps: [
        {
          title: "Multiplying the successes",
          body: "For two students who solve a problem with chances \\(\\dfrac{1}{2}\\) and \\(\\dfrac{1}{3}\\), the product \\(\\dfrac{1}{6}\\) is the chance both solve it. The problem is solved if either does: \\(1 - \\dfrac{1}{2} \\times \\dfrac{2}{3} = \\dfrac{2}{3}\\).",
        },
        {
          title: "Adding the successes",
          body: "\\(\\dfrac{1}{2} + \\dfrac{1}{3} = \\dfrac{5}{6}\\) counts the case where both solve it twice. With bigger chances such a sum can even pass 1.",
        },
        {
          title: "A step without its reason",
          body: "In the proof, write \"A and B are independent\" at the line where \\(P(A \\cap B)\\) becomes \\(P(A)\\,P(B)\\). Without the reason that step looks like a guess and loses marks.",
        },
      ],
    },
  ],
};
