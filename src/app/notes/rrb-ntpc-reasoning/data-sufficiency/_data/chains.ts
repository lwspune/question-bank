import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RDS_CHAINS_NOTE: SubtopicNote = {
  subtopicName: "Comparison Chains",
  title: "Comparison Chains",
  oneLineDefinition:
    "Test each statement alone, then join the two chains of comparisons at the person they share, and call the data sufficient only if the asked place holds exactly one name.",
  whyItMatters:
    "Fourteen questions in the bank, 7 EASY and 7 MODERATE, each ranking five people or things by height, age, marks or weight through two statements of the form \"X is more than Y but less than Z\". Both statements together is the key in 7 of them and not sufficient in the other 7, so the whole page is about telling those two apart in under a minute.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrdsch-order",
      name: "The testing order and the four answers",
      intuition:
        "A data sufficiency question does not want the answer. It wants to know how much of the given information you need before the answer becomes a single, certain name. So you test the statements in a fixed order and stop asking \"who is it?\" and start asking \"could it be two different people?\"",
      definition:
        "- **The four options** RRB prints: statement I alone is sufficient (and II is not); statement II alone is sufficient (and I is not); both together are needed (and neither alone works); both together are still not sufficient.\n" +
        "- **Sufficient** means the asked place can be filled by one name only. If two names still fit, the data is not sufficient.\n" +
        "1. Test statement I alone.\n" +
        "2. Test statement II alone. Put statement I out of your mind while you do it.\n" +
        "3. Only if both fail alone, join them and test again.\n" +
        "4. If the joined data still leaves two names, mark \"not sufficient\".\n" +
        "- **Speed**: a statement made only of plain comparisons (more than, less than) that leaves some people out cannot fix any place by itself, because the people it leaves out can go anywhere. Mark it not sufficient alone and move on. This does not hold for clues with the word only, such as \"taller than only two\", which fix a place on their own.\n" +
        "- The RRB form gives no option for \"either statement alone is sufficient\", and no question in the bank needs one.",
      authoredExample: {
        prompt:
          "Four rods, P, Q, R and S, have different lengths. Which rod is the longest? (I) P is longer than Q, R and S. (II) Q is longer than R.",
        steps: [
          "Statement I alone: P is longer than each of the other three rods, so P is the longest. Statement I is sufficient.",
          "Statement II alone: it compares only Q and R. P and S could be longer than both, so the longest is unknown. Statement II is not sufficient.",
          "Statement I works and statement II does not, so there is no need to join them.",
        ],
        answer: "Statement I alone is sufficient, statement II is not",
      },
      selfCheckExample: {
        prompt:
          "Four bags, W, X, Y and Z, have different weights. Which bag is the lightest? (I) W is heavier than X. (II) Y, W and Z are each heavier than X.",
        steps: [
          "Statement I alone: only W and X are compared. Y or Z could be lighter than X, so the lightest is unknown.",
          "Statement II alone: X is lighter than all three other bags, so X is the lightest.",
        ],
        answer: "Statement II alone is sufficient, statement I is not",
      },
      practiceSet: [
        {
          prompt:
            "In a data sufficiency question, neither statement alone answers it, but the two together do. Which option is the answer?",
          answer: "Both statements together are needed",
          method: "That is exactly what the \"both together\" option says.",
        },
        {
          prompt:
            "Statement I alone answers a data sufficiency question. Should you still test statement II alone before choosing an option?",
          answer: "Yes",
          method: "The option \"I alone is sufficient\" also says II alone is not, so II has to be tested.",
        },
        {
          prompt:
            "Question: who is the oldest of Amit, Bela and Chetan, who all have different ages? Statement: Amit is older than Bela and Chetan. Is this statement alone sufficient?",
          answer: "Yes, Amit is the oldest",
          method: "Amit is older than everyone else in the group.",
        },
        {
          prompt:
            "When you test statement II of a data sufficiency question on its own, how much of statement I may you use?",
          answer: "None of it",
          method: "Each statement is tested alone first; the two are joined only after both fail.",
        },
      ],
      traps: [
        {
          title: "Carrying statement I into the test of statement II",
          body:
            "Facts from statement I stay in your head while you read statement II, and II then looks sufficient when it is not. Test II as if I had never been printed.",
        },
        {
          title: "Choosing \"both together\" because both statements were read",
          body:
            "Reading both statements is part of the method, not a reason for the answer. If one statement alone already fixes the name, the answer is that statement alone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrdsch-merge",
      name: "Joining two chains at the shared person",
      intuition:
        "Each statement is a short ladder: someone above, someone below. Two ladders that share a person can be stacked into one longer ladder. The answer is sure only when the joined ladder has no side branch at the place you are asked about.",
      definition:
        "1. Write each statement as a chain with the bigger one on the left: \"M is taller than N but shorter than K\" becomes K > M > N.\n" +
        "2. Find the person both chains share and join the chains there.\n" +
        "3. Check the asked place. For the tallest, one person must be above every other person. For the second tallest, the top must be fixed and one person must be above everyone else below it.\n" +
        "4. If two people both sit above the same person but are never compared with each other, the chain has a **fork**: either could be on top, so the data is not sufficient.\n" +
        "- **Speed**: \"X is more than A and B\" puts both A and B below X, but says nothing about A against B. That is fine when the question asks about the top, and a problem only when it asks about the bottom.",
      formula: {
        label: "Joining at a shared person",
        latex: "K > M > N \\;\\text{ and }\\; P > K \\;\\Rightarrow\\; P > K > M > N",
      },
      authoredExample: {
        prompt:
          "Five rods, P, Q, R, S and U, have different lengths. Which rod is the second longest? (I) Q is shorter than S but longer than P. (II) U is longer than S, and R is shorter than P.",
        steps: [
          "Statement I alone: S > Q > P. U and R are not placed, so the second longest is unknown.",
          "Statement II alone: U > S and P > R. Q is not placed, and the two pairs are not linked, so it is unknown.",
          "Together: join at S and at P. U > S > Q > P > R, one straight chain of all five.",
          "The second place is S, and nothing can push in above it.",
        ],
        answer: "Both statements together are needed: S is the second longest",
      },
      selfCheckExample: {
        prompt:
          "Five lamps, J, K, L, M and N, give different brightness. Which lamp is the brightest? (I) K is brighter than L but dimmer than J. (II) M is brighter than L, and N is dimmer than L.",
        steps: [
          "Together: J > K > L > N, and M > L.",
          "J and M are both above L, but they are never compared. Either could be the brightest. This is a fork.",
        ],
        answer: "Both statements together are not sufficient",
      },
      practiceSet: [
        {
          prompt: "Join the chains A > B > C and D > A into one order.",
          answer: "D > A > B > C",
          method: "A is the shared person; D goes above it.",
        },
        {
          prompt:
            "Among P, Q, R and S of different heights, the statements give P > Q > R and S > Q. Can the tallest be named?",
          answer: "No",
          method: "P and S are both above Q and are never compared: a fork at the top.",
        },
        {
          prompt:
            "Among W, X, Y and Z of different heights, the statements give W > X and X > Y > Z. Who is third from the top?",
          answer: "Y",
          method: "Joined: W > X > Y > Z.",
        },
        {
          prompt:
            "Five students scored different marks. The statements give V > T > R > Q, and P scored less than R. Who scored the highest?",
          answer: "V",
          method: "P is below R, so T, R, Q and P are all below V.",
        },
      ],
      pyqExampleId: "36a9871a-921c-4128-a317-561001d5792d",
      traps: [
        {
          title: "Missing a fork because the chain looks long",
          body:
            "A chain of four people with a fifth hanging off the middle is not one ladder. Two people above the same person, never compared, leave two possible tops.",
        },
        {
          title: "Fixing second place without fixing the top",
          body:
            "To name the second tallest you need the tallest as well. If the top could be either of two people, the second place moves with it.",
        },
        {
          title: "Ordering the people inside \"more than A and B\"",
          body:
            "\"X scored more than A and B\" places A and B below X, not A above B. Do not write X > A > B; write both under X with no order between them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrdsch-missing",
      name: "The person no statement names",
      intuition:
        "If someone in the question is never mentioned, nothing stops them from being anywhere in the order: at the top, at the bottom or in between. So whichever place you are asked about, that person could take it in one order and miss it in another.",
      definition:
        "1. Before joining anything, tick each name in the question against the two statements.\n" +
        "2. If a name appears in neither statement (not even as \"all the others\"), and the question asks who holds a place in a ranking, the data is **not sufficient**. You can mark it without building the chain.\n" +
        "3. If every name appears, the check tells you nothing yet: go back to joining the chains.\n" +
        "- **Where it is safe**: rankings built from \"more than\" and \"less than\". In a seating row the rule can break: when every other seat is fixed, the unnamed person simply takes the last empty seat.",
      authoredExample: {
        prompt:
          "Five players, Asha, Bina, Chitra, Deepa and Esha, scored different runs. Who scored the fewest? (I) Asha scored more than Bina but fewer than Chitra. (II) Deepa scored more than Bina.",
        steps: [
          "Tick the names: Asha, Bina, Chitra and Deepa appear. Esha appears in neither statement.",
          "Together the statements give Chitra > Asha > Bina and Deepa > Bina, so Bina is the lowest of the four named players.",
          "Esha could have scored fewer than Bina, or more. The fewest runs could belong to Bina or to Esha.",
        ],
        answer: "Both statements together are not sufficient",
      },
      selfCheckExample: {
        prompt:
          "Four friends, Om, Pia, Raj and Sam, have different ages. Who is the youngest? (I) Om is older than Pia and Raj. (II) Sam is older than Om.",
        steps: [
          "Every name appears, so the name check does not settle it.",
          "Together: Sam > Om, and Om is older than both Pia and Raj.",
          "Pia and Raj are never compared, so either could be the youngest.",
        ],
        answer: "Both statements together are not sufficient",
      },
      practiceSet: [
        {
          prompt:
            "A question names Ravi, Sita, Tara, Uma and Vinay, all of different heights. The two statements mention only Ravi, Sita, Tara and Uma. Can the shortest be found from both together?",
          answer: "No",
          method: "Vinay is free to stand anywhere in the order.",
        },
        {
          prompt:
            "Every person in a ranking question is named in one of the two statements. Does that alone make the statements sufficient?",
          answer: "No",
          method: "It only removes one reason for failure; the joined chain must still fix the place.",
        },
        {
          prompt:
            "Five boys have different heights. Together the statements give P > Q > R > S, and the fifth boy, T, appears in neither statement. Can the tallest be named?",
          answer: "No",
          method: "T could be taller than P.",
        },
        {
          prompt:
            "Five girls have different heights. Statement I gives K > L > M > N, and statement II says J is shorter than N. Who is the tallest?",
          answer: "K",
          method: "All five are named, and the joined chain is K > L > M > N > J.",
        },
      ],
      pyqExampleId: "50aa9977-1c0f-4154-8be7-31fbedb82f1c",
      traps: [
        {
          title: "Answering from the people the statements name",
          body:
            "The chain of four named people can look complete. Count the names in the question: if it has five people, the fifth may sit anywhere, and the answer is not sufficient.",
        },
        {
          title: "Treating the name check as a yes",
          body:
            "All names present does not mean sufficient. It means only that you must now join the chains and look for a fork.",
        },
        {
          title: "Using the missing-name rule in a seating row",
          body:
            "In a row where every other seat is already fixed, the person no statement names takes the one seat left. The missing-name shortcut is safe for rankings only.",
        },
      ],
    },
  ],
};
