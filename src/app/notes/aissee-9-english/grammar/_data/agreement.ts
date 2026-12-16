import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_GR_AGREEMENT_NOTE: SubtopicNote = {
  subtopicName: "Agreement and Question Tags",
  title: "Agreement and Question Tags",
  oneLineDefinition:
    "The verb must match its real subject in number, and a question tag repeats the helping verb with a pronoun, turning a positive statement negative and a negative one positive.",
  whyItMatters:
    "13 questions are here: 7 EASY and 6 MODERATE. Eight ask for the verb that agrees with a tricky subject (each of, neither of, one of, everybody, a sum of money, news), and five ask for a question tag.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9grag-agree",
      name: "Subject and verb agreement",
      intuition:
        "A singular subject takes a singular verb (is, was, has, plays) and a plural subject takes a plural verb (are, were, have, play). The hard part is finding the real subject. In 'One of the boys has come', the subject is one, not boys, so the verb is singular.",
      definition:
        "- Find the **real subject**: in 'one of the boys', 'each of the men', 'neither of the girls', the subject is **one / each / neither**, so the verb is **singular**.\n" +
        "- **Everybody, somebody, nobody, everyone, each, every** take a **singular** verb.\n" +
        "- **Some of, all of, most of** follow the noun after 'of': some of the milk **is**, some of the facts **are**.\n" +
        "- A **sum of money, a distance or a period of time** taken as one amount is **singular**: Ten kilometres is a long walk.\n" +
        "- Some nouns end in -s but are singular: **news, mathematics, physics**. The news is good.\n" +
        "- In a question with **does / do**, the main verb stays plain: Does he play? (never 'Does he plays?')\n" +
        "- A general truth or proverb is in the simple present: Barking dogs seldom bite.",
      table: {
        columns: ["Subject", "Verb", "Example"],
        rows: [
          { cells: ["one of the players", "singular", "One of the players is injured."] },
          { cells: ["each of the students", "singular", "Each of the students has a book."] },
          { cells: ["neither of the boys", "singular", "Neither of the boys was late."] },
          { cells: ["everyone", "singular", "Everyone wants a holiday."] },
          { cells: ["some of the apples", "plural", "Some of the apples are rotten."] },
          { cells: ["some of the water", "singular", "Some of the water is dirty."] },
          { cells: ["twenty years (one period)", "singular", "Twenty years is a long time."] },
          { cells: ["mathematics", "singular", "Mathematics is my favourite subject."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'Each of the players ______ a medal.' (get / gets)",
        steps: ["The real subject is each, which is singular."],
        answer: "gets",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'Nobody ______ the answer.' (know / knows)", answer: "knows" },
        { prompt: "Fill the blank: 'Mathematics ______ an interesting subject.' (is / are)", answer: "is" },
        { prompt: "Fill the blank: 'Some of the students ______ absent today.' (is / are)", answer: "are" },
        { prompt: "Fill the blank: 'Does your sister ______ the piano?' (play / plays)", answer: "play" },
      ],
      pyqExampleId: "55c853af-1861-4107-a22c-f5b5ad7b6f15",
      traps: [
        {
          title: "Agreeing with the nearest noun",
          body: "In 'One of the books is missing', books is nearest to the verb, but the subject is one. The verb follows one: is.",
        },
        {
          title: "Plural because of the -s",
          body: "News, mathematics and physics end in -s but are singular. A sum of money or a distance taken as one amount is singular too.",
        },
        {
          title: "Two -s endings in a question",
          body: "After does, the main verb loses its -s: 'Does he know?' The -s is already carried by does.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9grag-tags",
      name: "Question tags",
      intuition:
        "A question tag is the short question at the end of a statement, asking the listener to agree. It flips the statement: positive statement, negative tag; negative statement, positive tag. It uses the same helping verb and a pronoun for the subject.",
      definition:
        "- **Positive statement, negative tag**: She is late, **isn't she**?\n" +
        "- **Negative statement, positive tag**: He can't swim, **can he**?\n" +
        "- Use the **same helping verb**; if there is none, use **do, does or did**: You like tea, **don't you**?\n" +
        "- The tag uses a **pronoun**: Ravi becomes he; **everybody, somebody, nobody** become **they**.\n" +
        "- **There is / there are** keeps there: There is a problem, **isn't there**?\n" +
        "- Words like **never, nobody, hardly, nothing** make the statement negative, so the tag is positive: She never lies, **does she**?\n" +
        "- Special cases: I am ..., **aren't I**? · Let's go, **shall we**? · An order: Shut the door, **will you**?",
      table: {
        columns: ["Statement", "Tag"],
        rows: [
          { cells: ["She is late,", "isn't she?"] },
          { cells: ["He can't swim,", "can he?"] },
          { cells: ["You like tea,", "don't you?"] },
          { cells: ["Ravi went home,", "didn't he?"] },
          { cells: ["Everybody was happy,", "weren't they?"] },
          { cells: ["There are two pens,", "aren't there?"] },
          { cells: ["She never lies,", "does she?"] },
          { cells: ["I am right,", "aren't I?"] },
          { cells: ["Let's play,", "shall we?"] },
        ],
      },
      selfCheckExample: {
        prompt: "Add the question tag: 'Your brother plays football, ______?'",
        steps: ["Positive statement with no helping verb: use doesn't with the pronoun he."],
        answer: "doesn't he?",
      },
      practiceSet: [
        { prompt: "Add the question tag: 'She can't drive, ______?'", answer: "can she?" },
        { prompt: "Add the question tag: 'Nobody came to the party, ______?'", answer: "did they?" },
        { prompt: "Add the question tag: 'There is a bank near here, ______?'", answer: "isn't there?" },
        { prompt: "Add the question tag: 'Let's go for a walk, ______?'", answer: "shall we?" },
      ],
      pyqExampleId: "62a3dbbf-acca-4ee2-aa84-0a185db3a2fa",
      traps: [
        {
          title: "Keeping the same sign",
          body: "A positive statement takes a negative tag and a negative statement takes a positive one. 'He is tall, is he?' is wrong.",
        },
        {
          title: "Changing the helping verb",
          body: "The tag repeats the helping verb of the statement: has goes with hasn't or has, are goes with aren't or are. With no helping verb, use do, does or did.",
        },
        {
          title: "He or she for everybody",
          body: "Everybody, somebody and nobody take they in the tag, and they takes a plural helping verb: Somebody is at the door, aren't they?",
        },
      ],
    },
  ],
};
