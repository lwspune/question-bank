import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_BR_RELATIONS_NOTE: SubtopicNote = {
  subtopicName: "Relations from Statements",
  title: "Relations from Statements",
  oneLineDefinition:
    "Learn the names of family relations, then work a statement one link at a time from the person farthest away, checking at each step whether the person is male or female.",
  whyItMatters:
    "Eleven of the fifteen questions: five EASY, four MODERATE and both HARD ones. Five turn a single description into a relation word (father's wife, husband's brother, the only son of my grandfather) and six follow a chain of three or four links.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6brre-words",
      name: "Relation words",
      intuition:
        "Most questions are one or two relation words away from the answer. Your father's wife is your mother; your husband's brother is your brother-in-law. Knowing these names by heart turns a puzzle into a lookup.",
      definition:
        "- **My father's (or mother's) only son**, said by a boy, is **the speaker himself**.\n" +
        "- **In-laws** come through marriage: a husband's or wife's brother, and a sister's husband, are all brothers-in-law.\n" +
        "- **Nephew** = brother's or sister's son; **niece** = their daughter.\n" +
        "- **Cousin** = an uncle's or aunt's child.\n" +
        "- Do not assume **male or female** unless the question says so or the word shows it (son, sister, wife).",
      table: {
        columns: ["Description", "Relation"],
        rows: [
          { cells: ["Father's wife", "Mother"] },
          { cells: ["Father's father", "Grandfather"] },
          { cells: ["Father's brother", "Paternal uncle (chacha)"] },
          { cells: ["Mother's brother", "Maternal uncle (mama)"] },
          { cells: ["Father's sister", "Paternal aunt (bua)"] },
          { cells: ["Husband's brother or wife's brother", "Brother-in-law"] },
          { cells: ["Son's wife", "Daughter-in-law"] },
          { cells: ["Brother's or sister's son", "Nephew"] },
          { cells: ["Uncle's or aunt's child", "Cousin"] },
        ],
        caption: "Read the description from the end: father's sister means the sister of the father.",
      },
      selfCheckExample: {
        prompt: "Pointing to a man, Neha said, \"He is my mother's brother.\" How is the man related to Neha?",
        steps: ["Mother's brother."],
        answer: "Maternal uncle (mama)",
      },
      practiceSet: [
        { prompt: "How is your father's sister's son related to you?", answer: "Cousin" },
        { prompt: "How is a man related to his wife's brother?", answer: "Brother-in-law" },
        { prompt: "Pointing to a girl, Arun said, \"Her father is my father's only son.\" How is the girl related to Arun?", answer: "Daughter" },
        { prompt: "How is Mohan's son's wife related to Mohan?", answer: "Daughter-in-law" },
      ],
      pyqExampleId: "b057906c-b03c-4932-ab8b-8951e3cfc84e",
      traps: [
        {
          title: "Missing that only son means the speaker",
          body: "A boy's father's only son is the boy himself, so his daughter is the girl in Arun's statement.",
        },
        {
          title: "Guessing a gender",
          body: "If a name is all you have, the relation may be brother or sister. Use only what the words say.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6brre-chains",
      name: "Following a chain of relations",
      intuition:
        "A chain like A is B's brother, C is B's mother, D is C's father is a path through a family tree. Walk it one link at a time, writing who is above whom, and the relation between the two ends falls out.",
      definition:
        "- \"A is B's brother\" says **A** is the brother; read each link that way round.\n" +
        "- Join the links into **one tree**: parents above children, brothers and sisters side by side.\n" +
        "- Count the **generations** between the two people: one up is a parent, two a grandparent, three a great-grandparent.\n" +
        "- Name the relation, then check the **gender** of the person asked about.",
      formula: {
        label: "Generations apart",
        latex: "1 \\text{ up} = \\text{parent}, \\; 2 = \\text{grandparent}, \\; 3 = \\text{great-grandparent}",
        symbols: [
          { symbol: "up", meaning: "towards the older generation" },
        ],
      },
      authoredExample: {
        prompt: "X is Y's father. Y is Z's sister. W is Z's son. How is X related to W?",
        steps: [
          "Y and Z are brother and sister, and X is their father.",
          "W is Z's son, so W is one generation below Z and two below X.",
        ],
        answer: "Grandfather",
      },
      selfCheckExample: {
        prompt: "A is B's mother and B is C's brother. How is A related to C?",
        steps: ["B and C share the same mother."],
        answer: "Mother",
      },
      practiceSet: [
        { prompt: "P is Q's son and Q is R's daughter. How is R related to P?", answer: "Grandparent (R's gender is not given)" },
        { prompt: "M is N's sister and N is O's father. How is M related to O?", answer: "Aunt (bua)" },
        { prompt: "J is K's husband and L is K's son. How is J related to L?", answer: "Father" },
        { prompt: "D is E's brother and E is F's wife. How is D related to F?", answer: "Brother-in-law" },
      ],
      pyqExampleId: "3f1200f1-9082-4cc2-8ff0-165e8832b80e",
      traps: [
        {
          title: "Reading a link the wrong way round",
          body: "\"P is Q's son\" makes P the son and Q the parent, not the other way.",
        },
        {
          title: "Stopping a generation short",
          body: "A mother's father's mother is three generations up: a great-grandmother.",
        },
        {
          title: "Answering the reverse relation",
          body: "Check who the question asks about. If it asks how Richa is related to a boy, the answer describes Richa, not the boy.",
        },
      ],
    },
  ],
};
