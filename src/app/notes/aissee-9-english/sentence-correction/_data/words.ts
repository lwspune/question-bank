import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_SC_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Choosing the Right Word",
  title: "Choosing the Right Word",
  oneLineDefinition:
    "A fill-in sentence is completed by the one option that fits both the meaning of the sentence and its grammar: the right word, the right form and the right pattern.",
  whyItMatters:
    "10 questions are here: 3 EASY, 5 MODERATE and 2 HARD, the chapter's hardest page. Five choose a word by its meaning (look-alike words, words that sound the same, a superlative), and five complete a fixed pattern (few or enough, 'never will be', 'if I am to', the past perfect).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9scwo-meaning",
      name: "Words that fit the meaning",
      intuition:
        "Read the whole sentence before you look at the options, and decide what kind of word the blank needs: a thing, an action, a describing word. Then pick the option whose meaning fits. Words that look or sound alike are the usual traps.",
      definition:
        "- Words that **sound the same** but differ in spelling and meaning (homophones): peace and piece, weather and whether, principal and principle.\n" +
        "- **Childlike** praises the good qualities of a child (childlike wonder); **childish** blames silly behaviour.\n" +
        "- Some verbs go with certain nouns: you **satisfy** or **meet** conditions, **pay** attention, **make** a decision.\n" +
        "- After a verb such as acted or spoke, a word telling **how** is an adverb: spoke **politely**.\n" +
        "- 'The ___ day of my life' compares with every other day, so it needs a **superlative** (best, worst).",
      table: {
        columns: ["Pair", "Meaning", "Example"],
        rows: [
          { cells: ["peace / piece", "calm / a part", "a piece of cake; peace after the war"] },
          { cells: ["weather / whether", "rain and sun / if", "Ask whether the weather will be fine."] },
          { cells: ["principal / principle", "head of a school / a rule", "The principal follows a strict principle."] },
          { cells: ["childlike / childish", "innocent / silly", "childlike joy; childish tantrums"] },
          { cells: ["meet / make", "meet conditions / make a decision", "She met every condition and made her choice."] },
          { cells: ["polite / politely", "adjective / adverb", "a polite boy; he spoke politely"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blanks: 'He ate a ______ of cake and sat in ______.' (peace / piece)",
        steps: ["A part of something is a piece; calm is peace."],
        answer: "piece, peace",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'I do not know ______ she will come.' (weather / whether)", answer: "whether" },
        { prompt: "Fill the blank: 'The old man looked at the stars with ______ wonder.' (childlike / childish)", answer: "childlike" },
        { prompt: "Fill the blank: 'She answered the question ______.' (polite / politely)", answer: "politely" },
        { prompt: "Fill the blank: 'It was the ______ film I have ever seen; I loved every minute.' (best / better)", answer: "best" },
      ],
      pyqExampleId: "3c67347d-60d3-4950-b2ef-9070ff68bfb3",
      traps: [
        {
          title: "Childish for a compliment",
          body: "Childish is a criticism (silly behaviour). To praise innocence or wonder, use childlike.",
        },
        {
          title: "A homophone in the wrong place",
          body: "Words that sound the same are spelt for their meaning. Check each blank's meaning: peace cannot fill a gap that needs 'a part of something'.",
        },
        {
          title: "Comparative for 'of my life'",
          body: "The ___ day of my life compares with all other days, so it takes the superlative (worst), not worse or bad.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9scwo-patterns",
      name: "Amount words and verb patterns",
      intuition:
        "Some blanks are decided by a pattern rather than by meaning. Is the noun countable or not? Does the sentence already have a past verb that sets the time? Is there a fixed form such as 'enough ... to' or 'if I am to'? Spot the pattern and the answer follows.",
      definition:
        "- **few / a few / several** go with countable nouns (few people); **little / much** with uncountable ones (little time).\n" +
        "- **Few** alone means hardly any; **a few** means some.\n" +
        "- **enough + noun + to + verb**: I have read enough of the book to judge it.\n" +
        "- A short ending repeats the helping verb: 'It isn't easy and never will be.' The word **be** cannot be dropped.\n" +
        "- **If I am to + verb** = if I want to, if I must: If we are to win, we must practise.\n" +
        "- An action **before another past action** takes the past perfect: The train **had left** when we reached.",
      table: {
        columns: ["Pattern", "Example"],
        rows: [
          { cells: ["few + plural noun (hardly any)", "Few students passed the hard test."] },
          { cells: ["little + uncountable noun", "There is little milk left."] },
          { cells: ["enough ... to", "She has saved enough money to buy a bicycle."] },
          { cells: ["... and never will be", "He was never rich and never will be."] },
          { cells: ["if + be + to + verb", "If you are to catch the bus, you must run."] },
          { cells: ["had + past participle for the earlier action", "The film had started when we arrived."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'By the time the doctor came, the patient ______.' (has recovered / had recovered)",
        steps: ["The recovery happened before the doctor came, a past action, so it takes the past perfect."],
        answer: "had recovered",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'There is ______ water in the bottle.' (few / little)", answer: "little" },
        { prompt: "Fill the blank: 'He has studied ______ to pass the test.' (enough / few)", answer: "enough" },
        { prompt: "Fill the blank: 'If we ______ to finish today, we must start now.' (are / will)", answer: "are" },
        { prompt: "Fill the blank: 'Many people apply, but only ______ are chosen.' (a few / a little)", answer: "a few" },
      ],
      pyqExampleId: "4aea7e4e-9f0d-4ece-9697-d3f074e0d516",
      traps: [
        {
          title: "Little with a countable noun",
          body: "People, books and chances are counted, so they take few or a few. Little and much are for things you cannot count, like water, time and advice.",
        },
        {
          title: "Has with a past main verb",
          body: "When the sentence's main verb is past (was, came), an earlier action takes had, not has.",
        },
        {
          title: "Dropping be from the short ending",
          body: "'It isn't ready and never will' is incomplete. The short form keeps be: and never will be.",
        },
      ],
    },
  ],
};
