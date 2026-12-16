import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_GR_NOUNS_NOTE: SubtopicNote = {
  subtopicName: "Nouns and Pronouns",
  title: "Nouns and Pronouns",
  oneLineDefinition:
    "A noun names a person, place, thing or group and has a number and a gender; a joining pronoun such as who or whose links a second part of the sentence to a noun.",
  whyItMatters:
    "Five questions are here: one EASY and four MODERATE. Three are about nouns (a wrong plural, a group word and a feminine form) and two ask for the pronoun that joins a describing part to a person.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6grno-nouns",
      name: "Plurals, gender and group words",
      intuition:
        "Most nouns take -s for more than one, but a few old words change inside instead, and a few stay the same. Many animals have a separate word for the female. A group has its own word too. These cannot be worked out; learn them in pairs.",
      definition:
        "- **Plural**: most nouns add -s or -es (cat, cats; box, boxes).\n" +
        "- Words ending in **-f or -fe** often change to **-ves** (leaf, leaves; knife, knives).\n" +
        "- Some words **change inside**: man, men; woman, women; foot, feet; tooth, teeth; mouse, mice; child, children.\n" +
        "- Some words **stay the same**: one sheep, two sheep; one deer, two deer.\n" +
        "- **Feminine**: many animals have their own word for the female (horse, mare).\n" +
        "- **Group words** (collective nouns): a troop of soldiers, a troupe of dancers, a flock of sheep, a swarm of bees, a pack of wolves.",
      table: {
        columns: ["Word", "Its pair", "What the pair is"],
        rows: [
          { cells: ["mouse", "mice", "plural"] },
          { cells: ["tooth", "teeth", "plural"] },
          { cells: ["child", "children", "plural"] },
          { cells: ["deer", "deer", "plural (no change)"] },
          { cells: ["horse", "mare", "feminine"] },
          { cells: ["ram", "ewe", "feminine (a female sheep)"] },
          { cells: ["stag", "doe", "feminine (a female deer)"] },
          { cells: ["lion", "lioness", "feminine"] },
          { cells: ["soldiers", "troop", "group word"] },
          { cells: ["actors or dancers", "troupe", "group word"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the plural of 'leaf'?",
        steps: ["A word ending in -f often changes to -ves."],
        answer: "leaves",
      },
      practiceSet: [
        { prompt: "What is the plural of 'child'?", answer: "children" },
        { prompt: "What is the feminine of 'lion'?", answer: "lioness" },
        { prompt: "Fill the group word: 'a ___ of bees'.", answer: "swarm" },
        { prompt: "Which pair is wrong: foot-feet, tooth-teeths, sheep-sheep?", answer: "tooth-teeths (the plural of tooth is teeth)" },
      ],
      pyqExampleId: "467353e0-fd05-4e2c-a286-c16bb995fcde",
      traps: [
        {
          title: "Adding -s to a word that changes inside",
          body: "Mouse, foot, tooth and man do not take -s. Their plurals are mice, feet, teeth and men.",
        },
        {
          title: "Troop and troupe",
          body: "A troop is a group of soldiers. A troupe is a group of actors or dancers. They sound alike but mean different groups.",
        },
        {
          title: "Mixing up the female animals",
          body: "A mare is a female horse, a ewe is a female sheep and a doe is a female deer. A ram is a male sheep, not a female.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6grno-relative",
      name: "Who, whom, whose and which",
      intuition:
        "These words join a second part to a sentence and tell us more about a noun. Ask two things: is the noun a person or a thing, and does the person do the action, receive it, or own something?",
      definition:
        "- **who**: a person who does the action ('the girl who sings').\n" +
        "- **whom**: a person who receives the action ('the man whom we met').\n" +
        "- **whose**: shows that something belongs to the person ('the boy whose bag is red').\n" +
        "- **which**: things and animals, never people.\n" +
        "- **that**: people or things.\n" +
        "- Words like **his** or **her** cannot join two parts of a sentence; a joining word is needed.",
      table: {
        columns: ["Word", "Used for", "Example"],
        rows: [
          { cells: ["who", "a person doing the action", "The boy who sang is my cousin."] },
          { cells: ["whom", "a person receiving the action", "The doctor whom we called came at once."] },
          { cells: ["whose", "belonging to someone", "I know a girl whose father is a pilot."] },
          { cells: ["which", "a thing or an animal", "The pen which I lost was new."] },
          { cells: ["that", "a person or a thing", "This is the road that goes to the station."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'The dog ___ tail is white belongs to my uncle.' (whose / which)",
        steps: ["The tail belongs to the dog, so the word must show belonging."],
        answer: "whose",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'The boy ___ broke the window ran away.' (who / whom)", answer: "who" },
        { prompt: "Fill the blank: 'The teacher ___ we invited came early.' (who / whom)", answer: "whom" },
        { prompt: "Fill the blank: 'This is the house ___ my uncle built.' (who / which)", answer: "which" },
        { prompt: "Fill the blank: 'I met a farmer ___ cows give a lot of milk.' (whose / who)", answer: "whose" },
      ],
      pyqExampleId: "a8d4dbc7-7f4f-445f-9494-af544476dbee",
      traps: [
        {
          title: "Which for a person",
          body: "Which is for things and animals. Say 'the boy who won', never 'the boy which won'.",
        },
        {
          title: "His in place of whose",
          body: "'This is the man his car was stolen' joins nothing. Use whose: 'This is the man whose car was stolen.'",
        },
        {
          title: "Whom for the doer",
          body: "Whom receives the action. If the person does the action (won, sang, came), use who.",
        },
      ],
    },
  ],
};
