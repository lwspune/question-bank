import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RBR_DIRECT_NOTE: SubtopicNote = {
  subtopicName: "Direct Relations",
  title: "Direct Relations",
  oneLineDefinition:
    "Plain sentences say who is whose father, sister or wife; draw them as a small family tree, one generation a row, and read the asked relation from the second person back to the first.",
  whyItMatters:
    "Twelve questions in the bank, all EASY, and twelve of the 32 shifts ask one, always beside a coded question. Nearly every one hides a single link that is never written: brothers and sisters share their parents, and a parent's husband or wife is the other parent.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurbrdi-parents",
      name: "Siblings share parents, and a parent's spouse is the other parent",
      intuition:
        "The statements are short, but they skip a step on purpose. 'Y is the brother of J' does not say who J's parents are, yet if G is Y's father, G is J's father too. 'Q is the mother of P' and 'Q is the wife of S' together make S the father of P. These two moves close almost every chain on this page.",
      definition:
        "1. Write each person as a letter or a short name. Put a married couple side by side and their children one row below.\n" +
        "2. **Sibling rule:** a brother or sister of someone has the same parents. Put them on the same row under the same couple.\n" +
        "3. **Spouse rule:** the husband or wife of a parent is the child's other parent. The exam assumes this every time.\n" +
        "4. One row up is a parent, two rows up a grandparent, the same row a brother, sister or spouse.\n" +
        "5. 'How is X related to Y?' asks what X is to Y. Start at Y and walk to X.\n" +
        "6. **Fast route:** before drawing anything, look for the two people who share a parent or a spouse. That join is usually the only hard step.",
      authoredExample: {
        prompt:
          "M is the sister of B. B is the son of H. H is the husband of L. How is L related to M?",
        steps: [
          "B is the son of H, and H is the husband of L, so L is B's mother (spouse rule).",
          "M is B's sister, so M has the same parents as B (sibling rule).",
          "So L is M's mother.",
        ],
        answer: "Mother",
      },
      selfCheckExample: {
        prompt:
          "Ravi is the brother of Sita. Sita is the daughter of Gopal. Meena is the wife of Gopal. Arun is the brother of Meena. How is Arun related to Ravi?",
        steps: [
          "Gopal and his wife Meena are Sita's parents, so they are Ravi's parents too.",
          "Arun is Meena's brother, so he is Ravi's mother's brother.",
        ],
        answer: "Mother's brother",
      },
      practiceSet: [
        {
          prompt: "P is the father of Q. Q is the sister of R. How is P related to R?",
          answer: "Father",
        },
        {
          prompt: "K is the wife of T. T is the father of V. V is the brother of W. How is K related to W?",
          answer: "Mother",
          method: "T is the father of V and W, and K is T's wife.",
        },
        {
          prompt: "A is the mother of B. B is the brother of C. C is the father of D. How is A related to D?",
          answer: "Father's mother",
        },
        {
          prompt:
            "Lata is the daughter of Mohan. Mohan is the husband of Usha. Kiran is the father of Usha. How is Kiran related to Lata?",
          answer: "Mother's father",
          method: "Usha is Mohan's wife, so she is Lata's mother, and Kiran is her father.",
        },
      ],
      pyqExampleId: "8fb8777f-76f6-4afb-b7e5-b597ed11445b",
      traps: [
        {
          title: "Reading the question from the wrong end",
          body:
            "'How is X related to Y?' asks what X is to Y, so the walk starts at Y. Starting at X gives the reverse relation: son where the answer is father, niece where it is aunt.",
        },
        {
          title: "Leaving a sibling without parents",
          body:
            "When G is Y's father and Y is J's brother, G is J's father as well. A chain that looks broken is usually missing exactly this step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurbrdi-gender",
      name: "A later statement fixes a gender",
      intuition:
        "A letter has no gender. 'X is the son of S' tells you X is a boy but nothing about S. If a later sentence says T is the father of X, then S, X's other parent, must be the mother. The options often print both sides of the family, so this one fact decides the answer.",
      definition:
        "1. A word fixes the gender of the person it describes and of nobody else. In 'P is the brother of W', P is male; W can be either.\n" +
        "2. Male words: father, son, brother, husband. Female words: mother, daughter, sister, wife.\n" +
        "3. 'X is the son of S' leaves S open. Look for a sentence that names X's other parent: if that one is the father, S is the mother, and the other way round.\n" +
        "4. A husband's partner is a wife, and a wife's partner is a husband.\n" +
        "5. Before you answer, check that every person on the path whose gender the options need has one.\n" +
        "6. **Fast route:** the first person's own word strikes options at once. If X is someone's sister, every option ending in brother, father, son or husband is out.",
      authoredExample: {
        prompt:
          "D is the son of M. N is the father of D. K is the brother of M. How is K related to D?",
        steps: [
          "'D is the son of M' leaves M's gender open.",
          "N is D's father, so M, D's other parent, is the mother.",
          "K is M's brother, so K is D's mother's brother. Without the second sentence, M could have been the father and the answer father's brother.",
        ],
        answer: "Mother's brother",
      },
      selfCheckExample: {
        prompt:
          "Y is the daughter of Z. Z is the husband of W. V is the sister of W. How is V related to Y?",
        steps: [
          "Z is a husband, so Z is Y's father and his wife W is Y's mother.",
          "V is W's sister, so V is Y's mother's sister.",
        ],
        answer: "Mother's sister",
      },
      practiceSet: [
        {
          prompt: "E is the son of G. G is the wife of H. Is G the mother or the father of E?",
          answer: "The mother: G is a wife.",
        },
        {
          prompt: "R is the brother of S. S is the daughter of T. U is the wife of T. How is U related to R?",
          answer: "Mother",
        },
        {
          prompt: "C is the son of B. B is the husband of A. F is the sister of A. How is F related to C?",
          answer: "Mother's sister",
          method: "B is a husband, so B is C's father and A is C's mother.",
        },
        {
          prompt: "In the sentence 'P is the brother of W', whose gender is fixed?",
          answer: "Only P's. P is male; W could be a man or a woman.",
        },
      ],
      pyqExampleId: "6b579a00-8745-435d-9ab2-240ca2e84df2",
      traps: [
        {
          title: "Giving a gender to the second person of a sentence",
          body:
            "'P is the brother of W' makes P a man and says nothing about W. Treating W as a brother too turns a mother's side answer into a father's side one.",
        },
        {
          title: "Assuming a named parent is the father",
          body:
            "'X is the son of S' does not make S a man. Find the sentence that names X's other parent before choosing between the mother's side and the father's side.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurbrdi-inlaw",
      name: "In-law answers across a marriage",
      intuition:
        "When the walk from the second person to the first crosses a marriage, the answer is an in-law. RRB prints most of these as chains such as 'Daughter's husband' rather than single words such as son-in-law, so know both forms and turn one into the other on sight.",
      definition:
        "- Daughter's husband is a son-in-law; son's wife is a daughter-in-law.\n" +
        "- A wife's or husband's father is a father-in-law; a wife's or husband's mother is a mother-in-law.\n" +
        "- A wife's sister, a husband's sister and a brother's wife are each a sister-in-law.\n" +
        "- A wife's brother, a husband's brother and a sister's husband are each a brother-in-law.\n" +
        "- **Method:** find the couple on the path. Walk from the second person to the first and say each step aloud, the marriage step as 'wife' or 'husband'.\n" +
        "- **Fast route:** a one-word in-law can mean two or three chains, so turn it into the chain the options use before you match.",
      authoredExample: {
        prompt:
          "A is the father of B. B is the sister of C. D is the husband of B. How is D related to A?",
        steps: [
          "B is A's child, and 'sister' makes B a daughter.",
          "D is the husband of A's daughter.",
          "So D is A's daughter's husband, his son-in-law.",
        ],
        answer: "Daughter's husband",
      },
      selfCheckExample: {
        prompt:
          "P is the mother of Q. Q is the son of R. S is the brother of P. How is S related to R?",
        steps: [
          "P is Q's mother and R is Q's other parent, so P is R's wife.",
          "S is P's brother, so S is R's wife's brother.",
        ],
        answer: "Wife's brother",
      },
      practiceSet: [
        {
          prompt: "K is the wife of L. M is the father of K. How is M related to L?",
          answer: "Wife's father (father-in-law)",
        },
        {
          prompt: "T is the son of V. W is the wife of T. How is W related to V?",
          answer: "Son's wife (daughter-in-law)",
        },
        {
          prompt: "Which single word names a sister's husband?",
          answer: "Brother-in-law",
        },
        {
          prompt: "R is the mother of S. S is the wife of T. V is the father of T. How is R related to V?",
          answer: "Son's wife's mother",
          method: "T is V's son, S is his wife, and R is her mother.",
        },
      ],
      pyqExampleId: "cf55b543-0efa-4568-84a8-dcfc22cc78b7",
      traps: [
        {
          title: "Reading wife's brother as brother's wife",
          body:
            "The order of the words is the order of the steps. A man's wife's brother is a man from his wife's family; his brother's wife is a woman who married into his own. Both are printed as options.",
        },
        {
          title: "Matching a one-word in-law to the first chain that fits",
          body:
            "Sister-in-law can be a wife's sister, a husband's sister or a brother's wife. Walk the actual path and match the chain, not the single word.",
        },
      ],
    },
  ],
};
