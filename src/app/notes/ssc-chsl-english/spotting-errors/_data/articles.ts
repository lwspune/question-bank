import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ESE_ARTICLES_NOTE: SubtopicNote = {
  subtopicName: "Articles and Determiners",
  title: "Articles and Determiners",
  oneLineDefinition:
    "A or an goes by the sound of the next word, a singular countable noun cannot stand without a determiner, and a few nouns take no article at all.",
  whyItMatters:
    "Twelve questions in the bank, 10 from the 2024 shifts and 2 from the 2025 shifts. Nearly all of them are about one small word: a missing article, the wrong one of a and an, or an article where none belongs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsleseat-sound",
      name: "A or an: go by the sound",
      intuition:
        "Say the next word aloud. If it starts with a vowel sound, the article is an; if it starts with a consonant sound, it is a. The first letter can mislead you, the sound cannot.",
      definition:
        "- **An before a vowel sound:** an oasis, an umbrella, an Indian, an hour, an MLA.\n" +
        "- **A before a consonant sound:** a successful plan, a university, a European, a one-day match.\n" +
        "- **A and an are for one countable thing.** A plural or uncountable noun never takes them: \"details\", \"advice\".\n" +
        "- **Speed move:** in an error question, look at every a and an first. These slips take two seconds to check.",
      authoredExample: {
        prompt: "Find the part with the error: (a) He waited for (b) a hour (c) at the bus stop. (d) No error",
        steps: [
          "In \"hour\" the h is silent, so the word begins with the vowel sound \"ow\".",
          "A vowel sound takes an: \"an hour\".",
        ],
        answer: "(b) a hour",
      },
      selfCheckExample: {
        prompt: "Fill in a or an for each: ___ elephant, ___ uniform, ___ honest man, ___ boy.",
        steps: [
          "Elephant starts with a vowel sound; uniform starts with a \"you\" sound, a consonant sound.",
          "Honest has a silent h, so it starts with a vowel sound; boy starts with a consonant.",
        ],
        answer: "an elephant, a uniform, an honest man, a boy",
      },
      practiceSet: [
        { prompt: "A or an: ___ European tour", answer: "a (European starts with a \"you\" sound)" },
        { prompt: "A or an: ___ ink bottle", answer: "an" },
        { prompt: "A or an: ___ MLA", answer: "an (M is said \"em\")" },
        { prompt: "A or an: ___ useful book", answer: "a" },
      ],
      pyqExampleId: "8603fd6c-a96c-4015-a949-2dd7416fc0ff",
      traps: [
        {
          title: "Going by the letter, not the sound",
          body: "University begins with the letter u, but the sound is \"you\", a consonant sound. So it is \"a university\", not \"an university\".",
        },
        {
          title: "Forgetting the silent h",
          body: "Hour, honest and heir begin with a vowel sound because the h is not said, so they take an: \"an hour\", \"an honest answer\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsleseat-needed",
      name: "When an article cannot be left out",
      intuition:
        "A singular countable noun cannot stand alone in a sentence. It needs a, an, the or another determiner such as my, this or every in front of it.",
      definition:
        "- **A singular countable noun needs a determiner:** \"a kind of tree\", \"A postman came\", \"an honest officer\".\n" +
        "- **The for something there is only one of:** the Earth, the Sun, the sky.\n" +
        "- **The + an adjective for a whole group of people:** the injured, the poor, the old.\n" +
        "- **Most of, some of, all of + the (or my, these) + noun:** \"most of the milk\". Without of, no article: \"most milk\".\n" +
        "- **A superlative takes the:** \"the tallest boy\", \"the most careful driver\".",
      authoredExample: {
        prompt: "Find the part with the error: (a) Ravi bought (b) new bicycle (c) for his son. (d) No error",
        steps: [
          "Bicycle is a singular countable noun, and nothing stands before it but an adjective.",
          "An adjective does not take the place of an article, so it should read \"a new bicycle\".",
        ],
        answer: "(b) new bicycle",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: ___ rich should help the poor. (a) A (b) The (c) An (d) No article",
        steps: ["\"Rich\" is an adjective used here for all rich people as a group.", "An adjective used for a whole group takes the."],
        answer: "(b) The",
      },
      practiceSet: [
        { prompt: "Correct the sentence: Moon was bright last night.", answer: "The moon was bright last night." },
        { prompt: "Correct the phrase: most of money", answer: "most of the money" },
        { prompt: "Correct the sentence: She is best singer in the class.", answer: "She is the best singer in the class." },
        { prompt: "Correct the sentence: He is engineer.", answer: "He is an engineer." },
      ],
      pyqExampleId: "c8193fad-e474-47e4-bef9-412f8f72c7dd",
      traps: [
        {
          title: "Letting an adjective replace the article",
          body: "\"She wore beautiful saree\" still needs an article. The adjective only describes the noun: \"She wore a beautiful saree\".",
        },
        {
          title: "Most of with a bare noun",
          body: "\"Most of students passed\" needs the after of: \"Most of the students passed\". Or drop of: \"Most students passed\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsleseat-none",
      name: "Where no article goes",
      intuition:
        "Some nouns already point to one exact thing by a name or a number. Adding the to them is one word too many.",
      definition:
        "- **A noun with its own number:** gate no. 4, platform 3, room 204, chapter 5.\n" +
        "- **A family word used like a name:** \"Father is at home\", \"Mother called this morning\".\n" +
        "- **Names of people, cities and most countries:** Ravi, Pune, India. A few countries take the: the USA, the UK.\n" +
        "- **Languages and games in general:** speak Hindi, play cricket.",
      authoredExample: {
        prompt: "Find the part with the error: (a) Please open (b) the chapter 4 (c) of your textbook. (d) No error",
        steps: ["The number 4 already tells which chapter is meant.", "So the article is extra: \"open chapter 4\"."],
        answer: "(b) the chapter 4",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: We played ___ football after school. (a) a (b) the (c) an (d) No article",
        steps: ["Football here is the game in general.", "Games played in general take no article."],
        answer: "(d) No article",
      },
      practiceSet: [
        { prompt: "Correct the sentence: The train leaves from the platform 2.", answer: "The train leaves from platform 2." },
        { prompt: "Article or none: She speaks ___ Marathi at home.", answer: "No article" },
        { prompt: "Article or none: ___ India is a large country.", answer: "No article" },
        { prompt: "Article or none: They live in ___ room 12 of the hostel.", answer: "No article" },
      ],
      pyqExampleId: "ac7afdc8-7ef0-492a-8a56-e1d101d37d6a",
      traps: [
        {
          title: "The before a numbered noun",
          body: "\"Meet me at the room 10\" adds an article the number has already made unneeded. Write \"Meet me at room 10\".",
        },
        {
          title: "The before a language",
          body: "\"He speaks the English well\" is wrong when it means the language in general. Write \"He speaks English well\".",
        },
      ],
    },
  ],
};
