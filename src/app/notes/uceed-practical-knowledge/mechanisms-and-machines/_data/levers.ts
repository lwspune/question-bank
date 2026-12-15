import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_PK_MM_LEVERS_NOTE: SubtopicNote = {
  subtopicName: "Levers and Forces",
  title: "Levers and Forces",
  oneLineDefinition:
    "Where the fulcrum, effort and load sit on a lever, how much force a tool needs, and which parts of a structure are pushed or pulled.",
  whyItMatters:
    "This page has 11 questions, from 2015 to 2026, 10 of them MODERATE. Tools from scissors to hand pumps reduce to the same lever rule, so learn it once and apply it everywhere.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uckmm-lever-classes",
      name: "Lever classes and mechanical advantage",
      intuition:
        "A lever turns about a fixed point. The farther your hand is from that point compared with the load, the less force you need: you trade a longer movement for a smaller push.",
      definition:
        "- **Moments balance:** effort times its distance from the fulcrum equals load times its distance.\n" +
        "- **Class 1:** fulcrum between effort and load (scissors, see-saw, pliers).\n" +
        "- **Class 2:** load between fulcrum and effort (wheelbarrow, nutcracker, bottle opener). Always saves force.\n" +
        "- **Class 3:** effort between fulcrum and load (tongs, broom, fishing rod). Costs force, gains speed and reach.\n" +
        "- **Less force:** put the load closer to the fulcrum, or the effort farther from it. Cutting near the pivot of scissors needs least force.\n" +
        "- **Hanging balances:** each stick balances when weight times distance is equal on both sides of its string.",
      table: {
        columns: ["Class", "Middle element", "Examples"],
        rows: [
          { cells: ["1", "Fulcrum", "Scissors, see-saw, crowbar"] },
          { cells: ["2", "Load", "Wheelbarrow, nutcracker, bottle opener"] },
          { cells: ["3", "Effort", "Tongs, broom, human forearm"] },
        ],
      },
      selfCheckExample: {
        prompt: "A mobile stick hangs from a string. A 30 g bird hangs 4 cm to the left. How far to the right must a 40 g bird hang to balance?",
        steps: ["Moments: 30 times 4 = 120.", "40 times d = 120, so d = 3."],
        answer: "3 cm",
      },
      practiceSet: [
        { prompt: "Which class of lever is a wheelbarrow?", answer: "Class 2, load in the middle" },
        { prompt: "Where on a scissor blade is cutting easiest?", answer: "Closest to the pivot" },
        { prompt: "Which lever class always needs more effort than the load?", answer: "Class 3" },
      ],
      pyqExampleId: "b3b1b18a-1042-488d-87f7-5350d34c2965",
      traps: [
        {
          title: "Name the middle",
          body: "The class is set by what sits in the middle: fulcrum (1), load (2) or effort (3). Find the fixed hinge first.",
        },
        {
          title: "Ratios, not lengths",
          body: "A longer handle helps only relative to the load's distance from the pivot. Compare both distances.",
        },
        {
          title: "Load moves the balance",
          body: "Moving the load nearer the wheel of a barrow lightens the handles; nearer the handles makes it heavier.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uckmm-forces",
      name: "Push, pull and mechanisms in use",
      intuition:
        "Every part of a structure is either squeezed (compression) or stretched (tension). Every mechanism moves by passing a push or pull along. Follow the force from where it is applied to where it does its work.",
      definition:
        "- **Compression:** a leg or column carrying weight is squeezed. **Tension:** a rope, a cable or a rung holding splayed legs together is stretched.\n" +
        "- **Pedal bins:** pressing the pedal turns a lever about its pivot; the other end must push the rod **up** to open the lid. A second lever reverses the direction.\n" +
        "- **Hand pumps:** the piston valve and the foot valve work in opposite ways: one opens while the other closes.\n" +
        "- **Sliding parts:** check that every moving part can travel its full path and ends where it does its job.\n" +
        "- **Reaction:** pushing water or air backward pushes the object forward (rowing, jets, sprinklers).",
      table: {
        columns: ["Part", "Force"],
        rows: [
          { cells: ["Stool or table leg", "Compression"] },
          { cells: ["Rope, cable, tie between splayed legs", "Tension"] },
          { cells: ["Rafter of a roof", "Compression"] },
          { cells: ["Bottom tie of a roof truss", "Tension"] },
        ],
      },
      selfCheckExample: {
        prompt: "A pedal bin's lever has the pedal on one end, a pivot, and a rod on the other end. Pressing the pedal moves the rod which way?",
        steps: ["The lever turns about the pivot.", "Pedal end goes down, so the other end goes up."],
        answer: "Up, opening the lid",
      },
      practiceSet: [
        { prompt: "Is a hanging chain in tension or compression?", answer: "Tension" },
        { prompt: "In a hand pump, what does the foot valve do on the down stroke?", answer: "It closes" },
        { prompt: "What does a second lever in a linkage do to the motion?", answer: "Reverses its direction again" },
      ],
      pyqExampleId: "c967971b-62c7-4512-9c18-884bccea3bd4",
      traps: [
        {
          title: "Rungs can pull",
          body: "A rung between legs that spread outward under weight is in tension, holding them in, not in compression.",
        },
        {
          title: "Count the pivots",
          body: "Each lever with one pivot reverses the motion; two levers in a row bring it back to the original direction.",
        },
        {
          title: "Valves alternate",
          body: "In a pump the two valves are never both open on the same stroke.",
        },
      ],
    },
  ],
};
