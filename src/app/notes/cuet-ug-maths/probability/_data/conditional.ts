import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_PR_CONDITIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conditional Probability, Independence and Bayes' Theorem",
  title: "Conditional Probability, Independence and Bayes' Theorem",
  oneLineDefinition:
    "Counting equally likely outcomes, the probability of one event given another, independent events, and Bayes' theorem for reasoning back from a result to its cause.",
  whyItMatters:
    "This page has 13 questions, at least one every year and five in 2026. Two count equally likely outcomes. Six use conditional probability and the addition rule, three of them through a match or a set of statements. Two multiply the probabilities of independent events, and three use Bayes' theorem, the one HARD question of the chapter among them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmpr-counting",
      name: "Counting equally likely outcomes",
      intuition:
        "When every outcome of an experiment is equally likely, a probability is a count: the outcomes you want divided by all the outcomes. Listing the outcomes, or counting them with a quick rule, settles most of these questions. The complement often saves work: the chance of something not happening is 1 minus the chance it does.",
      definition:
        "- \\(P(E) = \\dfrac{\\text{favourable outcomes}}{\\text{total outcomes}}\\), when all outcomes are equally likely.\n" +
        "- n coins give \\(2^n\\) outcomes; two dice give 36.\n" +
        "- \\(P(\\text{not } E) = 1 - P(E)\\).\n" +
        "- \"At least\" and \"at most\" are often quickest through the complement: at least one = 1 − P(none).\n" +
        "- A year has 52 full weeks plus 1 extra day, or 2 in a leap year; the extra days decide which weekday occurs 53 times.",
      formula: {
        label: "Classical probability",
        latex: "P(E) = \\frac{n(E)}{n(S)}, \\qquad P(E') = 1 - P(E)",
      },
      authoredExample: {
        prompt: "Two dice are thrown. Find the probability that the sum is 8.",
        steps: [
          "Pairs with sum 8: (2, 6), (3, 5), (4, 4), (5, 3), (6, 2). That is 5 of 36.",
        ],
        answer: "\\(\\dfrac{5}{36}\\)",
      },
      selfCheckExample: {
        prompt: "Find the probability that a non-leap year has 53 Sundays.",
        steps: [
          "365 days are 52 weeks and 1 extra day, equally likely to be any of 7 days.",
        ],
        answer: "\\(\\dfrac{1}{7}\\)",
      },
      practiceSet: [
        { prompt: "Two coins are tossed. Probability of at least one head.", answer: "\\(\\dfrac{3}{4}\\)" },
        { prompt: "Four coins are tossed. Probability of exactly two heads.", answer: "\\(\\dfrac{3}{8}\\)" },
        { prompt: "A card is drawn from 52. Probability it is not a king.", answer: "\\(\\dfrac{12}{13}\\)" },
      ],
      pyqExampleId: "cab47445-cf0e-4f53-bca6-b45bfa423c1f",
      traps: [
        {
          title: "The complement is often shorter",
          body: "When the outcomes you want are many, count the ones you do not want and subtract from 1. With several dice or coins this is usually far less work.",
        },
        {
          title: "Both orders count",
          body: "With two dice, (2, 6) and (6, 2) are different outcomes. Counting a pair once halves the probability.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmpr-conditional",
      name: "Conditional probability and the addition rule",
      intuition:
        "Knowing that B has happened shrinks the possible outcomes to those inside B. The probability of A given B is then the share of B that also lies in A. Turned round, it gives the multiplication rule: the chance of both is the chance of one times the chance of the other given the first.",
      definition:
        "- \\(P(A|B) = \\dfrac{P(A \\cap B)}{P(B)}\\), with P(B) not 0. Likewise \\(P(B|A) = \\dfrac{P(A \\cap B)}{P(A)}\\).\n" +
        "- **Multiplication rule:** \\(P(A \\cap B) = P(A)\\,P(B|A)\\).\n" +
        "- **Addition rule:** \\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\); for mutually exclusive events the last term is 0.\n" +
        "- \\(P(A'|B) = 1 - P(A|B)\\).\n" +
        "- Exactly one of A and B: \\(P(A) + P(B) - 2P(A \\cap B)\\). Neither: \\(1 - P(A \\cup B)\\).",
      formula: {
        label: "Conditional probability",
        latex: "P(A|B) = \\frac{P(A \\cap B)}{P(B)}, \\qquad P(A \\cup B) = P(A) + P(B) - P(A \\cap B)",
      },
      authoredExample: {
        prompt: "P(A) = 0.6, P(B) = 0.5 and P(A ∩ B) = 0.3. Find P(A|B) and P(A ∪ B).",
        steps: [
          "\\(P(A|B) = \\dfrac{0.3}{0.5} = 0.6\\).",
          "\\(P(A \\cup B) = 0.6 + 0.5 - 0.3 = 0.8\\).",
        ],
        answer: "P(A|B) = 0.6, P(A ∪ B) = 0.8",
      },
      selfCheckExample: {
        prompt: "A die is rolled. Given that the number is greater than 3, find the probability that it is even.",
        steps: [
          "The given outcomes are 4, 5, 6. The even ones among them are 4 and 6.",
        ],
        answer: "\\(\\dfrac{2}{3}\\)",
      },
      practiceSet: [
        { prompt: "If B lies entirely inside A, what is P(A|B)?", answer: "1" },
        { prompt: "P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. Probability that exactly one happens.", answer: "0.5" },
        { prompt: "P(A|B) = 0.3. Find P(A′|B).", answer: "0.7" },
      ],
      pyqExampleId: "3316258e-15e3-4cfd-a2a1-e7f2cb784448",
      traps: [
        {
          title: "Complement inside the condition",
          body: "P(A′|B) is 1 − P(A|B), not 1 − P(A). The condition B stays; only the event in front flips.",
        },
        {
          title: "Exclusive is not independent",
          body: "Mutually exclusive events cannot happen together, so P(A ∩ B) = 0. Independent events can, with P(A ∩ B) = P(A)P(B). Two events with positive probabilities cannot be both.",
        },
        {
          title: "Exactly one subtracts the overlap twice",
          body: "P(A) + P(B) counts the overlap twice. At least one subtracts it once; exactly one subtracts it twice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmpr-independent",
      name: "Independent events",
      intuition:
        "Two events are independent when knowing one happened does not change the chance of the other: separate throws of a die, separate tosses of a coin, two people answering on their own. For independent events the probability of both is simply the product, and the same holds for their complements.",
      definition:
        "- A and B are **independent** when \\(P(A \\cap B) = P(A)\\,P(B)\\), that is, when \\(P(A|B) = P(A)\\).\n" +
        "- Then A and B′, A′ and B, and A′ and B′ are independent too.\n" +
        "- At least one of two independent events: \\(1 - P(A')P(B')\\).\n" +
        "- Exactly one of them: \\(P(A)P(B') + P(A')P(B)\\).\n" +
        "- For repeated trials, multiply the probabilities of each trial's result.",
      formula: {
        label: "Independent events",
        latex: "P(A \\cap B) = P(A)\\,P(B), \\qquad P(\\text{at least one}) = 1 - P(A')\\,P(B')",
      },
      authoredExample: {
        prompt: "A hits a target with probability 0.6 and B with probability 0.5, independently. Find the probability that the target is hit.",
        steps: [
          "Both miss: \\(0.4 \\times 0.5 = 0.2\\).",
          "Hit at least once: 1 − 0.2.",
        ],
        answer: "0.8",
      },
      selfCheckExample: {
        prompt: "A coin is tossed and a die is rolled. Find the probability of a head and a six.",
        steps: [
          "Independent: \\(\\dfrac{1}{2} \\times \\dfrac{1}{6}\\).",
        ],
        answer: "\\(\\dfrac{1}{12}\\)",
      },
      practiceSet: [
        { prompt: "Independent events with P(A) = 0.3 and P(B) = 0.4. Probability that neither happens.", answer: "0.42" },
        { prompt: "A die is rolled twice. Probability of an even number then a number above 4.", answer: "\\(\\dfrac{1}{6}\\)" },
        { prompt: "P(A) = 0.5, P(B) = 0.2, P(A ∩ B) = 0.1. Are A and B independent?", answer: "Yes: 0.5 × 0.2 = 0.1" },
      ],
      pyqExampleId: "a39ee83b-39aa-4ab8-a304-2a08eebe3c32",
      traps: [
        {
          title: "Multiply only when independent",
          body: "P(A ∩ B) = P(A)P(B) is a test for independence, not a rule for every pair of events. For dependent events use P(A)P(B|A).",
        },
        {
          title: "Complements stay independent",
          body: "If A and B are independent, so are A′ and B′. The chance that neither happens is P(A′)P(B′), not 1 − P(A)P(B).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmpr-bayes",
      name: "Total probability and Bayes' theorem",
      intuition:
        "When a result can arise from several causes, its total probability is the sum over the causes of the chance of each cause times the chance of the result from it. Bayes' theorem runs this backwards: given the result, the chance of one particular cause is that cause's share of the total.",
      definition:
        "- E₁, E₂, …, Eₙ are mutually exclusive and exhaustive: exactly one of them happens.\n" +
        "- **Total probability:** \\(P(A) = \\sum P(E_i)\\,P(A|E_i)\\).\n" +
        "- **Bayes' theorem:** \\(P(E_i|A) = \\dfrac{P(E_i)\\,P(A|E_i)}{\\sum_j P(E_j)\\,P(A|E_j)}\\).\n" +
        "- Steps: list the causes and their chances, the chance of the result from each, multiply each pair, add for the total, and divide the wanted product by the total.",
      formula: {
        label: "Bayes' theorem",
        latex: "P(E_i|A) = \\frac{P(E_i)\\,P(A|E_i)}{\\sum_j P(E_j)\\,P(A|E_j)}",
      },
      authoredExample: {
        prompt: "Bag I has 3 red and 2 black balls, Bag II has 2 red and 3 black. A bag is chosen by tossing a coin and a ball drawn from it is red. Find the probability it came from Bag I.",
        steps: [
          "Products: Bag I \\(\\dfrac{1}{2} \\cdot \\dfrac{3}{5} = \\dfrac{3}{10}\\), Bag II \\(\\dfrac{1}{2} \\cdot \\dfrac{2}{5} = \\dfrac{2}{10}\\).",
          "Total \\(\\dfrac{5}{10}\\). Bag I's share: \\(\\dfrac{3/10}{5/10}\\).",
        ],
        answer: "\\(\\dfrac{3}{5}\\)",
      },
      selfCheckExample: {
        prompt: "Machine A makes 60% of the items, 2% of them faulty; machine B makes 40%, 3% faulty. A faulty item is found. Find the probability that A made it.",
        steps: [
          "Products: A \\(0.6 \\times 0.02 = 0.012\\), B \\(0.4 \\times 0.03 = 0.012\\).",
        ],
        answer: "\\(\\dfrac{1}{2}\\)",
      },
      practiceSet: [
        { prompt: "Write the total probability of A over three causes E₁, E₂, E₃.", answer: "\\(P(E_1)P(A|E_1) + P(E_2)P(A|E_2) + P(E_3)P(A|E_3)\\)" },
        { prompt: "Two causes equally likely; the result has chance 0.2 from the first and 0.6 from the second. P(first | result)?", answer: "\\(\\dfrac{1}{4}\\)" },
        { prompt: "In the bag example above, the ball is black. Probability it came from Bag II?", answer: "\\(\\dfrac{3}{5}\\)" },
      ],
      pyqExampleId: "f2d3bacf-b497-4046-a71f-3c5ac2c6d42a",
      traps: [
        {
          title: "Condition the right way round",
          body: "Total probability uses P(A|Eᵢ), the chance of the result from each cause. Writing P(Eᵢ|A) there is the classic slip, and options are built from it.",
        },
        {
          title: "Divide by the total, not by 1",
          body: "Bayes' answer is one product divided by the sum of all the products. Reporting the product alone gives P(Eᵢ and A), not P(Eᵢ|A).",
        },
        {
          title: "Count pairs, not letters",
          body: "When a clue is two letters in a row, count the possible pairs in each word: a word of n letters has n − 1 pairs of neighbours.",
        },
      ],
    },
  ],
};
