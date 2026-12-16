import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_BL_FAMILY_NOTE: SubtopicNote = {
  subtopicName: "Family Relations",
  title: "Family Relations",
  oneLineDefinition:
    "Turn a long chain of relation words into one word by reading it two steps at a time, name grand-relations and cousins by how many levels up and down they sit, and mark every person male or female before you count or judge a statement.",
  whyItMatters:
    "All five questions of the chapter are on this page: one EASY, three MODERATE and one HARD. Two follow a chain of relations to one word (wife, brother), one goes up to a grandparent's brother and down to a cousin, and two ask who is male or female and which statement is certain.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9blfa-steps",
      name: "Saying a relation in steps",
      intuition:
        "A long sentence like \"the son of my father's wife\" is just short steps joined together. Start from the speaker, replace the last two steps with one word, and repeat until one word is left. Draw it as a small family tree: one level for each generation, with married couples side by side.",
      definition:
        "- Start from the person the chain **belongs to** (\"my\" means the speaker).\n" +
        "- Replace **two steps with one word**: father's wife = mother, mother's son = brother (or the speaker himself), father's son's son = nephew or son.\n" +
        "- In these questions a **father's wife is the mother** and a **mother's husband is the father**.\n" +
        "- Draw a tree: **parents above**, children below, husband and wife on the **same line**.\n" +
        "- Children of the same parents are **brothers and sisters**, so their parents are shared.",
      formula: {
        label: "Two steps make one",
        latex: "\\text{father's wife} = \\text{mother}, \\quad \\text{mother's son} = \\text{brother}",
      },
      authoredExample: {
        prompt: "Pointing to a girl, Ravi says, \"She is the daughter of my mother's only son.\" How is the girl related to Ravi?",
        steps: [
          "Ravi's mother's only son is Ravi himself.",
          "So the girl is the daughter of Ravi.",
        ],
        answer: "Daughter",
      },
      selfCheckExample: {
        prompt: "Neha says, \"Amit's mother is the wife of my father.\" How is Amit related to Neha, if Amit is a boy?",
        steps: [
          "The wife of Neha's father is Neha's mother.",
          "Amit and Neha have the same mother, so Amit is Neha's brother.",
        ],
        answer: "Brother",
      },
      practiceSet: [
        { prompt: "How is your mother's husband related to you?", answer: "Father" },
        { prompt: "K is the husband of L. M is the son of L. How is K related to M?", answer: "Father" },
        { prompt: "X is the brother of Y. Y is the daughter of Z. How is X related to Z?", answer: "Son", method: "X and Y share the parent Z." },
        { prompt: "How is the father of your sister related to you?", answer: "Father", method: "Brothers and sisters share their parents." },
      ],
      pyqExampleId: "0503c5ab-be52-4cba-962f-5da82a0a7903",
      traps: [
        {
          title: "Leaving the speaker out",
          body: "\"The sons of my father\" includes the speaker if the speaker is a boy. Count him in before you say how many brothers there are.",
        },
        {
          title: "Reading the chain from the wrong end",
          body: "In \"my mother's brother's wife\", start at \"my\": mother, then her brother (uncle), then his wife (aunt). Starting from \"wife\" gives nonsense.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9blfa-cousins",
      name: "Grand-relations and cousins",
      intuition:
        "Think in levels. Your parents are one level up, your grandparents two. Uncles and aunts sit on your parents' level, cousins on your own, nephews and nieces one level down. To name a far relation, go up to the shared older relative, then down again, and see which level you land on.",
      definition:
        "- **Grandparents:** your parent's parents, two levels up. Their brothers and sisters are **grand-uncles** and **grand-aunts**.\n" +
        "- **Uncles and aunts:** your parent's brothers and sisters (and their husbands and wives), one level up.\n" +
        "- **Cousins:** children of your uncles and aunts, on **your own level**. Children of your parent's cousins are also on your level and are called cousins (second cousins).\n" +
        "- **Nephews and nieces:** children of your brothers and sisters, one level down.",
      table: {
        columns: ["Relation in steps", "One word", "Level from you"],
        rows: [
          { cells: ["Father's father or mother's father", "Grandfather", "Two up"] },
          { cells: ["Father's or mother's brother", "Uncle", "One up"] },
          { cells: ["Father's or mother's sister", "Aunt", "One up"] },
          { cells: ["Uncle's or aunt's child", "Cousin", "Same level"] },
          { cells: ["Brother's or sister's son", "Nephew", "One down"] },
          { cells: ["Brother's or sister's daughter", "Niece", "One down"] },
          { cells: ["Grandparent's brother", "Grand-uncle", "Two up"] },
        ],
        caption: "Anyone on your own level who is not your brother or sister is a cousin.",
      },
      selfCheckExample: {
        prompt: "Meena's father's sister has a son, Arjun. How is Arjun related to Meena?",
        steps: ["Meena's father's sister is her aunt, and an aunt's son is on Meena's level."],
        answer: "Cousin",
      },
      practiceSet: [
        { prompt: "How is your mother's sister's daughter related to you?", answer: "Cousin" },
        { prompt: "How is your brother's daughter related to you?", answer: "Niece" },
        { prompt: "How is your father's brother related to you?", answer: "Uncle" },
        { prompt: "How is your grandfather's sister related to you?", answer: "Grand-aunt" },
      ],
      pyqExampleId: "411f47be-b5e5-4ce0-aaa9-793fadabb39e",
      traps: [
        {
          title: "Niece or cousin",
          body: "A niece is one level below you (your brother's or sister's daughter). A cousin is on your own level (your uncle's or aunt's child). Count the levels before you choose.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9blfa-genders",
      name: "Genders and what is certain",
      intuition:
        "Some relation words tell you a person is male or female, and some do not. Write M or F beside each letter only when a word fixes it. Then count, or test each statement: a statement is definitely true only if the facts force it, not if it merely could be true.",
      definition:
        "- **Male words:** son, brother, father, husband, uncle, nephew.\n" +
        "- **Female words:** daughter, sister, mother, wife, aunt, niece.\n" +
        "- **Words that fix nothing:** child, parent, cousin, \"the brother of X\" (it fixes the brother, **not X**).\n" +
        "- A parent who is said **not to be the mother** is the father, so his partner is female.\n" +
        "- A statement is **definitely true** only if every fact you are given forces it.",
      table: {
        columns: ["Words in the question", "What you can mark"],
        rows: [
          { cells: ["son, brother, father, husband, uncle, nephew", "Male"] },
          { cells: ["daughter, sister, mother, wife, aunt, niece", "Female"] },
          { cells: ["child, parent, cousin, married couple", "Not fixed yet"] },
          { cells: ["A is the brother of B", "A is male, B is not fixed"] },
        ],
        caption: "Mark only what a word forces, then count.",
      },
      selfCheckExample: {
        prompt: "A, B and C are children of the same parents. A is a girl. B is the brother of C. Which is certain: C is a boy, B is a boy, or A is B's brother?",
        steps: [
          "\"B is the brother of C\" makes B male but says nothing about C.",
          "A is a girl, so A cannot be anyone's brother.",
        ],
        answer: "B is a boy",
      },
      practiceSet: [
        { prompt: "M is the sister of N. Can you say whether N is a boy or a girl?", answer: "No, N is not fixed", method: "Only M is fixed, as female." },
        { prompt: "P is the wife of Q. Is Q male or female?", answer: "Male" },
        { prompt: "K is the mother of L and the wife of J. L is J's son. How many of K, L and J are male?", answer: "2 (J and L)" },
        { prompt: "D is the child of E. E is the husband of F. Which word fits F for certain: father, mother or brother?", answer: "Mother" },
      ],
      pyqExampleId: "d7635f27-533f-46a2-b77d-258cf85e7a79",
      traps: [
        {
          title: "The brother of someone is not always a boy's brother",
          body: "\"X is the brother of Y\" tells you X is male. Y can be a girl, so a statement calling Y a son is not definitely true.",
        },
        {
          title: "Counting before marking",
          body: "Write M or F beside every letter first. Counting as you read makes it easy to count a person twice or miss one.",
        },
      ],
    },
  ],
};
