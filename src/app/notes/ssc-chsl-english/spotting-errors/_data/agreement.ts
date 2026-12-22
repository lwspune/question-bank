import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ESE_AGREEMENT_NOTE: SubtopicNote = {
  subtopicName: "Agreement and Pronouns",
  title: "Agreement and Pronouns",
  oneLineDefinition:
    "The verb follows the number of its head noun, and a pronoun copies the noun it stands for: one or many, he or she, a person or a thing.",
  whyItMatters:
    "Nineteen questions in the bank, 6 from the 2024 shifts and 13 from the 2025 shifts. Most of them put a phrase between the subject and its verb, so the skill is to find the head noun before you look at the verb.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsleseag-number",
      name: "Find the head noun, then check the verb",
      intuition:
        "A verb answers to one word: the head of its subject. Cover up any phrase that starts with of, in or on, and ask whether the word that is left means one thing or many.",
      definition:
        "- **Head noun first:** in \"The cost of these shoes\", the head is cost, so the verb is singular.\n" +
        "- **One person or thing** (he, she, it, a singular noun) takes has, is, was, or a present verb ending in -s: \"He has\", \"The lamp looks\".\n" +
        "- **More than one** takes have, are, were, or the plain verb: \"My cousins live in Goa\".\n" +
        "- **All of, half of, some of:** the verb follows the noun after of: \"Half of the seats are empty\", \"Half of the bread is stale\".\n" +
        "- **A fact that is always true** takes the simple present: \"The sun rises in the east\".\n" +
        "- **Speed move:** in a long option, read only the head noun and the verb together. If \"principles is\" sounds wrong, it is wrong.",
      authoredExample: {
        prompt:
          "Find the part with the error: (a) The cost of these two machines (b) are higher (c) than we had planned. (d) No error",
        steps: [
          "Cover the phrase \"of these two machines\". What is left is \"The cost\".",
          "A cost is one thing, so the verb must be singular: \"is higher\".",
        ],
        answer: "(b) are higher",
      },
      selfCheckExample: {
        prompt:
          "Choose the correct option: Some of the students in the hall ___ asleep. (a) is (b) was (c) are (d) has been",
        steps: [
          "With \"some of\", look at the noun after of: students.",
          "Students are many, so the verb is plural.",
        ],
        answer: "(c) are",
      },
      practiceSet: [
        { prompt: "Choose the verb: The colour of the curtains ___ faded. (has / have)", answer: "has" },
        { prompt: "Choose the verb: She ___ two brothers in the army. (have / has)", answer: "has" },
        { prompt: "Choose the verb: The leaves on that tree ___ turning yellow. (is / are)", answer: "are" },
        { prompt: "Choose the verb: Half of the cake ___ gone. (is / are)", answer: "is (the cake is one thing)" },
      ],
      pyqExampleId: "3c7a5920-f557-4bd9-a22b-38675276d6a1",
      traps: [
        {
          title: "Agreeing with the noun after of",
          body:
            "In \"A bunch of keys were found\", keys stands next to the verb, but the subject is bunch. The sentence should read \"A bunch of keys was found\".",
        },
        {
          title: "Missing a plain slip in a long sentence",
          body:
            "\"He have\" or \"He are\" can hide at the start of a long sentence. A singular he always takes has or is, however many words come after it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsleseag-joined",
      name: "Subjects joined or added",
      intuition:
        "When two nouns meet, the joining word decides the verb. And adds them up into many. Along with, as well as and together with only bring a passenger along: the verb stays with the first noun.",
      definition:
        "- **And:** a plural verb: \"Rita and her cousin are here\".\n" +
        "- **Along with, as well as, together with, in addition to:** the verb follows the first noun: \"The coach, along with the players, was at the airport\".\n" +
        "- **Either ... or, neither ... nor:** the verb follows the nearer noun: \"Neither the cook nor the waiters were ready\".\n" +
        "- **One amount of money, distance or time** takes a singular verb: \"Ten kilometres is a long walk\", \"Fifty thousand rupees is the fee\".\n" +
        "- **A group word** (team, group, committee, jury) acting as one unit takes a singular verb: \"The team has won\".",
      authoredExample: {
        prompt:
          "Find the part with the error: (a) Neither the driver (b) nor the passengers (c) was hurt in the accident. (d) No error",
        steps: [
          "With neither ... nor, the verb follows the nearer noun.",
          "The nearer noun is \"the passengers\", which is plural, so the verb must be \"were hurt\".",
        ],
        answer: "(c) was hurt in the accident",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: Five hours ___ too long to wait for a bus. (a) are (b) is (c) were (d) have",
        steps: [
          "Five hours is one stretch of time here, a single amount.",
          "One amount takes a singular verb.",
        ],
        answer: "(b) is",
      },
      practiceSet: [
        { prompt: "Choose the verb: My sister and her friend ___ coming to dinner. (is / are)", answer: "are" },
        { prompt: "Choose the verb: The minister, together with his aides, ___ arrived. (has / have)", answer: "has" },
        { prompt: "Choose the verb: Either my parents or my uncle ___ going to drive us. (is / are)", answer: "is (the nearer noun, my uncle, is singular)" },
        { prompt: "Choose the verb: The committee ___ made its decision. (has / have)", answer: "has" },
      ],
      pyqExampleId: "283081a4-2162-4bdd-bc09-0e2bf718215e",
      traps: [
        {
          title: "Counting along with as and",
          body:
            "\"The singer, along with her band, are on stage\" is wrong. Along with does not make the subject plural, so the verb is \"is\".",
        },
        {
          title: "Making a sum of money plural",
          body:
            "\"Two lakh rupees are needed for the repair\" sounds plural, but one sum of money takes a singular verb: \"Two lakh rupees is needed\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsleseag-relative",
      name: "Who, which and the verb after them",
      intuition:
        "A relative word (who, which, that) stands for the noun just before it. Its verb takes that noun's number, and the word itself must suit the noun: who for people, which for things.",
      definition:
        "- **Number:** \"Children who do their homework\", \"a tower which was built in 1890\".\n" +
        "- **Who and which:** who and whom for people; which for animals and things; that for either.\n" +
        "- **Of which, of whom:** \"ten books, of which three are new\"; \"forty players, of whom six are injured\".",
      authoredExample: {
        prompt:
          "Find the part with the error: (a) The boys who plays (b) in the park every evening (c) are my cousins. (d) No error",
        steps: [
          "\"Who\" stands for \"the boys\", which is plural.",
          "So the verb after who must be plural: \"who play\".",
        ],
        answer: "(a) The boys who plays",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: She owns three cars, of ___ only one is new. (a) whom (b) who (c) which (d) whose",
        steps: ["Cars are things, not people.", "For things, the word after of is which."],
        answer: "(c) which",
      },
      practiceSet: [
        { prompt: "Choose the verb: The girl who ___ next door is a doctor. (live / lives)", answer: "lives" },
        { prompt: "Who or which: the dog ___ barked all night", answer: "which" },
        { prompt: "Choose the verb: The houses which ___ on the hill are old. (stands / stand)", answer: "stand" },
      ],
      pyqExampleId: "af02bacf-037f-43c5-af56-dfcbaef5ce29",
      traps: [
        {
          title: "Reading who as always singular",
          body:
            "Who has no number of its own. In \"Students who has finished may leave\", who stands for students, so the verb is \"have finished\".",
        },
        {
          title: "Whom for things",
          body: "\"Twelve schools, of whom five are new\" uses a word meant for people. Schools are things: \"of which five are new\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsleseag-pronoun",
      name: "Pronouns that fit their noun",
      intuition:
        "A pronoun copies the noun it replaces. If the noun is one person, the pronoun is singular; if the noun is a woman, the pronoun is her. Its spelling must also be the right one.",
      definition:
        "- **Each, every, either, neither** are singular: \"Each of the boys has his own bag\".\n" +
        "- **One** is followed by one's: \"One must keep one's word\".\n" +
        "- **Its and it's:** its shows ownership (\"The bird hurt its wing\"); it's means it is or it has.\n" +
        "- **No apostrophe** in hers, ours, yours, theirs or its. One's is the exception that takes one.",
      authoredExample: {
        prompt:
          "Find the part with the error: (a) Every one of the sisters (b) has finished (c) their homework. (d) No error",
        steps: [
          "\"Every one\" is singular, and the sisters are all girls.",
          "So the pronoun must be singular and feminine: \"her homework\".",
        ],
        answer: "(c) their homework",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: Neither of the boys brought ___ umbrella. (a) their (b) his (c) its (d) them",
        steps: ["Neither is singular.", "The boys are male, so the singular pronoun is his."],
        answer: "(b) his",
      },
      practiceSet: [
        { prompt: "Correct the sentence: The cat licked it's paw.", answer: "The cat licked its paw." },
        { prompt: "Choose: One should keep ___ promises. (ones / one's)", answer: "one's" },
        { prompt: "Choose the pronoun: Each of the women gave ___ opinion. (her / their)", answer: "her" },
        { prompt: "Which of these takes an apostrophe: hers, ours or one's?", answer: "one's" },
      ],
      pyqExampleId: "cdd9ba01-f5e6-428d-be4a-ceb188083560",
      traps: [
        {
          title: "Reading it's as a possessive",
          body: "It's always means it is or it has. \"The tree lost it's leaves\" should read \"The tree lost its leaves\".",
        },
        {
          title: "Their after each",
          body:
            "\"Each of the girls sang their song\" pairs a singular word with a plural pronoun. When the group is all girls, write \"her song\".",
        },
      ],
    },
  ],
};
