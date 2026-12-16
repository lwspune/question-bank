import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_AN_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Word Analogies",
  title: "Word Analogies",
  oneLineDefinition:
    "In a word analogy the second pair must be linked in exactly the same way as the first, so put the first link into a short sentence and test each option with it.",
  whyItMatters:
    "Twelve of the thirty-six questions, ten EASY and two MODERATE. Eight link a thing to its maker, tool, use, cause, place in the body, store or kind (book and author, clock and time, smoke and pollution), or are opposites; two ask for an animal's home or group; two ask for a capital or a currency.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6anwo-link",
      name: "Finding the link",
      intuition:
        "Make one sentence that joins the first pair: a pen is used to write, a baker makes bread. Then put the third word in the same place in that sentence. The option that completes it correctly is the answer, and a word that is only connected to the third word is not enough.",
      definition:
        "- Make a **sentence** for the first pair.\n" +
        "- Put the third word in the **same place** in that sentence.\n" +
        "- Keep the **order**: if the first pair is thing then maker, the answer is a maker too.\n" +
        "- **Opposites** are a link as well: the answer must mean the reverse, not something close.\n" +
        "- Choose the option that fits **exactly**; a word that is only **related** is a trap.",
      table: {
        columns: ["Link", "Example pair"],
        rows: [
          { cells: ["Thing and its maker", "Poem : Poet"] },
          { cells: ["Game and what it is played with", "Badminton : Racket"] },
          { cells: ["Instrument and what it measures", "Ruler : Length"] },
          { cells: ["Cause and its result", "Rain : Flood"] },
          { cells: ["Thing and where it is stored", "Money : Bank"] },
          { cells: ["Illness and the body part", "Toothache : Teeth"] },
          { cells: ["Thing and its kind", "Sun : Star"] },
          { cells: ["Opposites", "Hot : Cold"] },
        ],
        caption: "The same two words can hide different links, so decide the link before you look at the options.",
      },
      selfCheckExample: {
        prompt: "Painting : Painter :: Statue : ?",
        steps: ["A painting is made by a painter. A statue is made by a sculptor."],
        answer: "Sculptor",
      },
      practiceSet: [
        { prompt: "Toothache : Teeth :: Headache : ?", answer: "Head", method: "Illness and the body part." },
        { prompt: "Fire : Smoke :: Rain : ?", answer: "Flood", method: "Cause and its result: heavy rain causes floods." },
        { prompt: "Speedometer : Speed :: Weighing machine : ?", answer: "Weight", method: "Instrument and what it measures." },
        { prompt: "Strong : Weak :: Rich : ?", answer: "Poor", method: "Opposites." },
      ],
      pyqExampleId: "89185912-f16c-4965-bf5b-0d4b5e7c5658",
      traps: [
        {
          title: "Choosing a word that is only related",
          body: "A ruler goes with length, the thing it measures. A pencil and paper are connected words, but they are not what it measures.",
        },
        {
          title: "Reversing the pair",
          body: "Book : Author is the thing first and the maker second. The answer must keep that order, so Dish goes with Chef, not Chef with Dish.",
        },
        {
          title: "Picking a near word for an opposite",
          body: "The opposite of genius is foolish. Brain, thinking and intelligence point the same way as genius, so they cannot be its opposite.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6anwo-groups",
      name: "Animal homes and groups",
      intuition:
        "Two kinds of pair come up again and again: an animal and the place it lives, and an animal and the word for many of them together. These are facts, so learn the common ones by heart.",
      definition:
        "- **Home pairs:** the animal first, its home second (Bird : Nest).\n" +
        "- **Group pairs:** the animal first, the word for a group second (Wolves : Pack).\n" +
        "- Check whether the question wants a **home** or a **group** before choosing.",
      table: {
        columns: ["Animal", "Home", "Group"],
        rows: [
          { cells: ["Lion", "Den", "Pride"] },
          { cells: ["Horse", "Stable", "Herd"] },
          { cells: ["Cow", "Byre (cowshed)", "Herd"] },
          { cells: ["Sheep", "Pen (fold)", "Flock"] },
          { cells: ["Bee", "Hive", "Swarm"] },
          { cells: ["Rabbit", "Burrow", "Colony"] },
          { cells: ["Dog", "Kennel", "Pack"] },
          { cells: ["Fish", "River or sea", "Shoal (school)"] },
          { cells: ["Bird", "Nest", "Flock"] },
        ],
        caption: "Herd is used for cattle and horses; flock for sheep and birds.",
      },
      selfCheckExample: {
        prompt: "Bee : Hive :: Dog : ?",
        steps: ["A bee lives in a hive; a dog lives in a kennel."],
        answer: "Kennel",
      },
      practiceSet: [
        { prompt: "Bird : Nest :: Rabbit : ?", answer: "Burrow" },
        { prompt: "Fish : Shoal :: Bees : ?", answer: "Swarm" },
        { prompt: "Cow : Byre :: Horse : ?", answer: "Stable" },
        { prompt: "Lions : Pride :: Sheep : ?", answer: "Flock" },
      ],
      pyqExampleId: "964c37f0-b48e-449e-bf63-f9a74f700dfa",
      traps: [
        {
          title: "Mixing up a home and a group",
          body: "A flock is a group of sheep; a pen is where they are kept. Read whether the first pair names a home or a group.",
        },
        {
          title: "Giving one animal's home to another",
          body: "A kennel is for dogs and a hive is for bees. A rabbit lives in a burrow.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6anwo-places",
      name: "Capitals and currencies",
      intuition:
        "Some pairs join a country to its capital city or to its money. A big, famous city is not always the capital, so learn the capital itself.",
      definition:
        "- **Country : Capital** (France : Paris).\n" +
        "- **Country : Currency** (Japan : Yen).\n" +
        "- In a \"which pair\" question, test **every** option; a pair with a famous city that is not the capital is the usual trap.",
      table: {
        columns: ["Country", "Capital", "Currency"],
        rows: [
          { cells: ["India", "New Delhi", "Rupee"] },
          { cells: ["Japan", "Tokyo", "Yen"] },
          { cells: ["China", "Beijing", "Yuan"] },
          { cells: ["Thailand", "Bangkok", "Baht"] },
          { cells: ["Bangladesh", "Dhaka", "Taka"] },
          { cells: ["Iraq", "Baghdad", "Dinar"] },
          { cells: ["United Arab Emirates", "Abu Dhabi", "Dirham"] },
          { cells: ["Saudi Arabia", "Riyadh", "Riyal"] },
          { cells: ["United Kingdom", "London", "Pound"] },
          { cells: ["United States", "Washington, D.C.", "Dollar"] },
          { cells: ["Australia", "Canberra", "Australian dollar"] },
          { cells: ["Austria", "Vienna", "Euro"] },
          { cells: ["Egypt", "Cairo", "Egyptian pound"] },
          { cells: ["Germany", "Berlin", "Euro"] },
        ],
        caption: "Sydney is Australia's biggest city but Canberra is its capital. The peseta was Spain's money before the euro.",
      },
      selfCheckExample: {
        prompt: "Japan : Tokyo :: Bangladesh : ?",
        steps: ["Tokyo is the capital of Japan; Dhaka is the capital of Bangladesh."],
        answer: "Dhaka",
      },
      practiceSet: [
        { prompt: "India : Rupee :: Japan : ?", answer: "Yen" },
        { prompt: "Thailand : Baht :: China : ?", answer: "Yuan" },
        { prompt: "Germany : Berlin :: Australia : ?", answer: "Canberra" },
        { prompt: "Which pair is a country and its capital: Australia : Sydney, Egypt : Cairo, USA : New York?", answer: "Egypt : Cairo" },
      ],
      pyqExampleId: "95b1f646-c243-49d0-9c35-216f764dff60",
      traps: [
        {
          title: "Taking the biggest city as the capital",
          body: "Sydney is not the capital of Australia (Canberra is), and New York is not the capital of the USA (Washington, D.C. is).",
        },
        {
          title: "Mixing up money of nearby countries",
          body: "Japan uses the yen, China the yuan and Thailand the baht. Learn each one with its country.",
        },
      ],
    },
  ],
};
