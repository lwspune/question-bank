import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_OD_VD_TURNS_NOTE: SubtopicNote = {
  subtopicName: "Mirrors, Shadows and Turns",
  title: "Mirrors, Shadows and Turns",
  oneLineDefinition:
    "Picking the true mirror image, print or silhouette, and working out what a figure becomes when it is turned, overlapped, dragged or lit.",
  whyItMatters:
    "This page has 18 questions, from 2016 to 2025, 10 of them HARD, the hardest page in the chapter. Each needs a mental transformation done step by step, not guessed.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucovd-mirror-silhouette",
      name: "Mirror images, prints and silhouettes",
      intuition:
        "A mirror swaps left and right but keeps top and bottom. A print or a pair partner is a mirror image too. A silhouette throws away colour and inner lines but keeps every bump and gap of the outline.",
      definition:
        "- **Mirror image (vertical mirror):** each point keeps its height and moves to the same distance on the other side. Letters and numbers appear reversed.\n" +
        "- **Pairs:** a left shoe and a right shoe, a left and right sole, are mirror images of each other. Two soles that are identical, not mirrored, belong to the same foot.\n" +
        "- **Prints and stamps:** a stamp or a sole prints its mirror image, and only its raised parts print.\n" +
        "- **Silhouette:** the filled outer outline. It keeps every gap that shows the background (between legs, under an arm) and loses everything inside.\n" +
        "- **Back of a page:** a hole through a sheet appears on the back at the mirrored position: same row, column counted from the other side.\n" +
        "- **Knots:** follow the rope and note over or under at each crossing; it holds only where a loop traps the rope passing through it.",
      table: {
        columns: ["Transformation", "What changes", "What stays"],
        rows: [
          { cells: ["Vertical mirror", "Left and right swap", "Heights"] },
          { cells: ["Print of a stamp or sole", "Mirrored; only raised parts show", "Shape of raised parts"] },
          { cells: ["Silhouette", "Colour and inner lines vanish", "Outline and background gaps"] },
          { cells: ["Hole on the back of a page", "Column counted from the other side", "Row"] },
        ],
      },
      selfCheckExample: {
        prompt: "A wall calendar page has a hole in the 2nd row, 6th column (of 7). Where does the hole appear on the back of that sheet, in the same grid?",
        steps: ["The row stays the same: 2nd.", "The column mirrors: 6th from the left becomes 6th from the right, which is 2nd from the left."],
        answer: "2nd row, 2nd column",
      },
      practiceSet: [
        { prompt: "Two soles have the same design and are not mirrored. Can they be a pair?", answer: "No, they belong to the same foot" },
        { prompt: "What does a footprint show of a sole's design?", answer: "The raised parts, mirrored" },
        { prompt: "A silhouette fills in the gap between two legs. Is it correct?", answer: "No, background gaps must stay open" },
      ],
      pyqExampleId: "5bceb7d2-d1ed-4be9-9393-1d9914c1a270",
      traps: [
        {
          title: "Mirror is not rotation",
          body: "Turning a figure half a turn moves the top to the bottom. A mirror keeps the top on top. Check an asymmetric detail to tell them apart.",
        },
        {
          title: "Reversed numbers",
          body: "A number or letter on a stamp or sole is reversed in its print. An option with it reading the right way is wrong.",
        },
        {
          title: "Small outline bumps",
          body: "Silhouette options differ by a missing claw, a filled gap, a spine of a different shape. Trace the whole outline.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucovd-overlap-light",
      name: "Turning, overlapping, dragging and lighting",
      intuition:
        "Some questions change the figure: sheets are turned and stacked, discs rotate, paint is dragged, light casts shadows, edges run to a vanishing point. Do the change one part at a time and track a single feature through it.",
      definition:
        "- **Turning:** a turn moves everything together. Track two features and check the rest keep their place relative to them.\n" +
        "- **Stacked transparent sheets:** take each drawing alone; turn it in quarter turns; each must appear in the pile exactly, every loop and notch.\n" +
        "- **Dragging:** a squeegee pulled down turns each vertical line that touches paint into a stripe, as wide as the paint at that line.\n" +
        "- **Shadows:** with one light source all shadows fall at the same angle; shadow length grows with height.\n" +
        "- **One point perspective:** every edge running away from the viewer points to the same vanishing point.\n" +
        "- **Rotational arrangements:** copies turned about a centre sit on one circle; a copy off the circle breaks the pattern.\n" +
        "- **A single wire:** has exactly two free ends; three branches meeting at a point need more than one piece.",
      table: {
        columns: ["Change", "Rule"],
        rows: [
          { cells: ["Turning", "Everything moves together"] },
          { cells: ["Stacking sheets", "Each drawing appears whole"] },
          { cells: ["Dragging paint down", "Paint spreads into vertical stripes"] },
          { cells: ["Shadows", "Same angle, length grows with height"] },
          { cells: ["One point perspective", "Receding edges meet at one point"] },
          { cells: ["Single wire", "Two free ends only"] },
        ],
      },
      selfCheckExample: {
        prompt: "A figure made of wire has three free ends. Can it be made from one wire?",
        steps: ["One wire, however bent, has exactly two ends.", "Three free ends need at least two pieces."],
        answer: "No, at least two pieces",
      },
      practiceSet: [
        { prompt: "Two poles in sunlight cast shadows of 2 m and 4 m. Which is taller?", answer: "The one with the 4 m shadow" },
        { prompt: "In one point perspective, where do receding edges point?", answer: "To a single vanishing point" },
        { prompt: "A copy in a rotational pattern sits off the circle. What does that show?", answer: "It is not arranged around the same centre" },
      ],
      pyqExampleId: "77f07ea3-9ac4-4202-a28e-d56405a439f6",
      traps: [
        {
          title: "Turned or flipped",
          body: "A transparent sheet may be turned; a figure that only fits when flipped is a different figure unless flipping is allowed.",
        },
        {
          title: "Parallel is not perspective",
          body: "A block drawn with parallel receding edges does not share the vanishing point, however close it looks.",
        },
        {
          title: "Two ends, not three",
          body: "A wire shape that looks continuous may hide a twist where three branches meet. Count the free ends and the branch points before deciding.",
        },
      ],
    },
  ],
};
