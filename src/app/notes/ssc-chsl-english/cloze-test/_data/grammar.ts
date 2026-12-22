import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ECZ_GRAMMAR_NOTE: SubtopicNote = {
  subtopicName: "Grammar of the Blank",
  title: "Grammar of the Blank",
  oneLineDefinition:
    "Before you weigh the meaning of four options, read the words around the blank and name what the slot needs: a noun or an adverb, singular or plural, which tense, which preposition.",
  whyItMatters:
    "Nine questions in the bank, all from the 2024 shifts. Five are settled by the preposition a word takes, and four by the part of speech, the number or the tense the gap needs. Two are MODERATE. Grammar is also the first filter on every other blank, because it removes one or two options before meaning is needed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsleczgr-routine",
      name: "Four steps for a five-blank passage",
      intuition:
        "A CHSL cloze set is one short passage with five gaps. The clue for a gap is often a sentence or two away, so one quick read of the whole passage pays for all five answers. After that, each blank is a small puzzle: first what kind of word fits, then which of those words makes sense.",
      definition:
        "1. **Read the whole passage once**, quickly, for its topic and its mood. Do not stop at the blanks.\n" +
        "2. **Name the slot.** Look at the words on both sides of the blank and decide: noun, verb, adjective, adverb or preposition; singular or plural; past or present.\n" +
        "3. **Cross out by grammar.** Any option that cannot fill that slot goes, whatever it means.\n" +
        "4. **Choose by meaning.** Among the options left, pick the word that partners its neighbours and agrees with the passage.\n\n" +
        "- **Time:** Tier I gives 60 minutes for 100 questions, about 36 seconds a question, so a five-blank set is worth about three minutes. The one read of the passage is time well spent.\n" +
        "- **Fast route:** read the blank's slot before the options, so the options are judged against a need you have already named.",
      authoredExample: {
        prompt:
          "Fill the blank: \"The children were ________ tired after the long walk.\" Options: (a) very (b) lately (c) softly (d) properly",
        steps: [
          "Step 1: the sentence is complete apart from the gap, and the mood is plain description.",
          "Step 2: the gap sits before the adjective \"tired\", so it needs a word that says how much: an adverb of degree.",
          "Step 3: \"lately\" tells when, \"softly\" and \"properly\" tell how an action is done. None of them says how much, so all three go.",
          "Step 4: \"very tired\" says how tired they were.",
        ],
        answer: "(a) very",
      },
      selfCheckExample: {
        prompt: "In the phrase \"a ________ decision\", which kind of word must fill the blank?",
        steps: [
          "\"a\" is followed by the noun \"decision\", and the gap sits between them.",
          "A word between \"a\" and a noun describes the noun.",
        ],
        answer: "An adjective (for example: a quick decision, a wise decision)",
      },
      practiceSet: [
        {
          prompt: "In a cloze test, what should you do before filling the first blank?",
          answer: "Read the whole passage once for its topic and mood",
        },
        {
          prompt: "A blank comes after \"the\" and before \"of\", as in \"the ________ of the river\". What part of speech fills it?",
          answer: "A noun (the length of the river, the bank of the river)",
        },
        {
          prompt: "When choosing among four options for a cloze blank, which check comes first: grammar or meaning?",
          answer: "Grammar: cross out what cannot fill the slot, then choose by meaning",
        },
        {
          prompt: "About how many seconds does one SSC CHSL Tier I question allow on average?",
          answer: "About 36 seconds (60 minutes for 100 questions)",
        },
      ],
      traps: [
        {
          title: "Filling blank 1 before reading the passage",
          body:
            "The clue for a blank is often in a later sentence. A student who answers blank 1 at once has to come back to it. Read the passage through once, then fill the blanks in order.",
        },
        {
          title: "Judging an option on its own",
          body:
            "Every option is a real English word, so none looks wrong by itself. Put each one into the sentence and read the words on both sides of it; only then does the misfit show.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsleczgr-wordclass",
      name: "Part of speech, number and tense of the gap",
      intuition:
        "The words next to a blank leave a shape for it. An adjective after the gap wants a word of degree; a plural verb wants a plural noun; a time phrase fixes the tense. Read that shape and the misfits leave on their own.",
      definition:
        "- **Before an adjective** (poor, tired, long), the gap wants an **adverb of degree**: very, quite, rather, extremely. Adverbs of manner (nicely, properly) and time (finally, lately) do not say how much.\n" +
        "- **Number:** a plural subject or a plural verb such as \"are\" or \"were\" needs a plural noun in the gap. Several, many and these also point to a plural.\n" +
        "- **Position of \"also\":** it normally stands just before the main verb (they also agreed). \"Too\" normally closes the clause (they agreed too).\n" +
        "- **Tense from a time phrase:** a finished past time (yesterday, in 2010, last year, in past interviews) takes the **simple past**.\n" +
        "- **Past perfect** (had + past participle) is right only when the sentence names a second, later past action. With a present main clause, there is nothing for it to come before.",
      authoredExample: {
        prompt:
          "Fill the blank: \"The company ________ its first factory in 2010 and now runs twelve.\" Options: (a) opens (b) has opened (c) opened (d) had opened",
        steps: [
          "\"in 2010\" is a finished point in the past, so the opening needs the simple past.",
          "\"has opened\" does not sit with a fixed past date such as 2010.",
          "\"had opened\" would need a later past action; the other clause, \"now runs\", is in the present.",
          "\"opens\" is present and clashes with 2010. That leaves \"opened\".",
        ],
        answer: "(c) opened",
      },
      selfCheckExample: {
        prompt:
          "Fill the blank: \"The new road is ________ narrow, so two buses cannot pass.\" Options: (a) quickly (b) rather (c) kindly (d) slowly",
        steps: [
          "The gap comes before the adjective \"narrow\", so it needs a word of degree.",
          "\"quickly\", \"kindly\" and \"slowly\" describe how something is done. \"rather\" says how much.",
        ],
        answer: "(b) rather",
      },
      practiceSet: [
        {
          prompt: "Fill the blank: \"The curry was ________ salty.\" Options: (a) extremely (b) properly (c) lately (d) finally",
          answer: "(a) extremely, a word of degree before an adjective",
        },
        {
          prompt: "Which sentence has the normal word order: \"They also visited the fort\" or \"They visited also the fort\"?",
          answer: "They also visited the fort: also stands before the main verb",
        },
        {
          prompt: "Fill the blank: \"Several ________ of the city were flooded after the storm.\" Options: (a) area (b) areas (c) place (d) zone",
          answer: "(b) areas: \"several\" and \"were\" need a plural noun",
        },
        {
          prompt: "Which tense does a time phrase such as \"last summer\" call for?",
          answer: "The simple past (for example: we travelled last summer)",
        },
        {
          prompt: "When is the past perfect (had + past participle) correct?",
          answer: "When the sentence names a second, later past action that this one came before",
        },
      ],
      pyqExampleId: "9ebc6214-5728-425c-99f8-61eaca6dc953",
      traps: [
        {
          title: "An adverb of manner before an adjective",
          body:
            "Nicely, properly and finally describe how or when something is done. Before an adjective such as poor or tired, the blank needs a word of degree: very, quite, extremely.",
        },
        {
          title: "Reaching for had + verb because the action is old",
          body:
            "An action being far in the past does not make it past perfect. The past perfect needs a later past action in the same sentence. With one finished event, or a present main clause, use the simple past.",
        },
        {
          title: "A singular noun after a plural verb",
          body:
            "When the sentence says the gap's thing \"are\" or \"were\" something, every singular option goes at once, however well it means. Check the number before the meaning.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chsleczgr-preps",
      name: "Prepositions a word or a measure fixes",
      intuition:
        "Many prepositions are not chosen for their own meaning but fixed by the word before them: you are detrimental to something, you apply paint to a wall, a size is given in length. Learn the word with its preposition, as one unit.",
      definition:
        "- **A whole stretch of time:** during (during the film, during the night). For + a length of time: for two hours.\n" +
        "- **Inside a limit:** within (within the family, within a week). Between needs two separate things after it, among three or more.\n" +
        "- **Adjective + to:** detrimental to, harmful to, beneficial to, similar to.\n" +
        "- **Verb + object + to:** apply cream to the skin, attach a label to a box.\n" +
        "- **Measure + in + dimension:** 3 metres in length, 40 centimetres in width, 1 kilometre in diameter.\n" +
        "- **Fast route:** the word just before the blank usually fixes the preposition. Say that word with each option; only one sounds like a phrase you know.",
      table: {
        columns: ["Phrase SSC asked", "Why this preposition", "Wrong options printed"],
        rows: [
          { cells: ["harmed during the filming", "the whole time the filming went on", "from, around, for"] },
          { cells: ["within the family unit", "inside one group, seen from inside", "between, among, beyond"] },
          { cells: ["detrimental to the ecosystem", "detrimental always takes to", "in, on, for"] },
          { cells: ["applied to the lips", "apply something to a surface", "upon, over, on"] },
          { cells: ["1.4 million kilometres in diameter", "a size is given in its dimension", "of, on, at"] },
        ],
        caption: "All five rows come from passages in the 2024 shifts.",
      },
      pyqExampleId: "0a4c8cb3-9d57-4273-9738-35b3afb88178",
      selfCheckExample: {
        prompt: "Fill the blank: \"Too much sugar is harmful ________ the teeth.\"",
        steps: ["\"Harmful\" belongs to the group of adjectives that take \"to\"."],
        answer: "to",
      },
      practiceSet: [
        { prompt: "Fill the blank: \"The pond is 20 metres ________ width.\"", answer: "in" },
        { prompt: "Fill the blank: \"Please return the form ________ a week.\" (inside the limit of a week)", answer: "within" },
        { prompt: "Fill the blank: \"The shop stayed shut ________ the festival.\" (for the whole time of the festival)", answer: "during" },
        { prompt: "Fill the blank: \"She applied a coat of paint ________ the wall.\"", answer: "to" },
        { prompt: "Which preposition follows \"beneficial\"?", answer: "to (beneficial to health)" },
      ],
      traps: [
        {
          title: "Among or between in front of one group",
          body:
            "Among and between need separate people or things after them: among friends, between two cities. A single group seen from inside takes within: within the team, within the family.",
        },
        {
          title: "Of diameter instead of in diameter",
          body:
            "A size is written with in before the dimension: 2 metres in length, 5 kilometres in diameter. \"A diameter of 5 kilometres\" is also right, but \"5 kilometres of diameter\" is not.",
        },
      ],
    },
  ],
};
