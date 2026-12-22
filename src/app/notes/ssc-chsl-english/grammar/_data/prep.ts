import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EGR_PREP_NOTE: SubtopicNote = {
  subtopicName: "Prepositions and Phrasal Verbs",
  title: "Prepositions and Phrasal Verbs",
  oneLineDefinition:
    "The small words that belong to particular verbs, adjectives and nouns (accused of, prone to, insist on), and the phrasal verbs whose meaning lives in the whole phrase.",
  whyItMatters:
    "Nineteen bank questions, 18 from the 2025 shifts and one from the 2024 shifts, and 16 of them EASY. Each one tests a pairing that cannot be worked out, only remembered, so the tables on this page are worth learning word by word.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslegrpr-verb",
      name: "Verbs and their prepositions",
      intuition:
        "Many verbs fix the preposition that follows them, and no rule predicts it: you accuse someone of a wrong, but you blame someone for it. Learn each verb and its preposition together, as a pair.",
      definition:
        "The fast route:\n" +
        "- **Cover the options** and say the verb with the preposition you would use.\n" +
        "- **One verb, two prepositions** usually means two jobs: disqualified for the reason, disqualified from the event; arrive at a decision, arrive in a city.\n" +
        "- **A two-blank item** is two pairings: settle each blank alone, then find the option that has both.",
      table: {
        columns: ["Verb", "Preposition", "Example"],
        rows: [
          { cells: ["accuse", "of", "accused of theft"] },
          { cells: ["elaborate", "on", "elaborated on the plan"] },
          { cells: ["reprimand", "for", "reprimanded for a mistake"] },
          { cells: ["warn", "against", "warned against swimming there"] },
          { cells: ["disqualify", "for (the reason), from (the event)", "disqualified for cheating, from the race"] },
          { cells: ["confer", "on", "conferred on the budget"] },
          { cells: ["arrive", "at (a decision), in (a city)", "arrived at a result, arrived in Pune"] },
          { cells: ["account", "for", "accounted for every rupee"] },
          { cells: ["insist", "on", "insisted on an apology"] },
          { cells: ["blame", "for", "blamed for the delay"] },
          { cells: ["depend", "on", "depends on the weather"] },
          { cells: ["refrain", "from", "refrain from shouting"] },
          { cells: ["comply", "with", "complied with the rules"] },
        ],
        caption: "The first nine verbs were asked in the 2025 shifts; the last four are the neighbours a student most often mixes up with them.",
      },
      pyqExampleId: "6f6e8d8b-1946-44af-ace2-21205d405002",
      selfCheckExample: {
        prompt: "Fill the preposition: Please refrain ___ talking in the library.",
        steps: ["Refrain always takes from.", "Refrain from talking."],
        answer: "from",
      },
      practiceSet: [
        { prompt: "Fill the preposition: Our plans depend ___ the weather.", answer: "on" },
        { prompt: "Fill the preposition: The jury arrived ___ a verdict.", answer: "at" },
        { prompt: "Fill the preposition: The guard was blamed ___ the theft.", answer: "for" },
        { prompt: "Fill the preposition: She insisted ___ seeing the doctor.", answer: "on" },
      ],
      traps: [
        {
          title: "Accused for",
          body: "One is accused of a wrong (accused of theft) but blamed for it. \"Accused for\" is an error.",
        },
        {
          title: "Arrive in a decision",
          body: "One arrives at a decision or a conclusion, and arrives in a city or a country.",
        },
        {
          title: "Insist to",
          body: "Insist takes on: \"She insisted on going\", never \"She insisted to go\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslegrpr-adj",
      name: "Adjectives, nouns and fixed phrases",
      intuition:
        "Adjectives and nouns fix their prepositions too: prone to, compatible with, a fascination with. Some phrases are fixed as a whole, like for fear of. And a time word such as before or beyond must agree with the sense of the sentence.",
      definition:
        "- **Adjective or noun + preposition:** see the table.\n" +
        "- **Fixed phrases:** for fear of (because of being afraid of), in spite of, on behalf of, with regard to.\n" +
        "- **Sense first for time words:** a report sent before a deadline is on time; one sent beyond or after it is late.",
      table: {
        columns: ["Word", "Preposition", "Example"],
        rows: [
          { cells: ["compatible", "with", "compatible with the old printer"] },
          { cells: ["prone", "to", "prone to colds"] },
          { cells: ["taken aback", "by", "taken aback by the news"] },
          { cells: ["fascination (noun)", "with", "a fascination with stars"] },
          { cells: ["fear (in the fixed phrase)", "for fear of", "kept quiet for fear of a scolding"] },
          { cells: ["afraid", "of", "afraid of dogs"] },
          { cells: ["fond", "of", "fond of music"] },
          { cells: ["similar", "to", "similar to mine"] },
          { cells: ["interested", "in", "interested in history"] },
          { cells: ["responsible", "for", "responsible for the accounts"] },
        ],
        caption: "The first five were asked in the 2025 shifts; the rest are common neighbours.",
      },
      pyqExampleId: "0df8e8be-7978-4716-914a-6e208f737f52",
      selfCheckExample: {
        prompt: "Fill the preposition: Small children are often afraid ___ the dark.",
        steps: ["Afraid always takes of.", "Afraid of the dark."],
        answer: "of",
      },
      practiceSet: [
        { prompt: "Fill the preposition: He is fond ___ cricket.", answer: "of" },
        { prompt: "Fill the preposition: Hill roads are prone ___ landslides.", answer: "to" },
        { prompt: "Fill the preposition: She spoke softly ___ fear of waking the baby.", answer: "for" },
        { prompt: "Fill the preposition: Your answer is similar ___ mine.", answer: "to" },
      ],
      traps: [
        {
          title: "Compatible to",
          body: "Compatible takes with: \"compatible with the old printer\". \"Compatible to\" is an error.",
        },
        {
          title: "Prone of",
          body: "Prone takes to: \"prone to colds\", \"prone to delays\".",
        },
        {
          title: "Of fear of",
          body: "The fixed phrase is \"for fear of\". \"Of fear of\" and \"from fear of\" are errors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslegrpr-phrasal",
      name: "Phrasal verbs",
      intuition:
        "A phrasal verb joins a verb to a little word such as up, down, over or through, and the phrase means something the two words do not mean apart. Hand over is to give charge of something; hand in is to submit it.",
      definition:
        "- **Speed move:** say what the blank means in one plain word (give, store, examine, blame), then find the phrase that means it.\n" +
        "- **One verb, many small words:** hand over, hand out, hand down and hand in mean four different things, and SSC's options are often all built on one verb.",
      table: {
        columns: ["Phrasal verb", "Meaning", "Asked in"],
        rows: [
          { cells: ["fed up with", "annoyed and tired of", "the answer, 2024"] },
          { cells: ["hand over", "give someone charge of", "the answer, 2025"] },
          { cells: ["put away", "store in its place", "the answer, 2025"] },
          { cells: ["put down to", "say something is caused by", "the answer, 2025"] },
          { cells: ["go through", "examine fully and carefully", "the answer, 2025"] },
          { cells: ["hand out", "give one to each person", "an option, 2025"] },
          { cells: ["hand down", "pass to a later generation", "an option, 2025"] },
          { cells: ["hand in", "submit work", "an option, 2025"] },
          { cells: ["put off", "postpone", "an option, 2025"] },
          { cells: ["look over", "examine quickly", "an option, 2025"] },
          { cells: ["call off", "cancel", "an option, 2025"] },
          { cells: ["down with", "ill with", "the printed error, 2024"] },
        ],
      },
      pyqExampleId: "11838bab-334b-478c-b792-b7d54490c096",
      selfCheckExample: {
        prompt: "Fill the blank: The picnic was ___ because of the storm warning. (called off / put away)",
        steps: ["The storm warning stops the picnic from happening: it is cancelled.", "Call off means cancel."],
        answer: "called off",
      },
      practiceSet: [
        { prompt: "What does \"put off\" mean?", answer: "Postpone" },
        { prompt: "Fill the blank: The teacher will ___ the notebooks to the class. (hand out / hand down)", answer: "hand out" },
        { prompt: "What does \"look over\" mean?", answer: "Examine quickly" },
        { prompt: "Fill the blank: After six hours in the queue he was ___ waiting. (fed up with / put down to)", answer: "fed up with" },
      ],
      traps: [
        {
          title: "Reading the parts",
          body: "Put away has nothing to do with going away: it means to store something in its place.",
        },
        {
          title: "Look over for go through",
          body: "Look over is a quick check; go through is a full, careful one. A careful audit goes through the accounts.",
        },
        {
          title: "Down with for fed up with",
          body: "Down with means ill with (down with flu). Annoyed and tired of something is fed up with it.",
        },
      ],
    },
  ],
};
