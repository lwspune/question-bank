import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RBR_CHAINS_NOTE: SubtopicNote = {
  subtopicName: "Relation Chains",
  title: "Relation Chains",
  oneLineDefinition:
    "A relation question hides a short family tree inside a chain of links, written in a symbol code or spoken by one person; break the chain into single links (parent, child, sibling, spouse), place each on the tree, then read the route from the person asked about.",
  whyItMatters:
    "All 12 questions of the chapter sit on this page. Nine are symbol chains from the 2024 shifts: eight ask how one person is related to another and one asks which expression gives a stated relation. Three are spoken chains from the 2025 shifts. Every chain has two to five links, and the four MODERATE questions are all symbol chains of four or five links.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrbrch-tree",
      name: "Single links on a small family tree",
      intuition:
        "However long the sentence, every relation in these questions is built from four kinds of link: a parent, a child, a sibling or a spouse. Draw each person once. Put a parent one row above the child, brothers and sisters side by side on one row, and a husband and wife side by side, joined. Once every link is on the paper, the answer is just the route between two names.",
      definition:
        "1. Split the chain into single links, each between two people.\n" +
        "2. Place each link: a parent goes one row up, a child one row down, a sibling or a spouse on the same row.\n" +
        "3. Brothers and sisters share both parents, so when the chain moves to a sibling, carry the parents across. A father's wife is read as the mother.\n" +
        "4. Write a gender only when a word fixes it: father, mother, son, daughter, brother, sister, husband, wife. Parent, child, sibling and spouse fix nothing, and a link fixes the gender of its first person only.\n" +
        "5. Name the route from the person asked about. The common names:\n" +
        "- **Uncle:** a father's or mother's brother. **Aunt:** a father's or mother's sister.\n" +
        "- **Nephew** and **niece:** a brother's or sister's son and daughter.\n" +
        "- **Cousin:** a child of an uncle or an aunt. **Grandfather** and **grandmother:** a parent's father and mother.\n" +
        "- **Fast route:** count generations first. The count says which row the answer sits on (two up is a grandparent, one up a parent, uncle or aunt, level a sibling, spouse or cousin, one down a child, nephew or niece), and that alone often strikes two options.",
      formula: {
        label: "Generations between the first and the last person",
        latex: "\\(g = p-c\\)",
        symbols: [
          { symbol: "\\(g\\)", meaning: "generations the first person stands above the last (a negative value means below)" },
          { symbol: "\\(p\\)", meaning: "links of the form 'is the father or mother of'" },
          { symbol: "\\(c\\)", meaning: "links of the form 'is the son or daughter of'; sibling and spouse links count zero" },
        ],
      },
      authoredExample: {
        prompt:
          "R is the mother of K. K is the brother of N. N is the father of W. How is R related to W?",
        steps: [
          "Count first: R to K is a parent link, K to N a sibling link, N to W a parent link, so \\(g = 2-0 = 2\\). R is a grandparent of W.",
          "K and N are brothers, so they share parents: R is N's mother too.",
          "N is W's father, so R is the mother of W's father. 'Mother' fixes R as a woman.",
        ],
        answer: "W's father's mother: R is W's grandmother on the father's side",
      },
      selfCheckExample: {
        prompt:
          "H is the son of J, and J is the sister of D, who is a man. How is D related to H?",
        steps: [
          "J is a sister, so J is a woman, and J is H's mother.",
          "D is J's brother, so D is the brother of H's mother.",
        ],
        answer: "H's mother's brother: D is H's maternal uncle",
      },
      practiceSet: [
        {
          prompt:
            "A is the father of B, and B is the father of C. How many generations above C is A, and what is A to C?",
          answer: "Two generations: A is C's father's father, C's grandfather",
        },
        {
          prompt:
            "P is the daughter of Q, and Q is the son of S. How is S related to P?",
          answer:
            "S is a parent of P's father, so S is P's grandparent; no word fixes S's gender, so S may be the grandfather or the grandmother",
        },
        {
          prompt:
            "M and N are siblings, and N is the mother of T. M is a woman. How is M related to T?",
          answer: "T's mother's sister: M is T's maternal aunt",
        },
        {
          prompt:
            "K is the wife of L, and L is the father of Z. How is K related to Z?",
          answer: "K is the wife of Z's father, read as Z's mother",
        },
      ],
      traps: [
        {
          title: "Fixing a gender no word gives",
          body:
            "'A is the brother of B' tells you A is a man and says nothing about B. Write B's gender only when a later link (B is a father, B is a wife) fixes it. When two options differ only in a gender the chain never gives, look again for the link that settles it before you choose.",
        },
        {
          title: "Counting a sibling or spouse link as a generation",
          body:
            "Brothers, sisters, husbands and wives stand on the same row. Only parent and child links move up or down, so a chain of four links with two sibling links moves at most two rows.",
        },
        {
          title: "Calling a cousin a brother",
          body:
            "The son of your father's brother is on your own row but has different parents, so he is your cousin. Same generation means brother or sister only when the route passes through your own parents.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrbrch-spoken",
      name: "Unwinding a spoken chain from the speaker",
      intuition:
        "A spoken chain wraps a simple relation in a long phrase such as 'the son of the wife of my father's only son'. Do not read it from the front. Start at the word 'my', turn the two words next to it into one relation, and keep folding outward one step at a time. Each step is a link of the kind you already place on a tree.",
      definition:
        "1. Find the anchor: 'my', or the speaker's name.\n" +
        "2. Take the phrase that touches the anchor and turn it into one word: my father's mother is my grandmother on the father's side.\n" +
        "3. Fold outward one step at a time: the son of that grandmother, the wife of that son, and so on, writing one word after each step.\n" +
        "4. The word **only** lets a step land on a person you already have. My grandmother's only son is my father; my mother's father's only daughter is my mother; my father's only son is the speaker himself when the speaker is a man.\n" +
        "5. When a step comes back to the speaker, keep going from the speaker: the husband of my mother's only daughter is the husband of a woman speaker.\n" +
        "- **Fast route:** count generations from the speaker (up for a parent, down for a child) and read the gender off the last relation word. Level with the speaker and a son means a brother. This is safe only when the route passes through the speaker's own parents; if it passes through an uncle or an aunt, level means cousin.",
      authoredExample: {
        prompt:
          "Introducing a man, Nisha said, \"He is the husband of the only daughter of my father's wife.\" How is the man related to Nisha?",
        steps: [
          "Start at 'my': my father's wife is my mother.",
          "The only daughter of my mother: Nisha is herself a daughter of her mother, so the only daughter is Nisha.",
          "The husband of Nisha is the man.",
        ],
        answer: "He is Nisha's husband",
      },
      selfCheckExample: {
        prompt:
          "Pointing to a boy, Meera said, \"He is the son of the only brother of my mother.\" How is the boy related to Meera?",
        steps: [
          "My mother's only brother is my maternal uncle.",
          "The son of an uncle is on Meera's row but has different parents.",
        ],
        answer: "The boy is Meera's cousin",
      },
      practiceSet: [
        {
          prompt:
            "Pointing to a girl, Arun said, \"She is the daughter of my father's only son.\" How is the girl related to Arun?",
          answer: "His daughter: Arun is a man, so his father's only son is Arun himself",
        },
        {
          prompt:
            "A woman said of a man, \"He is the only son of my mother's father.\" How is the man related to her?",
          answer: "Her mother's brother: he is her maternal uncle",
        },
        {
          prompt:
            "Pointing to a boy, Tara, a woman, said, \"His father is my father's only son.\" How is the boy related to Tara?",
          answer: "Her brother's son: the boy is Tara's nephew",
        },
        {
          prompt:
            "Sunil said of a woman, \"She is the mother of my father's only brother.\" How is the woman related to Sunil?",
          answer: "His father's mother: she is Sunil's grandmother on the father's side",
        },
      ],
      pyqExampleId: "1c860377-3a11-4c2e-9779-8228dc15585f",
      traps: [
        {
          title: "Reading the phrase from the front",
          body:
            "'The son of the wife of the only son of my father's mother' cannot be pictured from its first word. Start at 'my' and fold outward; the first person you name is the last one the sentence mentions.",
        },
        {
          title: "Treating a woman as her father's only son",
          body:
            "A woman's father's only son is her brother, not herself. The step collapses back to the speaker only when the speaker is a man.",
        },
        {
          title: "Missing a chain that comes back to the speaker",
          body:
            "When a woman says 'my mother's only daughter', she means herself, not a sister: 'only' leaves no other daughter. Keep folding outward from the speaker herself.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrbrch-decode",
      name: "Decoding a symbol chain link by link",
      intuition:
        "A code question gives each relation a symbol, then strings people and symbols together. Each symbol joins only the two letters on either side of it, so the chain is just a list of single links. Decode them one at a time, put each on the tree, and only then ask how the first letter stands to the last.",
      definition:
        "1. Copy the code beside the chain, one meaning per symbol. Read every link in the code's direction: in 'A @ B', A is the one described.\n" +
        "2. Decode each symbol with only its two neighbours: in 'P @ Q # R', the links are P @ Q and Q # R.\n" +
        "3. Place each link on a small tree, carrying parents across sibling links and joining a couple when a child is shared: if M is the father of N and N is also the son of Y, then Y is N's mother and M's wife.\n" +
        "4. Read the answer as a description of the person asked about, the first name in 'how is P related to T'.\n" +
        "- **Fast route:** read the first link alone. It fixes the first person's gender and often the answer's last word (a mother, a sister). Strike the options with the wrong gender, then count generations to strike the wrong rows. The middle links usually only confirm.",
      authoredExample: {
        prompt:
          "In a certain code, 'A @ B' means 'A is the son of B', 'A # B' means 'A is the sister of B', 'A & B' means 'A is the wife of B' and 'A % B' means 'A is the father of B'. How is X related to Y if 'X # M % N @ Y'?",
        steps: [
          "X # M: X is M's sister. M % N: M is N's father. N @ Y: N is Y's son.",
          "N's father is M and Y is another parent of N, so Y is N's mother and M's wife.",
          "X is the sister of M, and M is Y's husband.",
        ],
        answer: "X is Y's husband's sister (Y's sister-in-law)",
      },
      selfCheckExample: {
        prompt:
          "In a certain code, 'P & Q' means 'P is the mother of Q', 'P @ Q' means 'P is the brother of Q' and 'P # Q' means 'P is the daughter of Q'. How is D related to G if 'D & E @ F # G'?",
        steps: [
          "D & E: D is E's mother. E @ F: E is F's brother, so D is F's mother too.",
          "F # G: F is G's daughter, so G is F's other parent, her father.",
        ],
        answer: "D is G's wife",
      },
      practiceSet: [
        {
          prompt:
            "If 'A % B' means 'A is the son of B' and 'A @ B' means 'A is the brother of B', how is R related to T in 'R @ S % T'?",
          answer: "R is T's son: R is S's brother and S is T's son, and brothers share parents",
        },
        {
          prompt:
            "If 'A @ B' means 'A is the mother of B' and 'A & B' means 'A is the sister of B', how is K related to M in 'K & L @ M'?",
          answer: "K is M's mother's sister, M's maternal aunt",
        },
        {
          prompt:
            "If 'A % B' means 'A is the father of B', 'A & B' means 'A is the husband of B' and 'A # B' means 'A is the mother of B', how is C related to F in 'C % D & E # F'?",
          answer: "C is F's father's father, F's grandfather on the father's side",
        },
        {
          prompt:
            "If 'A @ B' means 'A is the daughter of B', what does 'P @ Q' fix about Q's gender?",
          answer: "Nothing: Q is P's parent and may be the father or the mother",
        },
      ],
      pyqExampleId: "72ee4fb6-d467-4195-a7bb-cc2d1d7c4364",
      traps: [
        {
          title: "Reading a code link backwards",
          body:
            "If 'A % B' means 'A is the father of B', then 'K % L' makes K the father, never L. Keep every link in the direction the code states.",
        },
        {
          title: "Answering for the wrong person",
          body:
            "'How is P related to T' asks for a word that describes P. If P is T's mother's sister, the answer is 'mother's sister'; 'sister's son' describes T and is the reverse relation.",
        },
        {
          title: "Dropping the shared parent at a sibling link",
          body:
            "When the chain says R is S's brother and S is T's father, R is a son of S's parents, not of S. Carry the parents across every sibling link before reading the next one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrbrch-expression",
      name: "Finding the expression that gives a relation",
      intuition:
        "Sometimes the question turns round: it states the relation and asks which coded expression says it. Break the stated relation into single links, starting from the person it describes, and write one symbol per link. Or test the options from the front, since the first symbol alone strikes most of them.",
      definition:
        "1. Rewrite the relation as links from the person it describes: 'X is Z's mother's father' means X is the father of someone, who is the mother of Z.\n" +
        "2. Give the middle person a letter and write each link in code, in order: X, father's symbol, the middle letter, mother's symbol, Z.\n" +
        "3. Match that to the options.\n" +
        "- **Fast route:** look only at the first symbol of each option. It must be the symbol of the first link (father, in the example). Strike the rest, then check the last symbol against the last link.",
      authoredExample: {
        prompt:
          "In a certain code, 'A @ B' means 'A is the husband of B', 'A # B' means 'A is the son of B', 'A & B' means 'A is the sister of B' and 'A % B' means 'A is the mother of B'. Which expression means 'P is R's sister's son'? (a) P # Q % R (b) P # Q & R (c) P & Q # R (d) P @ Q & R",
        steps: [
          "Links from P: P is the son of Q, and Q is the sister of R.",
          "The first symbol must be '#' (son). That strikes (c) and (d).",
          "The second link must be '&' (sister): (a) has '%', so it goes.",
        ],
        answer: "(b) P # Q & R",
      },
      selfCheckExample: {
        prompt:
          "Using 'A + B' for 'A is the father of B' and 'A @ B' for 'A is the sister of B', write an expression that means 'K is M's father's sister', with L as the father.",
        steps: [
          "Links from K: K is the sister of L, and L is the father of M.",
          "Sister is '@' and father is '+'.",
        ],
        answer: "K @ L + M",
      },
      practiceSet: [
        {
          prompt:
            "With 'A @ B' meaning 'A is the brother of B' and 'A # B' meaning 'A is the mother of B', which expression means 'S is the brother of U's mother': S @ T # U or S # T @ U?",
          answer: "S @ T # U: S is T's brother and T is U's mother",
        },
        {
          prompt:
            "With 'A & B' meaning 'A is the wife of B' and 'A % B' meaning 'A is the father of B', write an expression for 'D is the wife of F's father', with E as the father.",
          answer: "D & E % F",
        },
        {
          prompt:
            "With 'A # B' meaning 'A is the daughter of B' and 'A @ B' meaning 'A is the husband of B', what does 'G # H @ J' say about G and J?",
          answer: "G is J's daughter: G is H's daughter and H is J's husband, so J is G's mother",
        },
      ],
      pyqExampleId: "5fa33d21-be21-449f-b143-b2ff3c841aab",
      traps: [
        {
          title: "Starting the expression from the wrong person",
          body:
            "'X is Z's mother's father' describes X, so the expression begins with X and X's own link (father). Starting from Z writes the relation the wrong way round.",
        },
        {
          title: "Stopping at the first matching symbol",
          body:
            "Two options often share the first symbol. After the first strike, check every remaining link before you mark the answer.",
        },
        {
          title: "Swapping 'mother's father' and 'father's mother'",
          body:
            "Read the possessive from the far end: Z's mother's father is the father of Z's mother, a man one row above her. Z's father's mother is a woman on the father's side.",
        },
      ],
    },
  ],
};
