import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_AN_WORDS_NOTE: SubtopicNote = {
  subtopicName: "Word Analogies",
  title: "Word Analogies",
  oneLineDefinition:
    "In a word analogy the second pair must be linked in exactly the same way as the first; put the first link into a short sentence and test each option with it.",
  whyItMatters:
    "Eleven of the twenty-four questions, nine EASY and two MODERATE. Eight link a thing to its use, maker, place, head or material (day and calendar, India and its President, exercise and the gym) and three are opposites or an absence, such as a vacuum having no matter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6anwo-relation",
      name: "Finding the link",
      intuition:
        "Make a sentence that joins the first pair: we eat in a restaurant, a mask protects us from pollution. Then put the third word into the same sentence. The option that completes it correctly is the answer.",
      definition:
        "- Make a **sentence** for the first pair.\n" +
        "- Put the third word in the **same place** in that sentence.\n" +
        "- Keep the **order**: if the first pair is worker then work, the second pair is too.\n" +
        "- Choose the option that fits **exactly**; a word that is only **related** is a trap.",
      table: {
        columns: ["Link", "Example pair"],
        rows: [
          { cells: ["Worker and work", "Farmer : Farming"] },
          { cells: ["Made from", "Bread : Wheat"] },
          { cells: ["Tool and user", "Needle : Tailor"] },
          { cells: ["Thing and its place", "Swimming : Pool"] },
          { cells: ["Protects from", "Helmet : Injury"] },
          { cells: ["Head of", "School : Principal"] },
          { cells: ["Part and whole", "Petal : Flower"] },
          { cells: ["Full of", "Forest : Trees"] },
        ],
        caption: "The same two words can show different links, so decide the link before looking at the options.",
      },
      selfCheckExample: {
        prompt: "Pen : Write :: Knife : ?",
        steps: ["A pen is used to write."],
        answer: "Cut",
      },
      practiceSet: [
        { prompt: "Bird : Nest :: Bee : ?", answer: "Hive" },
        { prompt: "Hand : Glove :: Foot : ?", answer: "Shoe" },
        { prompt: "Milk : Cow :: Honey : ?", answer: "Bee" },
        { prompt: "Doctor : Hospital :: Teacher : ?", answer: "School" },
      ],
      pyqExampleId: "949cf7a8-8571-441c-8243-a3f73442439d",
      traps: [
        {
          title: "Choosing a word that is only related",
          body: "Farmer goes with farming (the work), not with a tractor or seeds, which are only things the work uses.",
        },
        {
          title: "Reversing the pair",
          body: "Bread : Wheat is the thing first, the material second. Furniture : Wood keeps that order; Wood : Furniture would not.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6anwo-opposites",
      name: "Opposites and absence",
      intuition:
        "Some pairs are opposites: long and short, flood and drought. Others name a thing and its total absence: a vacuum has no matter. Spot which, and find the word that is the opposite, not just a weaker form.",
      definition:
        "- **Opposites**: the second word means the reverse of the first.\n" +
        "- **Absence**: the second word names a state with **none** of the first (vacuum: no matter).\n" +
        "- The answer must be a **true opposite**, not a related word or a weaker form.",
      table: {
        columns: ["Word", "Opposite"],
        rows: [
          { cells: ["Brave", "Coward"] },
          { cells: ["Rich", "Poor"] },
          { cells: ["Victory", "Defeat"] },
          { cells: ["Ancient", "Modern"] },
          { cells: ["Expand", "Contract"] },
          { cells: ["Noise", "Silence"] },
        ],
        caption: "Absence pairs: Darkness is the absence of light; Silence is the absence of sound.",
      },
      selfCheckExample: {
        prompt: "Day : Night :: Up : ?",
        steps: ["Opposites."],
        answer: "Down",
      },
      practiceSet: [
        { prompt: "Brave : Coward :: Wise : ?", answer: "Foolish" },
        { prompt: "Full : Empty :: Rich : ?", answer: "Poor" },
        { prompt: "Light : Darkness :: Sound : ?", answer: "Silence" },
        { prompt: "Win : Lose :: Accept : ?", answer: "Reject" },
      ],
      pyqExampleId: "a0198519-099d-4a89-b1aa-3dafe31563a3",
      traps: [
        {
          title: "Choosing a related word for an opposite",
          body: "The opposite of strong is weak, not powerful: powerful points the same way.",
        },
      ],
    },
  ],
};
