import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_PR_CONDITIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conditional Probability",
  title: "Conditional Probability",
  oneLineDefinition:
    "Once you know that B has happened, the chance of A is the part of B that A shares, measured against the whole of B.",
  whyItMatters:
    "7 questions: 2 in 2024, 1 in 2025 and 4 in 2026, two in each 2026 exam. The Part A fill in the blank (Q20) came from this page in all four papers: P(S/F) in 2024 and 2026 Exam 1, P(A′|B) from two given values in 2025, and P(A|B) when P(A) = 0 in 2026 Exam 2. A 2026 Exam 2 MCQ asked P(A|B) from three given values. Two were 2-mark Part B answers: two coins with 'a tail on one coin' given 'a head on one coin' (2024 Q30), and two children both boys given at least one boy (2026 Exam 1 Q29).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kampr-ratio",
      name: "P(A|B) from given probabilities",
      intuition:
        "Being told that B happened shrinks the world to B. Inside that smaller world, A can only happen through the overlap of A and B, so the new chance of A is the overlap as a share of B.",
      definition:
        "- \\(P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}\\), and it needs \\(P(B) \\neq 0\\). The Karnataka paper also prints it as \\(P(A/B)\\).\n" +
        "- \\(P(B \\mid A) = \\dfrac{P(A \\cap B)}{P(A)}\\), which needs \\(P(A) \\neq 0\\). The event written after the bar is the one you divide by.\n" +
        "- \\(P(A \\mid B)\\) always lies between 0 and 1, because \\(A \\cap B\\) is a part of B.\n" +
        "- If \\(P(A) = 0\\), then \\(P(A \\cap B) = 0\\) as well (the overlap is a part of A), so \\(P(A \\mid B) = 0\\) for any B with \\(P(B) \\neq 0\\).\n" +
        "- In a 2-mark answer write the formula first, then the substitution, then the fraction in its lowest terms.",
      formula: {
        label: "Conditional probability",
        latex: "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\quad P(B) \\neq 0",
      },
      authoredExample: {
        prompt: "\\(P(A) = \\dfrac{3}{5}\\), \\(P(B) = \\dfrac{2}{5}\\) and \\(P(A \\cap B) = \\dfrac{1}{4}\\). Find \\(P(A \\mid B)\\) and \\(P(B \\mid A)\\).",
        steps: [
          "\\(P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{1/4}{2/5} = \\dfrac{1}{4} \\times \\dfrac{5}{2} = \\dfrac{5}{8}\\).",
          "\\(P(B \\mid A) = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{1/4}{3/5} = \\dfrac{1}{4} \\times \\dfrac{5}{3} = \\dfrac{5}{12}\\).",
          "The overlap is the same in both; only the denominator changes with the given event.",
        ],
        answer: "\\(P(A \\mid B) = \\dfrac{5}{8}\\), \\(P(B \\mid A) = \\dfrac{5}{12}\\)",
      },
      selfCheckExample: {
        prompt: "\\(P(A \\cap B) = 0.14\\) and \\(P(B) = 0.35\\). Find \\(P(A \\mid B)\\).",
        steps: ["\\(\\dfrac{0.14}{0.35} = \\dfrac{14}{35}\\)."],
        answer: "0.4",
      },
      practiceSet: [
        { prompt: "\\(P(A) = 0.5\\) and \\(P(A \\cap B) = 0.15\\). Find \\(P(B \\mid A)\\).", answer: "0.3" },
        { prompt: "\\(P(A \\mid B) = 0.25\\) and \\(P(B) = 0.8\\). Find \\(P(A \\cap B)\\).", answer: "0.2" },
      ],
      pyqExampleId: "6f2d1121-0fa2-4d52-8bb2-c4c2f64cd918",
      traps: [
        {
          title: "Dividing by the wrong event",
          body: "\\(P(A \\mid B)\\) divides by \\(P(B)\\). Dividing by \\(P(A)\\) gives \\(P(B \\mid A)\\), and the MCQ usually prints that value, and \\(P(A \\cap B)\\) itself, as the wrong options. Look at the event after the bar before you divide.",
        },
        {
          title: "Zero on top is not 'not defined'",
          body: "\\(P(A \\mid B)\\) is not defined only when the given event has \\(P(B) = 0\\). When it is \\(P(A)\\) that is 0, the answer is simply 0, the word the 2026 Exam 2 blank wanted.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kampr-count",
      name: "Counting inside the given event",
      intuition:
        "When every outcome is equally likely, the given event is a new, smaller sample space. List it, count how many of its outcomes also belong to A, and divide.",
      definition:
        "- With equally likely outcomes, \\(P(A \\mid B) = \\dfrac{n(A \\cap B)}{n(B)}\\).\n" +
        "- Step 1: write the full sample space S.\n" +
        "- Step 2: name both events in words and list them as sets.\n" +
        "- Step 3: list \\(A \\cap B\\), then divide its count by the count of B, the event you are told has happened.\n" +
        "- For two coins or two children, HT and TH (or BG and GB) are two different outcomes. Keep both.\n" +
        "- Dividing counts and dividing probabilities give the same answer, because \\(n(S)\\) cancels.",
      formula: {
        label: "Equally likely outcomes",
        latex: "P(A \\mid B) = \\frac{n(A \\cap B)}{n(B)}",
      },
      authoredExample: {
        prompt: "A die is thrown twice. Given that the sum of the two numbers is 8, find the probability that both numbers are even.",
        steps: [
          "B: the sum is 8. \\(B = \\{(2,6), (3,5), (4,4), (5,3), (6,2)\\}\\), so \\(n(B) = 5\\).",
          "A: both numbers are even. \\(A \\cap B = \\{(2,6), (4,4), (6,2)\\}\\), so \\(n(A \\cap B) = 3\\).",
          "\\(P(A \\mid B) = \\dfrac{n(A \\cap B)}{n(B)} = \\dfrac{3}{5}\\).",
        ],
        answer: "\\(\\dfrac{3}{5}\\)",
      },
      selfCheckExample: {
        prompt: "A number is chosen at random from 1 to 15. Given that it is a multiple of 3, find the probability that it is even.",
        steps: ["Given event \\(\\{3, 6, 9, 12, 15\\}\\); even numbers inside it \\(\\{6, 12\\}\\)."],
        answer: "\\(\\dfrac{2}{5}\\)",
      },
      practiceSet: [
        { prompt: "A card is drawn from a pack of 52. Given that it is red, find the probability that it is a king.", answer: "\\(\\dfrac{2}{26} = \\dfrac{1}{13}\\)" },
        { prompt: "A die is thrown. Given that the number is odd, find the probability that it is greater than 2.", answer: "\\(\\dfrac{2}{3}\\)" },
      ],
      pyqExampleId: "3abebae4-9197-41e1-b1be-6a8c2239aae2",
      traps: [
        {
          title: "Dividing by the whole sample space",
          body: "Once B is given, the outcomes outside B are gone. Divide by \\(n(B)\\), never by \\(n(S)\\): dividing by \\(n(S)\\) gives \\(P(A \\cap B)\\), not \\(P(A \\mid B)\\).",
        },
        {
          title: "Merging two outcomes into one",
          body: "\"One boy and one girl\" is two outcomes, BG and GB, each as likely as BB. Writing the sample space as three outcomes (two boys, two girls, one of each) makes them unequal in chance and the count goes wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kampr-props",
      name: "Properties of conditional probability",
      intuition:
        "Given F, conditional probabilities behave like ordinary probabilities on the smaller space F: the whole space has chance 1, an event and its complement add to 1, and unions follow the addition rule.",
      definition:
        "- Property 1: \\(P(S \\mid F) = P(F \\mid F) = 1\\), since \\(S \\cap F = F\\) and \\(F \\cap F = F\\).\n" +
        "- Property 2: \\(P((A \\cup B) \\mid F) = P(A \\mid F) + P(B \\mid F) - P((A \\cap B) \\mid F)\\); for disjoint A and B the last term is 0.\n" +
        "- Property 3: \\(P(E' \\mid F) = 1 - P(E \\mid F)\\).\n" +
        "- For a blank, write the bare number the property gives, chosen from the bracket printed with the question.",
      formula: {
        label: "Complement rule given F",
        latex: "P(E' \\mid F) = 1 - P(E \\mid F)",
      },
      authoredExample: {
        prompt: "\\(P(F) = 0.4\\) and \\(P(E \\cap F) = 0.1\\). Find \\(P(E \\mid F)\\) and \\(P(E' \\mid F)\\).",
        steps: [
          "\\(P(E \\mid F) = \\dfrac{P(E \\cap F)}{P(F)} = \\dfrac{0.1}{0.4} = 0.25\\).",
          "By Property 3, \\(P(E' \\mid F) = 1 - 0.25 = 0.75\\).",
        ],
        answer: "0.25 and 0.75",
      },
      selfCheckExample: {
        prompt: "\\(P(E \\mid F) = \\dfrac{2}{7}\\). Find \\(P(E' \\mid F)\\).",
        steps: ["\\(1 - \\dfrac{2}{7}\\)."],
        answer: "\\(\\dfrac{5}{7}\\)",
      },
      practiceSet: [
        { prompt: "A and B are disjoint, \\(P(A \\mid F) = 0.15\\) and \\(P(B \\mid F) = 0.45\\). Find \\(P((A \\cup B) \\mid F)\\).", answer: "0.6" },
        { prompt: "\\(P(A \\mid F) = 0.5\\), \\(P(B \\mid F) = 0.35\\) and \\(P((A \\cap B) \\mid F) = 0.2\\). Find \\(P((A \\cup B) \\mid F)\\).", answer: "0.65" },
      ],
      pyqExampleId: "2fc1b7d1-3947-4792-84e4-6a57df1ac1fa",
      traps: [
        {
          title: "Writing P(F) for P(S|F)",
          body: "\\(P(S \\mid F) = \\dfrac{P(S \\cap F)}{P(F)} = \\dfrac{P(F)}{P(F)} = 1\\). The blank in 2024 and 2026 Exam 1 wanted 1; writing \\(P(F)\\) or 0 loses the mark.",
        },
        {
          title: "Complementing the wrong event",
          body: "Only the event before the bar may be complemented: \\(P(E' \\mid F) = 1 - P(E \\mid F)\\). \\(P(E \\mid F')\\) is a different number and has no such rule.",
        },
      ],
    },
  ],
};
