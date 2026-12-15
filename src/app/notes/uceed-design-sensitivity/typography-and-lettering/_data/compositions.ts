import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_OD_TY_COMPOSITIONS_NOTE: SubtopicNote = {
  subtopicName: "Letters in Compositions and Tools",
  title: "Letters in Compositions and Tools",
  oneLineDefinition:
    "Reading letters that overlap, are broken into parts or are drawn into a picture, and knowing what lettering tools such as nibs can and cannot make.",
  whyItMatters:
    "This page has 8 questions, all from 2022 to 2026, 6 of them MODERATE and 2 HARD. It is the newest kind of typography question, so expect one or two in the coming paper.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucoty-composing-letters",
      name: "Reading letters in a composition",
      intuition:
        "A composition hides letters by overlapping them, cutting them up or turning them into parts of a picture. Work part by part, name each letter you can be sure of, and keep a written tally so nothing is counted twice.",
      definition:
        "- **Overlapping letters:** if the question says nothing is rotated or flipped, read each shape upright as drawn; trace one outline at a time, and use distinctive parts (a g's hooked tail, a t's cross) to find letters.\n" +
        "- **Partial letters:** decide what word the fragments make, then for each letter name the missing piece (a top arc, a short diagonal) and match it to the loose parts.\n" +
        "- **Pixel letters:** when a word drawn in squares is split into two patterns, overlay them: every square of the word must be filled exactly once, with no gaps and no overlaps.\n" +
        "- **Mixed case and stretched letters:** read letter by letter; every letter must be present, in order, and readable as itself.\n" +
        "- **Picture made of letters:** go region by region (head, body, legs), count letters in each, and add. Letters may be rotated or lower case.",
      table: {
        columns: ["Composition", "Method"],
        rows: [
          { cells: ["Overlapping letters", "Trace one outline at a time"] },
          { cells: ["Partial letters", "Name each missing piece, match it"] },
          { cells: ["Two pixel patterns", "Overlay: fill each square exactly once"] },
          { cells: ["Picture of letters", "Count region by region, then add"] },
        ],
      },
      selfCheckExample: {
        prompt: "A 3 by 3 square of pixels is the letter O (all but the centre filled). Pattern X fills the top row and the left column; pattern Y fills the right column and the bottom row. Do X and Y together make the O exactly?",
        steps: [
          "X covers the top-left, top-middle, top-right, middle-left and bottom-left squares.",
          "Y covers the top-right, middle-right, bottom-right, bottom-middle and bottom-left squares.",
          "Top-right and bottom-left are filled twice, so they do not fit exactly.",
        ],
        answer: "No: two squares overlap",
      },
      practiceSet: [
        { prompt: "Two pixel patterns make a word. What must be true of every square?", answer: "It is filled exactly once" },
        { prompt: "If letters are said not to be rotated, how should you read them?", answer: "Upright, as drawn" },
        { prompt: "How do you avoid double counting in a picture made of letters?", answer: "Count region by region and keep a tally" },
      ],
      pyqExampleId: "09826679-cec8-4b11-80c3-0511855911d9",
      traps: [
        {
          title: "Overlap is not fit",
          body: "Two patterns that cover the word but share a square do not make it exactly. Check for double-filled squares as well as gaps.",
        },
        {
          title: "Every letter, in order",
          body: "A stylised word that drops or merges a letter does not read as the word, however close it looks.",
        },
        {
          title: "Rotated letters still count",
          body: "In a picture made of letters, a sideways d or an upside-down k is still a letter. Include it in the count.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucoty-lettering-tools",
      name: "Lettering tools and what they make",
      intuition:
        "Every lettering tool leaves its own mark. A broad nib makes thick and thin strokes by direction; a flexible pointed nib by pressure; a round nib makes even lines. Match the strokes in a sample to the tool.",
      definition:
        "- **Broad (chisel) nib:** a flat edge held at a fixed angle; strokes are thick in one direction and thin in another, with flat or angled ends. Used for italic, blackletter and Devanagari calligraphy.\n" +
        "- **Pointed flexible nib:** thin hairlines, and thick swelling strokes when pressed on the downstroke; used for copperplate.\n" +
        "- **Round (monoline) nib** or technical pen: the same thickness everywhere, round ends.\n" +
        "- **Brush:** strokes taper at both ends and vary with pressure; textured edges when dry.\n" +
        "- **Stencil:** letters cut out of a sheet and painted through; a design must still make sense as one connected sheet after cutting.",
      table: {
        columns: ["Tool", "Mark it leaves"],
        rows: [
          { cells: ["Broad (chisel) nib", "Thick and thin by direction, flat ends"] },
          { cells: ["Pointed flexible nib", "Hairlines, thick when pressed"] },
          { cells: ["Round nib", "Even line, round ends"] },
          { cells: ["Brush", "Tapering strokes, varying width"] },
        ],
      },
      selfCheckExample: {
        prompt: "A sample has lines of exactly the same thickness everywhere, with rounded ends. Which nib made it?",
        steps: ["No thick and thin variation rules out broad and pointed flexible nibs.", "Even width with round ends is a round (monoline) nib."],
        answer: "A round (monoline) nib",
      },
      practiceSet: [
        { prompt: "Which nib makes thick and thin strokes by changing direction?", answer: "A broad (chisel) nib" },
        { prompt: "Which nib makes thick strokes by pressing harder?", answer: "A pointed flexible nib" },
        { prompt: "What kind of nib makes even, monoline strokes?", answer: "A round nib" },
      ],
      pyqExampleId: "43f4e237-6376-4850-9598-692c1bf17a5a",
      traps: [
        {
          title: "Direction versus pressure",
          body: "A broad nib varies thickness with the direction of the stroke; a pointed nib with pressure. Tapering, pressure-swelled strokes are not chisel work.",
        },
        {
          title: "Ends tell the tool",
          body: "Flat or angled stroke ends point to a broad nib; round ends to a round nib or a pen.",
        },
      ],
    },
  ],
};
