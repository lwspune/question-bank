import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_LC_WORDS_NOTE: SubtopicNote = {
  subtopicName: "English Passages: Words, Tone and Ideas",
  title: "English Passages: Words, Tone and Ideas",
  oneLineDefinition:
    "Questions on the English-only passages that ask what a word, phrase or idiom means there, match words with meanings, or ask what the writer suggests.",
  whyItMatters:
    "These are the English questions in the paper that test vocabulary. The meaning asked is the one the passage uses, which is not always the first meaning in a dictionary.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscslcwo-meaning",
      name: "Meaning in context",
      intuition:
        "Read the sentence the word sits in, cover the word, and say what would fit there. The option closest to your filler is the meaning.",
      definition:
        "- Find the word in the passage and read **its sentence and the one before**.\n" +
        "- Cover the word and put your own simple word in its place.\n" +
        "- Choose the option that matches **your filler**, not the option that sounds most like the word.\n" +
        "- For an idiom or phrase, ask what the writer **uses it to say** in that place.",
      table: {
        columns: ["Word or phrase", "Context", "Meaning"],
        rows: [
          { cells: ["variegated", "A meadow like a quilt bright with wild flowers", "Marked with patches of different colours"], pyqExampleId: "fa23f026-fb45-4f1e-99ad-0caaf3c9539a" },
          { cells: ["appallingly", "The world is appallingly full; people tumble over each other", "Unpleasantly"], pyqExampleId: "b8f56f31-032a-46eb-87e5-721362282fdd" },
          { cells: ["wrapped up in the structure", "Peasants' troubles tied to the system the government imposed", "Inseparably entangled in the system"], pyqExampleId: "642e632c-f88b-46b5-952c-32fd236e6203" },
          { cells: ["vested interests", "Listed with landlords and moneylenders", "Involvement with a personal motive"], pyqExampleId: "b0466dc3-1d0b-4a26-9953-11d1cc1cc784" },
          { cells: ["meeting to meeting", "From the Khyber Pass to Kanyakumari", "A continuous effort to reach people across regions"], pyqExampleId: "227d0239-8db1-4c5d-8d31-f83f8e2b526f" },
        ],
      },
      pyqExampleId: "fa23f026-fb45-4f1e-99ad-0caaf3c9539a",
      selfCheckExample: {
        prompt: "'The room was so austere that it held only a bed and a chair.' What does austere mean here: (a) rich, (b) plain and bare, (c) dark?",
        steps: [
          "Cover the word: 'The room was so ___ that it held only a bed and a chair.'",
          "A filler that fits is 'bare'.",
        ],
        answer: "(b) Plain and bare.",
      },
      practiceSet: [
        { prompt: "What do you read before choosing the meaning of a word in a passage?", answer: "Its own sentence and the one before it" },
      ],
      traps: [
        {
          title: "The look-alike option",
          body: "An option that sounds like the word, or gives its commonest dictionary sense, is often wrong. The passage's sense decides.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscslcwo-match",
      name: "Matching words with meanings",
      intuition:
        "Match the words you know for certain first, strike the options that disagree, and use the passage only for the last one or two.",
      definition:
        "- Each list has four or five words and as many meanings.\n" +
        "- Fix the **surest** word first and strike every option that pairs it otherwise.\n" +
        "- Use the passage's sentence for a word you are unsure of.\n" +
        "- Five-word lists often leave one option after **two** sure pairs.",
      table: {
        columns: ["Words", "Surest pairs", "Answer"],
        rows: [
          { cells: ["archive, dormant and two more", "Archive: a place for records; dormant: alive but not growing", "a-iii, b-iv, c-i, d-ii"], pyqExampleId: "e436f0f2-2067-45a0-95d8-6bf6a04ecd3b" },
          { cells: ["inherently, dogmatism, persecution and two more", "Inherently: by its nature; persecution: cruelty", "(a)-(iv), (b)-(v), (c)-(ii), (d)-(i), (e)-(iii)"], pyqExampleId: "0b8a7ef6-03ca-472a-b886-6ca44c11faa6" },
          { cells: ["exist, enormous, encounter and two more", "Exist: survive; encounter: be faced with", "a-IV, b-V, c-I, d-III, e-II"], pyqExampleId: "abab7041-8c6e-4cce-b80b-ffee8d2af364" },
        ],
      },
      pyqExampleId: "e436f0f2-2067-45a0-95d8-6bf6a04ecd3b",
      selfCheckExample: {
        prompt: "You are sure 'encounter' means 'be faced with', which is item I. Two of the four options pair encounter with III. What do you do?",
        steps: ["Strike both options with encounter-III.", "Decide between the two left using the next sure word."],
        answer: "Strike them and settle the rest with one more pair.",
      },
      practiceSet: [
        { prompt: "In a word-matching list, which word do you fix first?", answer: "The one whose meaning you are surest of" },
      ],
      traps: [
        {
          title: "Close meanings in one list",
          body: "Lists often hold two close meanings, such as 'large' and 'large number of'. Decide those last, after the sure pairs have struck out options.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscslcwo-writer",
      name: "What the writer suggests",
      intuition:
        "The writer's point is the sentence that sums up the example, often a short one such as 'The question of motive does not seem to be relevant.'",
      definition:
        "- Essays give an example and then a **point**. Find the sentence that states the point.\n" +
        "- The right option restates that point; it does not go further.\n" +
        "- Reject an option that turns the point into a rule for everyone (**we should never**) when the writer only made it about this case.",
      table: {
        columns: ["Question", "Writer's own line", "Answer"],
        rows: [
          { cells: ["The writer is suggesting that", "The question of motive does not seem to be relevant", "Motive is immaterial"], pyqExampleId: "9d849ebb-2648-4231-ae88-ca8a718f7ddd" },
        ],
      },
      pyqExampleId: "9d849ebb-2648-4231-ae88-ca8a718f7ddd",
      selfCheckExample: {
        prompt: "After a story about a noisy neighbour, the writer says: 'Freedom ends where it disturbs another.' Which option fits: (a) Noise is always illegal, (b) One's freedom is limited by others' peace?",
        steps: ["The writer's line is about freedom and others.", "(a) adds a legal claim the writer never makes."],
        answer: "(b).",
      },
      practiceSet: [
        { prompt: "An option says 'we should never' do something the writer criticised once. Is it likely right?", answer: "No: it goes further than the writer" },
      ],
      traps: [
        {
          title: "Going too far",
          body: "The option that makes the writer's point into a universal rule sounds strong and moral. It is usually wrong.",
        },
      ],
    },
  ],
};
