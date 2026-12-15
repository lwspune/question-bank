import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_LA_RI_PASSAGES_NOTE: SubtopicNote = {
  subtopicName: "Main Idea and Inference",
  title: "Main Idea and Inference",
  oneLineDefinition:
    "Reading a dense passage on design, science or philosophy, and deciding which statements capture its main point or follow from what it says.",
  whyItMatters:
    "This page has 12 questions, from 2015 to 2021, 9 of them MODERATE and 2 HARD. Nearly all are multiple-select, so each statement must be judged on its own against the passage, with no help from the others.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uclri-main-idea",
      name: "Finding the main idea and the author's view",
      intuition:
        "UCEED passages are taken from essays: they make one claim and then play with it, joke about it or illustrate it. The main idea is the claim the rest serves, and the author's view is what they would sign their name to, which is not always what they say first.",
      definition:
        "- **Find the claim:** usually stated near the start or the end; examples, asides and jokes in the middle support it. A passage that demonstrates its own point (a paragraph about messy punctuation written in messy punctuation) still has one plain claim.\n" +
        "- **Trace the arc:** note where the passage starts and where it ends (from biology to identity, from history to science). A statement describing that movement can be the right answer.\n" +
        "- **Separate tone from belief:** sarcasm, irony or a mocking example may hide a sincere belief; ask what the author would defend if pressed.\n" +
        "- **Reject a statement that:** goes further than the passage (always, never, all, only); reverses its view; or is true in real life but not said in the passage.",
      table: {
        columns: ["Kind of option", "Keep or reject"],
        rows: [
          { cells: ["Restates the passage's central claim", "Keep"] },
          { cells: ["Describes how the passage moves from start to end", "Keep if it matches"] },
          { cells: ["Takes one example as the whole point", "Reject"] },
          { cells: ["Uses always, never or only where the passage hedges", "Reject"] },
          { cells: ["True in general but not in the passage", "Reject"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A passage jokes about people who photograph every meal and never taste it, then ends: 'still, a camera in every pocket has made more people look closely at the world than any art school did.' What is the author's sincere view?",
        steps: ["The joke is about one habit, not about cameras.", "The closing line states what the author believes: phone cameras have made people look more closely."],
        answer: "That pocket cameras have, on the whole, taught people to look",
      },
      practiceSet: [
        { prompt: "Where is a passage's main claim most often stated?", answer: "Near the start or the end" },
        { prompt: "Should you mark a statement that is true in real life but not supported by the passage?", answer: "No" },
        { prompt: "A playful, sarcastic passage: does its tone tell you the author's belief?", answer: "Not by itself: look for what the author would defend" },
      ],
      pyqExampleId: "d755303a-d8b3-43a8-a46c-a1462e65cc30",
      traps: [
        {
          title: "The example is not the point",
          body: "A passage about a whole field may linger on one scientist's guess. The main idea is what the example shows, not the example itself.",
        },
        {
          title: "Sarcasm hides belief",
          body: "An author who mocks something may still believe in its core. Do not mark the mocking line as their real view without checking the ending.",
        },
        {
          title: "Outside knowledge",
          body: "A statement you know to be true in the world is still wrong if the passage does not say or imply it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uclri-inference",
      name: "Inferring what follows from a passage",
      intuition:
        "An inference question asks what must be true if the passage is true. You are not asked whether you agree; you are asked whether the passage supports it.",
      definition:
        "- **Restated:** a statement that says the same as a sentence of the passage in other words follows. Check that the words still carry the same strength.\n" +
        "- **Implied:** a statement that must be true for the passage to make sense follows, even though no single line says it.\n" +
        "- **Distinctions matter:** if a passage separates two ideas (form and function, cause and correlation), a statement that mixes them up is false.\n" +
        "- **Count each one:** some questions ask how many statements follow. Judge every statement separately and add them up; do not stop at the first true one.\n" +
        "- **The opposite view:** when a passage reports a view the author rejects, a statement giving that view as the author's own is false.",
      table: {
        columns: ["Statement", "Verdict"],
        rows: [
          { cells: ["Same claim, other words, same strength", "Follows"] },
          { cells: ["Needed for the passage to make sense", "Follows"] },
          { cells: ["Stronger than the passage (all, always)", "Does not follow"] },
          { cells: ["Mixes up a distinction the passage draws", "Does not follow"] },
          { cells: ["A view the author reports but rejects", "Not the author's view"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A passage says: 'Towns with more umbrella shops have more rainy days, but nobody thinks the shops bring the rain.' Does it follow that the author treats the link as a cause?",
        steps: ["The author notes the two go together.", "Saying the shops do not bring the rain denies that one causes the other."],
        answer: "No: the author sees a correlation, not a cause",
      },
      practiceSet: [
        { prompt: "A passage says a design 'may' help users. Does 'the design helps users' follow?", answer: "No, may is weaker than does" },
        { prompt: "Two things rising together: does that show one causes the other?", answer: "No, only that they are correlated" },
        { prompt: "If a passage says 'many' and a statement says 'all', does the statement follow?", answer: "No, it is stronger than the passage" },
      ],
      pyqExampleId: "fa319e0d-6052-4ea7-a480-8b11814cfe9d",
      traps: [
        {
          title: "Agree is not follow",
          body: "You may agree with a statement, but if the passage does not support it, it does not follow.",
        },
        {
          title: "A quoted idea can still be a premise",
          body: "When the passage builds its argument on a quoted line, a statement restating that line follows, even though the author did not write it first.",
        },
        {
          title: "Count, do not pick",
          body: "When asked how many statements are correct, judge every one. Stopping after the first true one gives a wrong count.",
        },
      ],
    },
  ],
};
