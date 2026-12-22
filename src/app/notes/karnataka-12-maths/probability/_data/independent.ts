import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_PR_INDEPENDENT_NOTE: SubtopicNote = {
  subtopicName: "Independent Events",
  title: "Independent Events",
  oneLineDefinition:
    "Two events are independent when knowing that one has happened does not change the chance of the other, so the chance of both is the product of their chances.",
  whyItMatters:
    "5 questions. Four were Part A MCQs: an assertion and reason on P(E|F) = P(E) (2025), an even prime on each of two dice and P(A ∩ B) for decimal chances (both 2026 Exam 1), and P(A ∩ B) for fractional chances (2026 Exam 2). The fifth was the 2-mark Q31 of 2024: P(A and not B) and P(neither A nor B) for two independent events.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kampr-product",
      name: "The product rule for independent events",
      intuition:
        "If E tells you nothing about F, the chance of F given E is just the chance of F. Put that into the multiplication theorem and the chance of both becomes a plain product.",
      definition:
        "- E and F are **independent** when \\(P(E \\cap F) = P(E)\\,P(F)\\).\n" +
        "- The same fact in conditional form: \\(P(F \\mid E) = P(F)\\) when \\(P(E) \\neq 0\\), and \\(P(E \\mid F) = P(E)\\) when \\(P(F) \\neq 0\\).\n" +
        "- Results of separate experiments (two dice, a die and a card, two tosses) are independent, so their chances multiply.\n" +
        "- Then \\(P(E \\cup F) = P(E) + P(F) - P(E)\\,P(F)\\).\n" +
        "- Independent is not the same as mutually exclusive: two events with nonzero chances cannot be both.",
      formula: {
        label: "Independent events",
        latex: "P(E \\cap F) = P(E) \\cdot P(F)",
      },
      authoredExample: {
        prompt: "E and F are independent with \\(P(E) = 0.7\\) and \\(P(F) = 0.2\\). Find \\(P(E \\cap F)\\), \\(P(E \\mid F)\\) and \\(P(E \\cup F)\\).",
        steps: [
          "\\(P(E \\cap F) = P(E)\\,P(F) = 0.7 \\times 0.2 = 0.14\\).",
          "Independent, so \\(P(E \\mid F) = P(E) = 0.7\\).",
          "\\(P(E \\cup F) = 0.7 + 0.2 - 0.14 = 0.76\\).",
        ],
        answer: "0.14, 0.7 and 0.76",
      },
      selfCheckExample: {
        prompt: "A card is drawn from a pack of 52 and a die is thrown. Find the probability that the card is a heart and the die shows a perfect square.",
        steps: ["\\(P(\\text{heart}) = \\dfrac{13}{52}\\); perfect squares on a die are 1 and 4, so \\(\\dfrac{2}{6}\\). Multiply."],
        answer: "\\(\\dfrac{1}{12}\\)",
      },
      practiceSet: [
        { prompt: "E and F are independent with \\(P(E) = 0.25\\) and \\(P(F) = 0.8\\). Find \\(P(E \\cap F)\\).", answer: "0.2" },
        { prompt: "E and F are independent, \\(P(E) = 0.9\\) and \\(P(E \\cap F) = 0.18\\). Find \\(P(F)\\).", answer: "0.2" },
      ],
      pyqExampleId: "7718ab69-fd5a-4bb6-8a2a-d7ca119ad5dc",
      traps: [
        {
          title: "Adding instead of multiplying",
          body: "\"On each die\" or \"both\" means the two events happen together, so their chances multiply. Adding them is the rule for a union of disjoint events, and a sum of chances can even pass 1.",
        },
        {
          title: "Decimal places in a product",
          body: "Tenths times tenths gives hundredths: a product of two chances below 1 is smaller than each of them. An option above 1, or one larger than either chance, cannot be \\(P(A \\cap B)\\).",
        },
        {
          title: "Independent is not mutually exclusive",
          body: "Mutually exclusive events cannot happen together, so \\(P(E \\cap F) = 0\\). For events with nonzero chances that can never equal the product \\(P(E)\\,P(F)\\), so they are dependent.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kampr-complements",
      name: "Complements of independent events",
      intuition:
        "If E says nothing about F, it says nothing about 'not F' either. So every pairing of an event or its complement with the other event or its complement is independent, and each chance of both is again a product.",
      definition:
        "- If E and F are independent, so are E and F′, E′ and F, and E′ and F′.\n" +
        "- \\(P(E \\cap F') = P(E)\\,[1 - P(F)]\\): E happens and F does not.\n" +
        "- \\(P(E' \\cap F') = [1 - P(E)]\\,[1 - P(F)]\\): neither happens.\n" +
        "- At least one happens: \\(1 - P(E')\\,P(F')\\).\n" +
        "- Exactly one happens: \\(P(E)\\,P(F') + P(E')\\,P(F)\\).\n" +
        "- In a 2-mark answer state that the complements are also independent before you multiply.",
      formula: {
        label: "Neither of two independent events",
        latex: "P(E' \\cap F') = P(E')\\,P(F') = [1 - P(E)][1 - P(F)]",
      },
      authoredExample: {
        prompt: "A and B are independent with \\(P(A) = 0.25\\) and \\(P(B) = 0.8\\). Find the probability that (a) A happens and B does not, (b) neither happens, (c) at least one happens.",
        steps: [
          "\\(P(A') = 0.75\\) and \\(P(B') = 0.2\\); A, B′ and A′, B′ are independent pairs.",
          "(a) \\(P(A \\cap B') = 0.25 \\times 0.2 = 0.05\\).",
          "(b) \\(P(A' \\cap B') = 0.75 \\times 0.2 = 0.15\\).",
          "(c) \\(1 - P(A' \\cap B') = 1 - 0.15 = 0.85\\).",
        ],
        answer: "(a) 0.05, (b) 0.15, (c) 0.85",
      },
      selfCheckExample: {
        prompt: "A and B are independent with \\(P(A) = 0.5\\) and \\(P(B) = 0.9\\). Find the probability that exactly one of them happens.",
        steps: ["\\(0.5 \\times 0.1 + 0.5 \\times 0.9 = 0.05 + 0.45\\)."],
        answer: "0.5",
      },
      practiceSet: [
        { prompt: "Two archers hit a target with probabilities 0.8 and 0.75, independently. Find the probability that the target is hit.", answer: "\\(1 - 0.2 \\times 0.25 = 0.95\\)" },
        { prompt: "A and B are independent with \\(P(A) = \\dfrac{1}{3}\\) and \\(P(B) = \\dfrac{1}{5}\\). Find \\(P(A' \\cap B)\\).", answer: "\\(\\dfrac{2}{3} \\times \\dfrac{1}{5} = \\dfrac{2}{15}\\)" },
      ],
      pyqExampleId: "7c41ceb8-7195-4e9e-bad8-fb11afc18739",
      traps: [
        {
          title: "Neither is not 1 minus both chances",
          body: "\\(1 - P(A) - P(B)\\) subtracts the overlap twice. For independent events the chance of neither is \\([1 - P(A)][1 - P(B)]\\).",
        },
        {
          title: "A and not B is not a difference",
          body: "\\(P(A) - P(B)\\) is not \\(P(A \\cap B')\\). The right value is \\(P(A) - P(A \\cap B)\\), which for independent events equals \\(P(A)\\,P(B')\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kampr-check",
      name: "Testing for independence; the assertion and reason item",
      intuition:
        "Independence is a claim about numbers, so test it with numbers: compare the chance of both with the product of the two chances, or compare a conditional chance with the plain one.",
      definition:
        "- Test 1: is \\(P(E \\cap F) = P(E)\\,P(F)\\)?\n" +
        "- Test 2: is \\(P(E \\mid F) = P(E)\\)? Or is \\(P(F \\mid E) = P(F)\\)? Any one test that holds is enough; all three agree.\n" +
        "- If the test fails, E and F are **dependent**. Finish a written answer with that sentence.\n" +
        "- The 2025 assertion and reason MCQ printed four options: [A] true but [R] false; both [A] and [R] false; both [A] and [R] true; [A] false but [R] true. Decide each statement on its own, then pick the option that matches both verdicts.",
      formula: {
        label: "Test for independence",
        latex: "P(E \\cap F) \\overset{?}{=} P(E)\\,P(F)",
      },
      authoredExample: {
        prompt: "A card is drawn from a pack of 52. E: the card is a heart. F: the card is a face card (jack, queen or king). Are E and F independent?",
        steps: [
          "\\(P(E) = \\dfrac{13}{52} = \\dfrac{1}{4}\\); \\(P(F) = \\dfrac{12}{52} = \\dfrac{3}{13}\\).",
          "\\(E \\cap F\\): the jack, queen and king of hearts, so \\(P(E \\cap F) = \\dfrac{3}{52}\\).",
          "\\(P(E)\\,P(F) = \\dfrac{1}{4} \\times \\dfrac{3}{13} = \\dfrac{3}{52} = P(E \\cap F)\\).",
        ],
        answer: "Yes, E and F are independent.",
      },
      selfCheckExample: {
        prompt: "\\(P(E) = 0.6\\), \\(P(F) = 0.35\\) and \\(P(E \\cap F) = 0.25\\). Are E and F independent?",
        steps: ["\\(0.6 \\times 0.35 = 0.21\\), which is not 0.25."],
        answer: "No, they are dependent.",
      },
      practiceSet: [
        { prompt: "A die is thrown. E: the number is at most 4. F: the number is a multiple of 3. Are E and F independent?", answer: "No: \\(P(E \\cap F) = \\dfrac{1}{6}\\) but \\(P(E)\\,P(F) = \\dfrac{2}{3} \\times \\dfrac{1}{3} = \\dfrac{2}{9}\\)" },
        { prompt: "\\(P(A) = 0.4\\), \\(P(B) = 0.7\\) and \\(P(B \\mid A) = 0.7\\). Are A and B independent?", answer: "Yes, because \\(P(B \\mid A) = P(B)\\)" },
      ],
      pyqExampleId: "a8186e62-79f4-42cd-b928-e3925a6193e6",
      traps: [
        {
          title: "Judging the reason by the assertion",
          body: "A reason can be a true statement whether or not the assertion is true. Check [A] with its numbers and [R] as a general rule, separately, before reading the options.",
        },
        {
          title: "Guessing from the words",
          body: "Two events on one die or one card can be independent, and two events that sound unrelated can be dependent. Only the numbers decide, and a written answer must show both sides of the comparison.",
        },
      ],
    },
  ],
};
