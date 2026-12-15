import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_LA_GV_USAGE_NOTE: SubtopicNote = {
  subtopicName: "Spelling, Blanks and Figures of Speech",
  title: "Spelling, Blanks and Figures of Speech",
  oneLineDefinition:
    "Spotting misspelt words, filling blanks from the logic of a sentence, and naming figures of speech such as the oxymoron.",
  whyItMatters:
    "This page has 7 questions, from 2015 to 2022, 2 of them EASY and 5 MODERATE. The blanks come from long essay passages with four blanks at once, so the clue words around each blank decide the answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uclgv-spelling",
      name: "Spelling and letter puzzles",
      intuition:
        "A spelling question gives a passage and asks how many words are misspelt. Read slowly, word by word, and test the usual trouble spots: doubled letters, i before e, and silent letters.",
      definition:
        "- **Doubled letters:** accommodate, embarrass, occasion, committee, recommend, necessary (one c, double s), occurrence.\n" +
        "- **i before e except after c:** believe, achieve, ceiling, deceive; exceptions such as weird, seize, foreign.\n" +
        "- **Silent or easily dropped letters:** government, environment, February, Wednesday, knowledge.\n" +
        "- **Unusual but correct words** can look wrong: *doctrinaire*, *paterfamilias*. Do not count a word as misspelt just because it is rare.\n" +
        "- **Letter puzzles:** count letters in fixed sets. The full names of the days and months, for example, never use the letters **K**, **Q**, **X** or **Z**.\n" +
        "- **Names in other languages** often follow the sound of an older form: in Vietnamese, *Ba Lan* is Poland and *Dan Mach* is Denmark, close to how the names sound.",
      table: {
        columns: ["Often misspelt", "Correct form"],
        rows: [
          { cells: ["accomodate", "accommodate"] },
          { cells: ["embarass", "embarrass"] },
          { cells: ["neccessary", "necessary"] },
          { cells: ["occurence", "occurrence"] },
          { cells: ["seperate", "separate"] },
          { cells: ["definately", "definitely"] },
        ],
      },
      selfCheckExample: {
        prompt: "How many words are misspelt: 'The comittee will definately acommodate every seperate request.'?",
        steps: ["comittee (committee), definately (definitely), acommodate (accommodate), seperate (separate) are wrong.", "The other words are correct."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Spell correctly: occurence", answer: "Occurrence" },
        { prompt: "Which of K, W, V never appears in the full names of the days and months?", answer: "K" },
        { prompt: "Is 'doctrinaire' a correctly spelt word?", answer: "Yes" },
      ],
      pyqExampleId: "378a5c7d-bbe0-4a52-ba27-9d01f38106ba",
      traps: [
        {
          title: "Rare is not wrong",
          body: "An unfamiliar word may be perfectly spelt. Count only the words you can correct with certainty.",
        },
        {
          title: "Count words, not sentences",
          body: "One sentence can hold two misspelt words. Count every wrong word, not every sentence with a mistake in it.",
        },
        {
          title: "Small words hide errors",
          body: "A short word missing a letter, or a wrong homophone, is easy to read past. Read the passage at word speed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uclgv-blanks-figures",
      name: "Filling blanks and figures of speech",
      intuition:
        "A blank is decided by its neighbours: a contrast word, a cause, a list of similar items. Settle the blank with the strongest clue first, strike out options that fail it, then check the rest.",
      definition:
        "- **Contrast signals:** *but*, *yet*, *although*, *however* mean the next part goes against the first.\n" +
        "- **Same-direction signals:** *and*, *so*, *because*, *in fact* keep the sense going the same way.\n" +
        "- **Tone of the passage:** a scornful writer picks words like *patronizing* or *sham*; an admiring one picks *indubitable* (beyond doubt).\n" +
        "- **Useful words:** *hirsute* (hairy), *agility* (quickness), *assimilation* (absorbing into a group), *penchant* (liking), *aversion* (dislike), *extol* (praise highly).\n" +
        "- **Figures of speech:** **oxymoron**, two contradictory words side by side (*darkness visible*, *sweet sorrow*); **simile**, a comparison with like or as; **metaphor**, a comparison without them; **personification**, human qualities for things; **hyperbole**, exaggeration; **alliteration**, repeated opening sounds; **chiasmus**, the same words reversed (*eat to live, not live to eat*), which is not an oxymoron.",
      table: {
        columns: ["Figure", "Example"],
        rows: [
          { cells: ["Oxymoron", "Darkness visible, sweet sorrow"] },
          { cells: ["Simile", "Brave as a lion"] },
          { cells: ["Metaphor", "Time is a thief"] },
          { cells: ["Hyperbole", "I have told you a million times"] },
          { cells: ["Chiasmus", "Eat to live, not live to eat"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'The rumour spread fast at first, but within a week public interest had ______.' (a) grown (b) faded (c) doubled",
        steps: ["'But' signals a contrast with spreading fast.", "So interest must have dropped."],
        answer: "(b) faded",
      },
      practiceSet: [
        { prompt: "What does 'hirsute' mean?", answer: "Hairy" },
        { prompt: "Is 'living death' an oxymoron?", answer: "Yes: living and death contradict" },
        { prompt: "What does 'indubitable' mean?", answer: "Beyond doubt" },
      ],
      pyqExampleId: "840a17f8-e66e-4011-941b-7ef3b34ab7ac",
      traps: [
        {
          title: "Reversal is not contradiction",
          body: "'Eat to live, not live to eat' swaps the order of words. It is chiasmus; an oxymoron needs two contradictory words together.",
        },
        {
          title: "Settle the strongest blank first",
          body: "With four blanks, do not work left to right. Fix the blank with the clearest clue and strike out options from there.",
        },
        {
          title: "Simile needs like or as",
          body: "'Brave as a lion' is a simile; 'he is a lion in battle' is a metaphor. The word like or as decides it.",
        },
      ],
    },
  ],
};
