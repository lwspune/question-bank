import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_MR_MIRRORS_NOTE: SubtopicNote = {
  subtopicName: "Mirrors, Flips and Sequences of Moves",
  title: "Mirrors, Flips and Sequences of Moves",
  oneLineDefinition:
    "Reflections in a mirror, stamps that print backwards, the back of a sheet, and the result of several turns and flips done one after another.",
  whyItMatters:
    "This page has 15 questions, from 2015 to 2025, 11 of them MODERATE. A few rules about combining moves turn a long list of steps into one.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvmr-mirrors",
      name: "Mirrors, stamps and the back side",
      intuition:
        "A mirror swaps only what points towards it. A mirror on your right swaps left and right; a mirror below swaps top and bottom. Stamps, the back of a sheet seen through, and a sign read from the other side of glass are all mirror images.",
      definition:
        "- **Side mirror:** left and right swap; top and bottom stay.\n" +
        "- **Mirror below or above (water):** top and bottom swap; left and right stay.\n" +
        "- **Stamps and printing blocks:** a stamp carries the mirror image of what it prints.\n" +
        "- **Back of a sheet:** seen from behind, a drawing is mirrored left to right.\n" +
        "- **Through glass:** a sign on the outside of a glass door, read from inside, is mirrored; directions such as east and west swap.\n" +
        "- **Roller stamps:** the roller prints its surface mirrored, repeating once per turn.\n" +
        "- **Repeated mirroring:** mirroring across several lines in a row is done one line at a time.",
      table: {
        columns: ["Mirror", "Swaps", "Keeps"],
        rows: [
          { cells: ["Left or right of the figure", "Left and right", "Top and bottom"] },
          { cells: ["Above or below the figure", "Top and bottom", "Left and right"] },
          { cells: ["Stamp or back of sheet", "Left and right", "Top and bottom"] },
        ],
      },
      selfCheckExample: {
        prompt: "An arrow points to the upper right. You see it in a mirror placed to its right. Which way does the reflected arrow point?",
        steps: ["Left and right swap.", "Up stays up."],
        answer: "Upper left",
      },
      practiceSet: [
        { prompt: "A clock reads 3:00. What does its mirror image (side mirror) seem to read?", answer: "9:00" },
        { prompt: "What must be carved on a stamp to print the letter R correctly?", answer: "A backwards R" },
        { prompt: "An arrow on the outside of a glass door points east. Seen from inside, which way?", answer: "West" },
      ],
      pyqExampleId: "4917dcef-f5c9-4361-bd1e-90363a0d3e60",
      traps: [
        {
          title: "Where is the mirror?",
          body: "Find the mirror line first. A mirror below flips top to bottom, not left to right.",
        },
        {
          title: "Letters that look the same",
          body: "Symmetric letters like A or O hide the flip. Check the asymmetric ones.",
        },
        {
          title: "Reading from behind",
          body: "A sign read from the other side of glass is mirrored, so compass directions on it swap east and west.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvmr-move-sequences",
      name: "Sequences of turns and flips",
      intuition:
        "A list of moves can be shortened before you draw anything. Turns add up, two flips make a turn, and a flip with a turn makes a different flip. Shorten the list, then apply the single move that is left.",
      definition:
        "- **Turns add:** two 180 degree turns cancel; 90 clockwise then 180 is 270 clockwise, which is 90 anticlockwise.\n" +
        "- **Two flips about perpendicular lines:** together they equal a 180 degree turn.\n" +
        "- **Two flips about the same line:** they cancel.\n" +
        "- **A flip and a 180 degree turn:** together they equal a flip about the perpendicular line.\n" +
        "- **Odd or even flips:** an odd number of flips leaves a mirror image; an even number leaves a rotation.\n" +
        "- **Check details last:** once you know the single move, compare small details (dashes, notches) to pick between similar options.",
      table: {
        columns: ["Moves", "Same as"],
        rows: [
          { cells: ["Turn 180, turn 180", "No change"] },
          { cells: ["Flip left-right, flip top-bottom", "Turn 180"] },
          { cells: ["Flip, same flip again", "No change"] },
          { cells: ["Turn 90 clockwise three times", "Turn 90 anticlockwise"] },
        ],
      },
      selfCheckExample: {
        prompt: "A figure is turned 90 degrees clockwise, then 90 degrees clockwise again, then flipped left to right and flipped top to bottom. What single move is that?",
        steps: ["Two quarter turns make 180 degrees.", "Two perpendicular flips make another 180 degrees.", "180 + 180 = 360 degrees."],
        answer: "No change",
      },
      practiceSet: [
        { prompt: "Three flips about any lines. Mirror image or rotation?", answer: "Mirror image" },
        { prompt: "Turn 90 clockwise, then 270 clockwise. Single move?", answer: "No change" },
        { prompt: "Flip left to right twice. Result?", answer: "No change" },
      ],
      pyqExampleId: "c1aa5488-fe39-412e-b84a-7d25db2665c3",
      traps: [
        {
          title: "Applying moves by eye",
          body: "Drawing every step invites mistakes. Shorten the sequence with the rules, then draw once.",
        },
        {
          title: "Which axis is horizontal?",
          body: "\"Flip horizontally\" usually means about a vertical axis (left and right swap). Read the axis the question names.",
        },
        {
          title: "Similar options",
          body: "Two options may both show the right move. The small details (dashes, colours) decide between them.",
        },
      ],
    },
  ],
};
