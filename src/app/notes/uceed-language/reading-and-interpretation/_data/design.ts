import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_LA_RI_DESIGN_NOTE: SubtopicNote = {
  subtopicName: "Text, Image and Design Problems",
  title: "Text, Image and Design Problems",
  oneLineDefinition:
    "Words as pictures (hidden words, mirror text, comic balloons), reading a data chart, putting sentences in order, and judging which measures solve a design problem.",
  whyItMatters:
    "This page has 7 questions, from 2015 to 2026, 3 of them EASY and 2 HARD. They mix reading with seeing and with design judgement, the part of the Language section closest to the rest of UCEED.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uclri-visual-text",
      name: "Words as pictures and data",
      intuition:
        "Some questions treat text as an image: letters hidden across words, lines printed as reflections, speech set in different balloon shapes, or numbers laid out in a chart. Each has a convention to know or a way to look.",
      definition:
        "- **Hidden words:** remove the spaces and read the letters as one run; a word can start at the end of one word and finish in the next ('top artist' hides *part*). Check every option against the run, not just the ones you spot first.\n" +
        "- **Mirror and upside-down text:** flip it in your head along the line it was reflected in (top to bottom for a water reflection, left to right for a mirror), then read normally.\n" +
        "- **Comic book conventions:** a **rectangular caption box** for the narrator; a **plain oval with a tail** for normal speech; a **spiky burst** for a shout; a **dashed outline** for a whisper; a **cloud with small bubbles** for a thought.\n" +
        "- **Reading a chart:** read the axis titles and units first; compare the right column (a count versus a percentage); a state can be highest on one measure and not on another.",
      table: {
        columns: ["Balloon shape", "Means"],
        rows: [
          { cells: ["Rectangular box", "Narration, caption"] },
          { cells: ["Oval with a tail", "Normal speech"] },
          { cells: ["Spiky burst", "Shouting"] },
          { cells: ["Dashed outline", "Whispering"] },
          { cells: ["Cloud with small bubbles", "Thinking"] },
        ],
      },
      selfCheckExample: {
        prompt: "Ignoring spaces, which animal is hidden in: 'The music at the bar was so loud.'?",
        steps: ["Join the letters: themusicatthebarwassoloud.", "Read across 'music at': m-u-s-i-c-a-t gives CAT."],
        answer: "Cat",
      },
      practiceSet: [
        { prompt: "In a comic, what does a cloud-shaped balloon show?", answer: "A thought" },
        { prompt: "What does a dashed balloon outline usually mean?", answer: "A whisper" },
        { prompt: "On a chart, what should you read before the bars?", answer: "The axis titles and units" },
      ],
      pyqExampleId: "5ae06505-92c9-4c3f-8f6f-a7e0e16b8aae",
      traps: [
        {
          title: "Count versus percentage",
          body: "The state with the most people in a group need not have the highest percentage of women in it. Read which column the statement is about.",
        },
        {
          title: "Words cross spaces",
          body: "A hidden word usually spans two words. Reading one word at a time misses it.",
        },
        {
          title: "Narration is a box",
          body: "The narrator's line goes in a rectangular caption, not a speech balloon, because nobody in the scene says it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uclri-design-problems",
      name: "Sentence order and design problems",
      intuition:
        "A jumbled paragraph and a design brief need the same habit: find what comes first and what each part depends on. For a design problem, judge each proposed measure on whether it acts on the cause of the problem.",
      definition:
        "- **Ordering sentences:** find the opener (it introduces the subject and needs nothing before it); follow time words (*when he was a student*, *years later*) and pointing words (*he*, *those notes*, *it*), which need something earlier to point to; the summing-up line comes last.\n" +
        "- **Design problems:** state the cause in one line. A measure works if it **removes the cause, reduces the demand, or adds capacity within the limits** the brief sets (no land, no money, no electricity). A measure that only makes the problem easier to live with, or works on paper but not in practice, ranks lower.\n" +
        "- **Designing with sound:** audio is **linear and transient**: it plays once, in order, and is gone, so keep menus **short** and options **relevant**, avoid **jargon**, and shorten prompts for **expert** users while giving novices full ones.",
      table: {
        columns: ["Clue", "Use"],
        rows: [
          { cells: ["Introduces the topic", "Opening sentence"] },
          { cells: ["Pronoun or 'those', 'it'", "Needs an earlier sentence"] },
          { cells: ["Time words", "Fix the order of events"] },
          { cells: ["Sums up", "Last sentence"] },
          { cells: ["Measure acts on the cause", "Ranks high in a design brief"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A college canteen has long queues at lunch because everyone breaks at 1 pm and orders are taken one by one at a single counter. Which two measures act on the cause: (i) a bigger menu board, (ii) staggered lunch breaks, (iii) a second order counter, (iv) music in the queue?",
        steps: ["The causes are everyone arriving at once and a single counter.", "Staggered breaks spread the arrivals; a second counter adds capacity.", "A menu board and music only make the wait nicer."],
        answer: "(ii) and (iii)",
      },
      practiceSet: [
        { prompt: "Why should an audio menu be short?", answer: "Audio plays once and is gone, so users cannot hold a long list in memory" },
        { prompt: "Can a sentence beginning 'He remembered those notes' open a paragraph?", answer: "No, 'he' and 'those notes' need something earlier" },
        { prompt: "Does jargon make voice instructions easier or harder?", answer: "Harder: it raises the mental effort" },
      ],
      pyqExampleId: "93ad422d-6ed6-40f6-8566-02e70c700496",
      traps: [
        {
          title: "Nice is not effective",
          body: "A measure that makes a problem pleasanter to bear does not solve it. Rank first what changes the cause.",
        },
        {
          title: "Judge each measure alone",
          body: "Options group several measures. Mark each measure good or weak first, then pick the option whose every measure is good.",
        },
        {
          title: "Jargon is not a shortcut",
          body: "Technical words in a voice prompt make users work harder, not faster. Keep instructions in plain words.",
        },
      ],
    },
  ],
};
