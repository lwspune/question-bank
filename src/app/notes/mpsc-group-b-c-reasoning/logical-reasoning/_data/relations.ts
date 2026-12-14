import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LR_RELATIONS_NOTE: SubtopicNote = {
  subtopicName: "Blood Relations",
  title: "Blood Relations",
  oneLineDefinition:
    "Turn a chain of family statements into a small family tree, and untangle 'pointing to a photo' riddles by replacing each phrase, from the speaker outwards.",
  whyItMatters:
    "Fourteen questions in the bank: ten give a set of family facts to put into a tree, and four are 'pointing to a photo' riddles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscglrbr-tree",
      name: "Drawing the family tree",
      intuition:
        "Every blood relation (नातेसंबंध) question becomes easy on paper. Put one generation on each line, mark each person male or female, and read the answer off the tree.",
      definition:
        "1. Draw each person once. Write + for male and − for female as soon as a word fixes it (brother, wife, son).\n" +
        "2. Put parents above children, and husband and wife side by side joined by a double line.\n" +
        "3. Add each fact in turn, then read the asked relation from the tree.\n" +
        "- **Words that fix gender:** father, son, brother, husband, uncle (male); mother, daughter, sister, wife, aunt (female). 'Child', 'sibling' and 'parent' do not.\n" +
        "- A name alone never fixes gender. If the gender of the person asked about is not given, the answer may be 'cannot be determined'.\n" +
        "- In-laws: a spouse's parent is a father-in-law or mother-in-law; a sibling's wife or a spouse's sister is a sister-in-law.",
      authoredExample: {
        prompt: "P is the brother of Q. Q is the daughter of R. R is the wife of S. How is P related to S?",
        steps: [
          "R (−) is married to S, so S (+) is the husband.",
          "Q (−) is a child of R and S.",
          "P (+) is Q's brother, so P is also a child of S, and male.",
        ],
        answer: "P is S's son.",
      },
      selfCheckExample: {
        prompt: "A is the father of B. B is the sister of C. C is the father of D. How is A related to D?",
        steps: ["B and C are both A's children.", "D is C's child, one generation below.", "A is two generations above D and male."],
        answer: "A is D's grandfather.",
      },
      practiceSet: [
        { prompt: "X is the mother of Y. Y is the husband of Z. How is X related to Z?", answer: "Mother-in-law", method: "X is the mother of Z's husband." },
        { prompt: "K and L are sisters. M is the son of K. How is L related to M?", answer: "Aunt (mother's sister)" },
      ],
      pyqExampleId: "849f2e9c-fd2f-4f36-bbe5-1dc4b3315b39",
      traps: [
        {
          title: "Guessing gender from a name",
          body: "Only words such as brother, wife or son fix a person's gender. If none is given for the person asked about, do not assume one.",
        },
        {
          title: "Losing a generation",
          body: "Writing everyone on one line hides who is a parent and who is a child. Keep one generation to a line, and grandparents two lines up.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrbr-pointing",
      name: "Pointing to a photo: start from 'my'",
      intuition:
        "Read the speaker's chain from the word 'my' outwards and replace each phrase with one person. Long chains often lead back to the speaker or the speaker's parent.",
      definition:
        "1. Start with the phrase nearest the speaker: 'my father', 'my mother'.\n" +
        "2. Replace each 'of' step with one person: 'my father's wife' is my mother; 'my mother's only daughter' is me, if I am a girl.\n" +
        "3. Keep replacing until the chain is one person, then relate the person in the photo to the speaker.\n" +
        "- 'My father's only son' is the speaker himself. 'My father's son' with no siblings is also the speaker.\n" +
        "- 'My father's wife's daughter' is the speaker's sister, or the speaker herself.",
      authoredExample: {
        prompt: "Pointing to a man, Rita said, 'His mother is the only daughter of my mother.' How is Rita related to the man?",
        steps: ["The only daughter of Rita's mother is Rita herself.", "So the man's mother is Rita."],
        answer: "Rita is his mother.",
      },
      selfCheckExample: {
        prompt: "Introducing a woman, Sunil said, 'Her father is the only son of my father.' How is the woman related to Sunil?",
        steps: ["The only son of Sunil's father is Sunil himself.", "So the woman's father is Sunil."],
        answer: "She is Sunil's daughter.",
      },
      practiceSet: [
        { prompt: "Pointing to a girl, Neha said, 'She is the daughter of my mother's brother.' How is the girl related to Neha?", answer: "Cousin", method: "Neha's mother's brother is Neha's uncle, and his daughter is her cousin." },
      ],
      pyqExampleId: "dee8dbb9-58be-4ca0-90d4-460040de88c7",
      traps: [
        {
          title: "Starting from the far end",
          body: "Reading 'the son of the brother of my father' from 'the son' leaves nothing to stand on. Start from 'my father' and work outwards.",
        },
        {
          title: "Forgetting the speaker can be in the chain",
          body: "'My father's wife's daughter' may be the speaker herself. Check whether the chain points back to the speaker before naming a new person.",
        },
      ],
    },
  ],
};
