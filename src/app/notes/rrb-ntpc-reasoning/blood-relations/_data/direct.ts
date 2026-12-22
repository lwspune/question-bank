import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RBR_DIRECT_NOTE: SubtopicNote = {
  subtopicName: "Direct Relations",
  title: "Direct Relations",
  oneLineDefinition:
    "Three or four plain statements such as 'C is the son of F. F is the sister of E', solved by putting each person on a small family tree as you read.",
  whyItMatters:
    "Nine questions in the bank, all EASY, from eight of the 24 shifts. With about 54 seconds a question and a third of a mark lost on a wrong answer, these are the quickest marks in the chapter, and they are lost on a gender nobody stated or an answer read the wrong way round.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrbrdr-tree",
      name: "Putting people on a tree: levels, gender and couples",
      intuition:
        "A family tree has one row for each generation. Parents sit one row above their children, and a husband and wife sit side by side on the same row with their children below them. If every person in the question has a row and a gender, the relation can be read straight off the tree.",
      definition:
        "- Turn each statement into one line on the tree. 'C is the son of F' puts F **one row above** C and marks C as male.\n" +
        "- **Same row:** brothers, sisters, husband and wife, cousins. **One row up:** father, mother. **One row down:** son, daughter. **Two rows:** grandparents and grandchildren.\n" +
        "- A husband and wife **share the children**. 'S is married to R' and 'S is the father of Q' make R the mother of Q.\n" +
        "- A gender comes only from a word that carries it: son, brother, husband, father are male; daughter, sister, wife, mother are female. 'Child', 'parent' and 'married to' carry none.\n" +
        "- **Fast route:** count the rows between the two people, then add the gender of the person asked about. Two rows down and male is a grandson, whichever path joins them.",
      authoredExample: {
        prompt:
          "V is married to W. V is the mother of Y. Y has a brother named Z. How is W related to Z?",
        steps: [
          "V is a mother, so V is the woman of the couple and W is her husband.",
          "A couple shares the children, so W is Y's father.",
          "Z is Y's brother, so Z has the same parents. W is one row above Z and male.",
        ],
        answer: "Father",
      },
      selfCheckExample: {
        prompt:
          "H is the father of J. J is the father of K. L is the wife of H. How is L related to K?",
        steps: [
          "L is H's wife, so L is the mother of H's son J.",
          "J is K's father, so L is two rows above K, through K's father.",
          "L is female: K's father's mother.",
        ],
        answer: "Father's mother (paternal grandmother)",
      },
      practiceSet: [
        {
          prompt: "B is the daughter of C, and D is the husband of C. How is D related to B?",
          answer: "Father",
          method: "C is B's mother, and her husband shares her children.",
        },
        {
          prompt:
            "E is the son of F. F is the son of G. H is the wife of G. How is H related to E?",
          answer: "Father's mother (grandmother)",
        },
        {
          prompt:
            "M and N are a married couple and P is their daughter. Q is the son of P. How is Q related to M?",
          answer: "Daughter's son (grandson)",
          method: "M's own gender does not matter: Q is two rows below M and male.",
        },
        {
          prompt: "R is the father of S. Is S a boy or a girl?",
          answer: "It cannot be told.",
          method: "'Father of' gives R's gender only. S needs a word such as son or daughter.",
        },
      ],
      pyqExampleId: "010c72f8-1f19-45e5-89b8-568fcd136b17",
      traps: [
        {
          title: "Answering the relation the wrong way round",
          body:
            "'How is C related to H?' asks what C is to H. If the tree shows H as C's grandmother, the answer is grandson, not grandmother. Say it as a sentence, 'C is H's ...', before you tap an option.",
        },
        {
          title: "Taking a gender from a name or a letter",
          body:
            "A letter such as K or a name such as Kc carries no gender. Only a relation word does, and 'K is the child of L' gives none. If the options need K's gender and no line gives it, look again: another line in the question usually does.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrbrdr-siblings",
      name: "Brothers and sisters share both parents",
      intuition:
        "A brother or sister link joins two people on the same row who have the same parents. So the moment a question gives the parent of one sibling, every other sibling has that parent too. Most direct questions hinge on this one copy across.",
      definition:
        "- 'A is the brother of B' means A and B have **the same parents** and A is male. It says nothing about B's gender.\n" +
        "- A parent of one sibling is a parent of all of them, and so is a grandparent.\n" +
        "- 'D has a daughter X and a son M' makes X and M siblings.\n" +
        "- A parent's brother or sister is an aunt or uncle; the children of two siblings are cousins.\n" +
        "- **Fast route:** draw the siblings on one line and hang the parents above the whole line once, not above each child.",
      authoredExample: {
        prompt:
          "Ma is the son of Ka, a man. Ma is the brother of Su. Su is the mother of Ni. How is Ka related to Ni?",
        steps: [
          "Ma and Su are siblings, so Ma's father Ka is Su's father too.",
          "Su is Ni's mother, so Ka is two rows above Ni, through Ni's mother.",
          "Ka is a man: Ni's mother's father.",
        ],
        answer: "Mother's father (maternal grandfather)",
      },
      selfCheckExample: {
        prompt:
          "X and Y are sisters. Z is the mother of Y. W is the son of X. How is Z related to W?",
        steps: [
          "X and Y are sisters, so Z is X's mother as well.",
          "X is W's mother, so Z is W's mother's mother.",
        ],
        answer: "Mother's mother (maternal grandmother)",
      },
      practiceSet: [
        {
          prompt: "P is the brother of Q, and R is the father of Q. How is P related to R?",
          answer: "Son",
        },
        {
          prompt: "S is the sister of T, and T is the daughter of U. How is S related to U?",
          answer: "Daughter",
        },
        {
          prompt: "A is the brother of B, and C is the son of B. How is A related to C?",
          answer: "Uncle: C's father's brother or mother's brother",
          method: "No line gives B's gender, so the side cannot be fixed.",
        },
        {
          prompt:
            "D has a son E and a daughter F. G is the son of F. How is E related to G?",
          answer: "Mother's brother (maternal uncle)",
        },
      ],
      pyqExampleId: "1c301a61-eb1e-4046-b8a6-4600f86191fb",
      traps: [
        {
          title: "Reading a brother link as two brothers",
          body:
            "'A is the brother of B' makes A male and leaves B open. B can be a sister. Give B a gender only when another line names one.",
        },
        {
          title: "Stopping at the sibling",
          body:
            "From 'A is the brother of B and B is the son of C', the question 'How is A related to C?' wants son. Answering 'brother' or 'nephew' stops before the copy across to C's children.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrbrdr-path",
      name: "Naming the answer as a path from the second person",
      intuition:
        "RRB writes its options as a path of words, such as 'Wife's mother's sister'. Each word is one step on the tree. Start at the second person in the question, take one step at a time towards the first, and say each step's word: the words in order are the answer.",
      definition:
        "- For 'How is A related to E?', **start at E**. 'Wife's mother's sister' means: E's wife, then her mother, then that woman's sister, who is A.\n" +
        "- Each word is one step: across a marriage (wife's, husband's), up (father's, mother's), down (son's, daughter's) or along a row (brother's, sister's).\n" +
        "- The **last word is A's own relation**, so it must carry A's gender.\n" +
        "- A person who married in brings a whole family: 'E is the husband of U, and S is U's mother' makes S E's wife's mother, his mother-in-law.\n" +
        "- **Fast route:** cut the options whose last word has the wrong gender, then those whose first word starts on the wrong side of E.",
      authoredExample: {
        prompt:
          "Ra is the brother of Mo. Mo is the mother of Ki. Ki is the husband of Ja. How is Ra related to Ja?",
        steps: [
          "Start at Ja. Ja's husband is Ki: 'husband's'.",
          "Ki's mother is Mo: 'husband's mother's'.",
          "Mo's brother is Ra, a male, which ends the path.",
        ],
        answer: "Husband's mother's brother",
      },
      selfCheckExample: {
        prompt:
          "F is the wife of G. H is the sister of F. J is the son of H. How is J related to G?",
        steps: [
          "Start at G. G's wife is F: 'wife's'.",
          "F's sister is H: 'wife's sister's'.",
          "H's son is J, a male: the last word is son.",
        ],
        answer: "Wife's sister's son",
      },
      practiceSet: [
        {
          prompt: "K is the husband of L, and M is the father of L. How is M related to K?",
          answer: "Wife's father (father-in-law)",
        },
        {
          prompt: "N is the wife of O, and P is the brother of O. How is P related to N?",
          answer: "Husband's brother",
        },
        {
          prompt: "Q is the son of R, and S is the wife of Q. How is S related to R?",
          answer: "Son's wife (daughter-in-law)",
        },
        {
          prompt: "T is the daughter of U, and V is the husband of T. How is V related to U?",
          answer: "Daughter's husband (son-in-law)",
        },
      ],
      pyqExampleId: "5454a6c2-6bf8-4121-b7c3-4c59ec7cee9c",
      traps: [
        {
          title: "Building the path from the wrong person",
          body:
            "For 'How is A related to E?' the path starts at E and ends at A. Started at A, the same tree gives A's view of E, such as 'sister's daughter's husband', which names E, not A.",
        },
        {
          title: "A last word of the wrong gender",
          body:
            "If A is a sister in the question, the answer ends in a female word such as sister, mother or wife. An option ending in brother or father is wrong before you check anything else.",
        },
      ],
    },
  ],
};
