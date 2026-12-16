import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_VO_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Synonyms, Antonyms and Analogies",
  title: "Synonyms, Antonyms and Analogies",
  oneLineDefinition:
    "A synonym means the same as a word, an antonym means the opposite, and an analogy pairs two words that share the same link.",
  whyItMatters:
    "11 questions are here: 6 EASY, 4 MODERATE and 1 HARD. Four ask for a synonym, six for an antonym (one of them the chapter's only HARD question, the opposite of gullible) and one for the pair of words that makes a correct analogy.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9vowo-synonyms",
      name: "Synonyms",
      intuition:
        "A synonym can replace the word in a sentence without changing the meaning. Put each option into a short sentence with the word, and keep the one that says the same thing. Watch for options that only sound like the word.",
      definition:
        "- A **synonym** has the same or nearly the same meaning: big, large.\n" +
        "- Test it in a sentence: 'a **mortal** wound' and 'a **fatal** wound' mean the same.\n" +
        "- A word can have more than one meaning; choose the meaning the options point to.\n" +
        "- A word that **looks like** the given word is often a trap: **industrious** means hard-working, not 'working in an industry'.\n" +
        "- The **opposite** is usually among the options too; do not pick it by mistake.",
      table: {
        columns: ["Word", "Synonym", "Meaning"],
        rows: [
          { cells: ["mortal", "fatal", "causing death"] },
          { cells: ["industrious", "hard-working", "always working hard"] },
          { cells: ["zenith", "pinnacle", "the highest point"] },
          { cells: ["candid", "frank", "honest and open"] },
          { cells: ["abundant", "plentiful", "more than enough"] },
          { cells: ["vacant", "empty", "with nobody or nothing in it"] },
          { cells: ["timid", "shy", "easily frightened"] },
          { cells: ["obstinate", "stubborn", "refusing to change one's mind"] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the synonym of 'abundant': plentiful / scarce / tidy.",
        steps: ["Abundant means more than enough. Scarce is its opposite."],
        answer: "plentiful",
      },
      practiceSet: [
        { prompt: "Choose the synonym of 'zenith': pinnacle / bottom / middle.", answer: "pinnacle" },
        { prompt: "Choose the synonym of 'candid': frank / secret / angry.", answer: "frank" },
        { prompt: "What does 'industrious' mean?", answer: "hard-working" },
        { prompt: "Choose the synonym of 'obstinate': stubborn / gentle / quick.", answer: "stubborn" },
      ],
      pyqExampleId: "475ee7b7-fdcf-4543-9dee-d0675358a09f",
      traps: [
        {
          title: "A word that looks alike",
          body: "Industrious is not 'working in industry', and generous is not generative. Go by meaning, never by the look of the word.",
        },
        {
          title: "Picking the opposite",
          body: "Most synonym questions include the antonym as an option (eternal for mortal, bottom for zenith). Read the question word again before you mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9vowo-antonyms",
      name: "Antonyms",
      intuition:
        "An antonym means the opposite. First be sure what the word means, then look for the option that turns that meaning around. An option that means the same is a trap, and so is one that is merely different.",
      definition:
        "- An **antonym** has the opposite meaning: hot, cold.\n" +
        "- First say the word's meaning in your own words, then turn it around.\n" +
        "- 'Different' is not 'opposite': the opposite of **miser** (one who hates giving) is **generous**, not rich.\n" +
        "- Options that mean **the same** as the word (trusting for gullible, allow for permit) are traps.\n" +
        "- Some opposites are made with a prefix: **un**happy, **dis**honest, **im**possible.",
      table: {
        columns: ["Word", "Antonym", "Meaning of the word"],
        rows: [
          { cells: ["gullible", "cynical", "easily fooled"] },
          { cells: ["fiendish", "pleasant", "wicked and cruel"] },
          { cells: ["miser", "generous (person)", "one who hates spending"] },
          { cells: ["permit", "prevent", "to allow"] },
          { cells: ["abandon", "adopt", "to give up or leave"] },
          { cells: ["ancient", "modern", "very old"] },
          { cells: ["expand", "contract", "to grow bigger"] },
          { cells: ["victory", "defeat", "a win"] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the antonym of 'ancient': old / modern / huge.",
        steps: ["Ancient means very old. Old means the same, so it is a trap."],
        answer: "modern",
      },
      practiceSet: [
        { prompt: "Choose the antonym of 'expand': grow / contract / spread.", answer: "contract" },
        { prompt: "Choose the antonym of 'victory': defeat / success / prize.", answer: "defeat" },
        { prompt: "Choose the antonym of 'gullible': trusting / cynical / foolish.", answer: "cynical" },
        { prompt: "Choose the antonym of 'permit': allow / prevent / grant.", answer: "prevent" },
      ],
      pyqExampleId: "3a841362-138f-430a-b53b-a356d57bbab2",
      traps: [
        {
          title: "Different, not opposite",
          body: "A miser can be rich, so rich is not his opposite. The opposite of someone who hates giving is someone who gives freely: generous.",
        },
        {
          title: "Choosing the synonym",
          body: "Trusting means nearly the same as gullible, and allow the same as permit. Such options are placed to catch a hurried reader.",
        },
        {
          title: "Look-alike starting letters",
          body: "When all four options begin with the same letters (dis-, con-), the shape gives no clue. Work from each word's meaning.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9vowo-analogy",
      name: "Word analogies",
      intuition:
        "An analogy is a pair of pairs. Say the link between the first two words in a short sentence, then check that the same sentence works for the second pair. If the sentence breaks, the analogy is wrong.",
      definition:
        "- Make a **link sentence**: 'A pen is used to write', 'A calf is the young one of a cow'.\n" +
        "- Test the second pair with the **same** sentence, in the **same order**.\n" +
        "- Common links: part and whole, worker and what they make, young one, home, tool and use, opposite.\n" +
        "- Order matters: 'part is to whole' cannot be matched by 'whole is to part'.",
      table: {
        columns: ["Pair", "Link", "Matching pair"],
        rows: [
          { cells: ["petal : flower", "a part of the whole", "page : book"] },
          { cells: ["author : book", "the maker of", "sculptor : statue"] },
          { cells: ["calf : cow", "the young one of", "kitten : cat"] },
          { cells: ["bee : hive", "lives in", "lion : den"] },
          { cells: ["knife : cut", "a tool used to", "pen : write"] },
          { cells: ["hot : cold", "opposites", "tall : short"] },
        ],
      },
      selfCheckExample: {
        prompt: "Complete the analogy: 'Kitten is to cat as puppy is to ______.'",
        steps: ["Link sentence: a kitten is the young one of a cat."],
        answer: "dog",
      },
      practiceSet: [
        { prompt: "Complete the analogy: 'Bee is to hive as lion is to ______.'", answer: "den" },
        { prompt: "Complete the analogy: 'Author is to book as sculptor is to ______.'", answer: "statue" },
        { prompt: "Complete the analogy: 'Petal is to flower as page is to ______.'", answer: "book" },
        { prompt: "Is 'Week is to day as year is to month' a correct analogy?", answer: "Yes (each is made up of the smaller unit)" },
      ],
      pyqExampleId: "ce15e65b-71e6-41cc-9110-6b8f75165423",
      traps: [
        {
          title: "Reversing the order",
          body: "'Petal is to flower as book is to page' fails: a petal is part of a flower, but a book is not part of a page. Keep the order the same.",
        },
        {
          title: "A loose link",
          body: "Two words that are only related (a farmer and the rain) do not match a precise link like 'makes'. The same sentence must fit both pairs exactly.",
        },
      ],
    },
  ],
};
