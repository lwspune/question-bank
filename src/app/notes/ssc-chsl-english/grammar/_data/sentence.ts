import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EGR_SENTENCE_NOTE: SubtopicNote = {
  subtopicName: "Sentence Grammar",
  title: "Sentence Grammar",
  oneLineDefinition:
    "The grammar under every voice and speech change: naming a tense, turning a statement into a question, and choosing the right linking word, article and word sense.",
  whyItMatters:
    "Ten bank questions sit on this page, eight from the 2025 shifts and two from the 2024 shifts, and nine of them EASY. They are quick marks, and the tense forms learned here are the ones every voice and speech question tests.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslegrse-tense",
      name: "Reading the tense from the helping verbs",
      intuition:
        "Every verb phrase tells you its tense through its helping verbs. Read the helpers, not the main verb: will means future, has or have + past participle means present perfect, had + past participle means past perfect, and a form of be + ing means continuous.",
      definition:
        "- **Simple:** cooks, cooked, will cook.\n" +
        "- **Continuous (be + ing):** is cooking, was cooking, will be cooking.\n" +
        "- **Perfect (have + past participle):** has cooked, had cooked, will have cooked.\n" +
        "- **Perfect continuous:** has been cooking, had been cooking, will have been cooking.\n" +
        "- **Could, should, might** show possibility or duty, not plain future time. The simple future is will (or shall) + base verb.\n" +
        "- **Of two past events,** the one that happened first is put in the past perfect: \"The bus had left when I reached the stop.\"\n" +
        "- **When follows hardly and scarcely; than follows no sooner.** All three open with the helping verb ahead of the subject: \"Hardly had the bell rung when the children ran out.\"",
      authoredExample: {
        prompt: "Name the tense of the verb in: By June, she will have finished her course.",
        steps: [
          "Read the helpers: will + have + finished.",
          "Will marks the future, and have + past participle marks the perfect.",
        ],
        answer: "Future perfect",
      },
      selfCheckExample: {
        prompt:
          "Choose the correct sentence: (a) No sooner had the train stopped when people got off. (b) No sooner had the train stopped than people got off.",
        steps: ["No sooner takes than; when belongs to hardly and scarcely.", "Both sentences keep the inverted order \"had the train stopped\", so the pair word decides."],
        answer: "(b) No sooner had the train stopped than people got off.",
      },
      practiceSet: [
        { prompt: "Name the tense: The baby has been sleeping since noon.", answer: "Present perfect continuous" },
        { prompt: "Name the tense: The guests were arriving.", answer: "Past continuous" },
        { prompt: "Fill the blanks with the right pair: Hardly ___ she sat down ___ the phone rang. (had, when / did, than)", answer: "had, when" },
        { prompt: "Which sentence is in the simple future: (a) We will visit Agra in May. (b) We might visit Agra in May.", answer: "(a) We will visit Agra in May." },
      ],
      pyqExampleId: "23b1db15-2337-4e4e-af89-5283adff4117",
      traps: [
        {
          title: "Could and should as the future",
          body: "\"I could be there tomorrow\" shows possibility, not plain future time. The simple future is will + base verb: \"I will be there tomorrow.\"",
        },
        {
          title: "Scarcely with than",
          body: "Scarcely and hardly go with when (or before). Than belongs to no sooner alone.",
        },
        {
          title: "Losing the inversion",
          body: "When scarcely, hardly or no sooner opens a sentence, the helping verb jumps ahead of the subject: \"Scarcely had he left\", not \"Scarcely he had left\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslegrse-question",
      name: "Turning a statement into a question",
      intuition:
        "A question needs a helping verb in front of the subject. If the statement already has one (is, was, has, can), move it to the front. If it has none, bring in do, does or did, and the main verb returns to its plain base form.",
      definition:
        "- **Helper already there:** \"She is tired\" becomes \"Is she tired?\"; \"They have left\" becomes \"Have they left?\"\n" +
        "- **No helper, present tense:** does for he, she, it or a singular noun; do for I, you, we, they and plural nouns: \"Rice grows here\" becomes \"Does rice grow here?\"\n" +
        "- **No helper, past tense:** did for every subject: \"He sold the car\" becomes \"Did he sell the car?\"\n" +
        "- **Base verb after do, does or did:** grows becomes grow, sold becomes sell.\n" +
        "- **Negative question:** add n't to the helper: \"Doesn't rice grow here?\" When a sentence has two verbs, each one gets its own question: \"Isn't it ..., and doesn't it ...?\"\n" +
        "- **Same tense:** a simple present statement stays simple present. An option with is + ing or has + past participle has changed the tense.",
      authoredExample: {
        prompt: "Change into a question: The river floods the valley every year.",
        steps: [
          "There is no helping verb, and the subject (the river) is singular, in the present tense.",
          "Bring in does and put floods back to its base form, flood.",
        ],
        answer: "Does the river flood the valley every year?",
      },
      selfCheckExample: {
        prompt: "Change into a negative question: The shop opened at nine.",
        steps: ["Simple past with no helper, so use did; with not it becomes didn't.", "Opened returns to its plain form, open."],
        answer: "Didn't the shop open at nine?",
      },
      practiceSet: [
        { prompt: "Change into a question: Birds build nests in spring.", answer: "Do birds build nests in spring?" },
        { prompt: "Change into a question: He can swim.", answer: "Can he swim?" },
        { prompt: "Change into a question: The train left on time.", answer: "Did the train leave on time?" },
        { prompt: "Change into a negative question: She is your cousin.", answer: "Isn't she your cousin?" },
      ],
      pyqExampleId: "b437aba1-5fa5-4263-b182-d43fb7ca7847",
      traps: [
        {
          title: "Do with a singular subject",
          body: "Does goes with a singular subject and do with a plural one: \"Does the light work?\" but \"Do the lights work?\"",
        },
        {
          title: "Keeping the s after does",
          body: "\"Does he plays?\" is wrong. After do, does or did the verb is always in its base form: \"Does he play?\"",
        },
        {
          title: "Changing the tense",
          body: "\"The bus stops here\" becomes \"Does the bus stop here?\", not \"Is the bus stopping here?\". A question keeps the statement's tense.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslegrse-link",
      name: "Linking words that show contrast",
      intuition:
        "Settle how the two parts of the sentence relate before looking at any option: a contrast, a reason, a result or a condition. Then only one group of linking words can fit. SSC's connector blanks in this chapter wanted contrast words.",
      definition:
        "- **Contrast:** although, even though, though, but, yet, however, nevertheless, whereas.\n" +
        "- **Reason:** because, since, as.\n" +
        "- **Result:** so, therefore, consequently, hence.\n" +
        "- **Condition:** if, unless (which means if not).\n" +
        "- **Addition or likeness:** moreover, besides, likewise, similarly.\n" +
        "- **After a semicolon:** however, nevertheless and consequently can join two full sentences after a semicolon, with a comma after them: \"It rained; nevertheless, we played.\"\n" +
        "- **Although needs no but:** \"Although he was ill, he came\", never \"Although he was ill, but he came\".",
      authoredExample: {
        prompt: "Fill the blank: ___ the road was blocked, the ambulance reached the hospital in time. (Because / Although / Unless / So)",
        steps: [
          "A blocked road should delay the ambulance, yet it arrived in time: the two parts contrast.",
          "Only although shows contrast. Because gives a reason, unless a condition and so a result.",
        ],
        answer: "Although",
      },
      selfCheckExample: {
        prompt: "Fill the blank: The shop lowered its prices; ___, sales did not rise. (therefore / however / likewise)",
        steps: ["Lower prices should raise sales, but they did not: a contrast.", "However is the contrast word that follows a semicolon."],
        answer: "however",
      },
      practiceSet: [
        { prompt: "Fill the blank: He studied hard; ___, he passed with high marks. (consequently / nevertheless)", answer: "consequently" },
        { prompt: "Fill the blank: You will miss the bus ___ you leave now. (unless / because)", answer: "unless" },
        { prompt: "Which of these words shows contrast: since, whereas, hence?", answer: "whereas" },
        { prompt: "Correct the sentence: Although the shop was small, but it sold everything.", answer: "Although the shop was small, it sold everything." },
      ],
      pyqExampleId: "751540bd-bd17-4825-b492-3e700f9b91ef",
      traps: [
        {
          title: "Although with but",
          body: "Although (or even though) already shows the contrast. Adding but in the same sentence is an error.",
        },
        {
          title: "Since as a contrast word",
          body: "Since gives a reason: \"Since it was late, we left.\" It never shows contrast.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslegrse-word",
      name: "The with superlatives, and one word with two jobs",
      intuition:
        "Two small checks settle these. A superlative (best, tallest, most useful) picks one thing out of a group, so it takes the. And one spelling can do two jobs: close can be a verb (shut) or an adjective (near), so match the job, not the spelling.",
      definition:
        "- **The + superlative:** the best, the highest, the most famous.\n" +
        "- **A singular countable noun** (book, chair) cannot stand bare: put an article or a determiner such as this or my before it.\n" +
        "- **A or an** depends on the first sound, not the first letter: an umbrella, an hour, a uniform.\n" +
        "- **Same word, same meaning:** first name the word's job in the given sentence (verb, noun or adjective), then pick the option where it does the same job with the same sense.\n" +
        "- **Common pairs:** close (shut, or near), light (not heavy, or a lamp), fine (good, or a money penalty), right (correct, or a claim).",
      authoredExample: {
        prompt:
          "Which sentence uses \"light\" with the same meaning as in \"The bag is light enough for a child to carry\"? (a) Switch on the light. (b) She wore a light jacket in the heat. (c) Light the candle.",
        steps: [
          "In the given sentence light is an adjective meaning not heavy.",
          "In (a) it is a noun (a lamp) and in (c) a verb (set fire to). In (b) it is an adjective meaning not heavy.",
        ],
        answer: "(b) She wore a light jacket in the heat.",
      },
      selfCheckExample: {
        prompt: "Correct the error: The Nile is longest river in Africa.",
        steps: ["Longest is a superlative.", "A superlative takes the."],
        answer: "The Nile is the longest river in Africa.",
      },
      practiceSet: [
        { prompt: "Fill the article: She is ___ most careful driver I know.", answer: "the" },
        { prompt: "Fill the article: He bought ___ umbrella.", answer: "an" },
        { prompt: "In \"The fine was paid at the counter\", what does fine mean?", answer: "A money penalty" },
        { prompt: "In \"You are right to ask\", does right mean correct or a claim?", answer: "Correct" },
      ],
      pyqExampleId: "ad8791b2-af3b-47d4-9646-c4d9dbedb38f",
      traps: [
        {
          title: "A superlative with no article",
          body: "\"This is best plan\" is wrong. A superlative takes the: \"This is the best plan.\"",
        },
        {
          title: "Matching the spelling, not the job",
          body: "\"Close the gate\" (a verb, shut) and \"close to the gate\" (near) share a spelling yet do different jobs. Match the job and the sense, not the letters.",
        },
      ],
    },
  ],
};
