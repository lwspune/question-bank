import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_PR_BAYES_NOTE: SubtopicNote = {
  subtopicName: "Bayes' Theorem",
  title: "Bayes' Theorem",
  oneLineDefinition:
    "Bayes' theorem works back from an observed result to its cause: the chance of one cause is its route's share of the total chance of the result.",
  whyItMatters:
    "4 questions, and every one was the 3-mark Part C question, one in each paper. 2024 Q42: a student who knows the answer or guesses, found to have answered correctly. 2025 Q38: two identical boxes, one with two gold coins and one with a gold and a silver coin, a gold coin drawn. 2026 Exam 1 and Exam 2 Q38 set the same question: bag I with 3 red and 4 black balls, bag II with 5 red and 6 black, a red ball drawn, find the chance it came from bag II.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kampr-bayes",
      name: "Total probability and Bayes' theorem",
      intuition:
        "A result can come about through several routes, one for each possible cause. The chance of each route is the chance of the cause times the chance of the result under it. Add the routes for the total chance of the result; the chance of one cause, once the result is seen, is its route divided by that total.",
      definition:
        "- Events \\(E_1, E_2, \\dots, E_n\\) form a **partition** of S when they are pairwise disjoint, together make up S, and each has a nonzero chance.\n" +
        "- **Theorem of total probability:** \\(P(A) = P(E_1)\\,P(A \\mid E_1) + \\dots + P(E_n)\\,P(A \\mid E_n)\\).\n" +
        "- **Bayes' theorem:** \\(P(E_i \\mid A) = \\dfrac{P(E_i)\\,P(A \\mid E_i)}{\\sum_{j=1}^{n} P(E_j)\\,P(A \\mid E_j)}\\).\n" +
        "- The \\(E_i\\) are the **hypotheses**; \\(P(E_i)\\) is the **priori** probability and \\(P(E_i \\mid A)\\) the **a posteriori** probability. The theorem is also called the formula for the probability of causes.\n" +
        "- A 3-mark answer: define \\(E_1\\), \\(E_2\\) and A in words; write \\(P(E_1)\\), \\(P(E_2)\\), \\(P(A \\mid E_1)\\), \\(P(A \\mid E_2)\\); write the formula; substitute; simplify.",
      formula: {
        label: "Bayes' theorem",
        latex: "P(E_i \\mid A) = \\frac{P(E_i)\\,P(A \\mid E_i)}{\\sum_{j=1}^{n} P(E_j)\\,P(A \\mid E_j)}",
      },
      authoredExample: {
        prompt: "Bag A has 2 white and 6 black balls; bag B has 6 white and 2 black balls. A bag is chosen at random and a ball drawn from it is white. Find the probability that it came from bag A.",
        steps: [
          "\\(E_1\\): bag A is chosen, \\(E_2\\): bag B is chosen, W: the ball is white.",
          "\\(P(E_1) = P(E_2) = \\dfrac{1}{2}\\); \\(P(W \\mid E_1) = \\dfrac{2}{8} = \\dfrac{1}{4}\\), \\(P(W \\mid E_2) = \\dfrac{6}{8} = \\dfrac{3}{4}\\).",
          "By Bayes' theorem, \\(P(E_1 \\mid W) = \\dfrac{\\frac{1}{2} \\cdot \\frac{1}{4}}{\\frac{1}{2} \\cdot \\frac{1}{4} + \\frac{1}{2} \\cdot \\frac{3}{4}} = \\dfrac{\\frac{1}{8}}{\\frac{1}{2}}\\).",
        ],
        answer: "\\(\\dfrac{1}{4}\\)",
      },
      selfCheckExample: {
        prompt: "A coin is tossed. On a head a ball is drawn from urn P (4 green, 4 yellow); on a tail from urn Q (2 green, 6 yellow). The ball drawn is green. Find the probability that urn P was used.",
        steps: ["Routes \\(\\dfrac{1}{2} \\times \\dfrac{1}{2} = \\dfrac{1}{4}\\) and \\(\\dfrac{1}{2} \\times \\dfrac{1}{4} = \\dfrac{1}{8}\\); total \\(\\dfrac{3}{8}\\)."],
        answer: "\\(\\dfrac{2}{3}\\)",
      },
      practiceSet: [
        { prompt: "Machine X makes 60% of a factory's items and machine Y makes 40%. 1% of X's items and 4% of Y's items are faulty. A faulty item is picked. Find the probability that Y made it.", answer: "\\(\\dfrac{0.016}{0.006 + 0.016} = \\dfrac{8}{11}\\)" },
        { prompt: "Three urns are equally likely to be chosen. A red ball is drawn from them with probabilities \\(\\dfrac{1}{4}\\), \\(\\dfrac{1}{2}\\) and \\(\\dfrac{3}{4}\\). A red ball is drawn. Find the probability that it came from the third urn.", answer: "\\(\\dfrac{3/4}{3/2} = \\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "25eabe22-f8aa-40c7-958f-78fdbd7bdaa5",
      traps: [
        {
          title: "Answering the forward question",
          body: "The chance of red given a bag is read straight off that bag. The question asks the chance of the bag given red, which needs the whole theorem. Writing the forward chance as the answer scores little.",
        },
        {
          title: "Counting balls over both bags",
          body: "\\(P(A \\mid E_i)\\) uses the balls of that bag only. Adding the balls of both bags into one denominator is a different experiment.",
        },
        {
          title: "Dropping unequal priors",
          body: "The halves cancel only when the two causes are equally likely. With 60% and 40% machines each route keeps its own prior.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kampr-cause",
      name: "Reading the cause out of a word problem",
      intuition:
        "Most marks in a Bayes question are lost before the formula: in choosing the causes and the observed result. Ask what could have happened first (the causes) and what was then seen (the result). The question always asks the chance of a cause, sometimes in disguise.",
      definition:
        "- The **causes** \\(E_1, E_2\\) are what happened first: which box was chosen, whether the student knew or guessed. They must cover every case and not overlap.\n" +
        "- The **result** A is what is seen afterwards: the coin is gold, the answer is correct.\n" +
        "- A disguised question still asks for a cause. \"The other coin is also gold\" happens exactly when the box was the two-gold box, so it asks \\(P(E_1 \\mid A)\\).\n" +
        "- Knowing the answer gives a correct answer for sure: \\(P(\\text{correct} \\mid \\text{knows}) = 1\\). Guessing among n options gives \\(\\dfrac{1}{n}\\).",
      formula: {
        label: "Two causes",
        latex: "P(E_1 \\mid A) = \\frac{P(E_1)\\,P(A \\mid E_1)}{P(E_1)\\,P(A \\mid E_1) + P(E_2)\\,P(A \\mid E_2)}",
      },
      authoredExample: {
        prompt: "On a multiple choice question with 4 options, a student knows the answer with probability 0.6 and otherwise guesses. The student answers correctly. Find the probability that the student knew the answer.",
        steps: [
          "\\(E_1\\): the student knows the answer, \\(E_2\\): the student guesses, A: the answer is correct.",
          "\\(P(E_1) = 0.6\\), \\(P(E_2) = 0.4\\); \\(P(A \\mid E_1) = 1\\), \\(P(A \\mid E_2) = \\dfrac{1}{4}\\).",
          "\\(P(E_1 \\mid A) = \\dfrac{0.6 \\times 1}{0.6 \\times 1 + 0.4 \\times 0.25} = \\dfrac{0.6}{0.7}\\).",
        ],
        answer: "\\(\\dfrac{6}{7}\\)",
      },
      selfCheckExample: {
        prompt: "70% of a class revise every day. A student who revises daily scores well with probability 0.8; any other student, with probability 0.3. A student scored well. Find the probability that the student revises daily.",
        steps: ["Routes \\(0.7 \\times 0.8 = 0.56\\) and \\(0.3 \\times 0.3 = 0.09\\); total 0.65."],
        answer: "\\(\\dfrac{56}{65}\\)",
      },
      practiceSet: [
        { prompt: "On a question with 5 options, a student knows the answer with probability 0.8 and otherwise guesses. The answer is correct. Find the probability that the student guessed.", answer: "\\(\\dfrac{0.2 \\times 0.2}{0.8 + 0.04} = \\dfrac{1}{21}\\)" },
        { prompt: "In a town 40% of the days are rainy. On a rainy day the bus is late with probability 0.5, on a dry day with probability 0.1. The bus was late. Find the probability that it rained.", answer: "\\(\\dfrac{0.2}{0.2 + 0.06} = \\dfrac{10}{13}\\)" },
      ],
      pyqExampleId: "e20af2c9-7f41-430a-a40c-c164209bfe54",
      traps: [
        {
          title: "Taking the result as the cause",
          body: "In a knows-or-guesses question, \"answered correctly\" is the result A and \"knows\" is the cause. Swapping them puts the wrong conditional chances into the formula.",
        },
        {
          title: "A guess is not always wrong",
          body: "A student who guesses can still be right, with chance 1 over the number of options. Leaving out that route makes the denominator too small and the answer 1.",
        },
        {
          title: "Missing the disguise",
          body: "\"What is the probability that the other coin is also gold?\" is not a question about drawing a second coin. It is the chance that the box chosen was the box with two gold coins.",
        },
      ],
    },
  ],
};
