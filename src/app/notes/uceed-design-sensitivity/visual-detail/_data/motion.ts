import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_OD_VD_MOTION_NOTE: SubtopicNote = {
  subtopicName: "Motion and Natural Form",
  title: "Motion and Natural Form",
  oneLineDefinition:
    "Putting animation frames in order, judging a natural pose or mouth shape, and knowing the true shape of a body part.",
  whyItMatters:
    "This page has 7 questions, from 2017 to 2026, all of them MODERATE. They reward knowing how bodies actually move, which you can build by watching people, animals and yourself.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucovd-frames",
      name: "Ordering animation frames",
      intuition:
        "An animation is a motion cut into small steps. Each frame sits between its neighbours, so the right order is the one where every step is a small, smooth change in the same direction.",
      definition:
        "- **Find the extremes:** the frame where the motion is at its peak (arm highest, body most bunched) and the one at the opposite extreme.\n" +
        "- **Fill in between:** the in-between frames change a little at a time from one extreme to the other.\n" +
        "- **Follow one part:** pick one part (a bat, a wing tip, a hump in a worm's body) and track it through the frames.\n" +
        "- **Cause before effect:** a breath is drawn before it is blown; the arm swings back before it strikes.\n" +
        "- **Cycles:** walking, flying and crawling repeat; the last frame leads back into the first.",
      table: {
        columns: ["Motion", "What to track"],
        rows: [
          { cells: ["A stroke of a bat", "Backlift, downswing, follow-through"] },
          { cells: ["Crawling", "Where the hump of the body is"] },
          { cells: ["A gesture", "Cause first, then effect"] },
          { cells: ["Any cycle", "Last frame leads into the first"] },
        ],
      },
      selfCheckExample: {
        prompt: "Frames of a ball bouncing: P ball on the ground squashed, Q ball high in the air, R ball halfway down, S ball halfway up. Starting from Q, what is the order?",
        steps: ["From the top the ball falls: Q, then R.", "It hits the ground and squashes: P.", "It rises again: S."],
        answer: "Q, R, P, S",
      },
      practiceSet: [
        { prompt: "What comes between a batsman's stance and the downswing?", answer: "The backlift, with the bat raised" },
        { prompt: "How do you order frames of a worm crawling?", answer: "Track the hump as it moves along the body" },
        { prompt: "Why find the extreme frames first?", answer: "They anchor the order; the rest fill in between" },
      ],
      pyqExampleId: "213dc416-c629-4ee0-a886-40b9f02ab256",
      traps: [
        {
          title: "Big jumps",
          body: "If two neighbouring frames differ a lot while others differ a little, a frame is probably out of place.",
        },
        {
          title: "Wrong direction",
          body: "The same frames read backwards are also smooth. Use cause and effect, or gravity, to decide the direction.",
        },
        {
          title: "Several parts move",
          body: "Hair, lips and eyes may change at different moments. Track the one part that changes steadily.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucovd-body-form",
      name: "Natural poses, mouth shapes and body structure",
      intuition:
        "Questions on poses and anatomy check what you have observed. A natural pose balances the body; a mouth shape follows the sound being made; bones follow their own curve, not the outline of the skin.",
      definition:
        "- **Running pose:** body leans forward over the front leg, arms bent and swinging opposite to the legs.\n" +
        "- **Mouth shapes:** closed lips for M, B and P; rounded lips for O and W; teeth showing for E, S and D; a wide open mouth for A.\n" +
        "- **Lip sync:** read the shapes in order and match them to the sounds of each sentence, especially where the closed shapes fall.\n" +
        "- **Bones under skin:** the skeleton does not trace the outline of the body; it has its own curves and joins at specific points.",
      table: {
        columns: ["Sound", "Mouth shape"],
        rows: [
          { cells: ["M, B, P", "Lips closed"] },
          { cells: ["O, W, U", "Lips rounded"] },
          { cells: ["E, S, D, T", "Teeth showing"] },
          { cells: ["A as in father", "Wide open"] },
        ],
      },
      selfCheckExample: {
        prompt: "A character's mouth goes: closed, wide open, closed. Which word fits: Mama, Hello or Sofa?",
        steps: ["Closed lips mean M, B or P.", "Mama: M (closed), a (open), M (closed)."],
        answer: "Mama",
      },
      practiceSet: [
        { prompt: "Which sounds close the lips?", answer: "M, B and P" },
        { prompt: "In a natural run, how do the arms swing?", answer: "Bent, opposite to the legs" },
        { prompt: "Does a bone follow the skin's outline?", answer: "No, it has its own shape" },
      ],
      pyqExampleId: "c521f6ce-3bc3-4cfd-a436-d05f0f85ebd8",
      traps: [
        {
          title: "Stiff upright running",
          body: "A runner drawn upright with straight arms looks posed, not moving. Look for the forward lean.",
        },
        {
          title: "Where the closed shape falls",
          body: "Two sentences may both contain an M or a P; the position of the closed mouth in the sequence decides which fits.",
        },
        {
          title: "One word, many shapes",
          body: "A single word moves through several mouth shapes. Match the whole sequence, not one shape.",
        },
      ],
    },
  ],
};
