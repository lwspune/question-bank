import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_PR_CONDITIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conditional Probability",
  title: "Conditional Probability",
  oneLineDefinition:
    "P(A|B) = P(A ∩ B)/P(B) is the probability of A once B is known to have happened; B becomes the new sample space.",
  whyItMatters:
    "33 questions: 6 in 2023, 11 in 2024, 7 in 2025 and 9 in 2026, the largest page in this chapter. 14 put numbers into the formula: 2P(A) = P(B) = 5/13 with P(A|B) = 2/5 came in 2023, 2024 and 2025, and P(A) = 7/13, P(B) = 9/13, P(A ∩ B) = 4/13 three times in 2026. A die thrown twice with sum 6, asking for a 4 at least once, came five times, at least once every year, and two children with at least one boy three times. 8 more are basic probability: 53 Sundays or Tuesdays in a leap year, two dice, two coins and complements.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmpr-basic",
      name: "Classical probability and complements",
      intuition:
        "When outcomes are equally likely, probability is a count: favourable over total. Often it is easier to count what you do not want and subtract from 1.",
      definition:
        "- For equally likely outcomes: \\(P(E) = \\dfrac{\\text{favourable outcomes}}{\\text{total outcomes}}\\).\n" +
        "- Axioms: \\(P(E) \\ge 0\\) for every event, \\(P(S) = 1\\) for the sample space, and \\(P(A \\cup B) = P(A) + P(B)\\) when A and B cannot happen together.\n" +
        "- \\(P(E') = 1 - P(E)\\).\n" +
        "- \\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\), and \\(P(A' \\cap B') = 1 - P(A \\cup B)\\).\n" +
        "- Two dice give 36 equally likely ordered pairs; two coins give 4.\n" +
        "- A year has 52 full weeks plus 1 extra day (365 days) or 2 consecutive extra days (366 days). Count the possible extra days.",
      formula: {
        label: "Neither A nor B",
        latex: "P(A' \\cap B') = 1 - P(A \\cup B)",
      },
      authoredExample: {
        prompt: "Find the probability that a non-leap year has 53 Fridays.",
        steps: [
          "365 days = 52 weeks + 1 day.",
          "The extra day is one of 7 days, and one of them is Friday.",
        ],
        answer: "1/7",
      },
      selfCheckExample: {
        prompt: "Two dice are thrown. Find the probability that the sum is 5.",
        steps: ["(1, 4), (2, 3), (3, 2), (4, 1): 4 of 36."],
        answer: "1/9",
      },
      practiceSet: [
        { prompt: "P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. Find P(neither A nor B).", answer: "0.3" },
        { prompt: "Three coins are tossed. Find the probability of at least one head.", answer: "7/8" },
      ],
      pyqExampleId: "97c051dd-fc6a-43ee-abe6-5017201bf497",
      traps: [
        {
          title: "Leap-year pairs",
          body: "The 2 extra days of a leap year are consecutive: (Sun, Mon), (Mon, Tue), and so on. There are 7 such pairs, not 49.",
        },
        {
          title: "Neither is not 1 − P(A) − P(B)",
          body: "That subtracts the overlap twice. Use \\(1 - P(A \\cup B)\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmpr-formula",
      name: "Using P(A|B) = P(A ∩ B)/P(B)",
      intuition:
        "Knowing B happened shrinks the world to B. The chance of A inside that smaller world is the part of B that is also A, as a share of B.",
      definition:
        "- \\(P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}\\), with \\(P(B) \\ne 0\\).\n" +
        "- \\(P(B \\mid A) = \\dfrac{P(A \\cap B)}{P(A)}\\): the denominator is the event that is given.\n" +
        "- Rearranged: \\(P(A \\cap B) = P(B)\\,P(A \\mid B)\\).\n" +
        "- Then \\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\).\n" +
        "- The formula needs \\(P(A \\cap B)\\) or something that gives it; P(A) and P(B) alone are not enough.",
      formula: {
        label: "Conditional probability",
        latex: "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}",
      },
      authoredExample: {
        prompt: "P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.1. Find P(A|B) and P(B|A).",
        steps: [
          "\\(P(A \\mid B) = \\dfrac{0.1}{0.4}\\).",
          "\\(P(B \\mid A) = \\dfrac{0.1}{0.5}\\).",
        ],
        answer: "P(A|B) = 0.25, P(B|A) = 0.2",
      },
      selfCheckExample: {
        prompt: "P(B) = 2/5 and P(A|B) = 1/2. Find P(A ∩ B).",
        steps: ["\\(P(A \\cap B) = P(B)\\,P(A \\mid B)\\)."],
        answer: "1/5",
      },
      practiceSet: [
        { prompt: "If 2P(A) = P(B) = 3/7 and P(A|B) = 1/3, find P(A ∪ B).", answer: "1/2" },
        { prompt: "P(A) = 0.4, P(B) = 0.5 and P(A ∪ B) = 0.7. Find P(A|B).", answer: "0.4" },
      ],
      pyqExampleId: "0d9abab1-84df-4641-958a-500db296cf16",
      traps: [
        {
          title: "Wrong denominator",
          body: "P(B|A) divides by P(A), the event after the bar. Read the bar before dividing.",
        },
        {
          title: "Misreading 2P(A) = P(B)",
          body: "If 2P(A) = P(B) = 5/13, then P(B) = 5/13 and P(A) is half of that, 5/26.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmpr-reduced",
      name: "Counting in the reduced sample space",
      intuition:
        "With equally likely outcomes, P(A|B) is just a count: list the outcomes in B, then count how many of them are also in A.",
      definition:
        "- For equally likely outcomes: \\(P(A \\mid B) = \\dfrac{n(A \\cap B)}{n(B)}\\).\n" +
        "- Step 1: write out B, the given condition, as a list of outcomes.\n" +
        "- Step 2: mark those that also satisfy A.\n" +
        "- Two dice: count ordered pairs, so (1, 5) and (5, 1) are different. Children: BG and GB are different.",
      formula: {
        label: "By counting",
        latex: "P(A \\mid B) = \\frac{n(A \\cap B)}{n(B)}",
      },
      authoredExample: {
        prompt: "A coin is tossed three times. Given at least two heads, find the probability of three heads.",
        steps: [
          "B = {HHT, HTH, THH, HHH}: 4 outcomes.",
          "Only HHH has three heads.",
        ],
        answer: "1/4",
      },
      selfCheckExample: {
        prompt: "Two dice are thrown and the first shows 3. Find the probability that the sum is 8.",
        steps: ["Second die must show 5: 1 outcome of 6."],
        answer: "1/6",
      },
      practiceSet: [
        { prompt: "A card is a face card. Find the probability that it is a king.", answer: "1/3" },
        { prompt: "Two dice show different numbers. Find the probability that the sum is 7.", answer: "1/5" },
      ],
      pyqExampleId: "115fe056-255d-4c55-b862-7da7415095aa",
      traps: [
        {
          title: "Counting pairs once",
          body: "(2, 4) and (4, 2) are two outcomes. Listing only one of them changes both counts.",
        },
        {
          title: "Using the full sample space",
          body: "Divide by n(B), the outcomes that meet the condition, not by 36 or 8.",
        },
      ],
    },
  ],
};
