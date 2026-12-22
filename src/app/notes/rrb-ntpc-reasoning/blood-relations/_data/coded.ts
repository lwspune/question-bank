import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RBR_CODED_NOTE: SubtopicNote = {
  subtopicName: "Coded Relations",
  title: "Coded Relations",
  oneLineDefinition:
    "A key such as 'A + B means A is the sister of B' and a chain such as 'K + L × M', decoded one symbol at a time onto a family tree.",
  whyItMatters:
    "Twenty-eight questions in the bank, 21 MODERATE and 7 EASY, from 19 of the 24 shifts: the largest group in the chapter. Every one prints a new symbol key, so nothing can be learnt by heart, but the same four moves solve all of them: decode, find the hidden parent, start from the second person, and settle which side of the family the answer is on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrbrcr-decode",
      name: "Decoding a symbol chain one link at a time",
      intuition:
        "A chain like 'D @ F + G' is two plain statements joined together. Each symbol sits between two letters and makes one sentence about them: what the left letter is to the right letter. Turn every symbol back into its sentence and the question becomes a direct relations question.",
      definition:
        "- Copy the key in short form first (+ sister, @ son, # wife). The same symbol means something else in the next question, so never carry a key over.\n" +
        "- Split the chain at each symbol. 'D @ F + G' is 'D is the son of F' and 'F is the sister of G'. Every letter except the two ends appears in two statements.\n" +
        "- 'A + B' always says what **A is to B**: the letter on the left is the one described.\n" +
        "- The symbol gives the gender of the **left** letter only. With + as sister, 'X + Y' makes X female and leaves Y open. A husband or wife link is the exception: it fixes both people.\n" +
        "- **Fast route:** when the two people asked about stand next to each other or one letter apart in the chain, decode only those links.",
      authoredExample: {
        prompt:
          "In a code, A @ B means 'A is the father of B', A # B means 'A is the sister of B' and A & B means 'A is the wife of B'. How is K related to N in 'K & L @ M # N'?",
        steps: [
          "K & L: K is the wife of L.",
          "L @ M: L is the father of M.",
          "M # N: M is the sister of N, so N is also L's child.",
          "K is the wife of N's father, so K is N's mother.",
        ],
        answer: "Mother",
      },
      selfCheckExample: {
        prompt:
          "In a code, A % B means 'A is the son of B', A & B means 'A is the husband of B' and A + B means 'A is the brother of B'. How is P related to S in 'P + Q % R & S'?",
        steps: [
          "P + Q: P is the brother of Q. Q % R: Q is the son of R. R & S: R is the husband of S.",
          "S is R's wife, so S is the mother of Q, and of Q's brother P.",
          "P is male: S's son.",
        ],
        answer: "Son",
      },
      practiceSet: [
        {
          prompt:
            "In a code, A # B means 'A is the mother of B' and A @ B means 'A is the brother of B'. How is X related to Z in 'X # Y @ Z'?",
          answer: "Mother",
        },
        {
          prompt:
            "In a code, A + B means 'A is the daughter of B' and A % B means 'A is the husband of B'. How is P related to R in 'P + Q % R'?",
          answer: "Daughter",
          method: "Q is P's parent and R's husband, so R is P's mother.",
        },
        {
          prompt:
            "In a code, A & B means 'A is the father of B'. What does 'M & N' tell you about N's gender?",
          answer: "Nothing. It makes M male and N M's child.",
        },
        {
          prompt:
            "In a code, A @ B means 'A is the sister of B' and A # B means 'A is the father of B'. How is L related to K in 'K @ L # M'?",
          answer: "Brother",
          method: "L is a father, so L is male, and K is L's sister.",
        },
      ],
      pyqExampleId: "08d328a1-7726-49c5-b2e9-1d3b5e63cb4e",
      traps: [
        {
          title: "Carrying a key over from the last question",
          body:
            "In one shift + meant 'is the sister of'; in another it meant 'is the mother of'. Read the key of every question afresh, even when the symbols look the same.",
        },
        {
          title: "Reading a link backwards",
          body:
            "'G + H' with + as daughter says G is H's daughter. It does not say H is G's daughter. The left letter is always the one being described.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrbrcr-gender",
      name: "The hidden parent and the gender a later link gives",
      intuition:
        "Most chains never state the one link you need. A sibling link copies parents across, a mother in one link and a parent in another make a couple, and a person's gender often appears only in a later link where that person stands on the left. Read the whole chain before you name anyone.",
      definition:
        "- **Copy across siblings:** if R is the brother of K and L is R's father, L is K's father too.\n" +
        "- **Find the hidden couple:** 'V is the mother of K' and 'K is the daughter of T' make T K's father and V's husband, though no link says so.\n" +
        "- **Gender from later:** in 'P + K @ C' with @ as daughter, K's gender comes from 'K @ C', the link where K is on the left.\n" +
        "- A wife or husband link gives both genders at once: the wife is female and the husband male.\n" +
        "- **Fast route:** the answer's last word needs only the asked person's gender. Find that in the chain first and cut the options that disagree.",
      authoredExample: {
        prompt:
          "In a code, A # B means 'A is the mother of B', A % B means 'A is the sister of B' and A & B means 'A is the father of B'. How is Y related to W in 'W # X % Y & Z'?",
        steps: [
          "W # X: W is the mother of X.",
          "X % Y: X is the sister of Y, so Y is also W's child.",
          "Y & Z: Y is the father of Z, so Y is male.",
          "Y is a male child of W.",
        ],
        answer: "Son",
      },
      selfCheckExample: {
        prompt:
          "In a code, A + B means 'A is the daughter of B' and A # B means 'A is the mother of B'. In 'P + Q # R', how is R related to P?",
        steps: [
          "P + Q: P is Q's daughter. Q # R: Q is R's mother.",
          "P and R are both Q's children, so they are siblings.",
          "No link gives R's gender, so the word cannot be fixed.",
        ],
        answer: "Brother or sister (R's gender is not given)",
      },
      practiceSet: [
        {
          prompt:
            "In a code, A @ B means 'A is the wife of B'. What are the genders of P and Q in 'P @ Q'?",
          answer: "P is female and Q is male.",
          method: "A wife link fixes both people.",
        },
        {
          prompt:
            "In a code, A % B means 'A is the mother of B' and A + B means 'A is the daughter of B'. How is T related to S in 'S % R + T'?",
          answer: "Husband",
          method: "S is R's mother and T is R's other parent, so T is R's father and S's husband.",
        },
        {
          prompt:
            "In a code, A # B means 'A is the brother of B' and A & B means 'A is the son of B'. How is L related to N in 'L # M & N'?",
          answer: "Son",
        },
        {
          prompt:
            "In a code, A + B means 'A is the son of B' and A @ B means 'A is the sister of B'. How is Q related to R in 'P @ Q + R'?",
          answer: "Son",
          method: "The link 'Q + R' puts Q on the left and makes Q male.",
        },
      ],
      pyqExampleId: "878b2366-e400-44d0-b23d-fcf7b0c95a6d",
      traps: [
        {
          title: "Fixing a gender from the right-hand side",
          body:
            "'Y is the son of Z' says Z is a parent, nothing more. Z's gender comes only from a link where Z is on the left, or from a husband or wife link.",
        },
        {
          title: "Missing the hidden father",
          body:
            "When a child has a mother in one link and an unnamed parent in another, that second parent is the father and the mother's husband. Leaving them as two strangers hides every relation through that couple.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrbrcr-backward",
      name: "Long chains: start from the second person",
      intuition:
        "Answers like 'Mother's mother's sister' are built from the person asked about. In almost every RRB chain that person is the last letter, on the right. Start there and walk left, one link at a time, adding one word for each link.",
      definition:
        "- In 'How is P related to T if P ... T', T is at the right end. Decode the last link first: it names T's nearest relative.\n" +
        "- Each link to the left adds one word: up for a parent, along for a sibling, across for a marriage.\n" +
        "- A couple shortens the path: T's mother's husband is simply T's father, and a parent's other child is a sibling.\n" +
        "- A brother or sister stays on the same row, so father's father's brother is two rows above T, the grandfather's row.\n" +
        "- **Fast route:** count the up steps as you go. Two up means a grandparent's row, and every option on another row is out.",
      authoredExample: {
        prompt:
          "In a code, A # B means 'A is the sister of B' and A @ B means 'A is the mother of B'. How is L related to O in 'L # M @ N @ O'?",
        steps: [
          "Start at O. N @ O: N is O's mother.",
          "M @ N: M is N's mother, so M is O's mother's mother.",
          "L # M: L is M's sister: O's mother's mother's sister.",
        ],
        answer: "Mother's mother's sister",
      },
      selfCheckExample: {
        prompt:
          "In a code, A + B means 'A is the father of B', A % B means 'A is the brother of B', A & B means 'A is the husband of B' and A @ B means 'A is the mother of B'. How is P related to T in 'P + Q % R & S @ T'?",
        steps: [
          "Start at T. S @ T: S is T's mother.",
          "R & S: R is S's husband, so R is T's father.",
          "Q % R: Q is R's brother: T's father's brother.",
          "P + Q: P is Q's father, so P is R's father too: T's father's father.",
        ],
        answer: "Father's father",
      },
      practiceSet: [
        {
          prompt:
            "In a code, A @ B means 'A is the daughter of B' and A # B means 'A is the wife of B'. How is X related to Z in 'X @ Y # Z'?",
          answer: "Daughter",
          method: "Y is Z's wife, so Y's daughter X is Z's daughter.",
        },
        {
          prompt: "In a code, A + B means 'A is the father of B'. How is M related to O in 'M + N + O'?",
          answer: "Father's father",
        },
        {
          prompt:
            "In a code, A & B means 'A is the mother of B', A % B means 'A is the sister of B' and A # B means 'A is the father of B'. How is P related to S in 'P & Q % R # S'?",
          answer: "Father's mother",
          method: "R is S's father and Q his sister; Q's mother P is R's mother too.",
        },
        {
          prompt: "P is T's father's father's brother. How many rows above T does P stand?",
          answer: "Two",
          method: "The brother stays on the grandfather's row.",
        },
      ],
      pyqExampleId: "a735572e-39db-41c7-881e-ba031c0c4356",
      traps: [
        {
          title: "Counting a brother as one more row",
          body:
            "Father's father's brother is two rows above, not three. Only a parent or child link changes the row; a brother, sister, husband or wife link does not.",
        },
        {
          title: "Starting from the left end",
          body:
            "Read from P in 'P ... T' and the path describes T as seen from P, such as 'brother's son's son'. The options describe P as seen from T, so begin at T on the right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbrbrcr-sides",
      name: "Father's side or mother's side: aunts, uncles, nephews and cousins",
      intuition:
        "Many option sets differ in one word only: father's sister against mother's sister, brother's son against sister's son. The person in the middle of the path decides it. Find that person's gender in the chain and the right option is the one with that middle word.",
      definition:
        "- The parent the path passes through decides the side: through the father is the **father's side** (paternal), through the mother the **mother's side** (maternal).\n" +
        "- A parent's sibling is an aunt or uncle; a sibling's child is a niece or nephew; a parent's sibling's child is a cousin.\n" +
        "- The asked person's gender gives the last word (sister or brother); the middle person's gender gives the side. They are two separate checks.\n" +
        "- **Fast route:** look for the pair of options that differ only in the middle word, settle the middle person's gender from the chain, and the pair splits.",
      table: {
        columns: ["Path", "One-word name", "Side"],
        rows: [
          { cells: ["Father's brother", "Uncle", "Father's side"] },
          { cells: ["Father's sister", "Aunt", "Father's side"] },
          { cells: ["Mother's brother", "Uncle", "Mother's side"] },
          { cells: ["Mother's sister", "Aunt", "Mother's side"] },
          { cells: ["Brother's son", "Nephew", "Through a brother"] },
          { cells: ["Sister's son", "Nephew", "Through a sister"] },
          { cells: ["Brother's daughter", "Niece", "Through a brother"] },
          { cells: ["Sister's daughter", "Niece", "Through a sister"] },
          { cells: ["Father's brother's son or daughter", "Cousin", "Father's side"] },
          { cells: ["Mother's brother's son or daughter", "Cousin", "Mother's side"] },
        ],
        caption: "RRB prints the path, so the middle word is what the options test.",
      },
      selfCheckExample: {
        prompt:
          "In a code, A % B means 'A is the brother of B' and A & B means 'A is the mother of B'. How is K related to M in 'K % L & M'?",
        steps: [
          "L & M: L is M's mother, so the path goes through the mother.",
          "K % L: K is L's brother, a male.",
        ],
        answer: "Mother's brother (maternal uncle)",
      },
      practiceSet: [
        { prompt: "What one word names a father's sister?", answer: "Aunt (a paternal aunt)" },
        {
          prompt: "Is a mother's brother's daughter on the father's side or the mother's side?",
          answer: "The mother's side: she is a maternal cousin.",
        },
        {
          prompt: "S is the daughter of T, and T is the sister of U. How is S related to U?",
          answer: "Sister's daughter (niece)",
        },
        {
          prompt: "V is the son of W, a man, and W is the brother of X. How is V related to X?",
          answer: "Brother's son (nephew)",
        },
      ],
      pyqExampleId: "440e6b60-282b-4e3a-abb8-f4a135059837",
      traps: [
        {
          title: "Taking the side from the asked person",
          body:
            "In 'father's sister' the asked person is female, yet the side is the father's. The side always comes from the parent in the middle of the path, never from the last word.",
        },
        {
          title: "Treating every nephew as a brother's son",
          body:
            "A sister's son is a nephew too. When the options print 'Brother's son' and 'Sister's son', decide the middle person's gender from the chain; the one-word name will not split them.",
        },
      ],
    },
  ],
};
