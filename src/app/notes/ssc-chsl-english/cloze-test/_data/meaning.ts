import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ECZ_MEANING_NOTE: SubtopicNote = {
  subtopicName: "Reading the Passage's Meaning",
  title: "Reading the Passage's Meaning",
  oneLineDefinition:
    "When grammar and word partners leave more than one option, the passage itself decides: it repeats or explains the missing idea somewhere nearby, and its mood rules out words that point the wrong way.",
  whyItMatters:
    "Twenty questions in the bank, four of them MODERATE, and the only page with questions from the 2025 shifts: all five blanks of one passage. Ten are answered by a word or idea the passage repeats or explains, and ten by the passage's mood. These are the blanks a student loses by reading only the sentence the gap sits in.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsleczrm-echo",
      name: "The passage repeats or explains the missing word",
      intuition:
        "A writer rarely says something once. The idea in a blank is often picked up again a line later, defined in the next sentence, or built on by a word such as \"even\". Find that echo and the blank is no longer a guess.",
      definition:
        "- **Look both ways.** The clue is as often in the sentence after the blank as in the one before it.\n" +
        "- **A later phrase points back.** If the next sentence speaks of \"this narrow meaning\", the blank before it was a narrow word such as limited.\n" +
        "- **A definition fixes the word.** A passage that goes on to say \"X is the feeling that ...\" has told you the blank was feeling.\n" +
        "- **A built-on word.** A later \"neo-literates\" (new literates) tells you the blank was literates.\n" +
        "- **\"Even\" adds to what came before:** 80 or 90 per cent, or even higher.\n" +
        "- **Field fit:** a story someone loves is a book or a novel; a manual and a guide are books of instructions.\n" +
        "- **Fast route:** before choosing, underline the nearest words in the passage that talk about the same thing as the blank.",
      authoredExample: {
        prompt:
          "Fill the blank: \"Ravi had never seen the sea. When the bus reached the coast, he stood still and stared at the endless water. Its ________ left him speechless.\" Options: (a) size (b) colour (c) smell (d) noise",
        steps: [
          "The slot after \"Its\" needs a noun, and all four options are nouns, so grammar settles nothing.",
          "Look for the echo: the sentence before the blank calls the water \"endless\".",
          "The quality that matches \"endless\" is how big it is.",
        ],
        answer: "(a) size",
      },
      selfCheckExample: {
        prompt:
          "Fill the blank: \"The village had no doctor for years. When a clinic finally opened, the villagers no longer had to travel to the town for ________.\" Options: (a) treatment (b) shopping (c) jobs (d) school",
        steps: [
          "The echo is in the words before the blank: \"doctor\" and \"clinic\".",
          "What a clinic saves the villagers from travelling for is medical care.",
        ],
        answer: "(a) treatment",
      },
      practiceSet: [
        {
          prompt:
            "Fill the blank: \"Meena is a careful driver. She has not had a single ________ in ten years.\" Options: (a) accident (b) journey (c) lesson (d) party",
          answer: "(a) accident: \"careful driver\" is the echo",
        },
        {
          prompt:
            "Fill the blank: \"Prices rose by 10 per cent last year and by 15 per cent or even ________ this year.\" Options: (a) higher (b) lower (c) less (d) smaller",
          answer: "(a) higher: \"even\" builds on the figures already given",
        },
        {
          prompt: "In a cloze passage, where should you look for the clue to a blank?",
          answer: "In the sentences both before and after it, since the passage often repeats or explains the idea later",
        },
        {
          prompt: "Which word fits a story book someone enjoyed: book or manual?",
          answer: "book (a manual is a book of instructions)",
        },
      ],
      pyqExampleId: "cb5d84c1-c544-4f59-a685-5a5ab643f21c",
      traps: [
        {
          title: "Stopping at the sentence with the blank",
          body:
            "Many blanks are explained only in the next sentence: a definition, a phrase that points back, a word built from the answer. Read at least one sentence past the blank before you choose.",
        },
        {
          title: "Reading even as a turn",
          body:
            "\"Even\" does not reverse the sense; it pushes further in the same direction. After \"80 or 90 per cent, or even\", the blank is a larger figure, never a smaller one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsleczrm-mood",
      name: "Positive or negative: the mood decides",
      intuition:
        "Every passage leans one way: praising, warning, sad or hopeful. Four options for a blank often split into two that point with the passage and two that point against it. Cross out the wrong direction first and only two are left to compare.",
      definition:
        "1. **Fix the mood** of the passage, or of the sentence around the blank, in one word: hopeful, worried, warm, critical.\n" +
        "2. **Read the blank's partners.** A word joined by \"and\" to a positive word is positive too (strength and unity). Comfort is sought in hard times, so the blank beside it is negative.\n" +
        "3. **Cross out** every option that points the other way. Usually two go at once.\n" +
        "4. **Choose between the two left** by the precise sense, or by the word the passage itself echoes.\n\n" +
        "- \"Endowed with\" means naturally gifted with, so it is followed by a gift or an ability, never a fault.\n" +
        "- A face creased with a feeling shows a heavy feeling such as worry, not a light one.",
      authoredExample: {
        prompt:
          "Fill the blank: \"The volunteers worked through the night to rebuild the school. By morning the children had their classrooms back, and the whole village felt ________.\" Options: (a) proud (b) ashamed (c) bored (d) angry",
        steps: [
          "Fix the mood: a hard job done for children, and a happy result. The mood is warm.",
          "\"ashamed\", \"bored\" and \"angry\" point against that mood, so they go.",
          "\"proud\" fits a village that has done something good together.",
        ],
        answer: "(a) proud",
      },
      selfCheckExample: {
        prompt:
          "Fill the blank: \"After weeks without rain, the farmers looked at the dry, cracked fields with deep ________.\" Options: (a) despair (b) delight (c) pride (d) relief",
        steps: [
          "Dry, cracked fields after weeks without rain: the mood is dark.",
          "Delight, pride and relief all point the other way.",
        ],
        answer: "(a) despair",
      },
      practiceSet: [
        {
          prompt:
            "Fill the blank: \"The team's unity and ________ helped it win the final.\" Options: (a) teamwork (b) quarrels (c) confusion (d) laziness",
          answer: "(a) teamwork: a word joined by \"and\" to unity is positive too",
        },
        {
          prompt: "Which kind of word follows \"endowed with\": a gift or a fault?",
          answer: "A gift or a natural ability (endowed with a talent)",
        },
        {
          prompt:
            "In a cheerful passage, a blank's options are joyful, gloomy, weary and bitter. Which options should be crossed out first?",
          answer: "Gloomy, weary and bitter: they point against the cheerful mood",
        },
        {
          prompt:
            "Fill the blank: \"Losing his job was a ________ blow to the family.\" Options: (a) heavy (b) pleasant (c) lucky (d) cheerful",
          answer: "(a) heavy",
        },
      ],
      pyqExampleId: "7912dc39-2457-4fde-b9d2-9973b3a58f9a",
      traps: [
        {
          title: "Trusting grammar to finish the job",
          body:
            "In a mood blank all four options are usually the same part of speech and fit the sentence's grammar. Only the passage's direction removes the wrong ones, so fix the mood before you compare words.",
        },
        {
          title: "A happy word beside comfort",
          body:
            "People look for comfort in hard times, so a blank describing those times is negative even inside a warm passage about family. Read the blank's own partners, not just the passage's overall tone.",
        },
        {
          title: "Two positive options left",
          body:
            "When the mood leaves two words that both read well, pick the one the passage itself points to. A story of a moving meeting that ends with the narrator humbled is an inspiring story, so the answer is inspired rather than energized.",
        },
      ],
    },
  ],
};
