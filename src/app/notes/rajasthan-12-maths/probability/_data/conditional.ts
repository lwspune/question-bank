import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_PR_CONDITIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conditional Probability",
  title: "Conditional Probability",
  oneLineDefinition:
    "The probability of A given B looks only inside B: it is the chance of A and B together divided by the chance of B.",
  whyItMatters:
    "7 questions: 1 in 2020, 3 in 2023, 1 in 2025 and 2 in 2026. Six are one-mark parts: P(A ∩ B) from P(A), P(B) and P(A ∪ B) (2020), an MCQ on P(A/B) from three given values and an MCQ on three coin tosses (2023), a fill in the blank on a sum of 5 with two dice (2023), P(E/F) from two given values (2025), and both children boys given at least one is a boy (2026). The written one is the 2026 Q17: two dice showing different numbers, find the chance the sum is 4.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmpr-givenvalues",
      name: "P(A|B) from given probabilities",
      intuition:
        "Once you know B occurred, B becomes the whole sample space. The only part of A still possible is the part that sits inside B, so you divide that shared part by the size of B.",
      definition:
        "- \\(P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}\\), only when \\(P(B) \\neq 0\\). The Rajasthan paper prints it as \\(P(A/B)\\) or \\(P\\left(\\dfrac{A}{B}\\right)\\).\n" +
        "- \\(P(B \\mid A) = \\dfrac{P(A \\cap B)}{P(A)}\\), only when \\(P(A) \\neq 0\\). The event written after the bar is the one you divide by.\n" +
        "- If the paper gives \\(P(A \\cup B)\\), get the overlap first from the addition theorem: \\(P(A \\cap B) = P(A) + P(B) - P(A \\cup B)\\).\n" +
        "- Two properties the book proves: \\(P(S \\mid F) = P(F \\mid F) = 1\\), and \\(P(E' \\mid F) = 1 - P(E \\mid F)\\).\n" +
        "- Turned round, the formula gives the overlap: \\(P(A \\cap B) = P(B)\\,P(A \\mid B)\\).",
      formula: {
        label: "Conditional probability",
        latex: "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}, \\quad P(B) \\neq 0",
      },
      authoredExample: {
        prompt: "\\(P(A) = 0.45\\), \\(P(B) = 0.6\\) and \\(P(A \\cup B) = 0.81\\). Find \\(P(A \\cap B)\\), \\(P(A \\mid B)\\) and \\(P(B \\mid A)\\).",
        steps: [
          "Addition theorem: \\(P(A \\cap B) = 0.45 + 0.6 - 0.81 = 0.24\\).",
          "\\(P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{0.24}{0.6} = 0.4\\).",
          "\\(P(B \\mid A) = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{0.24}{0.45} = \\dfrac{8}{15}\\).",
        ],
        answer: "\\(P(A \\cap B) = 0.24\\), \\(P(A \\mid B) = 0.4\\), \\(P(B \\mid A) = \\dfrac{8}{15}\\)",
      },
      selfCheckExample: {
        prompt: "\\(P(A \\cap B) = 0.12\\) and \\(P(B) = 0.48\\). Find \\(P(A \\mid B)\\).",
        steps: ["\\(\\dfrac{0.12}{0.48}\\)."],
        answer: "0.25",
      },
      practiceSet: [
        { prompt: "\\(P(A) = 0.25\\) and \\(P(A \\cap B) = 0.15\\). Find \\(P(B \\mid A)\\).", answer: "0.6" },
        { prompt: "\\(P(A) = \\dfrac{5}{13}\\), \\(P(B) = \\dfrac{8}{13}\\) and \\(P(A \\cup B) = \\dfrac{10}{13}\\). Find \\(P(A \\mid B)\\).", answer: "\\(\\dfrac{3}{8}\\)" },
        { prompt: "\\(P(B) = 0.8\\) and \\(P(A \\mid B) = 0.35\\). Find \\(P(A \\cap B)\\).", answer: "0.28" },
      ],
      pyqExampleId: "db32a975-d905-49d2-a30e-24a87f645ecf",
      traps: [
        {
          title: "Dividing by the wrong event",
          body: "\\(P(A/B)\\) has \\(P(B)\\) underneath. In the 2023 MCQ, with \\(P(B) = \\dfrac{9}{13}\\) and \\(P(A \\cap B) = \\dfrac{4}{13}\\), the answer was \\(\\dfrac{4}{9}\\); dividing by \\(P(A)\\) instead gives \\(P(B/A)\\), a different number.",
        },
        {
          title: "Using the union as the overlap",
          body: "\\(P(A \\cup B)\\) is the chance of at least one; the formula needs \\(P(A \\cap B)\\), the chance of both. When the union is given, subtract it from \\(P(A) + P(B)\\) first, as the 2020 paper asked.",
        },
        {
          title: "Not defined is not zero",
          body: "When \\(P(B) = 0\\) the formula would divide by zero, so \\(P(A \\mid B)\\) is not defined. Writing 0 loses the mark.",
        },
        {
          title: "Multiplying for the overlap",
          body: "\\(P(A \\cap B) = P(A)\\,P(B)\\) is true only for independent events. Unless the question says the events are independent, find the overlap from the data given.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmpr-shrinkcount",
      name: "Counting inside the known event",
      intuition:
        "With equally likely outcomes, the known event becomes the new sample space. List it, mark the outcomes that also belong to A, and divide the two counts.",
      definition:
        "- Equally likely outcomes: \\(P(A \\mid B) = \\dfrac{n(A \\cap B)}{n(B)}\\).\n" +
        "- Step 1: write the sample space (2 coins: 4 outcomes, 3 coins: 8, two dice: 36 ordered pairs, two children: BB, BG, GB, GG).\n" +
        "- Step 2: name B, the event you are told, and list its outcomes.\n" +
        "- Step 3: list the outcomes of B that are also in A.\n" +
        "- Step 4: divide. Dividing the counts and dividing the probabilities give the same answer, because the total cancels.\n" +
        "- On two dice the order matters: \\((2, 5)\\) and \\((5, 2)\\) are two different outcomes, and a doublet such as \\((3, 3)\\) is one.",
      formula: {
        label: "Equally likely outcomes",
        latex: "P(A \\mid B) = \\frac{n(A \\cap B)}{n(B)}",
      },
      authoredExample: {
        prompt: "Two dice are thrown. Given that the sum is 8, find the probability that both dice show even numbers.",
        steps: [
          "B: the sum is 8, \\(B = \\{(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)\\}\\), so \\(n(B) = 5\\).",
          "A: both numbers even. \\(A \\cap B = \\{(2, 6), (4, 4), (6, 2)\\}\\), so \\(n(A \\cap B) = 3\\).",
          "\\(P(A \\mid B) = \\dfrac{n(A \\cap B)}{n(B)} = \\dfrac{3}{5}\\).",
        ],
        answer: "\\(\\dfrac{3}{5}\\)",
      },
      selfCheckExample: {
        prompt: "A number is chosen at random from 1 to 12. Given that it is a multiple of 3, find the probability that it is odd.",
        steps: ["Known event \\(\\{3, 6, 9, 12\\}\\); odd ones inside it \\(\\{3, 9\\}\\)."],
        answer: "\\(\\dfrac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "A coin is tossed three times. Given that at least two heads appear, find the probability that the first toss is a tail.", answer: "\\(\\dfrac{1}{4}\\)" },
        { prompt: "A family has three children. Given that exactly one of them is a boy, find the probability that the eldest child is the boy.", answer: "\\(\\dfrac{1}{3}\\)" },
      ],
      pyqExampleId: "4ee969b9-2881-47e8-ab0c-5ce478779460",
      traps: [
        {
          title: "Counting over the whole sample space",
          body: "In the 2023 MCQ, three tosses with heads on the first two, only HHH and HHT remain, so the answer is \\(\\dfrac{1}{2}\\). The printed option \\(\\dfrac{1}{8}\\) is the chance of HHH among all 8 outcomes, which ignores what was given.",
        },
        {
          title: "At least one boy is not the elder is a boy",
          body: "For two children, \"at least one is a boy\" leaves three outcomes (BB, BG, GB), so both boys is \\(\\dfrac{1}{3}\\). \"The elder is a boy\" leaves only BB and BG, and the answer becomes \\(\\dfrac{1}{2}\\). Read which fact is given.",
        },
        {
          title: "Counting a pair once",
          body: "A sum of 5 on two dice comes from \\((1, 4), (2, 3), (3, 2), (4, 1)\\): so the chance is \\(\\dfrac{1}{9}\\). Listing only \\((1, 4)\\) and \\((2, 3)\\) halves the count.",
        },
      ],
    },
  ],
};
