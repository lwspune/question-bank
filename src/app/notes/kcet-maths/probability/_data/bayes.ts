import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_PR_BAYES_NOTE: SubtopicNote = {
  subtopicName: "Total Probability, Bayes' Theorem and Random Variables",
  title: "Total Probability, Bayes' Theorem and Random Variables",
  oneLineDefinition:
    "Adding over several routes to an event, going back to the cause, and the mean and variance of a random variable.",
  whyItMatters:
    "8 questions, 3 of them from 2024. A small tree with two or three branches keeps the working clear.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmpr-total",
      name: "Total probability",
      intuition:
        "If an event can be reached by several separate routes, multiply along each route and then add the routes. Each route starts with a different first case.",
      definition:
        "- \\(P(E)=P(A)P(E|A)+P(A')P(E|A')\\).\n" +
        "- With more cases: \\(P(E)=\\sum P(A_i)P(E|A_i)\\), where the \\(P(A_i)\\) add up to 1.\n" +
        "- A coin with two heads: \\(P(H)=1\\). A fair coin: \\(P(H)=\\dfrac12\\).\n" +
        "- With an unknown number of objects, write each first probability as a fraction of the total.",
      visualizationSlug: "probability-tree",
      formula: {
        label: "Total probability",
        latex: "P(E)=\\sum P(A_i)\\,P(E|A_i)",
      },
      authoredExample: {
        prompt: "A bag has \\(n\\) coins with two heads and \\(n+2\\) fair coins. One coin is taken at random and tossed. \\(P(\\text{head})=\\dfrac{8}{11}\\). Find \\(n\\).",
        steps: [
          "\\(P(H)=\\dfrac{n+\\dfrac{n+2}{2}}{2n+2}=\\dfrac{3n+2}{4(n+1)}\\).",
          "\\(11(3n+2)=32(n+1)\\).",
          "\\(33n+22=32n+32\\).",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt: "It rains with probability 0.4. A bus is late with probability 0.5 in rain and 0.1 otherwise. Find the probability that it is late.",
        steps: [
          "\\(0.4\\times0.5+0.6\\times0.1\\).",
        ],
        answer: "0.26",
      },
      practiceSet: [
        { prompt: "\\(P(A)=0.2\\). \\(P(A')\\)?", answer: "0.8" },
        { prompt: "\\(P(A)=\\dfrac12\\), \\(P(E|A)=\\dfrac13\\), \\(P(E|A')=1\\). \\(P(E)\\)?", answer: "\\(\\dfrac23\\)" },
        { prompt: "Bags 3R 1B and 1R 1B, chosen equally. \\(P(R)\\)?", answer: "\\(\\dfrac58\\)" },
        { prompt: "\\(P(E|A)=P(E|A')=0.3\\). \\(P(E)\\)?", answer: "0.3" },
      ],
      pyqExampleId: "99a1f54a-5ddf-460d-94d8-0941149782af",
      traps: [
        {
          title: "Both routes",
          body: "With a lockdown the product is 0.56. The case without a lockdown adds 0.09. Leaving it out gives an answer that is too small.",
        },
        {
          title: "A probability above 1",
          body: "1.65 and 1.46 were printed. Remove any option greater than 1 at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmpr-bayes",
      name: "Bayes' theorem",
      intuition:
        "Total probability goes from the cause to the result. Bayes' theorem goes back: the result has happened, so which cause was it? The answer is the share of one route in the total of all routes.",
      definition:
        "- \\(P(A|E)=\\dfrac{P(A)P(E|A)}{\\sum P(A_i)P(E|A_i)}\\).\n" +
        "- Work out each route once. The top is one of them, and the bottom is their sum.\n" +
        "- If all first probabilities are equal, they cancel. Then only the \\(P(E|A_i)\\) matter.\n" +
        "- The answers for all causes add up to 1.",
      formula: {
        label: "Share of one route",
        latex: "P(A_1|E)=\\dfrac{P(A_1)P(E|A_1)}{P(A_1)P(E|A_1)+P(A_2)P(E|A_2)}",
      },
      authoredExample: {
        prompt: "Machine X makes \\(\\dfrac34\\) of the items and Y makes the rest. 2% of the items of X and 3% of the items of Y are faulty. An item is faulty. Find the probability that Y made it.",
        steps: [
          "X: \\(\\dfrac34\\times2=\\dfrac64\\). Y: \\(\\dfrac14\\times3=\\dfrac34\\).",
          "\\(\\dfrac{\\dfrac34}{\\dfrac64+\\dfrac34}=\\dfrac39\\).",
        ],
        answer: "\\(\\dfrac13\\)",
      },
      selfCheckExample: {
        prompt: "Three boxes are equally likely. They give a prize with probability 0.1, 0.2 and 0.5. A prize was won. Find the probability that it came from the third box.",
        steps: [
          "The equal first probabilities cancel.",
          "\\(\\dfrac{0.5}{0.8}\\).",
        ],
        answer: "\\(\\dfrac58\\)",
      },
      practiceSet: [
        { prompt: "Routes 0.12 and 0.08. Share of the first?", answer: "0.6" },
        { prompt: "\\(P(A|E)=\\dfrac{2}{7}\\) with two causes. The other?", answer: "\\(\\dfrac57\\)" },
        { prompt: "Routes \\(\\dfrac16\\) and \\(\\dfrac13\\). Share of the second?", answer: "\\(\\dfrac23\\)" },
        { prompt: "Routes 3 : 5. Share of the first?", answer: "\\(\\dfrac38\\)" },
      ],
      pyqExampleId: "aee9b726-32a6-4431-a6c8-f5a8fae72050",
      traps: [
        {
          title: "Which cause is asked",
          body: "The shares for temple A and temple B are \\(\\dfrac7{16}\\) and \\(\\dfrac9{16}\\), and both were printed. Read the last line of the question again.",
        },
        {
          title: "An unused number",
          body: "The 12% of the world population is not needed once \\(P(A)=P(B)=P(C)=P(D)=\\dfrac14\\) is given. Do not try to fit it in.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmpr-variable",
      name: "Mean and variance of a random variable",
      intuition:
        "The mean is the average value in the long run, so each value is weighted by its probability. A binomial variable counts successes in \\(n\\) equal, independent trials.",
      definition:
        "- \\(\\sum P(X)=1\\). Use this first to find an unknown \\(k\\).\n" +
        "- \\(E(X)=\\sum xP(x)\\) and \\(\\operatorname{Var}(X)=E(X^2)-[E(X)]^2\\).\n" +
        "- Binomial: \\(P(X=r)={}^nC_r\\,p^rq^{n-r}\\), mean \\(np\\), variance \\(npq\\).\n" +
        "- At least one success: \\(1-q^n\\).",
      visualizationSlug: "coin-toss-tree",
      formula: {
        label: "Variance",
        latex: "\\operatorname{Var}(X)=E(X^2)-\\big[E(X)\\big]^2",
      },
      authoredExample: {
        prompt: "\\(X\\) takes the values 0, 1, 2 with probabilities 0.5, \\(k\\), 0.2. Find \\(k\\), the mean and the variance.",
        steps: [
          "\\(k=0.3\\).",
          "\\(E(X)=0.3+0.4=0.7\\).",
          "\\(E(X^2)=0.3+0.8=1.1\\), and \\(1.1-0.49\\).",
        ],
        answer: "\\(k=0.3\\), mean 0.7, variance 0.61",
      },
      selfCheckExample: {
        prompt: "A fair die is thrown 4 times. Find the probability of at least one six.",
        steps: [
          "\\(1-\\left(\\dfrac56\\right)^4=1-\\dfrac{625}{1296}\\).",
        ],
        answer: "\\(\\dfrac{671}{1296}\\)",
      },
      practiceSet: [
        { prompt: "Binomial, \\(n=20\\), \\(p=\\dfrac14\\). Mean?", answer: "5" },
        { prompt: "Same variable: variance?", answer: "\\(\\dfrac{15}{4}\\)" },
        { prompt: "\\(E(X)=2\\), \\(E(X^2)=7\\). Variance?", answer: "3" },
        { prompt: "Mean score of one fair die?", answer: "3.5" },
      ],
      pyqExampleId: "bfe66065-3d70-4df0-918c-6d991be39c17",
      traps: [
        {
          title: "Square of the mean",
          body: "\\(E(X^2)\\) and \\([E(X)]^2\\) are different numbers. The variance is the first minus the second, and it is never negative.",
        },
        {
          title: "How likely in KCET",
          body: "In 2024 KEA left the variance question and both binomial questions out of the marks as outside the syllabus. Learn the mean first.",
        },
      ],
    },
  ],
};
