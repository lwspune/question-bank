import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_RC_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Words in a Passage",
  title: "Words in a Passage",
  oneLineDefinition:
    "Some passage questions pick one word and ask for its meaning, its opposite or its part of speech; the sentence the word sits in decides the answer.",
  whyItMatters:
    "Five questions are here, all EASY: three ask for the meaning or the opposite of a word from the passage, and two ask for the part of speech of a word in one of its sentences.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6rcwo-meaning",
      name: "Meaning and opposite of a passage word",
      intuition:
        "Find the word in the passage and read its sentence. Then try each option in its place: a synonym keeps the sentence's meaning, an antonym turns it round.",
      definition:
        "- A word can have **more than one meaning**; the sentence shows which one is used ('fine hair' means very thin hair).\n" +
        "- The answer must be the **same part of speech**: a verb is replaced by a verb, a describing word by a describing word.\n" +
        "- For an **opposite**, pick the word that reverses the meaning, not just any different word.",
      table: {
        columns: ["Word in a passage", "Same meaning", "Opposite"],
        rows: [
          { cells: ["ancient", "very old", "modern"] },
          { cells: ["huge", "very big", "tiny"] },
          { cells: ["difficult", "hard", "easy"] },
          { cells: ["greedy", "wanting too much", "generous"] },
          { cells: ["warm", "a little hot", "cool"] },
          { cells: ["recognise", "identify", "ignore"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sentence: 'The museum keeps ancient coins.' Which word means the same as 'ancient': modern, very old, shiny, small?",
        steps: ["'The museum keeps very old coins' says the same thing."],
        answer: "very old",
      },
      practiceSet: [
        { prompt: "Sentence: 'The climb up the hill was difficult.' Choose the opposite of 'difficult': hard, easy, long, steep.", answer: "easy" },
        { prompt: "Sentence: 'The giant lifted a huge rock.' Choose the word that means the same as 'huge': tiny, heavy, very big, round.", answer: "very big" },
        { prompt: "Sentence: 'The greedy man kept all the sweets for himself.' Choose the opposite of 'greedy': selfish, generous, hungry, angry.", answer: "generous" },
        { prompt: "Sentence: 'The water in the pond was cool.' Choose the opposite of 'cool': cold, warm, wet, clean.", answer: "warm" },
      ],
      pyqExampleId: "07570521-f46f-4796-a134-161c55f9c56f",
      traps: [
        {
          title: "The wrong part of speech",
          body: "'Identity' is a noun, so it cannot take the place of the verb 'identify', even though the two look alike.",
        },
        {
          title: "Different is not opposite",
          body: "A word that is only different does not reverse the meaning. The opposite of 'easy' is 'difficult', not 'long'.",
        },
        {
          title: "The everyday meaning",
          body: "'Fine' usually means good, but in 'fine hair' it means very thin. Always use the meaning the sentence needs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6rcwo-parts",
      name: "Part of speech of a passage word",
      intuition:
        "A word's part of speech depends on the job it does in its sentence. Ask: does it name something, stand for a name, show an action, describe a noun, or tell how, when or where?",
      definition:
        "- **Noun**: names a person, place, thing or idea. It can follow a, an or the.\n" +
        "- **Pronoun**: stands in place of a noun (he, she, it, they).\n" +
        "- **Verb**: shows an action or a state (run, is, grows).\n" +
        "- **Adjective**: describes a noun (a warm coat).\n" +
        "- **Adverb**: tells how, when or where (quickly, soon, here).\n" +
        "- A noun placed before another noun can describe it: in 'school bus', 'school' describes the bus and 'bus' is the noun.",
      table: {
        columns: ["Part of speech", "What it does", "Example"],
        rows: [
          { cells: ["Noun", "names a person, place, thing or idea", "'river' in 'The river is wide.'"] },
          { cells: ["Pronoun", "stands for a noun", "'she' in 'She sings well.'"] },
          { cells: ["Verb", "shows an action or a state", "'grows' in 'The plant grows fast.'"] },
          { cells: ["Adjective", "describes a noun", "'warm' in 'a warm coat'"] },
          { cells: ["Adverb", "tells how, when or where", "'quickly' in 'He ran quickly.'"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the part of speech of 'garden' in 'The children played in the garden.'",
        steps: ["It follows 'the' and names a place."],
        answer: "Noun",
      },
      practiceSet: [
        { prompt: "Name the part of speech of 'slowly' in 'The old man walked slowly.'", answer: "Adverb" },
        { prompt: "Name the part of speech of 'bright' in 'She wore a bright dress.'", answer: "Adjective" },
        { prompt: "Name the part of speech of 'they' in 'They live in Delhi.'", answer: "Pronoun" },
        { prompt: "Name the part of speech of 'jumped' in 'The cat jumped over the wall.'", answer: "Verb" },
      ],
      pyqExampleId: "2fdd7254-975e-4cc4-ac0a-30d906d490d3",
      traps: [
        {
          title: "Calling the describing word the noun",
          body: "In 'a warm coat', 'warm' describes and 'coat' is the noun. Find which word is being described.",
        },
        {
          title: "One word, two jobs",
          body: "'Run' is a verb in 'I run every day' but a noun in 'a long run'. Judge the word only by its job in the given sentence.",
        },
      ],
    },
  ],
};
