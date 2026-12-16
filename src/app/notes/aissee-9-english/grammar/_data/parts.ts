import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_GR_PARTS_NOTE: SubtopicNote = {
  subtopicName: "Parts of Speech and Sentences",
  title: "Parts of Speech and Sentences",
  oneLineDefinition:
    "Every word in a sentence does one job (naming, standing for a name, describing, showing action, joining or exclaiming), and every sentence has a subject and a predicate.",
  whyItMatters:
    "13 questions are here: 7 EASY and 6 MODERATE. Six ask you to name or choose an adverb, a conjunction or an interjection, three are about nouns, pronouns, adjectives and gender, and four are about verbs and sentences (a participle, a transitive verb, the predicate and an imperative sentence).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9grpa-nouns",
      name: "Nouns, pronouns, adjectives and gender",
      intuition:
        "A noun names something, a pronoun stands in its place, and an adjective tells us more about a noun. To find the job of a word, ask what it does in THIS sentence. 'Young' in 'the young teacher' tells us what kind of teacher, so it is an adjective.",
      definition:
        "- **Noun**: names a person, place, thing or idea (girl, Delhi, pen, courage).\n" +
        "- **Pronoun**: stands for a noun (he, she, it, they, me, him, them).\n" +
        "- **Subject pronouns** (I, he, she, we, they) do the action; **object pronouns** (me, him, her, us, them) receive it.\n" +
        "- After **than** or **as**, finish the sentence in your head: 'He runs faster than I (do).' 'She likes you more than (she likes) me.'\n" +
        "- **Adjective**: describes a noun (a **tall** boy, a **red** pen).\n" +
        "- **Gender**: change every male word to its female word (he to she, son to daughter, king to queen). Words like doctor, friend, cousin and student are used for both, so they stay the same.",
      table: {
        columns: ["Word", "Its job", "Example"],
        rows: [
          { cells: ["courage", "noun (an idea)", "She showed great courage."] },
          { cells: ["they", "subject pronoun", "They won the match."] },
          { cells: ["them", "object pronoun", "We thanked them."] },
          { cells: ["clever", "adjective", "a clever fox"] },
          { cells: ["uncle", "male word; female word is aunt", "My aunt lives in Pune."] },
          { cells: ["nephew", "male word; female word is niece", "Her niece is five."] },
          { cells: ["hero", "male word; female word is heroine", "The heroine saved the village."] },
          { cells: ["doctor", "the same word for both", "She is a doctor."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank with the right pronoun: 'My brother is taller than ______ am.' (I / me)",
        steps: ["The blank is the subject of 'am', so it needs a subject pronoun."],
        answer: "I",
      },
      practiceSet: [
        { prompt: "Name the adjective in the sentence 'The old farmer sold his cow.'", answer: "old" },
        { prompt: "Change the gender in the sentence 'The king praised his nephew.'", answer: "The queen praised her niece." },
        { prompt: "Fill the blank: 'Nobody sings as sweetly as ______ does.' (she / her)", answer: "she" },
        { prompt: "What is the female word for 'uncle'?", answer: "aunt" },
      ],
      pyqExampleId: "bc1217b6-64fb-4c04-964d-d00bedc31a1b",
      traps: [
        {
          title: "Inventing a female word",
          body: "Words like doctor, student, cousin and friend are used for men and women alike. 'Doctoress' and 'studentess' are not words.",
        },
        {
          title: "Me after than",
          body: "Finish the sentence in your head. 'She sings better than I do' needs the subject pronoun I, because I is the one who does the singing.",
        },
        {
          title: "Changing only half the sentence",
          body: "When you change the gender, change every male word: he to she, his to her, son to daughter. Missing one word gives a wrong option.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9grpa-adverbs",
      name: "Adverbs, conjunctions and interjections",
      intuition:
        "An adverb tells us how, when, where or how much an action happens. A conjunction joins two words or two parts of a sentence. An interjection is a sudden word that shows a feeling. The same word can change its job: in 'a fast car' fast is an adjective, but in 'He drives fast' it is an adverb.",
      definition:
        "- **Adverb**: describes a verb, an adjective or another adverb (runs **quickly**, **very** tall). Many end in -ly.\n" +
        "- An adverb at the start can describe the whole sentence: **Luckily**, **Unfortunately**, **Sadly**.\n" +
        "- If the word describes a **noun**, it is an **adjective**; if it describes a **verb**, it is an **adverb**.\n" +
        "- **Loudly** means with a lot of noise; **aloud** means so that others can hear (read aloud). 'Aloudly' is not a word.\n" +
        "- **Conjunction**: joins words or clauses (and, but, or, so, because, although).\n" +
        "- **Interjection**: shows a feeling, usually with !: **Alas!** (sorrow), **Hurrah!** (joy), **Oh!** (surprise), **Bravo!** (praise).",
      table: {
        columns: ["Word", "Job", "Example"],
        rows: [
          { cells: ["quickly", "adverb (how)", "He finished the test quickly."] },
          { cells: ["yesterday", "adverb (when)", "We arrived yesterday."] },
          { cells: ["very", "adverb (how much)", "It is very cold."] },
          { cells: ["luckily", "adverb for the whole sentence", "Luckily, the bus was late too."] },
          { cells: ["fast", "adjective before a noun", "a fast train"] },
          { cells: ["fast", "adverb after a verb", "The train runs fast."] },
          { cells: ["but", "conjunction (contrast)", "He is poor but honest."] },
          { cells: ["Alas!", "interjection (sorrow)", "Alas! The old tree fell."] },
          { cells: ["Hurrah!", "interjection (joy)", "Hurrah! We won the cup."] },
        ],
      },
      selfCheckExample: {
        prompt: "In the sentence 'She sang the song beautifully', which word is the adverb?",
        steps: ["Ask which word tells us how she sang."],
        answer: "beautifully",
      },
      practiceSet: [
        { prompt: "Choose the interjection that shows joy: Alas! / Hurrah! / Oh dear!", answer: "Hurrah!" },
        { prompt: "In 'He is poor but honest', what part of speech is 'but'?", answer: "conjunction" },
        { prompt: "Is 'fast' an adjective or an adverb in 'The boy runs fast'?", answer: "adverb (it tells how he runs)" },
        { prompt: "Fill the blank with a sentence adverb: '______, the rain stopped before the match.' (Luckily / Lucky)", answer: "Luckily" },
      ],
      pyqExampleId: "445d956b-90a2-4f59-99a9-a9a908e4cff3",
      traps: [
        {
          title: "Calling every describing word an adjective",
          body: "Look at what the word describes. A word that tells how or when an action happens is an adverb, even when it has no -ly.",
        },
        {
          title: "Aloud and loudly",
          body: "Aloud means not silently (read aloud). Loudly means with a lot of noise (play music loudly). 'Aloudly' is not a word.",
        },
        {
          title: "Picking an interjection by its form",
          body: "Every interjection has an exclamation mark, so the mark does not decide. Match the feeling: a sad event takes Alas!, good news takes Hurrah!",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9grpa-verbs",
      name: "Verbs and kinds of sentences",
      intuition:
        "A verb is the action or state word. Some verbs need an object to finish their meaning (She kicked the ball), some do not (The baby slept). A sentence splits into the subject (who or what it is about) and the predicate (everything said about the subject).",
      definition:
        "- **Transitive verb**: has an object; ask 'what?' or 'whom?' after the verb (She **kicked** the ball).\n" +
        "- **Intransitive verb**: has no object (The baby **slept**).\n" +
        "- **Participle**: a verb form used like an adjective before a noun (a **broken** chair, a **running** tap).\n" +
        "- **Infinitive**: to + verb (to read, to swim).\n" +
        "- **Subject**: who or what the sentence is about. **Predicate**: the verb and everything after it that tells about the subject.\n" +
        "- **Kinds of sentences**: statement (tells), question (asks), **imperative** (orders or requests, often starts with a verb), exclamatory (strong feeling, with !), and a **wish** such as 'May you live long!' (optative).",
      table: {
        columns: ["Sentence or phrase", "What it shows"],
        rows: [
          { cells: ["She kicked the ball.", "transitive verb (object: the ball)"] },
          { cells: ["The baby slept.", "intransitive verb (no object)"] },
          { cells: ["a broken chair", "participle (verb form describing a noun)"] },
          { cells: ["I want to swim.", "infinitive (to + verb)"] },
          { cells: ["Rahul / plays cricket every evening.", "subject / predicate"] },
          { cells: ["Close the door.", "imperative sentence (order)"] },
          { cells: ["What a lovely day!", "exclamatory sentence"] },
          { cells: ["May you win the race!", "a wish (optative sentence)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Pick the predicate in the sentence 'The tired soldiers rested under a tree.'",
        steps: ["The subject is 'The tired soldiers'. The rest tells about them."],
        answer: "rested under a tree",
      },
      practiceSet: [
        { prompt: "Is the verb transitive or intransitive in 'The child laughed'?", answer: "intransitive (no object)" },
        { prompt: "Name the kind of sentence: 'Please pass the salt.'", answer: "imperative (a request)" },
        { prompt: "In 'a burning house', what is 'burning'?", answer: "a participle (a verb form describing the noun house)" },
        { prompt: "Find the object of the verb in 'My sister painted a picture.'", answer: "a picture" },
      ],
      pyqExampleId: "6835bfff-c5b0-4fa2-a8ba-a3e76b8de204",
      traps: [
        {
          title: "The same verb can be both",
          body: "'The bell rang' has no object, so rang is intransitive; 'He rang the bell' has one, so it is transitive. Decide from the sentence, not the word.",
        },
        {
          title: "The predicate is more than the verb",
          body: "The predicate is the verb together with everything after it that tells about the subject, not the verb alone.",
        },
        {
          title: "A wish is not an order",
          body: "'May God bless you!' expresses a wish, so it is not imperative. An imperative orders or requests, like 'Shut the window.'",
        },
      ],
    },
  ],
};
