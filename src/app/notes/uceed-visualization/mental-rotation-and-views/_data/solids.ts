import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_MR_SOLIDS_NOTE: SubtopicNote = {
  subtopicName: "Rotating Solids, Cubes and Dice",
  title: "Rotating Solids, Cubes and Dice",
  oneLineDefinition:
    "Recognising the same solid from another side or after turns about axes, and working out cube faces and dice from views and nets.",
  whyItMatters:
    "This page has 20 questions, from 2015 to 2024, 17 of them HARD. They are the hardest in the chapter; checking one detail at a time beats picturing the whole object.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvmr-same-object",
      name: "The same solid from another side",
      intuition:
        "To find the same object turned, fix a few details from the given views (where each part joins, which way it points, which ends are open), then test each option against one detail at a time, rejecting it at the first mismatch.",
      definition:
        "- **Pick anchor details:** a part that sticks out, a hole, a coloured face. Note where each sits relative to the others.\n" +
        "- **Eliminate:** one wrong detail rules an option out; do not try to rotate the whole option in your head.\n" +
        "- **Mirror trap:** a mirror-image object matches every detail but in reverse order; check handedness.\n" +
        "- **Turns about axes:** for a turn about x, y or z, the parts on that axis stay put and the rest swing round it. Apply turns one at a time, in the order given.\n" +
        "- **Images on a sphere:** track two marks that are close together; their order and direction fix the image.\n" +
        "- **Linked rings:** a ring passing through another counts as one link; follow each ring over and under.\n" +
        "- **Rolling solids:** a solid flipping over its edges lands on a new face each flip; count flips to reach the goal.",
      table: {
        columns: ["Turn about", "Stays fixed", "Moves"],
        rows: [
          { cells: ["x-axis", "x coordinates", "y and z turn round it"] },
          { cells: ["y-axis", "y coordinates", "x and z turn round it"] },
          { cells: ["z-axis", "z coordinates", "x and y turn round it"] },
        ],
      },
      selfCheckExample: {
        prompt: "An L-shaped block lies flat with its long arm pointing east and short arm pointing north. It is turned 90 degrees clockwise about the vertical axis, as seen from above. Where do the arms point?",
        steps: ["Clockwise from above, east turns to south.", "North turns to east."],
        answer: "Long arm south, short arm east",
      },
      practiceSet: [
        { prompt: "Two turns about different axes are done in the other order. Same result?", answer: "Not in general; order matters" },
        { prompt: "An option matches every detail but in reverse order. What is it?", answer: "The mirror-image object" },
        { prompt: "A turn of 180 degrees about the vertical axis. What happens to front and back?", answer: "They swap" },
      ],
      pyqExampleId: "e4760420-06f2-4d1e-94c1-9a79bad67f77",
      traps: [
        {
          title: "Rotating everything at once",
          body: "Picturing the whole object turning is slow and error-prone. Test one detail at a time.",
        },
        {
          title: "Order of turns",
          body: "Turns about different axes do not commute. Apply them in the order given.",
        },
        {
          title: "Hidden faces",
          body: "A detail hidden in both given views is unknown. Do not reject an option for a detail you cannot check.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvmr-cubes-dice",
      name: "Cube faces and dice",
      intuition:
        "A die or a marked cube is fixed by its opposite pairs. Read the pairs from a net or from two views first; then every stacking or view question is just bookkeeping.",
      definition:
        "- **Opposite faces from a net:** in a straight row, faces one apart are opposite.\n" +
        "- **Opposite faces from views:** two faces seen together are neighbours; a face never seen with another is its opposite.\n" +
        "- **Standard die:** opposite faces add to 7, but a puzzle die may not; always read its net.\n" +
        "- **Stacked dice:** the hidden faces of a die in a stack are the pair not seen on its visible sides; touching faces are hidden.\n" +
        "- **Maximum or minimum sums:** choose each die's turn to put the largest (or smallest) numbers on faces that show.\n" +
        "- **Probability with dice:** list the outcomes giving the sum; divide by the total number of outcomes.",
      table: {
        columns: ["Standard die face", "Opposite face"],
        rows: [
          { cells: ["1", "6"] },
          { cells: ["2", "5"] },
          { cells: ["3", "4"] },
        ],
      },
      selfCheckExample: {
        prompt: "A net is a row of four squares A, B, C, D with E above B and F below B. Which face is opposite A?",
        steps: ["In the row A, B, C, D, faces one apart are opposite.", "A and C are one apart."],
        answer: "C",
      },
      practiceSet: [
        { prompt: "On a standard die, which face is opposite 2?", answer: "5" },
        { prompt: "Two views of a cube show faces 1, 2, 3 and 1, 4, 5. Which face is opposite 1?", answer: "6, the face never seen with it" },
        { prompt: "Two standard dice are thrown. Probability of a sum of 2?", answer: "1/36" },
      ],
      pyqExampleId: "2af8995a-9685-403c-8086-9a54a218b54c",
      traps: [
        {
          title: "Assuming a standard die",
          body: "Puzzle dice often break the add-to-7 rule. Read the opposite pairs from the net given.",
        },
        {
          title: "Touching faces",
          body: "In a stack, the faces where dice touch are hidden. Count only faces that show, or only those the question names.",
        },
        {
          title: "Turning the net in your head",
          body: "Do not fold the whole net. Find opposite pairs first; that settles most questions.",
        },
      ],
    },
  ],
};
