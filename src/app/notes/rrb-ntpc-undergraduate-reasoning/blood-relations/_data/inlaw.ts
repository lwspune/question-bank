import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RBR_INLAW_NOTE: SubtopicNote = {
  subtopicName: "Coded In-Law Relations",
  title: "Coded In-Law Relations",
  oneLineDefinition:
    "A coded chain whose path passes through a husband or wife: decode it as usual, find the couple, and name the step across the marriage as wife or husband in the answer chain.",
  whyItMatters:
    "Twenty-six questions in the bank, 21 MODERATE and 5 EASY. Ten have a two-word answer across a printed marriage, seven leave the marriage to be read from a shared child, and nine have three- or four-word answers such as wife's mother's father. Wife's brother alone is the answer to six of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurbrin-spouse",
      name: "One marriage on the path",
      intuition:
        "When the walk from the target to the asker crosses a couple, the in-law words appear. The step across the couple is named like any other step, by the person you reach: wife or husband. So 'wife's brother' means: from the target to his wife, then to her brother.",
      definition:
        "1. Decode the links and draw the tree, with each couple side by side.\n" +
        "2. Walk from the target to the asker. Crossing a couple gives 'wife' if you reach a woman and 'husband' if you reach a man.\n" +
        "3. A marriage at the target's end makes the answer start with Wife's or Husband's; a marriage at the asker's end makes it end with wife or husband.\n" +
        "4. Keep the two families apart: the wife's brother is not the target's brother, and the brother's wife is not the target's sister.\n" +
        "5. **Fast route:** if a link makes the target someone's husband, the answer starts with Wife's, so every option starting with any other word is out.",
      authoredExample: {
        prompt:
          "In a certain code language, A @ B means 'A is the brother of B', A # B means 'A is the son of B', A & B means 'A is the father of B' and A % B means 'A is the wife of B'. How is M related to Q if 'M @ N # O & P % Q'?",
        steps: [
          "Decode: M is the brother of N, N is the son of O, O is the father of P, P is the wife of Q.",
          "M, N and P are all children of O, and M is a man, so M is P's brother.",
          "From Q: his wife P, then her brother M.",
        ],
        answer: "Wife's brother",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, A + B means 'A is the sister of B', A \\(\\times\\) B means 'A is the husband of B' and A \\(\\div\\) B means 'A is the daughter of B'. How is E related to H if 'E + F \\(\\times\\) H'?",
        steps: ["F is H's husband, and E is F's sister.", "From H: husband, then his sister."],
        answer: "Husband's sister",
      },
      practiceSet: [
        {
          prompt:
            "In a certain code language, A @ B means 'A is the husband of B' and A # B means 'A is the sister of B'. How is J related to L if 'J @ K # L'?",
          answer: "Sister's husband",
        },
        {
          prompt:
            "In a certain code language, A ! B means 'A is the father of B' and A ? B means 'A is the wife of B'. How is S related to U if 'S ! T ? U'?",
          answer: "Wife's father",
        },
        {
          prompt:
            "In a certain code language, A ~ B means 'A is the son of B' and A ^ B means 'A is the wife of B'. How is P related to R if 'P ^ Q ~ R'?",
          answer: "Son's wife",
          method: "From R, down to the son Q, then across to his wife P.",
        },
        {
          prompt: "An answer reads 'Brother's wife'. From the target, which person is reached first?",
          answer: "The target's brother.",
        },
      ],
      pyqExampleId: "13159e28-d85b-42a4-9c59-75a58e302c89",
      traps: [
        {
          title: "Naming the marriage step by the target's gender",
          body:
            "The word across a marriage is the spouse you reach. A man's step across is 'wife', a woman's is 'husband'; writing the target's own word gives husband's where the answer needs wife's.",
        },
        {
          title: "Merging the two families",
          body:
            "A wife's brother belongs to the wife's family. Calling him the target's brother, or the target's brother-in-law's brother, puts him in the wrong family.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurbrin-other",
      name: "The marriage read from a shared child",
      intuition:
        "Some chains never print the marriage. 'V is the mother of E' and 'E is the daughter of R' name two parents of E, so R is the father and R and V are husband and wife. These rows look as if a link is missing; it is there, in the child they share.",
      definition:
        "1. When two links name two different parents of the same child, those two are a couple.\n" +
        "2. The second parent is the opposite gender of the first: in these questions a child has one mother and one father.\n" +
        "3. The same holds through brothers and sisters: if V is the mother of W, and U, W's sister, is the daughter of T, then T is W's father too.\n" +
        "4. Write the couple into the tree, then walk from the target as usual.\n" +
        "5. **Fast route:** the moment one person appears as a parent in two links that meet at one child, mark the marriage. Never answer 'cannot be determined' for it.",
      authoredExample: {
        prompt:
          "In a certain code language, A @ B means 'A is the mother of B', A # B means 'A is the son of B' and A & B means 'A is the sister of B'. How is K related to N if 'K & L @ M # N'?",
        steps: [
          "Decode: K is the sister of L, L is the mother of M, M is the son of N.",
          "L and N are both parents of M, and L is the mother, so N is the father and L is N's wife.",
          "From N: his wife L, then her sister K.",
        ],
        answer: "Wife's sister",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, A ^ B means 'A is the father of B', A % B means 'A is the daughter of B' and A + B means 'A is the brother of B'. How is F related to J if 'F + G ^ H % J'?",
        steps: [
          "G is H's father and H is J's daughter, so J is H's mother and G's wife.",
          "F is G's brother. From J: husband G, then his brother F.",
        ],
        answer: "Husband's brother",
      },
      practiceSet: [
        {
          prompt: "M is the father of N. N is the son of P, and P is not M. How is P related to M?",
          answer: "Wife",
        },
        {
          prompt:
            "In a certain code language, A @ B means 'A is the mother of B' and A ! B means 'A is the daughter of B'. How is X related to Z if 'X @ Y ! Z'?",
          answer: "Wife",
          method: "Y has X as mother and Z as a parent, so Z is the father and X is his wife.",
        },
        {
          prompt:
            "In a certain code language, A ~ B means 'A is the father of B' and A * B means 'A is the daughter of B'. How is C related to E if 'C ~ D * E'?",
          answer: "Husband",
        },
        {
          prompt:
            "In a certain code language, A ? B means 'A is the son of B', A # B means 'A is the mother of B' and A @ B means 'A is the father of B'. How is R related to U if 'R @ S # T ? U'?",
          answer: "Wife's father",
          method: "S is T's mother and U is T's other parent, so S is U's wife and R is her father.",
        },
      ],
      pyqExampleId: "7b44c594-9cc3-4747-9b7a-76a204ecdb95",
      traps: [
        {
          title: "Calling an unprinted marriage unknown",
          body:
            "When two links name two parents of one child, the marriage is fixed. Choosing 'cannot be determined' there gives away a mark the question does hold.",
        },
        {
          title: "Giving the second parent the same gender",
          body:
            "If one parent of a child is the mother, the other named parent is the father. Making both mothers sends the walk to the wrong side of the family.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurbrin-long",
      name: "Three- and four-word in-law answers",
      intuition:
        "Answers such as 'Son's wife's father's brother' are the same walk, only longer. Time goes when the four options are read word by word; check the first and the last word of each option first and most of them fall away.",
      definition:
        "1. Walk from the target to the asker, one word a step: mother or father up, son or daughter down, brother or sister across a family, wife or husband across a marriage.\n" +
        "2. Write the words as you go and keep every one. The options print the full chain, so a tidy word like 'sister-in-law' will not match.\n" +
        "3. Count the words: one for each person after the target, the asker included. 'Brother's wife's father' has two people between the target and the asker.\n" +
        "4. Keep a brother or sister step in the middle of the walk; skip it only at the target's end when the next step goes to the shared parent.\n" +
        "5. **Fast route:** the last word is the asker's own word, and the first word is the target's first link. Two options rarely share both ends.",
      authoredExample: {
        prompt:
          "In a certain code language, A @ B means 'A is the wife of B', A # B means 'A is the brother of B', A & B means 'A is the father of B' and A % B means 'A is the son of B'. How is P related to T if 'P @ Q # R & S % T'?",
        steps: [
          "Decode: P is the wife of Q, Q is the brother of R, R is the father of S, S is the son of T.",
          "R and T are both parents of S, so T is R's wife.",
          "From T: husband R, his brother Q, Q's wife P.",
        ],
        answer: "Husband's brother's wife",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, A ! B means 'A is the daughter of B', A ^ B means 'A is the husband of B', A ~ B means 'A is the mother of B' and A + B means 'A is the sister of B'. How is K related to O if 'K + L ~ M ^ N ! O'?",
        steps: [
          "N is O's daughter, and M is N's husband.",
          "L is M's mother, and K is L's sister.",
          "From O: daughter, her husband, his mother, her sister.",
        ],
        answer: "Daughter's husband's mother's sister",
      },
      practiceSet: [
        {
          prompt:
            "From the target, the walk goes to his wife, then to her father, then to that man's brother, who is the asker. Write the answer.",
          answer: "Wife's father's brother",
        },
        {
          prompt:
            "In a certain code language, A @ B means 'A is the brother of B', A # B means 'A is the wife of B' and A & B means 'A is the son of B'. How is P related to S if 'P @ Q # R & S'?",
          answer: "Son's wife's brother",
        },
        {
          prompt:
            "In a certain code language, A ~ B means 'A is the father of B', A ^ B means 'A is the daughter of B' and A + B means 'A is the husband of B'. How is G related to K if 'G ~ H + J ^ K'?",
          answer: "Daughter's husband's father",
          method: "From K, down to the daughter J, across to her husband H, up to his father G.",
        },
        {
          prompt:
            "An answer reads 'Brother's wife's father'. How many people stand between the target and the asker on the path?",
          answer: "Two: the brother and his wife.",
        },
      ],
      pyqExampleId: "2535244c-23e4-4607-bfa6-6762dd1002e1",
      traps: [
        {
          title: "Shortening a long chain to an in-law word",
          body:
            "Brother's wife's brother has no neat single word, and the options print it whole. Keep every step of the walk and match the full chain.",
        },
        {
          title: "Dropping a sibling step in the middle",
          body:
            "A brother or sister step can be skipped only at the target's end, when the next step goes to the shared parent. In the middle of the walk it is a real step: a mother's brother's wife is not a mother's wife.",
        },
      ],
    },
  ],
};
