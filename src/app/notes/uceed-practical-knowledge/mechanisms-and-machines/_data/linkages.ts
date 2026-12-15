import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_PK_MM_LINKAGES_NOTE: SubtopicNote = {
  subtopicName: "Linkages and Frames",
  title: "Linkages and Frames",
  oneLineDefinition:
    "Which frames of bars and hinges are rigid and which can move, how folding chairs, umbrellas and toys work, and what path a point on a linkage traces.",
  whyItMatters:
    "This page has 12 questions, from 2015 to 2026, 6 of them HARD. The triangle rule settles rigidity in seconds; moving linkages need you to follow each bar step by step.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uckmm-rigid-frames",
      name: "Rigid frames and the triangle rule",
      intuition:
        "Three bars pinned into a triangle cannot change shape: three fixed sides fix the angles. Any closed loop of four or more pinned bars can be pushed out of shape unless something braces it into triangles.",
      definition:
        "- **Triangle:** rigid. **Square, pentagon, hexagon of pinned bars:** not rigid; a diagonal brace turns them into triangles.\n" +
        "- **Crossing bars:** two bars that cross without a pin at the crossing are not joined there. Look for the dot.\n" +
        "- **Scissor (lazy-tongs) linkage:** a chain of rhombuses opens and closes together; adding a fixed bar across any cell locks the whole chain.\n" +
        "- **Folding chairs and stands:** must lock when used (a triangle forms or a stop is reached) and fold flat when stored (the triangle is broken at one joint).\n" +
        "- **Rhombus chains:** each cell's diagonal depends on its angle, so the total length changes as the chain opens.",
      table: {
        columns: ["Frame", "Rigid?"],
        rows: [
          { cells: ["Triangle", "Yes"] },
          { cells: ["Four-bar loop", "No"] },
          { cells: ["Four-bar loop with one pinned diagonal", "Yes"] },
          { cells: ["Scissor chain with one fixed cross bar", "Locked"] },
        ],
      },
      selfCheckExample: {
        prompt: "A rectangular gate frame of four pinned bars sags. What single bar fixes it, and why?",
        steps: ["A four-bar loop can change shape.", "A diagonal splits it into two triangles, each rigid."],
        answer: "A diagonal brace, which makes two triangles",
      },
      practiceSet: [
        { prompt: "Is a pinned pentagon of bars rigid?", answer: "No" },
        { prompt: "Two bars cross with no pin at the crossing. Are they joined?", answer: "No" },
        { prompt: "What lets a folding chair fold flat?", answer: "A joint that breaks its locking triangle" },
      ],
      pyqExampleId: "173aeb71-8706-4eb8-91ac-bbf72fb401da",
      traps: [
        {
          title: "Look for the pin",
          body: "Bars that merely cross in a drawing are not connected. Only a drawn pin or dot joins them.",
        },
        {
          title: "Locked and foldable",
          body: "A folding design must do both: stay rigid when used and fold when stored. One without the other fails.",
        },
        {
          title: "Part rigid is not all rigid",
          body: "A frame with one triangle and one open loop can still move where the loop is.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uckmm-moving-linkages",
      name: "Moving linkages and traced paths",
      intuition:
        "A linkage turns one motion into another: a turning disc into a rocking arm, a squeeze into an opening jaw. Fix the ground hinges, move the driver a little, and see where every other joint must go.",
      definition:
        "- **Four-bar linkage:** a crank that turns fully, a rocker that only swings, and a coupler joining them. A point on the coupler traces a closed loop, often egg- or teardrop-shaped.\n" +
        "- **Crank to rod:** a turning gear or disc drives a rod back and forth only if the rod is pinned off-centre on it.\n" +
        "- **Parallel links:** two equal parallel links keep the bar between them parallel to its start, as in folding umbrella ribs and parallel cut-outs in toys.\n" +
        "- **Plot, do not guess:** mark the moving point for four or more positions of the driver, then join them.\n" +
        "- **Knots in strings:** follow each string over and under; a knot forms only where one string traps the other when pulled.",
      table: {
        columns: ["Link", "Motion"],
        rows: [
          { cells: ["Crank", "Turns all the way round"] },
          { cells: ["Rocker", "Swings back and forth"] },
          { cells: ["Coupler", "Moves in a complex path"] },
          { cells: ["Parallel links", "Keep a bar parallel as it moves"] },
        ],
      },
      selfCheckExample: {
        prompt: "A disc turns; a rod is pinned to the disc exactly at its centre. Does the rod move back and forth?",
        steps: ["The centre of a turning disc does not move.", "A rod pinned there only turns, it does not travel."],
        answer: "No, it must be pinned off-centre",
      },
      practiceSet: [
        { prompt: "Which link of a four-bar linkage turns all the way round?", answer: "The crank" },
        { prompt: "How do umbrella ribs stay in shape while folding?", answer: "Pairs of parallel links" },
        { prompt: "How do you find the path of a point on a linkage?", answer: "Plot it at several positions of the driver" },
      ],
      pyqExampleId: "a647c124-b6d7-4201-8c54-e83c4cfdb32f",
      traps: [
        {
          title: "The rocker cannot turn",
          body: "A short bar hinged to the ground in a four-bar linkage only swings; it never goes all the way round.",
        },
        {
          title: "Paths are rarely circles",
          body: "Only points on the crank trace circles. Points on the coupler trace stretched, uneven loops.",
        },
        {
          title: "Over and under",
          body: "Two strings that only lie across each other slip free. A knot needs a loop that traps the other string.",
        },
      ],
    },
  ],
};
