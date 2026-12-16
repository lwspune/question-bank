import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_GR_TENSES_NOTE: SubtopicNote = {
  subtopicName: "Tenses and Verb Forms",
  title: "Tenses and Verb Forms",
  oneLineDefinition:
    "A verb's tense shows when an action happens and whether it is simple, going on or finished; the verb must also agree with its subject.",
  whyItMatters:
    "Twelve questions are here: seven EASY and five MODERATE. Two ask you to name a tense, six ask for the verb form that a time word calls for, and four are about agreement, the 'were' of an imaginary wish and a verb with no object.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6grte-names",
      name: "Naming the tense",
      intuition:
        "Each tense answers two questions: when (past, present or future) and how (simple, going on, finished, or going on until now). Look at the helping verb and the ending of the main verb, and the tense names itself.",
      definition:
        "- **Simple** tenses are also called **Indefinite** (Present Indefinite = simple present).\n" +
        "- The **simple present** is used for habits ('every day', 'always') and for things that are always true ('Water boils at 100 °C').\n" +
        "- **Continuous** tenses use a form of be + -ing (is playing, was playing).\n" +
        "- **Perfect** tenses use has, have or had + past participle (has played).\n" +
        "- **Perfect continuous** tenses use has been, have been or had been + -ing (has been playing).",
      table: {
        columns: ["Tense", "Form", "Example"],
        rows: [
          { cells: ["Simple present (Present Indefinite)", "verb or verb + s", "She sings."] },
          { cells: ["Present continuous", "is, am, are + -ing", "She is singing."] },
          { cells: ["Present perfect", "has, have + past participle", "She has sung."] },
          { cells: ["Present perfect continuous", "has been, have been + -ing", "She has been singing since morning."] },
          { cells: ["Simple past (Past Indefinite)", "past form", "She sang yesterday."] },
          { cells: ["Past continuous", "was, were + -ing", "She was singing."] },
          { cells: ["Past perfect", "had + past participle", "She had sung before we came."] },
          { cells: ["Past perfect continuous", "had been + -ing", "She had been singing for an hour."] },
          { cells: ["Simple future (Future Indefinite)", "will + verb", "She will sing."] },
          { cells: ["Future continuous", "will be + -ing", "She will be singing."] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the tense: 'They had been waiting for an hour.'",
        steps: ["had been + -ing."],
        answer: "Past perfect continuous",
      },
      practiceSet: [
        { prompt: "Name the tense: 'Water boils at 100 °C.'", answer: "Simple present (Present Indefinite): it is always true" },
        { prompt: "Name the tense: 'She has finished her homework.'", answer: "Present perfect" },
        { prompt: "Name the tense: 'We were playing cricket.'", answer: "Past continuous" },
        { prompt: "Fill the blank: 'My father ___ (walk) in the park every evening.'", answer: "walks" },
      ],
      pyqExampleId: "bfc9dff0-8032-4a95-9749-0bf4e1401472",
      traps: [
        {
          title: "Indefinite sounds hard, but means simple",
          body: "Present Indefinite is just another name for the simple present: 'He reads.' Past Indefinite is the simple past: 'He read.'",
        },
        {
          title: "Has been + -ing is not present continuous",
          body: "'She is reading' is present continuous. 'She has been reading' is present perfect continuous: it began earlier and is still going on.",
        },
        {
          title: "A fact that is always true stays in the present",
          body: "Write 'The Earth goes round the Sun', not 'went'. Things that are always true take the simple present.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6grte-clues",
      name: "Time words choose the tense",
      intuition:
        "Most blanks carry a clue: a time word such as yesterday, every day or now, or another verb already in the sentence. Find the clue first, then choose the form that matches it.",
      definition:
        "- **every day, always, usually**: simple present.\n" +
        "- **now, look!, listen!**: present continuous.\n" +
        "- **yesterday, last night, ago**, or one quick action that is over (**suddenly**): simple past.\n" +
        "- **tomorrow, next week**: simple future.\n" +
        "- If one part of the sentence is in the past ('was busy'), the other part is in the past too.\n" +
        "- Common past forms: go, went; come, came; eat, ate; fall, fell; meet, met; drink, drank.\n" +
        "- A past participle such as **gone** or **drunk** needs has, have or had before it.",
      table: {
        columns: ["Clue", "Tense", "Example"],
        rows: [
          { cells: ["every day, always", "simple present", "He brushes his teeth every night."] },
          { cells: ["now, look!", "present continuous", "Look! It is raining."] },
          { cells: ["yesterday, last year, ago", "simple past", "We visited Agra last year."] },
          { cells: ["suddenly (a quick action)", "simple past", "The bell rang suddenly."] },
          { cells: ["tomorrow, next week", "simple future", "She will come tomorrow."] },
          { cells: ["another verb in the past", "simple past", "He was asleep when I came."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'The phone ___ (ring) while I was cooking.'",
        steps: ["'I was cooking' is in the past, and the ringing is one quick action."],
        answer: "rang",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'We ___ (eat) dinner at nine last night.'", answer: "ate" },
        { prompt: "Fill the blank: 'The glass ___ (fall) from the table suddenly.'", answer: "fell" },
        { prompt: "Fill the blank: 'Meena was tired when she ___ (come) home.'", answer: "came" },
        { prompt: "Fill the blank: 'Look! The baby ___ (smile).'", answer: "is smiling" },
      ],
      pyqExampleId: "ce9b30b4-4a32-4d98-828a-80a4a6d04663",
      traps: [
        {
          title: "Gone and drunk need a helper",
          body: "'We gone home' is wrong. Say 'We went home' or 'We have gone home'.",
        },
        {
          title: "Mixing past and present",
          body: "'He was asleep when I come' mixes two times. Both parts are in the past: 'when I came'.",
        },
        {
          title: "A sudden action is not a long one",
          body: "Was + -ing shows an action going on for a while. A sudden, finished action takes the simple past: 'The car stopped suddenly.'",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6grte-agree",
      name: "Agreement and special verb forms",
      intuition:
        "Find the real subject before you choose the verb. One thing takes is or has; many take are or have. A sum of money taken as one amount counts as one thing.",
      definition:
        "- The verb agrees with the **real subject**, not with the noun after 'of': 'The colour of the flowers is bright.'\n" +
        "- An **amount** of money, time or distance taken as one sum is singular: 'Ten kilometres is a long walk.'\n" +
        "- An **imaginary wish** with 'if' (something that is not true) takes **were** for every subject: 'If I were a bird, I would fly.'\n" +
        "- A **transitive** verb acts on an object ('She wrote a letter').\n" +
        "- An **intransitive** verb has no object ('The baby slept').",
      table: {
        columns: ["Rule", "Example"],
        rows: [
          { cells: ["Real subject decides the verb", "The leader of the dancers is my cousin."] },
          { cells: ["An amount taken as one sum is singular", "Two hours is enough for the test."] },
          { cells: ["Imaginary wish with if takes were", "If she were taller, she could reach the shelf."] },
          { cells: ["Transitive verb: has an object", "She runs a shop."] },
          { cells: ["Intransitive verb: no object", "She runs fast."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'The box of pencils ___ on the desk.' (is / are)",
        steps: ["The subject is 'the box', one thing."],
        answer: "is",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'Five hundred rupees ___ too much for this toy.' (is / are)", answer: "is" },
        { prompt: "Fill the blank: 'If he ___ the captain, he would choose me.' (was / were)", answer: "were" },
        { prompt: "Is the verb transitive or intransitive: 'The children laughed.'", answer: "Intransitive: nothing comes after it as an object" },
        { prompt: "Fill the blank: 'The colour of the walls ___ blue.' (is / are)", answer: "is" },
      ],
      pyqExampleId: "b417d19b-7cc6-41a7-abb1-3bffebe26cde",
      traps: [
        {
          title: "The noun after 'of' is not the subject",
          body: "In 'The colour of the walls is blue', the subject is 'the colour', so the verb is singular.",
        },
        {
          title: "Was after 'if I' in a wish",
          body: "For something that is not true, use were with every subject: 'If I were rich', not 'If I was rich'.",
        },
        {
          title: "One verb, two jobs",
          body: "The same verb can be transitive in one sentence and intransitive in another. Look for an object after it in THIS sentence.",
        },
      ],
    },
  ],
};
