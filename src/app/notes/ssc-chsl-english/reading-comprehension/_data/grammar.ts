import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ERC_GRAMMAR_NOTE: SubtopicNote = {
  subtopicName: "Grammar in the Passage",
  title: "Grammar in the Passage",
  oneLineDefinition:
    "Grammar questions set on the passage's own sentences: the voice of a verb, the tense, the type of a clause, phrase or sentence, a word's part of speech, a modal or a preposition.",
  whyItMatters:
    "Twelve questions in the bank, from six of the fourteen passages, and the hardest in the chapter: six are MODERATE or HARD. The passage gives no help here, because the answer is a grammar rule, so these are the questions that need real preparation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslercgr-voice",
      name: "Active or passive: who does the action",
      intuition:
        "In the active voice the subject does the action (\"the team built the bridge\"). In the passive the subject receives it (\"the bridge was built by the team\"). Ask one question of the subject: is it doing, or being done to?",
      definition:
        "- **Passive form:** a form of \"be\" plus the past participle (is built, was built, has been built, will be built). The doer, if named, follows \"by\".\n" +
        "- **A participle alone can be passive:** \"Built in 1890, the bridge ...\" has no \"be\", but the bridge received the action, so the phrase is passive in sense.\n" +
        "- **Active to passive:** the object becomes the subject, the tense stays the same, and the old subject moves after \"by\".\n" +
        "- **Keep the tense:** wrote becomes was (or were) written; has written becomes has been written; had written becomes had been written.\n" +
        "- **No object, no passive:** a verb with no object (work, go, arrive) cannot be made passive. An option that forces one (\"was worked\") is wrong.\n" +
        "- **Fast route:** find the object of the active verb first. The correct passive option must begin with it.",
      authoredExample: {
        prompt:
          "Choose the correct passive voice of: \"The village council repaired the old well.\" (a) The old well was repaired by the village council. (b) The old well had repaired by the village council. (c) The village council was repaired by the old well. (d) The old well is repairing by the village council.",
        steps: [
          "Object of \"repaired\": the old well. It becomes the subject.",
          "Simple past active becomes \"was\" plus the past participle: was repaired. The doer follows \"by\".",
          "(b) lacks \"been\", (c) swaps the doer and the receiver, and (d) changes the tense.",
        ],
        answer: "(a) The old well was repaired by the village council.",
      },
      selfCheckExample: {
        prompt:
          "Identify the voice in: \"Painted by local artists, the school walls now tell the town's story.\" (a) Active voice (b) Passive voice (c) Middle voice (d) Causative voice",
        steps: [
          "\"Painted by local artists\" is a past participle with its doer after \"by\".",
          "The walls received the painting, so the phrase is passive.",
        ],
        answer: "(b) Passive voice",
      },
      practiceSet: [
        { prompt: "What are the two parts of a passive verb?", answer: "A form of \"be\" and the past participle" },
        { prompt: "Change \"has signed\" to the passive.", answer: "Has been signed" },
        { prompt: "Can \"The guests arrived late\" be turned into the passive?", answer: "No: \"arrived\" has no object." },
        { prompt: "In \"The storm has damaged the crops\", is the voice active or passive?", answer: "Active: the storm does the damaging." },
      ],
      pyqExampleId: "464aa289-7991-46fc-adeb-1087544548f8",
      traps: [
        {
          title: "Taking every past participle for a past tense",
          body:
            "\"Written in 1950, the book ...\" is not past tense active; the book was written, so the phrase is passive in sense. Ask whether the subject does the action or receives it.",
        },
        {
          title: "Dropping \"been\" from a perfect passive",
          body:
            "\"Had launched by\" is not a passive. The perfect passive needs \"been\": had been launched, has been launched.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslercgr-structure",
      name: "Clauses, phrases and sentence types",
      intuition:
        "A clause has its own subject and a finite verb (a verb that shows tense). A phrase does not. Count the clauses and see how they are joined, and both the clause type and the sentence type follow.",
      definition:
        "**Phrases** (no subject with a finite verb):\n" +
        "- **Participle phrase:** begins with an -ing or -ed form and describes a noun (\"helping farmers sell online\").\n" +
        "- **Absolute phrase:** carries its own noun plus a participle and stands apart from the rest (\"the rain having stopped, ...\").\n" +
        "**Dependent clauses** (subject and finite verb, but cannot stand alone):\n" +
        "- **Adjective (relative) clause:** describes the noun just before it, using who, which, that, or where after a place noun (\"the town where I grew up\").\n" +
        "- **Noun clause:** acts as a subject or object (\"what she said\", \"that he left\").\n" +
        "- **Adverb clause:** tells when, why, how or on what condition the main verb happens (\"because it rained\", \"if you call\").\n" +
        "**Sentence types:**\n" +
        "- **Simple:** one independent clause, however many phrases it carries.\n" +
        "- **Compound:** two or more independent clauses joined by and, but, or, so.\n" +
        "- **Complex:** one independent clause plus at least one dependent clause.\n" +
        "- **Compound-complex:** two or more independent clauses plus at least one dependent clause.\n" +
        "- **Fast route:** underline the finite verbs. One finite verb means a simple sentence at once.",
      authoredExample: {
        prompt:
          "Identify the type of sentence: \"The fair, held every winter near the river, draws traders from three states, bringing crafts and spices.\" (a) Simple sentence (b) Compound sentence (c) Complex sentence (d) Compound-complex sentence",
        steps: [
          "Finite verbs: only \"draws\", with its subject \"The fair\". \"Held\" and \"bringing\" are participles without their own subject.",
          "One independent clause and no dependent clause: a simple sentence.",
        ],
        answer: "(a) Simple sentence",
      },
      selfCheckExample: {
        prompt:
          "The phrase \"connecting remote villages to the highway\" in \"The new road, connecting remote villages to the highway, opened last month\" functions as: (a) Noun clause (b) Participle phrase (c) Adverb clause (d) Absolute phrase",
        steps: [
          "It begins with the -ing form \"connecting\" and has no subject or finite verb, so it is a phrase.",
          "It describes the noun \"road\" and has no noun of its own, so it is a participle phrase, not an absolute one.",
        ],
        answer: "(b) Participle phrase",
      },
      practiceSet: [
        { prompt: "What does a clause have that a phrase does not?", answer: "Its own subject and a finite verb" },
        { prompt: "A sentence has one independent clause and one \"because\" clause. Which type is it?", answer: "Complex" },
        { prompt: "\"She sang and he played the drum.\" Simple, compound or complex?", answer: "Compound: two independent clauses joined by \"and\"" },
        { prompt: "In \"the village where my mother was born\", what kind of clause is \"where my mother was born\"?", answer: "An adjective (relative) clause: it describes \"village\"." },
        { prompt: "What does an absolute phrase carry that a participle phrase does not?", answer: "Its own noun before the participle" },
      ],
      pyqExampleId: "32e83b4d-488f-4f1d-9dad-6f9edd0452b8",
      traps: [
        {
          title: "Counting a long list as extra clauses",
          body:
            "A sentence can run to thirty words with lists and -ing phrases and still be simple. Only finite verbs with their own subjects make new clauses.",
        },
        {
          title: "Calling every \"where\" clause adverbial",
          body:
            "When a \"where\" clause sits right after a place noun and says which place is meant (\"the hall where we met\"), it describes the noun, so it is an adjective clause. It is adverbial only when it tells where the main verb's action happens.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslercgr-forms",
      name: "Tense, agreement, word class and small words",
      intuition:
        "The remaining grammar questions each test one small rule: why a verb takes -s, what a tense is for, which part of speech a word is, which modal shows possibility, which preposition a verb takes. Each rule has a quick check.",
      definition:
        "Each row is a question type CHSL set on a passage sentence, with the check that settles it.\n" +
        "- **Fast route:** in a \"why is this form used\" question, the right option names the rule (singular subject, general fact); the wrong ones name a nearby word that is not the subject or the reason.",
      table: {
        columns: ["Question asks", "What to check", "Example"],
        rows: [
          { cells: ["Why a verb ends in -s or -es", "the head noun of the subject: singular takes -s in the present", "The list of names **is** long (head noun: list)"] },
          { cells: ["Which tense and why", "present simple states general facts and things done regularly", "The fair **opens** every March."] },
          { cells: ["Part of speech of a word", "its job in the sentence and its suffix: -ity, -ness, -tion, -ment make nouns; -ous, -ful, -ive make adjectives; -ly makes most adverbs", "They admired her **honesty** (noun, object of admired)"] },
          { cells: ["Which word is a gerund", "an -ing form used as a noun: subject or object of a verb", "**Swimming** keeps him fit."] },
          { cells: ["Modal for possibility", "could, may and might show possibility; will shows the future; must shows necessity; should gives advice", "It **might** rain tonight."] },
          { cells: ["Preposition after a verb or adjective", "the fixed partner word: aimed at, depend on, consist of, interested in, capable of", "The plan is **aimed at** cutting waste."] },
        ],
        caption: "Six small rules behind half of the grammar questions on these passages.",
      },
      selfCheckExample: {
        prompt: "Without the table: in \"Reading before bed helps her sleep\", what is \"Reading\", and why?",
        steps: ["\"Reading\" is the subject of the verb \"helps\".", "An -ing form used as a noun is a gerund."],
        answer: "A gerund, because it is the subject of \"helps\"",
      },
      practiceSet: [
        { prompt: "Which of these modals shows possibility: must, could, should?", answer: "Could" },
        { prompt: "In \"The box of mangoes ___ heavy\", is the verb is or are?", answer: "Is: the head noun is box." },
        { prompt: "What part of speech does the suffix \"-ness\" form?", answer: "A noun" },
        { prompt: "Which tense states a general fact or a yearly event?", answer: "The present simple" },
        { prompt: "Which preposition follows \"aimed\" in \"aimed ___ reducing costs\"?", answer: "At" },
        { prompt: "Which suffix in \"careful\" marks it as an adjective?", answer: "-ful" },
      ],
      pyqExampleId: "a07fc21a-2e45-4bf3-8e05-79b1100e212c",
      traps: [
        {
          title: "Matching the verb to the nearest noun",
          body:
            "In \"the education system focuses\", the verb agrees with \"system\", not with \"education\". Find the head noun of the subject, and ignore the describing words around it.",
        },
        {
          title: "Taking \"will\" for possibility",
          body:
            "\"Will\" states what is expected to happen, the future; possibility is shown by could, may or might. In a sentence with \"if\", \"could\" usually carries the possibility.",
        },
      ],
    },
  ],
};
