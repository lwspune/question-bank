import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_PR_BAYES_NOTE: SubtopicNote = {
  subtopicName: "Bayes' Theorem",
  title: "Bayes' Theorem",
  oneLineDefinition:
    "Bayes' theorem finds the chance of a cause once its result is seen: that cause's route to the result divided by the total chance of the result.",
  whyItMatters:
    "2 questions, both written. The 2020 paper's Q30, a long answer on the old RBSE syllabus: a man speaks the truth 3 out of 5 times, throws a die and reports a 1, find the chance it really was a 1. The 2025 OR of Q17, an NCERT exercise: one card of a pack is lost, two cards drawn from the rest are both diamonds, find the chance the lost card was a diamond. Both name two causes, find each route, add the routes, and divide.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmpr-routes",
      name: "Bayes' theorem and the total probability of the result",
      intuition:
        "The result you see could have come from more than one cause. Follow each cause to the result and multiply along the way; adding these routes gives the total chance of the result, and one route over that total is the chance of its cause.",
      definition:
        "- \\(E_1, E_2, \\dots, E_n\\) are a **partition** of the sample space S when they are pairwise disjoint, each has nonzero probability, and together they make up S.\n" +
        "- **Theorem of total probability:** \\(P(A) = \\sum_{j=1}^{n} P(E_j)\\,P(A \\mid E_j)\\).\n" +
        "- **Bayes' theorem:** \\(P(E_i \\mid A) = \\dfrac{P(E_i)\\,P(A \\mid E_i)}{\\sum_{j=1}^{n} P(E_j)\\,P(A \\mid E_j)}\\).\n" +
        "- The \\(E_i\\) are the **hypotheses**; \\(P(E_i)\\) are the **priori** probabilities and \\(P(E_i \\mid A)\\) the **a posteriori** probabilities.\n" +
        "- When the cause changes what is left (a ball moved, a card lost), find each \\(P(A \\mid E_i)\\) from what is left after that cause.\n" +
        "- Layout: name \\(E_1\\), \\(E_2\\) and A in words, write the priors, write each \\(P(A \\mid E_i)\\) with its reason, write the theorem, substitute, simplify.",
      formula: {
        label: "Bayes' theorem",
        latex: "P(E_i \\mid A) = \\frac{P(E_i)\\,P(A \\mid E_i)}{\\sum_{j=1}^{n} P(E_j)\\,P(A \\mid E_j)}",
      },
      authoredExample: {
        prompt: "Bag X has 3 red and 2 green balls; bag Y has 2 red and 4 green balls. One ball is taken from X at random and put into Y. A ball is then drawn from Y and it is red. Find the probability that the ball moved was red.",
        steps: [
          "\\(E_1\\): the ball moved was red, \\(E_2\\): it was green, A: the ball drawn from Y is red.",
          "\\(P(E_1) = \\dfrac{3}{5}\\) and \\(P(E_2) = \\dfrac{2}{5}\\).",
          "After a red move, Y has 3 red and 4 green: \\(P(A \\mid E_1) = \\dfrac{3}{7}\\). After a green move, Y has 2 red and 5 green: \\(P(A \\mid E_2) = \\dfrac{2}{7}\\).",
          "Routes: \\(\\dfrac{3}{5} \\times \\dfrac{3}{7} = \\dfrac{9}{35}\\) and \\(\\dfrac{2}{5} \\times \\dfrac{2}{7} = \\dfrac{4}{35}\\); total \\(\\dfrac{13}{35}\\).",
          "\\(P(E_1 \\mid A) = \\dfrac{9/35}{13/35}\\).",
        ],
        answer: "\\(\\dfrac{9}{13}\\)",
      },
      selfCheckExample: {
        prompt: "Urn P has 2 white and 3 black balls; urn Q has 4 white and 1 black ball. A fair coin picks the urn and one ball is drawn. It is white. Find the probability that it came from urn P.",
        steps: ["Routes \\(\\dfrac{1}{2} \\times \\dfrac{2}{5}\\) and \\(\\dfrac{1}{2} \\times \\dfrac{4}{5}\\); \\(\\dfrac{2}{2 + 4}\\)."],
        answer: "\\(\\dfrac{1}{3}\\)",
      },
      practiceSet: [
        { prompt: "Machine M makes 60% of a factory's pens and machine N makes 40%. 3% of M's pens and 1% of N's pens are faulty. A pen picked at random is faulty. Find the probability that machine N made it.", answer: "\\(\\dfrac{2}{11}\\)" },
        { prompt: "One of three boxes is chosen with equal chance. The chance of drawing a red ball is \\(\\dfrac{1}{2}\\) from the first box, \\(\\dfrac{1}{3}\\) from the second and \\(\\dfrac{1}{6}\\) from the third. A red ball is drawn. Find the probability that it came from the first box.", answer: "\\(\\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "775fa187-ac81-41d9-9d11-16b0a13b1053",
      traps: [
        {
          title: "Reading the wrong conditional",
          body: "P(red given bag X) is read off the bag. P(bag X given red) is what Bayes' theorem finds. Giving the first as the answer skips the theorem.",
        },
        {
          title: "Ignoring what the cause took away",
          body: "When a ball is moved or a card is lost, the second draw is from what is left after that cause. Each \\(P(A \\mid E_i)\\) needs its own count, one item fewer of the kind that cause removed.",
        },
        {
          title: "Priors from the wrong source",
          body: "The prior is the chance of the cause before anything is seen. A coin picking a bag gives one half each; a ball taken from a bag of 3 red and 2 green gives \\(\\dfrac{3}{5}\\) and \\(\\dfrac{2}{5}\\).",
        },
        {
          title: "An answer above 1",
          body: "The top of the fraction is one of the routes added in the bottom, so the answer lies between 0 and 1. A larger value means a route was left out of the total.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmpr-reports",
      name: "Reports of a person who sometimes lies",
      intuition:
        "A report can be true or false. Either the event happened and the person told the truth, or it did not happen and the person lied. These are the two routes to the report.",
      definition:
        "- \\(E_1\\): the event really happened; \\(E_2\\): it did not; A: the person reports that it happened.\n" +
        "- \\(P(E_1)\\) is the chance of the event before any report (one face of a fair die, or one side of a coin).\n" +
        "- \\(P(A \\mid E_1)\\) = the chance of telling the truth; \\(P(A \\mid E_2)\\) = the chance of lying, 1 minus that.\n" +
        "- Then \\(P(E_1 \\mid A) = \\dfrac{P(E_1)\\,P(A \\mid E_1)}{P(E_1)\\,P(A \\mid E_1) + P(E_2)\\,P(A \\mid E_2)}\\).",
      formula: {
        label: "The event really happened, given the report",
        latex: "P(E_1 \\mid A) = \\frac{P(E_1)\\,P(A \\mid E_1)}{P(E_1)\\,P(A \\mid E_1) + P(E_2)\\,P(A \\mid E_2)}",
      },
      authoredExample: {
        prompt: "A man speaks the truth 7 out of 10 times. He draws a card from a well shuffled pack and reports that it is a heart. Find the probability that it really is a heart.",
        steps: [
          "\\(E_1\\): a heart, \\(P(E_1) = \\dfrac{1}{4}\\); \\(E_2\\): not a heart, \\(P(E_2) = \\dfrac{3}{4}\\); A: he reports a heart.",
          "\\(P(A \\mid E_1) = \\dfrac{7}{10}\\) (truth) and \\(P(A \\mid E_2) = \\dfrac{3}{10}\\) (a lie).",
          "Routes: \\(\\dfrac{1}{4} \\times \\dfrac{7}{10} = \\dfrac{7}{40}\\) and \\(\\dfrac{3}{4} \\times \\dfrac{3}{10} = \\dfrac{9}{40}\\).",
          "\\(P(E_1 \\mid A) = \\dfrac{7}{7 + 9}\\).",
        ],
        answer: "\\(\\dfrac{7}{16}\\)",
      },
      selfCheckExample: {
        prompt: "A girl tells the truth 3 out of 4 times. She tosses a fair coin and says it shows a head. Find the probability that it really is a head.",
        steps: ["Routes \\(\\dfrac{1}{2} \\times \\dfrac{3}{4}\\) and \\(\\dfrac{1}{2} \\times \\dfrac{1}{4}\\)."],
        answer: "\\(\\dfrac{3}{4}\\)",
      },
      practiceSet: [
        { prompt: "A witness tells the truth 80% of the time. An event has a chance of 0.1 of happening. The witness says it happened. Find the probability that it really happened.", answer: "\\(\\dfrac{4}{13}\\)" },
        { prompt: "A boy speaks the truth 2 out of 3 times. He throws a fair die and says the number is greater than 4. Find the probability that it really is greater than 4.", answer: "\\(\\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "bd70bf5c-474c-4869-9b04-8eafa383bc9c",
      traps: [
        {
          title: "Using the truth chance twice",
          body: "When the event did not happen, the report comes from a lie, so \\(P(A \\mid E_2)\\) is 1 minus the truth chance. Putting the truth chance in both routes gives the wrong total.",
        },
        {
          title: "A prior of one half by habit",
          body: "The prior is the chance of the event itself. For a heart drawn from a pack it is a quarter, not a half: only something like a fair coin gives a half.",
        },
        {
          title: "Stopping at the truth chance",
          body: "The answer is not the chance that he tells the truth. A rare event reported by a fairly honest person can still be unlikely, because most reports of it are lies about the common case.",
        },
      ],
    },
  ],
};
