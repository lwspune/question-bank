import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_MZ_MAZES_NOTE: SubtopicNote = {
  subtopicName: "Mazes, Maps and Tangled Paths",
  title: "Mazes, Maps and Tangled Paths",
  oneLineDefinition:
    "Following a list of turns on a map, finding the way through a maze, and tracing tangled lines, tubes and flight paths to where they end.",
  whyItMatters:
    "This page has 10 questions, from 2015 to 2026, 7 of them HARD. They are slow rather than clever: the marks go to whoever traces carefully without losing the line.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvmz-maps",
      name: "Turns on maps and plans",
      intuition:
        "Left and right depend on the way you face, not on the page. Turn your finger with each instruction, and count the side roads as you pass them.",
      definition:
        "- **Facing:** after every turn, note the new direction (north, east, south, west).\n" +
        "- **Counting turns:** 'second right' means pass the first road on the right and take the next. Count only roads on that side.\n" +
        "- **Curved roads:** a road that bends still counts as one road; you follow its bend.\n" +
        "- **Plans of buildings:** privacy or depth of a room can be measured by the number of doorways from outside.\n" +
        "- **Stations and routes:** list where each route stops and check every requirement before choosing.",
      table: {
        columns: ["Facing", "Your right is", "Your left is"],
        rows: [
          { cells: ["North", "East", "West"] },
          { cells: ["West", "North", "South"] },
          { cells: ["South", "West", "East"] },
          { cells: ["East", "South", "North"] },
        ],
      },
      selfCheckExample: {
        prompt: "You walk south and take the first left. Which way are you now walking?",
        steps: ["Facing south, your left is east."],
        answer: "East",
      },
      practiceSet: [
        { prompt: "Walking west, you turn right. Which way are you facing?", answer: "North" },
        { prompt: "What does 'third left' tell you to do?", answer: "Pass two left turns, take the next" },
        { prompt: "How can a room's privacy in a plan be measured?", answer: "By the number of doorways from outside" },
      ],
      pyqExampleId: "f5fe8ac2-a546-464a-a92e-de1145842bfc",
      traps: [
        {
          title: "Page left is not your left",
          body: "Walking south down the page, your left is the page's right. Always turn by your facing.",
        },
        {
          title: "Counting the wrong side",
          body: "Roads on the left do not count toward 'second right'. Count only the side named.",
        },
        {
          title: "Losing the facing",
          body: "After four or five turns it is easy to lose track. Write the facing after each one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvmz-tangles",
      name: "Mazes and tangled paths",
      intuition:
        "A tangled path is followed with a finger and patience. At every crossing decide whether the line goes over or under and stay with it. In a maze, start from the goal if it is closer to a dead end.",
      definition:
        "- **Crossings:** at a crossing the line continues straight; at a bridge or under-pass it keeps its own tube or colour.\n" +
        "- **Work backwards:** in a maze, tracing from the goal often meets fewer branches.\n" +
        "- **Count as you go:** when the question asks how many objects a path passes, tick each one as you trace.\n" +
        "- **3D paths:** holes and tubes in a solid are traced one face or layer at a time, noting depth.\n" +
        "- **Smooth surfaces:** on a structure, a path continues only along surfaces that actually join.",
      table: {
        columns: ["Puzzle", "Method"],
        rows: [
          { cells: ["Tangled lines", "Follow one line end to end"] },
          { cells: ["Maze", "Trace from the goal backward"] },
          { cells: ["Holes in a cube", "Grid position plus depth"] },
          { cells: ["Fly paths over glasses", "Tick each glass as passed"] },
        ],
      },
      selfCheckExample: {
        prompt: "Four tangled strings run from A, B, C, D on the left to 1, 2, 3, 4 on the right. You traced A to 3 and C to 1. B ends at 4. Where does D end?",
        steps: ["Each end on the right is used once.", "3, 1 and 4 are taken."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "In a maze with many branches near the start, where should you begin tracing?", answer: "From the goal" },
        { prompt: "Two tubes cross, one passing under. Does the lower one change direction?", answer: "No, it continues on its own course" },
        { prompt: "How do you avoid losing a line among many?", answer: "Trace one line fully with a finger before the next" },
      ],
      pyqExampleId: "b0140188-ab6f-406b-8e56-ee9e086ba65a",
      traps: [
        {
          title: "Jumping lines",
          body: "At a crossing the eye tends to slide onto the other line. Keep to the line's direction through the crossing.",
        },
        {
          title: "Check every option",
          body: "When one path seems right, still trace the others: the question may ask for the only one, or for several.",
        },
        {
          title: "Depth in 3D",
          body: "A hole that goes partway through a cube ends inside it. Track how deep each one goes.",
        },
      ],
    },
  ],
};
