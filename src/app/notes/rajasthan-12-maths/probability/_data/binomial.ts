import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_PR_BINOMIAL_NOTE: SubtopicNote = {
  subtopicName: "Bernoulli Trials and Binomial Distribution",
  title: "Bernoulli Trials and Binomial Distribution",
  oneLineDefinition:
    "When one success or failure trial is repeated n times with the same chance each time, the chance of exactly r successes is nCr pʳ qⁿ⁻ʳ.",
  whyItMatters:
    "2 questions, both coin tosses: the written Q16 of 2023 (a fair coin tossed 10 times, exactly six heads) and the 2025 MCQ 1(xvi) (three tosses, a head at least two times). The present NCERT book no longer teaches Bernoulli trials, but the Rajasthan paper asked them in these two years, so learn the one formula and give this page less time than the rest of the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmpr-exactlyr",
      name: "Exactly r successes in n trials",
      intuition:
        "First choose which r of the n trials are the successes: there are nCr ways. Each such pattern has chance pʳ for the successes times qⁿ⁻ʳ for the failures, and the patterns never overlap, so the chance of exactly r successes is the count of patterns times that chance.",
      definition:
        "- **Bernoulli trials:** a fixed number n of trials, independent of each other, each with only two results (success or failure), and the same chance of success p every time. \\(q = 1 - p\\).\n" +
        "- \\(P(X = r) = {}^nC_r\\, p^r\\, q^{n - r}\\), for \\(r = 0, 1, 2, \\dots, n\\), where X is the number of successes.\n" +
        "- A fair coin has \\(p = q = \\dfrac{1}{2}\\), so \\(P(X = r) = \\dfrac{{}^nC_r}{2^n}\\).\n" +
        "- Draws without replacement are not Bernoulli trials, because the chance changes after each draw.\n" +
        "- Asked in 2023 and 2025 only; the present NCERT book does not teach this topic.",
      formula: {
        label: "Binomial probability",
        latex: "P(X = r) = {}^nC_r\\, p^r\\, q^{\\,n - r}",
      },
      authoredExample: {
        prompt: "A die is thrown 3 times. A success is a number greater than 4. Find the probability of exactly 2 successes.",
        steps: [
          "\\(n = 3\\), \\(p = \\dfrac{2}{6} = \\dfrac{1}{3}\\), \\(q = \\dfrac{2}{3}\\), \\(r = 2\\).",
          "\\(P(X = 2) = {}^3C_2 \\left(\\dfrac{1}{3}\\right)^2 \\left(\\dfrac{2}{3}\\right)^1 = 3 \\times \\dfrac{1}{9} \\times \\dfrac{2}{3}\\).",
          "\\(= \\dfrac{6}{27}\\).",
        ],
        answer: "\\(\\dfrac{2}{9}\\)",
      },
      selfCheckExample: {
        prompt: "A fair coin is tossed 5 times. Find the probability of exactly one head.",
        steps: ["\\(\\dfrac{{}^5C_1}{2^5}\\)."],
        answer: "\\(\\dfrac{5}{32}\\)",
      },
      practiceSet: [
        { prompt: "A fair coin is tossed 6 times. Find the probability of exactly 3 heads.", answer: "\\(\\dfrac{5}{16}\\)" },
        { prompt: "A spinner stops on red with probability \\(\\dfrac{1}{4}\\). It is spun 4 times. Find the probability that it stops on red exactly once.", answer: "\\(\\dfrac{27}{64}\\)" },
      ],
      pyqExampleId: "00ad313d-c55f-42cf-b68c-e7e3ac810955",
      traps: [
        {
          title: "Leaving out nCr",
          body: "\\(\\left(\\dfrac{1}{3}\\right)^2 \\dfrac{2}{3} = \\dfrac{2}{27}\\) is the chance of one fixed order only, such as success, success, failure. Multiply by \\({}^3C_2 = 3\\) for all the orders: \\(\\dfrac{2}{9}\\).",
        },
        {
          title: "The wrong power on q",
          body: "The failures happen \\(n - r\\) times, so q carries the power \\(n - r\\), never n. Check that the two powers add up to n.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmpr-atleastr",
      name: "At least and at most",
      intuition:
        "\"At least r\" is not one number of successes but several: r, r + 1 and so on up to n. Add their chances, or, when that is a long list, subtract the short list of the other cases from 1.",
      definition:
        "- \\(P(X \\geq r) = P(X = r) + P(X = r + 1) + \\dots + P(X = n)\\).\n" +
        "- \\(P(X \\leq r) = P(X = 0) + P(X = 1) + \\dots + P(X = r)\\).\n" +
        "- At least one: \\(P(X \\geq 1) = 1 - P(X = 0) = 1 - q^n\\).\n" +
        "- \"More than 2\" means 3 or more; \"not more than 2\" means 0, 1 or 2.",
      formula: {
        label: "At least one success",
        latex: "P(X \\geq 1) = 1 - q^n",
      },
      authoredExample: {
        prompt: "A fair coin is tossed 4 times. Find the probability of at least 3 heads.",
        steps: [
          "At least 3 heads means 3 heads or 4 heads.",
          "\\(P(X = 3) = \\dfrac{{}^4C_3}{16} = \\dfrac{4}{16}\\) and \\(P(X = 4) = \\dfrac{{}^4C_4}{16} = \\dfrac{1}{16}\\).",
          "\\(P(X \\geq 3) = \\dfrac{4 + 1}{16}\\).",
        ],
        answer: "\\(\\dfrac{5}{16}\\)",
      },
      selfCheckExample: {
        prompt: "A fair coin is tossed 5 times. Find the probability of at least one head.",
        steps: ["\\(1 - \\left(\\dfrac{1}{2}\\right)^5\\)."],
        answer: "\\(\\dfrac{31}{32}\\)",
      },
      practiceSet: [
        { prompt: "A die is thrown 3 times. Find the probability of getting at least one six.", answer: "\\(\\dfrac{91}{216}\\)" },
        { prompt: "A fair coin is tossed 4 times. Find the probability of at most 2 heads.", answer: "\\(\\dfrac{11}{16}\\)" },
      ],
      pyqExampleId: "53f255b4-f6eb-4aac-ad55-952c9b76c79c",
      traps: [
        {
          title: "Stopping after one term",
          body: "At least 3 heads in 4 tosses is \\(\\dfrac{4}{16} + \\dfrac{1}{16}\\). Writing only \\(\\dfrac{4}{16}\\) answers \"exactly 3\" and drops the case of all heads.",
        },
        {
          title: "Adding every term for at least one",
          body: "For at least one success, \\(1 - q^n\\) is one line. Adding \\(P(X = 1)\\) to \\(P(X = n)\\) is long and easy to get wrong.",
        },
        {
          title: "Reading \"more than\" as \"at least\"",
          body: "\"More than 2 heads\" starts at 3; \"at least 2 heads\" starts at 2. One word moves a whole term in or out of the sum.",
        },
      ],
    },
  ],
};
