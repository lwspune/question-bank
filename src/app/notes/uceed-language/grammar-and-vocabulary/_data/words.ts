import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_LA_GV_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Words, Idioms and Confusables",
  title: "Words, Idioms and Confusables",
  oneLineDefinition:
    "Words of similar meaning, idioms grouped by theme (water, animals), and pairs of words that look alike but mean different things.",
  whyItMatters:
    "This page has 6 questions, from 2016 to 2018, 2 of them EASY and 4 MODERATE. The idiom and confusable-word questions pack ten or sixteen items into one, so one wrong pair sinks the option: check each pair separately.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uclgv-synonyms-idioms",
      name: "Synonyms and themed idioms",
      intuition:
        "UCEED lists a set of idioms on one theme and gives options of four meanings each. Only one option has all four right, so knowing a few idioms well is enough to strike out the rest.",
      definition:
        "- **Synonyms:** words close in meaning, such as **heart, core, nucleus, nub** (the centre); **scribble, doodle** (draw or write carelessly). A word can be a synonym in one sense only.\n" +
        "- **Water idioms:** *fish out of water* (out of place); *tread water* (make no progress); *come hell or high water* (whatever happens); *watershed moment* (turning point); *pour oil on troubled waters* (calm a quarrel); *throw the baby out with the bath water* (discard the good with the bad); *head above water* (just surviving); *water under the bridge* (past, forgotten); *uncharted waters* (new territory); *muddy the waters* (confuse); *in deep water* (in trouble); *dip your toe in the water* (try carefully); *water down* (dilute).\n" +
        "- **Animal idioms:** *the elephant in the room* (an obvious problem nobody mentions); *hold your horses* (be patient); *wolf down* (eat greedily); *go to the dogs* (decline); *sacred cow* (an idea nobody may question); *clam up* (fall silent).",
      table: {
        columns: ["Idiom", "Meaning"],
        rows: [
          { cells: ["Tread water", "Make no progress"] },
          { cells: ["Watershed moment", "Turning point"] },
          { cells: ["Muddy the waters", "Make things confusing"] },
          { cells: ["Elephant in the room", "Obvious problem nobody mentions"] },
          { cells: ["Sacred cow", "Idea nobody may question"] },
          { cells: ["Clam up", "Fall silent"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which option gives correct meanings for 'water under the bridge' and 'go to the dogs'? (a) forgotten past, decline (b) a crossing, a pet show (c) a flood, loyalty",
        steps: ["Water under the bridge is something past and no longer important.", "To go to the dogs is to decline badly."],
        answer: "(a) forgotten past, decline",
      },
      practiceSet: [
        { prompt: "What does 'hold your horses' mean?", answer: "Be patient, wait" },
        { prompt: "What does 'pour oil on troubled waters' mean?", answer: "Calm a quarrel" },
        { prompt: "Is 'nub' similar in meaning to 'centre'?", answer: "Yes: the central point" },
      ],
      pyqExampleId: "c495e07a-cabb-4fa6-b9e8-25cf738707a2",
      traps: [
        {
          title: "Treading is not moving",
          body: "To tread water is to stay in one place. An option reading 'make progress' for it is wrong.",
        },
        {
          title: "Oil calms",
          body: "Pouring oil on troubled waters calms things down. It does not make matters worse.",
        },
        {
          title: "One wrong meaning sinks the option",
          body: "Each option has four meanings. Find one that matches no idiom on the list and strike the option out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uclgv-confusables",
      name: "Confusable words",
      intuition:
        "Many English words come in look-alike pairs with different meanings. A question gives ten sentences with a pair in each; eliminate options as soon as one pair is wrong.",
      definition:
        "- **bemused** (puzzled) / **amused** (entertained)\n" +
        "- **disinterested** (impartial, with nothing to gain) / **uninterested** (bored)\n" +
        "- **enervating** (draining energy) / **energizing** (giving energy)\n" +
        "- **deprecate** (express disapproval) / **depreciate** (lose value)\n" +
        "- **flout** (break a rule openly) / **flaunt** (show off)\n" +
        "- **flounder** (struggle clumsily) / **founder** (sink, fail completely)\n" +
        "- **fortuitous** (by chance) / **fortunate** (lucky)\n" +
        "- **intern** (confine, as prisoners) / **inter** (bury)\n" +
        "- **luxuriant** (rich, abundant growth) / **luxurious** (expensive, comfortable)\n" +
        "- **simplistic** (too simple, missing what matters) / **simple** (easy, plain)\n" +
        "- also **complement** (complete) / **compliment** (praise); **principal** (main, head) / **principle** (rule); **discreet** (careful) / **discrete** (separate).",
      table: {
        columns: ["Word", "Means", "Not to be confused with"],
        rows: [
          { cells: ["Disinterested", "Impartial", "Uninterested (bored)"] },
          { cells: ["Enervating", "Draining", "Energizing"] },
          { cells: ["Flout", "Break a rule openly", "Flaunt (show off)"] },
          { cells: ["Founder", "Sink, fail", "Flounder (struggle)"] },
          { cells: ["Inter", "Bury", "Intern (confine)"] },
          { cells: ["Simplistic", "Over-simple", "Simple"] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the right word: 'The old ship (floundered / foundered) in the storm and went to the bottom.'",
        steps: ["Going to the bottom is sinking.", "To founder is to sink; to flounder is only to struggle."],
        answer: "Foundered",
      },
      practiceSet: [
        { prompt: "Should a referee be disinterested or uninterested?", answer: "Disinterested (impartial)" },
        { prompt: "Does 'enervating' mean giving energy or draining it?", answer: "Draining it" },
        { prompt: "Complete: 'She paid him a (complement / compliment) on his design.'", answer: "Compliment" },
      ],
      pyqExampleId: "997938c8-e2f9-41dc-a123-cca371d16c07",
      traps: [
        {
          title: "Enervating sounds energetic",
          body: "Enervating means the opposite of what it sounds like: it drains you.",
        },
        {
          title: "Disinterested is not bored",
          body: "A disinterested judge is fair and has nothing to gain. Bored is uninterested.",
        },
        {
          title: "Eliminate on one pair",
          body: "With ten pairs and four options, find the pair you are surest of and strike out every option that gets it wrong.",
        },
      ],
    },
  ],
};
