import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_PR_BAYES_NOTE: SubtopicNote = {
  subtopicName: "Bayes' Theorem",
  title: "Bayes' Theorem",
  oneLineDefinition:
    "Bayes' theorem works backwards from a result to its cause: the chance of one cause is its route's share of the total chance of the result.",
  whyItMatters:
    "2 questions, both the main 3-mark Q19. In 2024: bag I with 3 red and 4 black balls, bag II with 5 red and 6 black, a red ball drawn, find the chance it came from bag II (the NCERT book's own solved example). In 2025: bags of 3 red and 3 black and of 4 red and 5 black, a red ball drawn, find the chance it came from the first bag. Both are two bags chosen at random, so each prior is one half; it was not asked in 2023 or 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmpr-cause",
      name: "Bayes' theorem: from the result back to its cause",
      intuition:
        "The observed result could have come through several routes, one for each cause. Work out the chance of each route (cause, then result), add them for the total chance of the result, and the chance of one cause is its route divided by that total.",
      definition:
        "- Events \\(E_1, E_2, \\dots, E_n\\) form a **partition** of S when they are nonempty, pairwise disjoint and together make up S.\n" +
        "- Theorem of total probability: \\(P(A) = \\sum_{j=1}^{n} P(E_j)\\,P(A \\mid E_j)\\).\n" +
        "- Bayes' theorem: \\(P(E_i \\mid A) = \\dfrac{P(E_i)\\,P(A \\mid E_i)}{\\sum_{j=1}^{n} P(E_j)\\,P(A \\mid E_j)}\\), where \\(P(A) \\neq 0\\).\n" +
        "- The \\(E_i\\) are the **hypotheses**, \\(P(E_i)\\) the **priori** probabilities and \\(P(E_i \\mid A)\\) the **a posteriori** probabilities. The theorem is also called the formula for the probability of causes.\n" +
        "- A 3-mark answer: name \\(E_1\\), \\(E_2\\) and A in words, write the priors and the conditional probabilities, write the formula, substitute and simplify.",
      formula: {
        label: "Bayes' theorem",
        latex: "P(E_i \\mid A) = \\frac{P(E_i)\\,P(A \\mid E_i)}{\\sum_{j=1}^{n} P(E_j)\\,P(A \\mid E_j)}",
      },
      authoredExample: {
        prompt: "Machines M and N make 70% and 30% of a factory's bolts. 2% of M's bolts and 5% of N's bolts are defective. A bolt picked at random is defective. Find the probability that machine N made it.",
        steps: [
          "\\(E_1\\): made by M, \\(E_2\\): made by N, A: the bolt is defective.",
          "\\(P(E_1) = 0.7\\), \\(P(E_2) = 0.3\\), \\(P(A \\mid E_1) = 0.02\\), \\(P(A \\mid E_2) = 0.05\\).",
          "Routes: \\(0.7 \\times 0.02 = 0.014\\) and \\(0.3 \\times 0.05 = 0.015\\); total \\(P(A) = 0.029\\).",
          "\\(P(E_2 \\mid A) = \\dfrac{0.015}{0.029}\\).",
        ],
        answer: "\\(\\dfrac{15}{29}\\)",
      },
      selfCheckExample: {
        prompt: "In a school 60% of the students come by bus and 40% walk. 10% of the bus users and 25% of the walkers arrive late. A student arrives late. Find the probability that the student walked.",
        steps: ["Routes \\(0.6 \\times 0.1 = 0.06\\) and \\(0.4 \\times 0.25 = 0.10\\); \\(\\dfrac{0.10}{0.16}\\)."],
        answer: "\\(\\dfrac{5}{8}\\)",
      },
      practiceSet: [
        { prompt: "\\(P(E_1) = P(E_2) = P(E_3) = \\dfrac{1}{3}\\), \\(P(A \\mid E_1) = 0.1\\), \\(P(A \\mid E_2) = 0.2\\) and \\(P(A \\mid E_3) = 0.3\\). Find \\(P(E_3 \\mid A)\\).", answer: "\\(\\dfrac{1}{2}\\)" },
        { prompt: "30% of the students in a class have studied for a test. A student who studied passes with probability 0.9; one who did not passes with probability 0.4. A student passed. Find the probability that the student studied.", answer: "\\(\\dfrac{27}{55}\\)" },
      ],
      pyqExampleId: "6c482d41-f934-4dae-a49f-30d11e197e78",
      traps: [
        {
          title: "Reversing the condition",
          body: "P(red given bag I) is read off the bag. P(bag I given red) is what Bayes' theorem finds. Writing the first as the answer skips the whole theorem.",
        },
        {
          title: "Dropping unequal priors",
          body: "Each route is \\(P(E_i) \\times P(A \\mid E_i)\\). The half cancels only when the bags are equally likely; with 70% and 30% machines it does not.",
        },
        {
          title: "Counting balls over both bags",
          body: "\\(P(\\text{red} \\mid E_i)\\) is the red balls of that bag over the balls of that bag only, never over the balls of both bags together.",
        },
        {
          title: "An answer above 1",
          body: "The top of the fraction is one of the routes in the bottom, so the answer lies between 0 and 1. A value above 1 means the total probability was written wrong.",
        },
      ],
    },
  ],
};
