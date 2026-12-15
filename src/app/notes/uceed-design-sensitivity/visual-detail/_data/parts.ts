import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_OD_VD_PARTS_NOTE: SubtopicNote = {
  subtopicName: "Parts and Wholes",
  title: "Parts and Wholes",
  oneLineDefinition:
    "Finding which fragments, crops or building blocks belong to a figure, ordering cut pieces of a strip, and matching things that belong together in nature.",
  whyItMatters:
    "This page has 16 questions, from 2015 to 2026, 6 of them HARD. Many allow more than one correct option, so every option has to be checked on its own.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucovd-fragments",
      name: "Fragments, crops and building blocks",
      intuition:
        "An option is a piece of the figure only if it fits somewhere exactly, at the same size, with every line and colour in place. The wrong options are nearly right: one line too long, one piece missing, one curve in the wrong place.",
      definition:
        "- **Find an anchor:** pick the most distinctive mark in the option (a cross, a coloured corner, a sharp bend) and find where it sits in the figure.\n" +
        "- **Check everything around it:** with the anchor placed, every other line, gap and colour of the option must match that spot. One mismatch rejects it.\n" +
        "- **Scale and turning:** read whether options may be rotated or scaled. If not, the piece must match as drawn.\n" +
        "- **Building block:** the repeating unit of a pattern, when repeated (and turned if allowed), must give the whole pattern, in the right colour order.\n" +
        "- **NOT questions:** when asked which option is NOT part, every other option fits; look for the one with an extra or missing line.",
      table: {
        columns: ["Step", "What to look for"],
        rows: [
          { cells: ["Anchor", "The most distinctive mark in the option"] },
          { cells: ["Neighbourhood", "Every line, gap and colour around the anchor"] },
          { cells: ["Rules", "May the piece be turned or scaled?"] },
          { cells: ["Common fault", "A line that runs on too far or stops short"] },
        ],
      },
      selfCheckExample: {
        prompt: "A crop shows a red triangle beside a blue dot. In the figure there is a red triangle with a blue dot to its left and another with a blue dot to its right. The crop has the dot to the right, with a thin black line below. Only the second triangle has a line below. Is the crop part of the figure?",
        steps: ["Anchor: the red triangle with the dot to its right.", "That spot also has the line below, so every detail fits."],
        answer: "Yes, at the second triangle",
      },
      practiceSet: [
        { prompt: "An option matches except one line runs a little too far. Is it a fragment?", answer: "No, every line must match" },
        { prompt: "What should the first mark you look for be?", answer: "The most distinctive one in the option" },
        { prompt: "What must a building block produce when repeated?", answer: "The whole pattern, in the right order" },
      ],
      pyqExampleId: "ef2d0e17-906d-4ec8-9745-433ad4f3f2b8",
      traps: [
        {
          title: "Nearly right is wrong",
          body: "The wrong options are built from real parts with one small change. Check every line, not just the general look.",
        },
        {
          title: "Several may be right",
          body: "In a multiple-select question, finding one correct option is not the end. Test every option.",
        },
        {
          title: "Turning not allowed",
          body: "If the question does not allow rotation, a piece that fits only when turned is not a match.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucovd-strips-pairs",
      name: "Strips, cut pieces and natural pairs",
      intuition:
        "A cut picture goes back together where the edges continue each other. A natural pair (fruit and leaf, flower and leaf) goes together by what you know of the plant or animal.",
      definition:
        "- **Ordering cut pieces:** read the right edge of each piece and find the piece whose left edge continues it: a cloud, a line or a colour band carries across the cut.\n" +
        "- **Continuous strips:** find the strip's repeat; slide each option along it without turning it; it must match some section exactly.\n" +
        "- **Plant pairs:** match by leaf shape and texture: long and narrow, broad and leathery, compound with leaflets, lance shaped with parallel veins.\n" +
        "- **Halves of a whole:** a broken object's features sit where nature puts them; only one half of a fruit carries a feature found at one end.\n" +
        "- **Same species:** separate look-alikes by fixed features (face colour, tail length) rather than pose.",
      table: {
        columns: ["Task", "Clue"],
        rows: [
          { cells: ["Order cut pieces", "Edges that continue each other"] },
          { cells: ["Part of a strip", "Slide along without turning"] },
          { cells: ["Leaf for a fruit or flower", "Shape, texture and veins of the plant's leaf"] },
          { cells: ["Same species", "Fixed features, not pose"] },
        ],
      },
      selfCheckExample: {
        prompt: "Pieces P, Q and R of a strip: P's right edge ends mid-way through a sun; Q's left edge has half a tree; R's left edge has the other half of the sun and its right edge half a tree. What is the order?",
        steps: ["The sun continues from P into R, so R follows P.", "The tree continues from R into Q, so Q follows R."],
        answer: "P, R, Q",
      },
      practiceSet: [
        { prompt: "Which kind of leaf goes with a mango?", answer: "Long, narrow and pointed" },
        { prompt: "May an option be turned to fit a continuous strip?", answer: "No, slide it along as drawn" },
        { prompt: "How do you tell two monkey species apart in many poses?", answer: "By fixed features like face colour and tail length" },
      ],
      pyqExampleId: "f0a55c81-a526-4713-a1b2-6f3cc25a6547",
      traps: [
        {
          title: "Two matching edges",
          body: "Sometimes two pieces could follow one piece. Check both edges of each piece so the whole chain is consistent.",
        },
        {
          title: "Pose is not species",
          body: "Animals of the same kind appear sitting, standing and climbing. Use features that do not change with pose.",
        },
        {
          title: "Scale differs",
          body: "Natural pairs are often drawn not to scale. Match by shape and texture, not size.",
        },
      ],
    },
  ],
};
