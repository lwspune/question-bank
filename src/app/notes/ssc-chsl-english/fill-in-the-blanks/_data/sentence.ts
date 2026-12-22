import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EFB_SENTENCE_NOTE: SubtopicNote = {
  subtopicName: "Sentence Fill-in-Blanks",
  title: "Sentence Fill-in-Blanks",
  oneLineDefinition:
    "One sentence, one gap and four options: strike the options the grammar of the gap rules out, then keep the word that partners its neighbours and carries the meaning and feel the sentence asks for.",
  whyItMatters:
    "Thirteen questions in the bank, nine from the 2024 shifts and four from the 2025 shifts, with twelve EASY and one MODERATE. Three are settled by the verb form, five by a fixed word pairing, three by a clue that sets the meaning and two by the good or bad feel of a word. The four from the 2025 shifts use harder words, so the clue in the sentence matters more there.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslefbse-form",
      name: "The verb form the gap demands",
      intuition:
        "Before you think about meaning, look at the words touching the gap. A time phrase such as since Monday, a little word such as to, or a pattern such as made him each allows only one form of the verb. That check alone often leaves one option standing.",
      definition:
        "- **Since or for, and the action is still going on:** use has been or have been with the -ing form (has been waiting since noon).\n" +
        "- **One finished event in the past** (last week, yesterday, after the meeting ended): use the simple past (explained, clarified).\n" +
        "- **Make, let or have + a person + the verb:** the verb takes its base form with no to (made him pay, let her go).\n" +
        "- **After to:** the base form (to pay, to finish), never a past form such as to had or to paid.\n" +
        "- **Fast route:** read the two words before the gap and any time word in the sentence first. They usually strike two or three options before meaning comes in.",
      authoredExample: {
        prompt:
          "Fill in the blank: My uncle ________ in this town for twenty years, and he still loves it. (a) lives (b) lived (c) has been living (d) is living",
        steps: [
          "\"For twenty years\" and \"still\" say the living began in the past and goes on now.",
          "An action that started in the past and is still going on takes has been + -ing.",
          "Lives, lived and is living cannot sit with \"for twenty years\" here.",
        ],
        answer: "(c) has been living",
      },
      selfCheckExample: {
        prompt: "Fill in the blank: The coach let the players ________ an hour early. (a) to leave (b) left (c) leave (d) leaving",
        steps: [
          "The pattern is let + a person + the verb.",
          "After let and the person, the verb takes its base form with no to: let the players leave.",
        ],
        answer: "(c) leave",
      },
      practiceSet: [
        {
          prompt: "Fill in the blank: We ________ for the bus since 7 o'clock. (a) wait (b) have been waiting (c) are waiting (d) waited",
          answer: "(b) have been waiting",
        },
        { prompt: "In \"She made him ________ the fee\", which form fills the gap: pay or paid?", answer: "pay (make + a person takes the base form)" },
        {
          prompt:
            "Fill in the blank: Last Monday the manager ________ the new rules to the staff. (a) explains (b) explained (c) explain (d) is explaining",
          answer: "(b) explained",
        },
        { prompt: "In \"He wants to ________ the form today\", which form fills the gap: fill or filled?", answer: "fill (after to, the base form)" },
      ],
      pyqExampleId: "38194dce-04f9-4799-a330-2f846e5b1884",
      traps: [
        {
          title: "Simple present with since",
          body:
            "\"He works here since 2019\" is wrong. When since or for marks an action that is still going on, write has been working (or has worked).",
        },
        {
          title: "A past form after make or let",
          body:
            "\"They made her signed the paper\" is wrong. After make, let or have and a person, the verb stays in its base form: made her sign.",
        },
        {
          title: "A present verb for a finished event",
          body:
            "When the sentence tells of one event that is over, an option in the present tense does not fit, however good its meaning. Pick the past form first, then check its meaning.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslefbse-partners",
      name: "Words English always puts together",
      intuition:
        "Some words travel in pairs. English says commit a crime and pay attention, and a word with almost the same meaning still sounds wrong in that slot. SSC builds its wrong options from exactly those near misses, so learn the pair, not just the meaning.",
      definition:
        "- A **collocation** is a word pair English uses again and again: commit a crime, take a holiday, a round of applause.\n" +
        "- The wrong options often mean something close (make, undertake, involve), so meaning alone cannot settle the gap.\n" +
        "- A grand word is not a better word. Powerful and compelling sound strong, but ability is exceptional.\n" +
        "- **Fast route:** say the gap aloud with the word next to it. The pair you have read many times in books and newspapers is the answer.",
      table: {
        columns: ["Pairing SSC asked", "Meaning", "Wrong options printed with it"],
        rows: [
          { cells: ["commit a crime", "do something against the law", "make, undertake, involve"] },
          { cells: ["leaders of exceptional ability", "unusually great skill", "almighty, powerful, compelling"] },
          { cells: ["take a holiday", "go away for a break", "forgive a debt, go bankrupt, land a meal"] },
          { cells: ["a round of applause", "a burst of clapping", "load, laugh, yell"] },
          { cells: ["pay attention", "listen or watch carefully", "make, had, keen"] },
          { cells: ["pay a bill", "settle the money owed", "do, give"] },
          { cells: ["make a mistake", "get something wrong", "do, take"] },
        ],
        caption:
          "The first six pairings come from questions in the 2024 shifts; make a mistake is a close neighbour students often get wrong.",
      },
      pyqExampleId: "060400b5-7b7c-4db9-b398-c156104cb635",
      selfCheckExample: {
        prompt: "Fill in the blank: Everyone ________ mistakes when learning a new language. (a) does (b) makes (c) takes (d) gives",
        steps: ["The fixed pair is make a mistake.", "Do, take and give do not partner the word mistake."],
        answer: "(b) makes",
      },
      practiceSet: [
        { prompt: "Which verb pairs with \"attention\" when a student listens carefully: pay or make?", answer: "pay (pay attention)" },
        { prompt: "Complete the fixed phrase for a burst of clapping: a ________ of applause.", answer: "round" },
        { prompt: "Which verb pairs with \"a holiday\" when a family goes away for a break: take or do?", answer: "take (take a holiday)" },
        { prompt: "Which adjective pairs with \"ability\" to mean unusually great skill: exceptional or almighty?", answer: "exceptional" },
        { prompt: "Which verb goes with \"a bill\" when you settle it: pay or give?", answer: "pay (pay a bill)" },
      ],
      traps: [
        {
          title: "Making or undertaking a crime",
          body: "A crime is committed. Make, undertake and involve are near in meaning but are never the partner of crime.",
        },
        {
          title: "Almighty for a person's skill",
          body:
            "Almighty is a word for God. A person's ability or skill is exceptional; the grand-sounding option is the trap here.",
        },
        {
          title: "Make attention",
          body: "English says pay attention. Make, give and do are wrong partners for attention, even though each sounds like an action.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslefbse-clue",
      name: "Let the clue in the sentence set the meaning",
      intuition:
        "The harder sentences do not test grammar at all: all four options fit the slot. What decides them is a clue elsewhere in the sentence, a phrase that tells you whether the missing word is calm or hostile, deep or dull, facing a problem or running from it. Find the clue, say your own word, then match it.",
      definition:
        "- **Description clues:** a phrase after a comma or after so ... that describes the blank. \"So deep that few could follow\" wants a word like obscure.\n" +
        "- **Turn clues:** finally after months of silence, or at last after a long delay, means the person acted. Options meaning avoid or hide go against it.\n" +
        "- **Opposite pairs** among the options (peace-making and hostile, deep and dull) are common: one is the answer, the other the trap.\n" +
        "- **Words SSC set:** conciliatory (aimed at making peace), belligerent (hostile, ready to fight), recondite (deep and little known), pedestrian (dull and ordinary), didactic (meant to teach), address a problem (deal with it), evade a problem (avoid it).\n" +
        "- **Fast route:** cover the options and say a plain word for the gap (calm, deep, dealt with). If you do not know a hard option, strike the options you do know are wrong; the hard word left standing is often the key.",
      authoredExample: {
        prompt:
          "Fill in the blank: The two neighbours had quarrelled for years, but the mediator's ________ words finally brought them to the same table. (a) hostile (b) soothing (c) careless (d) gloomy",
        steps: [
          "The clue is \"finally brought them to the same table\": the words made peace.",
          "Say your own word: calming. Soothing means exactly that.",
          "Hostile is the opposite of the clue; careless and gloomy say nothing about making peace.",
        ],
        answer: "(b) soothing",
      },
      selfCheckExample: {
        prompt:
          "Fill in the blank: The scholar's argument was so ________ that only a handful of experts could follow it. (a) obscure (b) ordinary (c) cheerful (d) loud",
        steps: [
          "\"So ... that only a handful of experts could follow it\" describes the blank: hard to understand.",
          "Obscure means unclear and hard to grasp; ordinary is its opposite.",
        ],
        answer: "(a) obscure",
      },
      practiceSet: [
        {
          prompt:
            "In \"After years of silence, the actor finally ________ the rumours in a long interview\", does the blank mean dealt with or avoided?",
          answer: "Dealt with: finally, after a silence, and a long interview mean he faced the rumours (addressed them).",
        },
        { prompt: "Which word means dull and ordinary: pedestrian or recondite?", answer: "pedestrian" },
        { prompt: "Which verb means to avoid dealing with a problem: address or evade?", answer: "evade" },
        { prompt: "Which word means meant to teach or instruct: didactic or literal?", answer: "didactic" },
        { prompt: "Which word means hostile and ready to fight: belligerent or conciliatory?", answer: "belligerent" },
      ],
      pyqExampleId: "332e3f73-e1a5-486f-8f9f-777013aaebf4",
      traps: [
        {
          title: "Ignoring the word finally",
          body:
            "Finally after a long silence turns the sentence towards action. Options such as evaded, suppressed or diverted mean avoiding the matter and go against it.",
        },
        {
          title: "Running from the unfamiliar word",
          body:
            "A hard word such as recondite is often the key when the clue says deep or little known. Strike the easy words that clash with the clue before you rule out the one you do not know.",
        },
        {
          title: "Reading pedestrian as about walking",
          body:
            "Used for ideas, writing or a speech, pedestrian means dull and ordinary. It can never describe ideas that challenge how people think.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslefbse-shade",
      name: "Near-synonyms with a good or a bad feel",
      intuition:
        "Smile, grin, smirk and leer all describe a face, and aroma, scent and stench all describe a smell. The meaning is shared, but the feeling each word carries is not. SSC calls this the connotation of a word, and the sentence's mood words tell you which feel it wants.",
      definition:
        "- **Connotation** is the feeling a word carries beyond its plain meaning: good, neutral or bad.\n" +
        "- Find the mood words in the sentence (gracefully, with respect, I love, disgusted) and strike the options whose feel clashes with them.\n" +
        "- If two options with the right feel remain, pick the one that suits the thing described: food has an aroma, flowers have a scent.\n" +
        "- **Fast route:** sort the four options into good and bad before you read the sentence closely. The sentence's mood usually takes out half of them at once.",
      table: {
        columns: ["Word", "Feel", "What it describes"],
        rows: [
          { cells: ["smile", "good: warm and polite", "a pleasant, friendly expression"] },
          { cells: ["grin", "good but informal", "a broad smile that shows the teeth"] },
          { cells: ["smirk", "bad", "a smug, self-satisfied smile"] },
          { cells: ["leer", "bad", "an unpleasant, suggestive look"] },
          { cells: ["aroma", "good", "a pleasant smell, especially of food or coffee"] },
          { cells: ["scent", "good", "the light smell of flowers, or a perfume"] },
          { cells: ["perfume", "good", "a liquid people wear to smell pleasant"] },
          { cells: ["stench", "bad", "a strong, unpleasant smell"] },
        ],
        caption: "All eight words were printed as options in questions from the 2024 shifts.",
      },
      pyqExampleId: "2d026f40-cdbe-4e29-ac99-ceb4c02c22ea",
      selfCheckExample: {
        prompt:
          "Fill in the blank: The rich ________ of fresh coffee drifted out of the kitchen. (a) stench (b) aroma (c) perfume (d) leer",
        steps: [
          "\"Rich\" and \"fresh coffee\" set a good feel, so stench goes.",
          "Of the good smells, the one used for food and drink is aroma; perfume is something people wear.",
        ],
        answer: "(b) aroma",
      },
      practiceSet: [
        { prompt: "Which word names a strong, unpleasant smell: stench or aroma?", answer: "stench" },
        {
          prompt: "Fill in the blank: The cheat ________ at the losing team, pleased with his own trick. (a) smirked (b) bowed (c) cried (d) waved",
          answer: "(a) smirked (a smug, self-satisfied smile)",
        },
        { prompt: "Does the word leer carry a good or a bad feel?", answer: "bad: an unpleasant, suggestive look" },
        { prompt: "Which word suits a warm, polite expression in a formal meeting: smile or grin?", answer: "smile (a grin is broad and informal)" },
      ],
      traps: [
        {
          title: "A grin where respect is asked for",
          body:
            "A grin is broad and informal. With gracefully, with respect or a formal setting, the polite word is smile.",
        },
        {
          title: "Scent or perfume for food",
          body: "Scent and perfume belong to flowers and to what people wear. The pleasant smell of cooking is an aroma.",
        },
        {
          title: "Treating near-synonyms as equal",
          body:
            "Words that share a meaning can carry opposite feelings: a smile is warm, a smirk is smug. Match the feel of the sentence, not just the meaning.",
        },
      ],
    },
  ],
};
