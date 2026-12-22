import type { SubtopicNote } from "@/app/notes/_types";

export const C2_EN_RC_GRAMMAR_NOTE: SubtopicNote = {
  subtopicName: "Grammar and Vocabulary in Context",
  title: "Grammar and Vocabulary in Context",
  oneLineDefinition:
    "The grammar and vocabulary items set on a passage ask a word's meaning or opposite in its sentence, the part of speech of an underlined word, the kind of clause, an idiom's meaning, or a word analogy.",
  whyItMatters:
    "90 questions, all from Paper II: eleven from August 2023, ten from January 2024, twelve from July 2024, twenty-six from the two December 2024 papers and thirty-one from the three 2026 papers. Fifty-two are easy and thirty-eight moderate. Most passages and poems carry three to five of them. Word meaning (a synonym, an antonym, or the word for a phrase) comes most often, then the parts of speech of underlined words, word analogies, the kind of clause (with two error-spotting items) and the meaning of idioms and phrases.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2ercgr-parts",
      name: "Parts of speech",
      intuition:
        "A word's part of speech is its job in the sentence. The same word can do different jobs in different sentences.",
      definition:
        "- Decide by the word's **job in this sentence**, not by the word alone: 'feeling' is a noun in 'the spacious feeling' and a verb in 'I am feeling tired'.\n" +
        "- A word after **a, an, the** or **my, their** is usually a noun or an adjective. If a noun follows it, it describes that noun (adjective); if not, it is the noun.\n" +
        "- A word after **is, was, seems, looks** that describes the subject is an **adjective**: in 'The task is too hard', 'hard' is an adjective and 'too' an adverb.\n" +
        "- An **-ing** word before a noun often works as an adjective ('running water'); after 'is' or 'are' it is part of the verb ('are thriving').\n" +
        "- Not every adverb ends in -ly ('also', 'too', 'very', 'soon'), and not every -ly word is an adverb ('friendly' and 'lovely' are adjectives).\n" +
        "- Words like 'of', 'for', 'around' and 'against' followed by a noun phrase are **prepositions** ('around her age', 'for some time').",
      table: {
        columns: ["Part of speech", "Its job", "Quick test"],
        rows: [
          {
            cells: ["Noun", "Names a person, place, thing or idea", "Can take 'a', 'an' or 'the', and can be the subject or object"],
            pyqExampleId: "38387737-c393-422d-9cd1-ba8a42d359d8",
            noteAmber: "Paper II, 7 July 2024: 'the lack' and 'the shape' are both nouns.",
          },
          {
            cells: ["Pronoun", "Stands in place of a noun or an idea", "Put back the noun it stands for (he, it, this, which)"],
          },
          {
            cells: ["Adjective", "Describes a noun", "Answers 'what kind?' or 'which?'; sits before a noun or after is, was, seems"],
            pyqExampleId: "5a93f610-cfb0-42ba-8307-ca54bdd4361d",
            noteAmber: "Paper II, 14 December 2024: 'wild' and 'dangerous' after 'He was'.",
          },
          {
            cells: ["Verb", "Shows an action or a state", "Change its tense (spy, spied)"],
          },
          {
            cells: ["Adverb", "Modifies a verb, an adjective or another adverb", "Answers how, when, where or how much"],
            pyqExampleId: "767ac2dc-9efd-419d-a0ef-2ace26ae252c",
            noteAmber: "Paper II, 14 December 2024: 'actually' is an adverb; 'feeling', after 'the spacious', is a noun.",
          },
          {
            cells: ["Preposition", "Links a noun or pronoun to another word", "Is followed by a noun or pronoun (of, in, for, against)"],
            pyqExampleId: "6750e331-6e15-49ed-827b-d3c6695f7935",
            noteAmber: "Paper II, 1 March 2026: 'of' in 'the strings of digital innovation'.",
          },
          {
            cells: ["Conjunction", "Joins words, phrases or clauses", "and, but, or, because, when, although"],
          },
          {
            cells: ["Interjection", "Shows a sudden feeling", "Oh! Alas! Hurray!"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "In 'The tired farmer slowly walked home', name the parts of speech of 'tired' and 'slowly'.",
        steps: [
          "'Tired' describes the noun 'farmer': adjective.",
          "'Slowly' tells how he walked, so it modifies the verb: adverb.",
        ],
        answer: "Adjective, adverb",
      },
      practiceSet: [
        { prompt: "'She sings well.' What part of speech is 'well'?", answer: "Adverb (it tells how she sings)" },
        { prompt: "'He walked across the bridge.' What part of speech is 'across'?", answer: "Preposition" },
        { prompt: "'This is my pen.' What part of speech is 'This'?", answer: "Pronoun" },
        { prompt: "'The running water was cold.' What part of speech is 'running'?", answer: "Adjective (it describes 'water')" },
      ],
      pyqExampleId: "1bca0e60-0af7-4b40-84e3-b90677f376de",
      traps: [
        {
          title: "Judge the job, not the word",
          body: "'Working' looks like a verb, but in 'their working relationship' it describes 'relationship' and is an adjective. Ask what the word does here.",
        },
        {
          title: "The -ly rule fails",
          body: "'Also' and 'too' are adverbs with no -ly; 'friendly' is an adjective with one. Use the quick test, not the ending.",
        },
        {
          title: "After 'is', a describing word is an adjective",
          body: "In 'The job is too hard to achieve', 'hard' describes the job, so it is an adjective; 'too' is the adverb that modifies it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2ercgr-clauses",
      name: "Kinds of clause, and spotting the error",
      intuition:
        "A clause is a group of words with its own subject and verb. Ask what question it answers, and you know its kind.",
      definition:
        "- A clause has a **subject and a verb**. A phrase does not: 'A year later' is a phrase.\n" +
        "- Ask the question the underlined clause answers: **what?** gives a noun clause, **which one?** an adjective clause, **when, where, why, how, on what condition?** an adverb clause. A clause that makes sense alone is the **principal** clause.\n" +
        "- Adverb clauses are named by their job: **time** (when, while, as soon as), **place** (where), **reason** (because, since), **condition** (if, unless), **purpose** (so that), **contrast** (although, though).\n" +
        "- Openers such as **'It seems'** and **'It is estimated'** are principal clauses; the 'that' part after them is a noun clause.\n" +
        "- **Error spotting**: find the real subject and check that the verb agrees with it ('The right mix of colours **is**', not 'are'), and that the tense matches the rest of the story.",
      table: {
        columns: ["Clause", "Its job", "Signal words"],
        rows: [
          {
            cells: ["Principal (main) clause", "Makes complete sense on its own", "Has its own subject and verb; needs no linking word"],
            pyqExampleId: "9be0f4c1-9806-4b65-8857-94b99249f71e",
            noteAmber: "Paper II, 15 December 2024: 'It seems' is the principal clause.",
          },
          {
            cells: ["Noun clause", "Works as a noun: subject, object or complement", "that, what, whether, how, why"],
            pyqExampleId: "022c6470-02e2-4f7f-a4aa-20a1607393f5",
            noteAmber: "Paper II, 15 December 2024: the 'that' clause is the object of 'assured'.",
          },
          {
            cells: ["Adjective (relative) clause", "Describes the noun just before it", "who, whom, whose, which, that, where, in which"],
          },
          {
            cells: ["Adverb clause", "Tells when, where, why, how, on what condition or for what purpose", "when, while, where, because, if, unless, so that, although"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name the underlined clause: 'The boy (who won the race) is my cousin.'",
        steps: [
          "The clause begins with 'who' and comes right after the noun 'boy'.",
          "It tells which boy, so it describes a noun.",
        ],
        answer: "Adjective (relative) clause",
      },
      practiceSet: [
        { prompt: "'I will call you if the bus is late.' What kind of clause is 'if the bus is late'?", answer: "Adverb clause of condition" },
        { prompt: "'What she said surprised everyone.' What kind of clause is 'What she said'?", answer: "Noun clause (the subject of 'surprised')" },
        { prompt: "Find the error: 'The box of apples are on the table.'", answer: "'are' should be 'is': the subject is 'box', not 'apples'." },
        { prompt: "'She stayed indoors because it was snowing.' What kind of clause is 'because it was snowing'?", answer: "Adverb clause of reason" },
      ],
      pyqExampleId: "90ede945-9cc8-475f-9afe-fac47121fdcc",
      traps: [
        {
          title: "'That' after a noun or after a verb",
          body: "'The book that I lost' describes 'book': an adjective clause. 'He said that he was tired' tells what he said: a noun clause.",
        },
        {
          title: "The 'of' phrase hides the subject",
          body: "In 'The right mix of sweet and brackish water are crucial', the subject is 'mix', which is singular. Cross out the 'of' phrase and the error shows.",
        },
        {
          title: "A clause beginning with 'when' that tells when",
          body: "When a 'when' clause tells the time of the main action, it is an adverb clause of time, not an adjective clause and not the principal clause.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2ercgr-words",
      name: "Word meaning, synonyms and antonyms in context",
      intuition:
        "A word can have several meanings. The sentence in the passage tells you which one is meant.",
      definition:
        "- Read the word **in its sentence**. 'A booming business' is one that is growing fast, not one that is loud.\n" +
        "- Put each option **in place of the word**. The right synonym keeps the sentence's meaning; the right antonym turns it round.\n" +
        "- The answer is the **same part of speech** as the word.\n" +
        "- In an **antonym** question, the options often include one or two synonyms as traps. Cross out the words that mean the same first.\n" +
        "- **Look-alikes** are traps: ingenious (clever) and ingenuous (innocent), dejection (low spirits) and rejection (being turned down).\n" +
        "- For 'Which word in the passage means ...', scan the paragraph named for a word of the same part of speech that fits the meaning given.",
      authoredExample: {
        prompt:
          "'The old man was frugal: he mended his own shoes, saved bits of string and never wasted a grain of rice.' Which word is opposite in meaning to 'frugal'?",
        options: ["thrifty", "careful", "wasteful", "poor"],
        steps: [
          "The sentence explains 'frugal': he mends, saves and never wastes. Frugal means careful with money and things.",
          "'Thrifty' and 'careful' mean the same, so cross them out.",
          "'Poor' is about how much money he has, not how he uses it.",
          "The opposite of never wasting is 'wasteful'.",
        ],
        answer: "wasteful",
      },
      selfCheckExample: {
        prompt:
          "'The path was treacherous after the rain, and two walkers slipped on it.' What is the nearest meaning of 'treacherous' here?",
        steps: [
          "The next words say two walkers slipped.",
          "So the path was unsafe to walk on.",
        ],
        answer: "Dangerous",
      },
      practiceSet: [
        { prompt: "What is the opposite of 'ancient'?", answer: "Modern" },
        { prompt: "'She gave a candid reply, hiding nothing.' What does 'candid' mean?", answer: "Frank and honest" },
        { prompt: "Give a word that means the same as 'abundant'.", answer: "Plentiful" },
        { prompt: "'The speech was brief.' What is the opposite of 'brief'?", answer: "Long (lengthy)" },
      ],
      pyqExampleId: "de894944-0f2d-4cde-a8f5-e5ca67b37795",
      traps: [
        {
          title: "A synonym among the antonym options",
          body: "For the opposite of 'fierce', 'wild', 'savage' and 'ferocious' all mean nearly the same as fierce. Only 'tame' is the opposite.",
        },
        {
          title: "Sound is not meaning",
          body: "'Dejection' sounds like 'rejection' but means low spirits. 'Genuine' is often confused with 'ingenuous', and neither means 'ingenious'.",
        },
        {
          title: "The first dictionary meaning",
          body: "'Lazy' in 'a small lazy stream' means slow, not tired. Choose the meaning that fits the thing being described.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2ercgr-idioms",
      name: "Idioms and phrases",
      intuition:
        "An idiom means more than its words. 'Dead tired' has nothing to do with death: it means very tired.",
      definition:
        "- An idiom's meaning is **not** the sum of its words. Learn it as a whole.\n" +
        "- Read the **sentences around** the phrase. The passage often explains it in the next line ('feel limited by the choices they made' is followed by an example of being stuck in one field).\n" +
        "- In **'does not mean'** questions, three options say the same idea in different words; the odd one, usually the opposite, is the answer.\n" +
        "- Phrases the papers have used: **think out of the box** (think in new, creative ways), **hustle and bustle** (busy, noisy activity), **from the bottom up** (starting at the lowest level), **a sweet tooth** (a love of sweet food), **in deadly earnest** (completely serious), **a cascade of events** (a chain of events, one after another).",
      authoredExample: {
        prompt:
          "'When the results came, Sohan was on cloud nine; he hugged everyone in the room.' 'On cloud nine' means:",
        options: ["very sleepy", "very happy", "high up in a plane", "confused"],
        steps: [
          "Read it as a whole, not word by word: there is no real cloud.",
          "The next words help: he hugged everyone. That is great joy.",
          "So 'on cloud nine' means very happy.",
        ],
        answer: "very happy",
      },
      selfCheckExample: {
        prompt: "'Don't beat about the bush; tell me what happened.' What does 'beat about the bush' mean?",
        steps: [
          "The speaker asks to be told what happened.",
          "So beating about the bush is avoiding the main point.",
        ],
        answer: "To avoid coming to the main point",
      },
      practiceSet: [
        { prompt: "What does 'It is raining cats and dogs' mean?", answer: "It is raining very heavily." },
        { prompt: "What does 'She burnt the midnight oil before the exam' mean?", answer: "She studied late into the night." },
        { prompt: "What does 'break the ice' mean?", answer: "To make people feel relaxed at the start of a meeting or talk." },
        { prompt: "Which option does NOT mean 'once in a blue moon': (a) very rarely, (b) hardly ever, (c) every day?", answer: "(c) every day" },
      ],
      pyqExampleId: "c7e7a0bf-6b7b-476f-ac3a-82d619304a3f",
      traps: [
        {
          title: "Reading it word by word",
          body: "'A promise made in deadly earnest' is a completely serious promise. An option about death takes 'deadly' literally and is wrong.",
        },
        {
          title: "'Does not mean' wants the opposite",
          body: "For 'to be dead tired does not mean', the three options about being exhausted are all meanings. The answer is 'to feel refreshed'.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2ercgr-analogy",
      name: "Word analogy",
      intuition:
        "An analogy is a pair of words with a link between them. Find the link in the first pair and use the same link for the second.",
      definition:
        "- Name the **link** in the first pair in one short sentence: 'A means the same as B' (synonyms), 'A is the opposite of B' (antonyms), 'A's job is B' (person and job), 'A is found in B' (thing and place).\n" +
        "- Apply the **same link** to the third word and pick the option that completes it.\n" +
        "- Keep the **order** and the **part of speech**: if the first pair goes from a word to its opposite, the answer is the opposite of the third word.\n" +
        "- Some analogies use the passage: 'Leerie : lamplighter :: father : ?' takes the father's job from the poem.\n" +
        "- Most analogies in these papers are synonym pairs or antonym pairs. Decide which before you read the options.",
      authoredExample: {
        prompt: "Complete the analogy: brave : cowardly :: generous : ?",
        options: ["kind", "selfish", "rich", "giving"],
        steps: [
          "Link in the first pair: 'cowardly' is the opposite of 'brave'. Antonyms.",
          "So the answer must be the opposite of 'generous'.",
          "'Kind' and 'giving' are close to generous, not opposite. 'Rich' is about money, not about giving.",
          "The opposite of generous is 'selfish'.",
        ],
        answer: "selfish",
      },
      selfCheckExample: {
        prompt: "Complete the analogy: author : book :: composer : ?",
        steps: [
          "An author makes a book: maker and what is made.",
          "A composer makes music.",
        ],
        answer: "Music (a song)",
      },
      practiceSet: [
        { prompt: "hot : cold :: early : ?", answer: "Late" },
        { prompt: "big : large :: quick : ?", answer: "Fast" },
        { prompt: "doctor : hospital :: teacher : ?", answer: "School" },
        { prompt: "glad : sad :: bold : ?", answer: "Timid" },
      ],
      pyqExampleId: "57ca3254-340a-45a0-90aa-9a9967b35314",
      traps: [
        {
          title: "The look-alike option",
          body: "In 'expectedly : unexpectedly :: rejection : ?', 'dejection' looks and sounds close but is not the opposite. The opposite of rejection is 'selection'.",
        },
        {
          title: "Synonym or antonym: check first",
          body: "'Monotonous : dull' is a synonym pair, so 'ambience' needs a synonym (aura). Picking a word that is merely related ('room') breaks the link.",
        },
        {
          title: "A degree is not an opposite",
          body: "The opposite of 'average' is 'extraordinary'. 'Below par' is only lower than average, not its opposite.",
        },
      ],
    },
  ],
};
