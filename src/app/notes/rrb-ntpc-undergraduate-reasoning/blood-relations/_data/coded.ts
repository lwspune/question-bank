import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RBR_CODED_NOTE: SubtopicNote = {
  subtopicName: "Coded Relations",
  title: "Coded Relations",
  oneLineDefinition:
    "Symbols stand for relations, such as A @ B for 'A is the mother of B'; turn every link of the chain into a plain sentence, draw the tree, and build the asked relation from the second person back to the first.",
  whyItMatters:
    "Twenty-six questions in the bank, 23 MODERATE and 3 EASY: coded chains whose answer stays inside one family line, such as sister, mother's mother or father's sister. Each prints four symbols with their meanings and a chain of five or six people, and asks how one of them is related to another.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurbrco-decode",
      name: "Decode every link into a sentence first",
      intuition:
        "The symbols change from shift to shift, so there is nothing to memorise about them. What works is a fixed habit: rewrite each symbol as its sentence, and the coded question becomes a plain one. Often three of the people turn out to be children of one couple, and the answer is just brother, sister or mother.",
      definition:
        "1. Copy the four meanings in a short column: symbol, then the relation word.\n" +
        "2. Split the chain at every symbol. 'P @ Q # R' is two links, 'P @ Q' and 'Q # R': each middle person ends one link and starts the next.\n" +
        "3. Write each link as 'left person is the (word) of right person'. The left person is always the one described.\n" +
        "4. Draw the tree with the sibling and spouse rules from Direct Relations.\n" +
        "5. Start at the second person of the question and walk to the first.\n" +
        "6. **Fast route:** a link such as 'is the son of' or 'is the sister of' fixes the gender of its left person. The asker's gender alone often strikes two options before the tree is drawn.",
      authoredExample: {
        prompt:
          "In a certain code language, A # B means 'A is the brother of B', A % B means 'A is the mother of B', A & B means 'A is the husband of B' and A @ B means 'A is the daughter of B'. How is K related to N if 'K @ L & M % P # N'?",
        steps: [
          "K @ L: K is the daughter of L. L & M: L is the husband of M, so M is K's mother.",
          "M % P: M is the mother of P. P # N: P is the brother of N, so N is also a child of L and M.",
          "K and N share both parents, and K is a daughter. So K is N's sister.",
        ],
        answer: "Sister",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, A + B means 'A is the son of B', A \\(\\times\\) B means 'A is the wife of B', A \\(\\div\\) B means 'A is the father of B' and A = B means 'A is the sister of B'. How is R related to W if 'R + S \\(\\times\\) T \\(\\div\\) V = W'?",
        steps: [
          "R is the son of S, and S is the wife of T, so T is R's father.",
          "T is the father of V, and V is the sister of W, so W is T's child too.",
          "R is a son of the same father, so R is W's brother.",
        ],
        answer: "Brother",
      },
      practiceSet: [
        {
          prompt:
            "In a certain code language, P @ Q means 'P is the father of Q' and P # Q means 'P is the sister of Q'. Write the chain 'X # Y @ Z' as two plain sentences.",
          answer: "X is the sister of Y. Y is the father of Z.",
        },
        {
          prompt:
            "In a certain code language, A ! B means 'A is the mother of B' and A ? B means 'A is the brother of B'. How is J related to L if 'J ! K ? L'?",
          answer: "Mother",
        },
        {
          prompt:
            "In a certain code language, A * B means 'A is the son of B', A ^ B means 'A is the wife of B' and A % B means 'A is the father of B'. How is D related to G if 'D * E ^ F % G'?",
          answer: "Brother",
          method: "E is F's wife, so F is D's father; F is also G's father, and D is a son.",
        },
        {
          prompt: "In a coded chain, one link says 'M is the daughter of N'. Whose gender does this link fix?",
          answer: "Only M's: M is female.",
        },
      ],
      pyqExampleId: "9c01d4a6-a63b-4f9b-9668-7795fc42de76",
      traps: [
        {
          title: "Giving a symbol its usual meaning",
          body:
            "Each question sets its own meanings. Across the shifts the same plus sign stood for sister, brother, son, husband and wife, so read the meanings afresh every time.",
        },
        {
          title: "Reading a link backwards",
          body:
            "'P @ Q' describes P, not Q. Writing 'Q is the mother of P' where the code says 'P is the mother of Q' flips every step after it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurbrco-back",
      name: "Build the answer from the target back to the asker",
      intuition:
        "The options are chains such as 'Mother's father's father'. Such a chain is a walk: it starts at the person after 'related to' and names each person met on the way to the asker. Write one word a step and the answer builds itself, in the right order.",
      definition:
        "1. Find the target: the person after 'related to'.\n" +
        "2. From the target, take one step toward the asker and write the word for the person you reach: mother or father one row up, son or daughter one row down, brother or sister on the same row.\n" +
        "3. From that person take the next step and add the next word: target's mother's father.\n" +
        "4. Stop at the asker. The words in order are the answer.\n" +
        "5. A brother or sister step right at the target can be skipped when the next step goes to the shared parent: the target's sibling's mother is the target's mother.\n" +
        "6. **Fast route:** the last word is the asker's own gender word and the first word is the target's first link. Match both ends and usually one option is left.",
      authoredExample: {
        prompt:
          "In a certain code language, A ^ B means 'A is the father of B', A ! B means 'A is the son of B', A ~ B means 'A is the mother of B' and A = B means 'A is the brother of B'. How is K related to O if 'K ^ L ^ M ~ N = O'?",
        steps: [
          "Decode: K is the father of L, L is the father of M, M is the mother of N, N is the brother of O.",
          "Start at O. N is O's brother, so their mother M is O's mother: first word 'Mother'.",
          "M's father is L: 'Mother's father'. L's father is K: 'Mother's father's father'.",
        ],
        answer: "Mother's father's father",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, A # B means 'A is the daughter of B', A @ B means 'A is the wife of B', A & B means 'A is the father of B' and A * B means 'A is the brother of B'. How is V related to Z if 'V @ W & X & Y * Z'?",
        steps: [
          "Y is Z's brother, so X, Y's father, is Z's father.",
          "W is X's father, and V is W's wife, so V is X's mother.",
          "From Z: father, then his mother.",
        ],
        answer: "Father's mother",
      },
      practiceSet: [
        {
          prompt:
            "Starting at Rina, the walk goes to her mother and then to that woman's brother, Amit. How is Amit related to Rina?",
          answer: "Mother's brother",
        },
        {
          prompt:
            "In a certain code language, A ? B means 'A is the mother of B' and A ^ B means 'A is the father of B'. How is P related to R if 'P ? Q ^ R'?",
          answer: "Father's mother",
        },
        {
          prompt:
            "In a certain code language, A ~ B means 'A is the daughter of B'. How is G related to E if 'G ~ F ~ E'?",
          answer: "Daughter's daughter",
          method: "From E, one step down to the daughter F, then one more step down to her daughter G.",
        },
        {
          prompt: "X is Y's mother's mother's brother. Is X a man or a woman?",
          answer: "A man: the last word of the chain is X's own.",
        },
      ],
      pyqExampleId: "18b4ed08-0c75-4ec5-99b1-dcdc889e0349",
      traps: [
        {
          title: "Writing the words in the wrong order",
          body:
            "Mother's father and father's mother are two different grandparents, and both are printed as options. The first word is always the step nearest the target.",
        },
        {
          title: "Naming a step by the person you leave",
          body:
            "Each word names the person you reach. Stepping from a boy up to his mother gives 'mother', not 'son'.",
        },
        {
          title: "Starting the walk at the asker",
          body:
            "A walk from the asker gives the reverse chain, such as daughter's son where the answer is mother's father. Begin at the person after 'related to'.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurbrco-side",
      name: "Father's side or mother's side, sister's or brother's",
      intuition:
        "Father's sister and mother's sister are both aunts, and the options print both. The side is set by the gender of the parent on the path, and that gender usually comes from a different link in the chain: a 'husband of', 'mother of' or 'son of' somewhere else.",
      definition:
        "1. Find the person who joins the target to the asker: a parent for an aunt or uncle, a brother or sister for a niece or nephew.\n" +
        "2. Fix that person's gender from any link that describes them: mother, wife, daughter or sister make a woman; father, husband, son or brother make a man.\n" +
        "3. A woman there gives mother's or sister's; a man gives father's or brother's.\n" +
        "4. The asker's own word comes last: father's sister for an aunt, sister's daughter for a niece.\n" +
        "5. One-word forms: a parent's sister is an aunt and a parent's brother an uncle; a brother's or sister's son is a nephew and daughter a niece; a parent's brother's or sister's child is a cousin.\n" +
        "6. **Fast route:** these options often differ only in the side. Settle that one gender and the answer is fixed.",
      authoredExample: {
        prompt:
          "In a certain code language, A + B means 'A is the sister of B', A \\(\\times\\) B means 'A is the husband of B', A \\(\\div\\) B means 'A is the mother of B' and A = B means 'A is the son of B'. How is D related to H if 'D + E \\(\\times\\) F \\(\\div\\) G + H'?",
        steps: [
          "Decode: D is the sister of E, E is the husband of F, F is the mother of G, G is the sister of H.",
          "G and H share their mother F, and E is F's husband, so E is H's father. 'Husband' fixed E as a man.",
          "D is E's sister, so D is H's father's sister.",
        ],
        answer: "Father's sister",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, A ! B means 'A is the brother of B', A ^ B means 'A is the wife of B', A ~ B means 'A is the father of B' and A * B means 'A is the daughter of B'. How is P related to S if 'P * Q ! R ~ S'?",
        steps: [
          "R is S's father, and Q is R's brother, so Q is S's father's brother.",
          "P is Q's daughter, so P is S's father's brother's daughter, a cousin.",
        ],
        answer: "Father's brother's daughter",
      },
      practiceSet: [
        {
          prompt:
            "In a certain code language, A @ B means 'A is the brother of B', A # B means 'A is the wife of B' and A & B means 'A is the father of B'. How is N related to M if 'N @ K # L & M'?",
          answer: "Mother's brother",
          method: "K is the wife of M's father L, so K is M's mother.",
        },
        {
          prompt:
            "In a certain code language, A ^ B means 'A is the daughter of B' and A + B means 'A is the brother of B'. How is X related to Z if 'X ^ Y + Z'?",
          answer: "Brother's daughter (niece)",
        },
        {
          prompt: "Which single word names a mother's sister's son?",
          answer: "Cousin",
        },
        {
          prompt: "R is the son of Q, and Q is the sister of T. How is R related to T?",
          answer: "Sister's son (nephew)",
        },
      ],
      pyqExampleId: "3fb2df21-910a-461c-ba03-c57af6ea3951",
      traps: [
        {
          title: "Guessing the side from the letter",
          body:
            "Nothing in a letter says man or woman. The side comes from a link that describes the joining parent, and that link may sit at the other end of the chain.",
        },
        {
          title: "Fixing both words from one gender",
          body:
            "In father's sister, 'father' depends on the parent and 'sister' on the asker. They are two people, so make two checks.",
        },
        {
          title: "Calling a cousin a brother",
          body:
            "A mother's sister's son shares no parent with the target. He is a cousin, so an option reading 'Brother' is wrong even when the gender fits.",
        },
      ],
    },
  ],
};
