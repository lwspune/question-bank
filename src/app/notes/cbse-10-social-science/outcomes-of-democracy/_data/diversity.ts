import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_OD_DIVERSITY_NOTE: SubtopicNote = {
  subtopicName: "Accommodation of Social Diversity",
  title: "Accommodation of Social Diversity",
  oneLineDefinition:
    "Democracies can handle social differences and conflicts peacefully, provided the majority works with the minority and majority rule never becomes rule by one community.",
  whyItMatters:
    "14 questions, 12 of them from board papers of 2022 to 2026. The board asked for the two conditions, how democracy brings harmony, the Indian example and, in 2026, a cartoon on many demands.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxod-two-conditions",
      name: "The two conditions",
      intuition:
        "If one group always wins because of who its members are born as, the others stop believing in the vote. Both conditions guard against that.",
      definition:
        "Sri Lanka reminds us that a democracy must meet two conditions.\n" +
        "- **One:** democracy is not simply rule by majority opinion. The majority must work with the minority so that government reflects the general view. Majority and minority opinions are not permanent.\n" +
        "- **Two:** rule by majority must not become rule by a **majority community** of religion, race or language. In each decision or election, different persons and groups can form the majority.\n" +
        "- A person barred from ever being in the majority because of birth is not accommodated at all.",
      formula: {
        label: "The test",
        latex: "\\text{Majority works with minority} + \\text{Anyone can be in a majority}",
      },
      authoredExample: {
        prompt: "In a country the government always gives every top post to people of the largest language group. Which conditions fail, and why?",
        steps: [
          "The majority is not working with the minority, so the government does not reflect the general view.",
          "Rule by majority has become rule by one language community.",
          "Speakers of other languages can never join the ruling majority on this point, because it is decided by birth.",
        ],
        answer: "Both conditions fail, so the democracy stops accommodating the other groups.",
      },
      selfCheckExample: {
        prompt: "A group loses a vote on a park today and wins one on a school next year. Why is this healthy?",
        steps: ["The same people are not always on the losing side.", "Majority and minority opinions keep changing."],
        answer: "Because every citizen gets a chance to be in the majority at some time.",
      },
      practiceSet: [
        { prompt: "Which country's example warns that these conditions are needed?", answer: "Sri Lanka." },
        { prompt: "Are majority and minority opinions fixed for ever in a healthy democracy?", answer: "No. They are not permanent." },
      ],
      pyqExampleId: "2856d6e4-fbbd-4ab9-b3e9-39cf50c93be2",
      traps: [
        {
          title: "Writing majority rule as the condition",
          body: "Majority rule is not enough. The condition is that the majority works with the minority and is not fixed by religion, race or language.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxod-harmony",
      name: "Peaceful and harmonious life",
      intuition:
        "Differences do not go away because people vote. What changes is that they are argued out instead of fought out.",
      definition:
        "- Belgium successfully **negotiated differences** among its ethnic populations.\n" +
        "- Democracies usually develop a **procedure to conduct competition**, which lowers the chance of tensions turning explosive or violent.\n" +
        "- **No society can fully and permanently resolve conflicts.** But people can learn to respect differences and evolve ways to negotiate them.\n" +
        "- Democracy is best suited to this, while non-democratic regimes often turn a blind eye to differences or suppress them.\n" +
        "- A government that hears many demands and tries to adjust among them shows the same strength.",
      formula: {
        label: "Harmony chain",
        latex: "\\text{Procedure} \\rightarrow \\text{Negotiation} \\rightarrow \\text{Less violence}",
      },
      authoredExample: {
        prompt: "Farmers, traders and students all press a government for money in the same year. How does a democracy deal with this, and what is gained?",
        steps: [
          "It lets each group state its demand openly.",
          "It weighs the demands through discussion and follows a set procedure to decide.",
          "Since each group was heard, the chance of anger turning violent is lower, though not everyone gets all they asked.",
        ],
        answer: "Demands are heard and adjusted by procedure, which reduces conflict without removing it.",
      },
      selfCheckExample: {
        prompt: "How do non-democratic regimes usually treat internal social differences?",
        steps: ["They do not have the same need to negotiate.", "They ignore them or suppress them."],
        answer: "They often turn a blind eye to them or suppress them.",
      },
      practiceSet: [
        { prompt: "Which country is the NCERT example of successful negotiation between ethnic groups?", answer: "Belgium." },
        { prompt: "Can a democracy end all conflicts permanently?", answer: "No. It can only develop ways to handle them peacefully." },
      ],
      pyqExampleId: "b88fbe6c-f99d-4420-bc06-2900c708b7f7",
      traps: [
        {
          title: "Claiming democracy avoids all conflict",
          body: "In cartoon and option questions, avoidance of social conflicts is wrong. The strength is that various demands are considered and accommodated.",
        },
      ],
    },
  ],
};
