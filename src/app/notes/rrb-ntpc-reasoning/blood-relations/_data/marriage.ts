import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RBR_MARRIAGE_NOTE: SubtopicNote = {
  subtopicName: "Relations Through Marriage",
  title: "Relations Through Marriage",
  oneLineDefinition:
    "Coded chains whose answer passes through a husband or wife, such as wife's brother or son's wife's father, named one word per link from the second person.",
  whyItMatters:
    "Eleven questions in the bank, 10 MODERATE and 1 EASY, from ten of the 24 shifts: the largest share of MODERATE rows in the chapter. The answers run up to four words and the printed options often share their first words, so one slip near the end of the path costs the mark.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrbrrm-spouse",
      name: "A spouse's relative or a relative's spouse",
      intuition:
        "'Wife's brother' and 'brother's wife' use the same two words in the opposite order, and they are different people: one is a man, the other a woman. The order is the order of the steps from the second person. Wife's brother means go to the wife first, then to her brother.",
      definition:
        "- **Wife's brother:** the brother of the man's wife, a brother-in-law. **Brother's wife:** the wife of his brother, a sister-in-law.\n" +
        "- Wife's mother and husband's mother are both mothers-in-law; a daughter's husband is a son-in-law; a son's wife is a daughter-in-law.\n" +
        "- Where the spouse link sits in the chain tells you where the marriage word goes. If it is the link next to the second person, the answer starts with 'wife's' or 'husband's'. If it is the link next to the first person, the answer ends with 'wife' or 'husband'.\n" +
        "- **Fast route:** find the husband or wife symbol in the chain first. Its place alone cuts the options that put the marriage word at the wrong end.",
      authoredExample: {
        prompt:
          "In a code, A @ B means 'A is the brother of B' and A % B means 'A is the husband of B'. How is P related to R in 'P @ Q % R'? How is R related to P?",
        steps: [
          "Q % R: Q is R's husband. Start at R: 'husband's'.",
          "P @ Q: P is Q's brother, so P is R's husband's brother.",
          "Seen from P, the steps run the other way: P's brother Q, then Q's wife R.",
        ],
        answer: "P is R's husband's brother; R is P's brother's wife.",
      },
      selfCheckExample: {
        prompt:
          "In a code, A & B means 'A is the wife of B' and A @ B means 'A is the brother of B'. How is K related to M in 'K & L @ M'?",
        steps: [
          "Start at M. L @ M: L is M's brother: 'brother's'.",
          "K & L: K is L's wife, so the path ends in 'wife'.",
        ],
        answer: "Brother's wife",
      },
      practiceSet: [
        {
          prompt: "Are a woman's husband's sister and her sister's husband the same person?",
          answer: "No. The first is a woman, the second a man.",
        },
        {
          prompt:
            "In a code, A # B means 'A is the son of B' and A % B means 'A is the wife of B'. How is X related to Z in 'X % Y # Z'?",
          answer: "Son's wife (daughter-in-law)",
        },
        {
          prompt: "M is the mother of N, and N is the wife of O. How is M related to O?",
          answer: "Wife's mother (mother-in-law)",
        },
        {
          prompt:
            "In a code, A + B means 'A is the sister of B' and A & B means 'A is the husband of B'. How is P related to R in 'P + Q & R'?",
          answer: "Husband's sister",
          method: "Q is R's husband and P is Q's sister.",
        },
      ],
      pyqExampleId: "34b81db2-6ab7-4309-839d-1c4f7c40ae90",
      traps: [
        {
          title: "Swapping the order of the words",
          body:
            "Wife's brother is her brother; brother's wife is his wife. Both are printed side by side in RRB options. Read the path from the second person and keep the words in the order you take the steps.",
        },
        {
          title: "Using a blood word for an in-law",
          body:
            "A wife's mother is a mother-in-law, not a mother. When 'Mother' and 'Wife's mother' are both printed, the marriage link in the chain decides it, and a chain with a wife link never gives plain 'Mother' for the wife's parent.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrbrrm-long",
      name: "Long in-law chains, one word per link",
      intuition:
        "Answers four words long look hard, but each word comes from one link. Start at the second person, decode the link that touches them, add a word, and move one link to the left. Where two links name the same couple's children, merge them into one word.",
      definition:
        "- Count the links between the two people: the answer has that many words, fewer when links merge.\n" +
        "- Build from the second person, adding each new word to the end: 'J's wife', then 'J's wife's father', and so on.\n" +
        "- **Merge siblings:** 'D is the daughter of F' and 'F is the father of G' make D G's sister, one word, not 'father's daughter'.\n" +
        "- **Merge couples:** a mother's husband is a father, so 'mother's husband's' shortens to 'father's'.\n" +
        "- **Fast route:** options in these rows usually agree on their first words and differ near the end, so check the last two links hardest: they decide between endings like 'brother's daughter' and 'brother's wife'.",
      authoredExample: {
        prompt:
          "In a code, A # B means 'A is the sister of B', A @ B means 'A is the son of B', A % B means 'A is the husband of B' and A & B means 'A is the mother of B'. How is K related to O in 'K @ L # M & N % O'?",
        steps: [
          "Start at O. N % O: N is O's husband: 'husband's'.",
          "M & N: M is N's mother: 'husband's mother's'.",
          "L # M: L is M's sister: 'husband's mother's sister's'.",
          "K @ L: K is L's son, a male, which ends the path.",
        ],
        answer: "Husband's mother's sister's son",
      },
      selfCheckExample: {
        prompt:
          "In a code, A + B means 'A is the daughter of B', A @ B means 'A is the father of B' and A % B means 'A is the wife of B'. How is P related to S in 'P + Q @ R % S'?",
        steps: [
          "Start at S. R % S: R is S's wife: 'wife's'.",
          "Q @ R: Q is R's father: 'wife's father's'.",
          "P + Q: P is Q's daughter, so P and R are sisters. Merge: 'wife's sister'.",
        ],
        answer: "Wife's sister",
      },
      practiceSet: [
        {
          prompt:
            "P is the brother of Q, Q is the wife of R and R is the son of T. How is P related to T?",
          answer: "Son's wife's brother",
        },
        {
          prompt:
            "A is the father of B, B is the wife of C and C is the brother of D. How is A related to D?",
          answer: "Brother's wife's father",
        },
        {
          prompt:
            "E is the daughter of F, F is the father of G and G is the husband of H. How is E related to H?",
          answer: "Husband's sister",
          method: "E and G are both F's children, so the two links merge into 'sister'.",
        },
        {
          prompt:
            "K is the mother of L, L is the husband of M and N is the brother of M. How is K related to N?",
          answer: "Sister's husband's mother",
        },
      ],
      pyqExampleId: "4afcaddf-6866-4fdf-966b-0b4c9630169d",
      traps: [
        {
          title: "Dropping the last link",
          body:
            "A four-link chain needs every link decoded. Stopping one link short leaves a path one word too short, and an option that starts with the same words is still wrong.",
        },
        {
          title: "Leaving a merge undone",
          body:
            "A father's daughter who is not the person themselves is a sister, and a mother's husband is a father. The options print the short form, so an unmerged path such as 'wife's father's daughter' matches nothing.",
        },
      ],
    },
  ],
};
