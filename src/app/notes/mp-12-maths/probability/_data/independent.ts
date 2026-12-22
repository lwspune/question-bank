import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_PR_INDEPENDENT_NOTE: SubtopicNote = {
  subtopicName: "Independent Events",
  title: "Independent Events",
  oneLineDefinition:
    "Two events are independent when knowing that one has happened does not change the chance of the other, so the chance of both is the product of their chances.",
  whyItMatters:
    "5 questions. Four are one-mark parts: P(B|A) for independent events with P(A) = 0.3 and P(B) = 0.4 (2023), an MCQ on an even prime on each of two dice (2024), a defective 2025 MCQ on an odd prime on each of two dice, and the one-line value of P(E ∩ F) for independent events (2026). The fifth is the 2025 OR of the 3-mark Q19: one die, 'a multiple of 3' and 'an even number', and are they independent?",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmpr-product",
      name: "The product rule for independent events",
      intuition:
        "If E tells you nothing about F, then the chance of F given E is just the chance of F. Put that into the multiplication rule and the chance of both becomes a plain product.",
      definition:
        "- E and F are **independent** when \\(P(E \\cap F) = P(E)\\,P(F)\\).\n" +
        "- Equivalently, \\(P(F \\mid E) = P(F)\\) when \\(P(E) \\neq 0\\), and \\(P(E \\mid F) = P(E)\\) when \\(P(F) \\neq 0\\).\n" +
        "- Two separate experiments (two dice, a die and a coin) are independent: multiply the chance from each.\n" +
        "- If E and F are independent, so are E′ and F, E and F′, and E′ and F′.\n" +
        "- At least one of two independent events: \\(1 - P(E')\\,P(F')\\).\n" +
        "- Three events are mutually independent only when every pair obeys the product rule and \\(P(A \\cap B \\cap C) = P(A)\\,P(B)\\,P(C)\\).",
      formula: {
        label: "Independent events",
        latex: "P(E \\cap F) = P(E) \\cdot P(F)",
      },
      authoredExample: {
        prompt: "E and F are independent with \\(P(E) = 0.6\\) and \\(P(F) = 0.3\\). Find \\(P(E \\cap F)\\), \\(P(E \\mid F)\\) and the probability that neither happens.",
        steps: [
          "\\(P(E \\cap F) = 0.6 \\times 0.3 = 0.18\\).",
          "Independent, so \\(P(E \\mid F) = P(E) = 0.6\\).",
          "E′ and F′ are also independent: \\(P(E' \\cap F') = 0.4 \\times 0.7 = 0.28\\).",
        ],
        answer: "0.18, 0.6 and 0.28",
      },
      selfCheckExample: {
        prompt: "E and F are independent with \\(P(E) = 0.5\\) and \\(P(F) = 0.2\\). Find \\(P(E \\cup F)\\).",
        steps: ["\\(P(E \\cap F) = 0.1\\), so \\(0.5 + 0.2 - 0.1\\)."],
        answer: "0.6",
      },
      practiceSet: [
        { prompt: "Three independent events have probabilities \\(\\dfrac{1}{3}\\), \\(\\dfrac{1}{4}\\) and \\(\\dfrac{1}{5}\\). Find the probability that none of them happens.", answer: "\\(\\dfrac{2}{5}\\)" },
        { prompt: "E and F are independent with \\(P(E) = 0.3\\) and \\(P(E \\cap F) = 0.12\\). Find \\(P(F)\\).", answer: "0.4" },
      ],
      pyqExampleId: "3ff0a382-e168-49a1-964b-f42b1283b6c4",
      traps: [
        {
          title: "Multiplying when the question asks for P(B|A)",
          body: "For independent A and B with \\(P(A) = 0.3\\) and \\(P(B) = 0.4\\), \\(P(B \\mid A) = P(B) = 0.4\\). Writing \\(0.3 \\times 0.4 = 0.12\\) answers a different question, the chance of both.",
        },
        {
          title: "Adding instead of multiplying",
          body: "\"On each die\" means both dice at once, so the two chances are multiplied. Adding them is the wrong rule: a sum of chances can even pass 1, which no probability can.",
        },
        {
          title: "Independent is not mutually exclusive",
          body: "Mutually exclusive events have no outcome in common, so \\(P(E \\cap F) = 0\\). Two events with nonzero probabilities can never be both independent and mutually exclusive.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmpr-test",
      name: "Proving two events independent",
      intuition:
        "Independence is a claim about numbers, so prove it with numbers: work out the chance of both, work out the product of the two chances, and see whether they agree.",
      definition:
        "- Step 1: write the sample space and list E, F and \\(E \\cap F\\).\n" +
        "- Step 2: find \\(P(E)\\), \\(P(F)\\) and \\(P(E \\cap F)\\). If only \\(P(E \\cup F)\\) is given, use the addition theorem for \\(P(E \\cap F)\\).\n" +
        "- Step 3: compare \\(P(E \\cap F)\\) with \\(P(E)\\,P(F)\\).\n" +
        "- Step 4: conclude in a sentence. Equal: E and F are independent. Not equal: E and F are **dependent**.",
      formula: {
        label: "Test for independence",
        latex: "P(E \\cap F) \\overset{?}{=} P(E)\\,P(F)",
      },
      authoredExample: {
        prompt: "Two coins are tossed. E: the first coin shows a head. F: both coins show the same face. Are E and F independent?",
        steps: [
          "\\(S = \\{HH, HT, TH, TT\\}\\), \\(E = \\{HH, HT\\}\\), \\(F = \\{HH, TT\\}\\), \\(E \\cap F = \\{HH\\}\\).",
          "\\(P(E) = \\dfrac{1}{2}\\), \\(P(F) = \\dfrac{1}{2}\\), \\(P(E \\cap F) = \\dfrac{1}{4}\\).",
          "\\(P(E)\\,P(F) = \\dfrac{1}{2} \\times \\dfrac{1}{2} = \\dfrac{1}{4} = P(E \\cap F)\\).",
        ],
        answer: "Yes, E and F are independent.",
      },
      selfCheckExample: {
        prompt: "\\(P(E) = 0.5\\), \\(P(F) = 0.4\\) and \\(P(E \\cap F) = 0.2\\). Are E and F independent?",
        steps: ["\\(0.5 \\times 0.4 = 0.2\\), equal to \\(P(E \\cap F)\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "\\(P(A) = 0.6\\), \\(P(B) = 0.5\\) and \\(P(A \\cup B) = 0.8\\). Are A and B independent?", answer: "Yes: \\(P(A \\cap B) = 0.3 = 0.6 \\times 0.5\\)" },
        { prompt: "A card is drawn from a pack of 52. E: the card is a spade. F: the card is an ace. Are E and F independent?", answer: "Yes: \\(\\dfrac{1}{52} = \\dfrac{1}{4} \\times \\dfrac{1}{13}\\)" },
      ],
      pyqExampleId: "29d8469a-5aff-46cf-bcd1-501d00b4e652",
      traps: [
        {
          title: "No comparison, no marks",
          body: "A 3-mark answer must show both numbers, \\(P(E \\cap F)\\) and \\(P(E)\\,P(F)\\), side by side, and end with the sentence that names the result. A bare \"yes\" earns little.",
        },
        {
          title: "Guessing from the words",
          body: "Two events on one die can still be independent, and two events that sound unrelated can be dependent. Only the numbers decide.",
        },
      ],
    },
  ],
};
