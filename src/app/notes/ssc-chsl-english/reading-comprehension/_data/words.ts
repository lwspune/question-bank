import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ERC_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Word Meaning in Context",
  title: "Word Meaning in Context",
  oneLineDefinition:
    "Questions on a single word or phrase from the passage: its meaning as used there, its opposite, or which word in the passage carries a given meaning.",
  whyItMatters:
    "Twenty-one questions in the bank, the biggest group in this chapter, from thirteen of the fourteen passages. Almost every CHSL passage sets one, and the passage itself gives the clue, so a student who reads the word's sentence rarely needs to know the word beforehand.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslercwo-clues",
      name: "Letting the sentence fix a word's meaning",
      intuition:
        "Writers rarely leave a hard word alone. They pair it with a similar word, set it against an opposite, or follow it with examples. Those neighbours tell you what the word means in this passage, even if you have never met it.",
      definition:
        "Read the word's whole sentence and look for one of four clues:\n" +
        "- **Pair:** \"and\" or a comma joins it to a word of like meaning (\"neglect and isolation\", \"holistic, flexible, multidisciplinary\").\n" +
        "- **Contrast:** \"not\", \"rather than\", \"but\" sets it against an opposite (\"an aid rather than an impediment\").\n" +
        "- **Examples:** a list follows it and shows its sense (\"detrimental effects\" followed by sleep loss and poor marks).\n" +
        "- **Result:** the next sentence shows what it led to (a \"chilling effect\" made people silence themselves).\n" +
        "Then put each option in the word's place and keep the one that leaves the sentence's meaning unchanged.\n" +
        "- **Fast route:** decide first whether the word is positive or negative in its sentence; that alone usually removes two options.",
      authoredExample: {
        prompt:
          "Passage: \"The new bridge was meant to ease traffic, but its narrow lanes proved a hindrance rather than a help to the buses.\" Question: The word \"hindrance\" most nearly means: (a) A support (b) An obstacle (c) A shortcut (d) A signal",
        steps: [
          "Contrast clue: \"a hindrance rather than a help\". So it is the opposite of a help.",
          "The narrow lanes slowed the buses. That is an obstacle. (a) and (c) are helps, and (d) does not fit.",
        ],
        answer: "(b) An obstacle",
      },
      selfCheckExample: {
        prompt:
          "Passage: \"After the storm the village was desolate: the houses were empty, the fields were flooded and not a voice could be heard.\" Question: The word \"desolate\" most nearly means: (a) Crowded (b) Bare and lifeless (c) Freshly painted (d) Noisy",
        steps: [
          "Example clue: the colon is followed by empty houses, flooded fields and silence.",
          "Those describe a bare, lifeless place. Crowded and noisy are opposites; painting is not mentioned.",
        ],
        answer: "(b) Bare and lifeless",
      },
      practiceSet: [
        { prompt: "A sentence says a plan was \"a burden rather than a relief\". Is \"burden\" positive or negative there?", answer: "Negative: it is set against a relief." },
        { prompt: "Name the four clues a sentence can give to a hard word's meaning.", answer: "A pair word, a contrast, examples, and a result" },
        { prompt: "How do you test each option in a word-meaning question?", answer: "Put it in the word's place and see whether the sentence keeps its meaning." },
        { prompt: "A word is followed by a list of harms: sleep loss, low marks, fewer friends. Does it mean good or bad?", answer: "Bad: the examples are all harms." },
      ],
      pyqExampleId: "bd192b4e-675c-4db4-b34b-607990c0a9dc",
      traps: [
        {
          title: "Going by the sentence's mood alone",
          body:
            "A gloomy sentence can hold a word that is not gloomy itself. Check that the option fits the word's own slot, not just the feeling of the passage around it.",
        },
        {
          title: "Picking the opposite when both sides are offered",
          body:
            "SSC often prints the meaning and its opposite side by side (Support and Disregard, Depress and Improve). Settle whether the word is positive or negative in its sentence before you look at the options.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslercwo-asked",
      name: "Passage words SSC CHSL has asked",
      intuition:
        "The words CHSL picks from its passages are school-level academic words: the kind that turn up again in the next passage. Knowing these saves the hunt for clues altogether.",
      definition:
        "Each row is a word SSC CHSL asked the meaning of, from the 2025 shifts, with its meaning and the clue the passage gave.\n" +
        "- **Word parts help:** \"hyper-\" means over or beyond normal, \"un-\" means not, and \"-escence\" names a process (\"obsolescence\", becoming out of date).\n" +
        "- **Fast route:** if you know the word, still glance at its sentence: the question asks for the sense the passage uses, and a second, dictionary sense may be printed beside it as a trap.",
      table: {
        columns: ["Word", "Meaning", "Clue in the passage"],
        rows: [
          { cells: ["acumen", "sharpness in understanding and judging", "young players refine their strategic acumen against grandmasters"] },
          { cells: ["meteoric", "very fast and brilliant, like a meteor", "a meteoric ascent to the top of world chess"] },
          { cells: ["obsolescence", "the state of being out of date", "it can render a profession archaic within a decade"] },
          { cells: ["hyper-connectivity", "being connected far too much", "constantly checking notifications and feeds"] },
          { cells: ["untapped", "not yet used or developed", "girls' potential stayed unused while they were kept at home"] },
          { cells: ["fragmented", "broken into separate pieces", "modern life made restless and fragmented by interruptions"] },
          { cells: ["chilling", "frightening, discouraging", "citizens censor themselves because they are watched"] },
          { cells: ["detrimental", "harmful", "followed by sleep loss and weaker school work"] },
          { cells: ["impediment", "a barrier, an obstacle", "set against \"an aid\""] },
          { cells: ["holistic", "treating the parts as one connected whole", "paired with flexible and multidisciplinary"] },
          { cells: ["persist", "to continue to exist", "challenges still persist despite progress"] },
          { cells: ["neglect", "disregard, lack of care", "paired with isolation"] },
          { cells: ["uplift", "improve, raise", "hobbies and friendships uplift an elderly person's mood"] },
          { cells: ["efficiency", "effectiveness, good work with little waste", "recovery made faster and more effective"] },
          { cells: ["emphasis", "special importance or attention", "a cultural emphasis on discipline"] },
        ],
        caption: "Fifteen words asked across the passages of the 2025 shifts.",
      },
      selfCheckExample: {
        prompt: "Without the table: what does \"obsolescence\" mean, and which part of the word helps you?",
        steps: [
          "\"Obsolete\" means out of date; \"-escence\" names the process or state.",
          "So obsolescence is the state of being out of date.",
        ],
        answer: "The state of being out of date",
      },
      practiceSet: [
        { prompt: "What does \"acumen\" mean?", answer: "Sharpness in understanding and judging" },
        { prompt: "A \"meteoric\" rise is a rise that is what?", answer: "Very fast and brilliant" },
        { prompt: "What does \"untapped\" potential mean?", answer: "Potential not yet used or developed" },
        { prompt: "What does the prefix \"hyper-\" add to a word?", answer: "Over or beyond normal" },
        { prompt: "What does \"detrimental\" mean?", answer: "Harmful" },
        { prompt: "What does \"impediment\" mean?", answer: "A barrier or obstacle" },
      ],
      pyqExampleId: "9651587f-c058-4848-a52c-2900fe339d54",
      traps: [
        {
          title: "Reading \"meteoric\" as slow or short-lived",
          body:
            "A meteor is quick and bright, so a meteoric rise is rapid and striking. It does not mean gradual, and in SSC's use it does not mean weak or temporary either.",
        },
        {
          title: "Taking \"untapped\" for \"used up\"",
          body:
            "The prefix \"un-\" means not: untapped potential has not been used yet. \"Fully used\" is its exact opposite, and SSC offers it as a trap.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslercwo-hunt",
      name: "Opposites, word hunts and set phrases",
      intuition:
        "Three smaller question types work on the same words. An antonym question wants the opposite of the word's sense here. A word hunt gives a meaning and asks which word of the passage carries it. A set-phrase question asks which exact phrase the passage used.",
      definition:
        "- **Antonym:** first say the word's meaning in the passage in two or three plain words (\"sufficient\" is \"enough\"), then find the option that means its reverse (\"not enough\"). Options that go too far the other way (\"excessive\", \"absent\") are traps.\n" +
        "- **Word hunt** (\"Which word from the passage means ...\"): only an option that appears in the passage, or a form of a word that does, can be right. Check each against the given meaning.\n" +
        "- **Set phrase or collocation:** the answer is the phrase as printed, word for word. An option that means the same but is not in the passage is wrong.\n" +
        "- **Phrase meaning** (\"ecological balance\"): break it into its words and check the next sentence, which often restates it.",
      authoredExample: {
        prompt:
          "Passage: \"The relief camp had ample water for the first week, but food ran short.\" Question: Choose the most appropriate antonym for \"ample\" as used in the passage. (a) Plenty (b) Scarce (c) Clean (d) Overflowing",
        steps: [
          "In the passage \"ample\" means more than enough.",
          "Its reverse is not enough: scarce. \"Plenty\" is a synonym, \"overflowing\" goes further in the same direction, and \"clean\" is unrelated.",
        ],
        answer: "(b) Scarce",
      },
      selfCheckExample: {
        prompt:
          "Passage: \"The old ferry was sturdy, and it carried cattle and carts across the river for forty years.\" Question: Choose the most appropriate antonym for \"sturdy\". (a) Strong (b) Fragile (c) Slow (d) Ancient",
        steps: [
          "\"Sturdy\" means strongly built.",
          "The reverse is easily broken: fragile. \"Strong\" is a synonym; speed and age are other qualities.",
        ],
        answer: "(b) Fragile",
      },
      practiceSet: [
        { prompt: "What is the first step in an antonym question on a passage word?", answer: "Say the word's meaning in the passage in plain words." },
        { prompt: "In a word-hunt question, can an option that never appears in the passage be right?", answer: "No: the answer must be a word from the passage." },
        { prompt: "A collocation question asks which phrase the passage used. An option means the same but is worded differently. Is it the answer?", answer: "No: the answer is the phrase exactly as printed." },
        { prompt: "A passage word means \"very old\". Which is its antonym: modern or ancient?", answer: "Modern: ancient is a synonym." },
      ],
      pyqExampleId: "dabd3f0c-a56d-448b-a409-45d5284b4bbf",
      traps: [
        {
          title: "Choosing \"absent\" as the opposite of \"enough\"",
          body:
            "The reverse of enough is not enough (inadequate), not none at all. An option that goes to the far extreme is a trap in antonym questions.",
        },
        {
          title: "Answering a collocation question with a synonym",
          body:
            "When SSC asks for the phrase used in the passage, \"watchful monitoring\" is wrong even if it means the same as the printed \"vigilant supervision\". Find the phrase, then choose it as written.",
        },
      ],
    },
  ],
};
