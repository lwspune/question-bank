import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ESE_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Connectors and Word Order",
  title: "Connectors and Word Order",
  oneLineDefinition:
    "Paired connectors keep their fixed partner, parts joined by and or both must be the same kind of word, and a few words have set places in the sentence.",
  whyItMatters:
    "Ten questions in the bank, 4 from the 2024 shifts and 6 from the 2025 shifts, all of them EASY. Each one rests on a short list (no sooner goes with than, enough goes after its adjective), so a student who knows the list answers in seconds.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslesest-pairs",
      name: "Paired words and ideas said twice",
      intuition:
        "Some connectors come in fixed pairs, and the second half cannot be swapped. Other sentences say one idea twice. Both are quick to catch once you know the short list.",
      definition:
        "- **Fixed pairs:** no sooner ... than; hardly ... when; scarcely ... when; not only ... but also; both ... and; either ... or; neither ... nor.\n" +
        "- **The reason is that,** not \"the reason is because\": reason already carries the meaning of because.\n" +
        "- **No second object:** \"some tea to drink\", not \"some tea to drink it\", because the tea is already the thing drunk.\n" +
        "- **Words that repeat an idea:** return back, repeat again. Return and repeat already include back and again.",
      authoredExample: {
        prompt:
          "Find the part with the error: (a) Hardly had the match started (b) than it began (c) to rain heavily. (d) No error",
        steps: [
          "Hardly is paired with when, not than.",
          "So it should read \"Hardly had the match started when it began to rain heavily\".",
        ],
        answer: "(b) than it began",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: The reason she was absent is ___ she was ill. (a) because (b) that (c) why (d) as",
        steps: ["\"The reason ... is\" already explains why.", "So the clause is joined by that, not by because."],
        answer: "(b) that",
      },
      practiceSet: [
        { prompt: "Complete the pair: No sooner had I sat down ___ the phone rang.", answer: "than" },
        { prompt: "Complete the pair: Scarcely had we left ___ it started snowing.", answer: "when" },
        { prompt: "Correct the sentence: He returned back home late.", answer: "He returned home late." },
        { prompt: "Correct the sentence: She gave me a book to read it.", answer: "She gave me a book to read." },
      ],
      pyqExampleId: "e4b890f3-cde7-4645-850d-e736fad3d92a",
      traps: [
        {
          title: "When after no sooner",
          body: "No sooner takes than, while hardly and scarcely take when. \"No sooner had he spoken when\" should be \"No sooner had he spoken than\".",
        },
        {
          title: "Because after the reason",
          body: "\"The reason for the delay is because of rain\" says because twice. Write \"The reason for the delay is that it rained\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslesest-parallel",
      name: "Keep the joined parts alike",
      intuition:
        "Words joined by and, or, or both ... and must be the same kind of word: two adjectives, two base verbs, two -ing forms. If one side changes shape, the sentence limps.",
      definition:
        "- **Both ... and, and, or:** \"both clever and hardworking\", not \"both clever and work hard\".\n" +
        "- **Two verbs after one helper share its form:** \"may sing and dance\", \"will cook and serve\".\n" +
        "- **A list of adjectives before one noun shares one article and one preposition:** \"in a calm, clear and polite way\".",
      authoredExample: {
        prompt: "Find the part with the error: (a) The hotel was (b) clean, cheap (c) and comfort. (d) No error",
        steps: [
          "Clean and cheap are adjectives, so the third item in the list must be an adjective too.",
          "Comfort is a noun; the adjective is comfortable: \"clean, cheap and comfortable\".",
        ],
        answer: "(c) and comfort",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: She likes swimming, reading and ___. (a) to paint (b) painting (c) paint (d) painted",
        steps: ["The first two items are -ing forms.", "The third must match them: painting."],
        answer: "(b) painting",
      },
      practiceSet: [
        { prompt: "Correct the phrase: both rich and fame", answer: "both rich and famous" },
        { prompt: "Correct the sentence: He can read and writing Hindi.", answer: "He can read and write Hindi." },
        { prompt: "Correct the phrase: in a slow, careful and in a neat way", answer: "in a slow, careful and neat way" },
      ],
      pyqExampleId: "644a9807-9b92-4a19-a66d-a2d96110c860",
      traps: [
        {
          title: "A verb joined to an adjective",
          body: "\"She is honest and works hard\" is fine as two clauses, but \"She is both honest and work hard\" breaks the pair. Both ... and needs two adjectives: \"both honest and hardworking\".",
        },
        {
          title: "Repeating in a inside a list",
          body: "\"In a quick, neat and in a careful manner\" repeats in a. One noun at the end takes one in a: \"in a quick, neat and careful manner\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslesest-order",
      name: "Word order",
      intuition:
        "English keeps some words in set places. Enough follows its adjective, a reported question keeps the order of a statement, and an adjective sits just before its noun.",
      definition:
        "- **Enough after an adjective or an adverb, before a noun:** tall enough, fast enough; enough money.\n" +
        "- **A direct question puts the helper or is before the subject:** \"How old is your car?\"\n" +
        "- **A question inside a sentence keeps statement order:** \"Tell me how old your car is\", not \"how old is your car\".\n" +
        "- **An adjective comes before its noun, and of + its object after:** \"the main cause of the delay\".",
      authoredExample: {
        prompt: "Find the part with the error: (a) Can you tell me (b) where is the post office? (c) No error",
        steps: [
          "The question \"where is the post office\" sits inside a larger question, so it keeps statement order.",
          "It should read \"Can you tell me where the post office is?\"",
        ],
        answer: "(b) where is the post office?",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: The box is ___ to carry. (a) enough light (b) light enough (c) enough of light (d) lightly enough",
        steps: ["Light is an adjective here.", "Enough comes after an adjective: light enough."],
        answer: "(b) light enough",
      },
      practiceSet: [
        { prompt: "Put the words in order: is / old / enough / she / to vote", answer: "She is old enough to vote." },
        { prompt: "Correct the sentence: I do not know what is his name.", answer: "I do not know what his name is." },
        { prompt: "Enough before or after the noun: We have ___ chairs ___ for everyone.", answer: "Before: We have enough chairs for everyone." },
      ],
      pyqExampleId: "5e86ba87-f19a-442f-9f7c-1967c0c251af",
      traps: [
        {
          title: "Enough before an adjective",
          body: "\"The rope is not enough long\" has the wrong order. Enough follows the adjective: \"not long enough\".",
        },
        {
          title: "Question order in a reported question",
          body: "\"She asked me where was I going\" keeps the order of a direct question. Inside a sentence it becomes \"where I was going\".",
        },
      ],
    },
  ],
};
