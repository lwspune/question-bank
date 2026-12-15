import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_MR_ROTATIONS_NOTE: SubtopicNote = {
  subtopicName: "Rotating Flat Figures",
  title: "Rotating Flat Figures",
  oneLineDefinition:
    "Telling a turned figure from a flipped one, and what discs, frames and clock faces look like after they are turned or stacked.",
  whyItMatters:
    "This page has 17 questions, from 2015 to 2026, 7 of them HARD. The wrong options are usually mirror images, which no amount of turning can produce.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvmr-rotation-or-flip",
      name: "Turned or flipped?",
      intuition:
        "Turning a figure keeps the order of its features going round it; flipping reverses that order. Walk round the outline clockwise, list what you meet, and compare that list with each option's.",
      definition:
        "- **Clockwise order:** in a rotation, the features met going clockwise round the figure come in the same order. In a mirror image, the order is reversed.\n" +
        "- **Use an asymmetric detail:** a notch, a dot or a short spike near one corner tells turned from flipped at a glance.\n" +
        "- **Several right answers:** in multiple-answer questions, every turned copy is right; every flipped copy is wrong.\n" +
        "- **Counting flips:** to count how many shapes in a set were flipped, check the clockwise order of each one separately.\n" +
        "- **Pairs of shoes or hands:** a left and a right are mirror images, so no rotation turns one into the other.",
      table: {
        columns: ["Change", "Clockwise order of features", "Can rotation undo it?"],
        rows: [
          { cells: ["Rotation", "Same", "Yes"] },
          { cells: ["Mirror flip", "Reversed", "No"] },
          { cells: ["Two flips", "Same", "Yes, it equals a rotation"] },
        ],
      },
      selfCheckExample: {
        prompt: "Going clockwise round a shape you meet: circle, triangle, square. An option gives: circle, square, triangle. Rotation or flip?",
        steps: ["The order is reversed."],
        answer: "Flip, so not a rotation",
      },
      practiceSet: [
        { prompt: "Can any rotation turn the letter F into a backwards F?", answer: "No" },
        { prompt: "A figure is flipped twice. Is the result a rotation of the original?", answer: "Yes" },
        { prompt: "Is a right glove a rotation of a left glove?", answer: "No, it is a mirror image" },
      ],
      pyqExampleId: "ad515442-5f28-4846-ac54-e51621b2b9bf",
      traps: [
        {
          title: "The flipped option",
          body: "Most sets include the figure flipped and then turned. It looks right at first sight; check the clockwise order.",
        },
        {
          title: "Symmetric outlines",
          body: "If the outline is symmetric, only inner details show a flip. Look at the small marks.",
        },
        {
          title: "Turning the wrong way",
          body: "Rotation direction does not matter for 'is it a rotation?' questions, but it does when the angle is given. Read the direction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvmr-rotating-discs",
      name: "Rotating discs, frames, clocks and rings",
      intuition:
        "When two cut-out discs or frames are stacked, what you see depends on whether they block light. Opaque sheets show only where both are cut; transparent sheets show every mark of both.",
      definition:
        "- **Stacked opaque discs:** light passes only where both discs have a hole, so you see the overlap of the cut-outs.\n" +
        "- **Transparent discs:** every marking of both shows, so you see all lines together.\n" +
        "- **Turning one disc:** turn its cut-out or marks by the stated angle first, then combine.\n" +
        "- **Hinged frames:** a frame swung over on a hinge is flipped; one slid across is not.\n" +
        "- **Rotational symmetry:** a pattern with n identical parts round its centre looks the same after a turn of 360 ÷ n degrees.\n" +
        "- **Clocks:** each hour moves the hour hand 30 degrees; turning the whole clock also turns both hands.\n" +
        "- **Rings rolling to a line:** a ring rolling without slipping turns by its distance rolled ÷ its circumference.",
      table: {
        columns: ["Parts round the centre", "Smallest turn that matches"],
        rows: [
          { cells: ["3", "120 degrees"] },
          { cells: ["4", "90 degrees"] },
          { cells: ["5", "72 degrees"] },
          { cells: ["6", "60 degrees"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two opaque discs: one has a square hole at the top, the other a square hole at the right. The second disc is turned 90 degrees anticlockwise and laid on the first. What do you see?",
        steps: ["Turning anticlockwise by 90 degrees moves the right hole to the top.", "Both holes now line up."],
        answer: "One square of light at the top",
      },
      practiceSet: [
        { prompt: "A pattern has 8 identical parts round its centre. Smallest matching turn?", answer: "45 degrees" },
        { prompt: "Two transparent discs each have one line. How many lines show when stacked?", answer: "Both (2, unless they coincide)" },
        { prompt: "How far does the hour hand move in 3 hours?", answer: "90 degrees" },
      ],
      pyqExampleId: "0e84221e-b2f4-4914-aa3d-d29ad1140246",
      traps: [
        {
          title: "Opaque versus transparent",
          body: "Opaque discs show only where both are cut. Transparent discs show everything. Read which kind the question uses.",
        },
        {
          title: "Direction of turn",
          body: "Anticlockwise and clockwise give different results for a stated angle. Turn a reference mark the right way first.",
        },
        {
          title: "Symmetry and colour",
          body: "A pattern may look symmetric in outline but not in colour. All parts must match after the turn.",
        },
      ],
    },
  ],
};
