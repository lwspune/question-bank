import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_AL_LD_ARRANGEMENTS_NOTE: SubtopicNote = {
  subtopicName: "Arrangements and Ordering",
  title: "Arrangements and Ordering",
  oneLineDefinition:
    "Placing people or things in seats, plots, cells or groups from a list of clues, ranking them, and following directions and turns.",
  whyItMatters:
    "This page has 15 questions, from 2015 to 2024, 10 of them MODERATE and 3 HARD. They take time, so a tidy grid or sketch is what keeps you from losing track.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucald-seating",
      name: "Seating, grouping and assignment puzzles",
      intuition:
        "An arrangement puzzle is a grid to fill. Draw it, place the clues that fix a position outright, then use the remaining clues to cut down the possibilities until one fits.",
      definition:
        "- **Draw the layout:** a row, a circle, a map of plots, a hive of hexagons, a 3 by 3 grid.\n" +
        "- **Fixed clues first:** 'Q is in plot 3', 'Tina brought the pen'. Then clues that link two people ('next to', 'opposite', 'same group').\n" +
        "- **Negative clues last:** 'not next to', 'not together' remove options.\n" +
        "- **Option testing:** when options list full arrangements, test each against every rule and cross out at the first break.\n" +
        "- **Groups and pairs:** count how many in each group first; it often fixes the structure (two each, three groups).\n" +
        "- **Swaps with no one keeping their own:** with three people there are only two such swaps, each a full rotation.",
      table: {
        columns: ["Clue type", "When to use"],
        rows: [
          { cells: ["Fixed position", "First"] },
          { cells: ["Linking (next to, opposite, same)", "Second"] },
          { cells: ["Negative (not next to)", "Last, to remove options"] },
          { cells: ["Count per group", "Before placing anyone"] },
        ],
      },
      selfCheckExample: {
        prompt: "Three friends A, B, C sit in a row. A is not at either end. B is to the right of A. Who sits on the left end?",
        steps: ["A is in the middle.", "B is right of A, so B is on the right end.", "C takes the left end."],
        answer: "C",
      },
      practiceSet: [
        { prompt: "Which clues should you place first?", answer: "Those that fix a position outright" },
        { prompt: "When options list whole arrangements, what is fastest?", answer: "Test each against every rule" },
        { prompt: "Four people swap gifts so nobody keeps their own. Is a two-and-two swap allowed?", answer: "Yes, unless a rule says otherwise" },
      ],
      pyqExampleId: "89835339-d053-4c3f-bf70-b85008bde416",
      traps: [
        {
          title: "Rules that do not apply",
          body: "An if-rule whose condition is not met puts no limit on the arrangement. Do not reject an option for breaking a rule that never switched on.",
        },
        {
          title: "Left and right in a circle",
          body: "Facing the centre, your left is clockwise; facing out, it reverses. Fix which way people face first.",
        },
        {
          title: "More than one answer",
          body: "Multiple-select puzzles may allow several arrangements. Check every option, not just the first that fits.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucald-ordering-directions",
      name: "Ordering, ranking and directions",
      intuition:
        "Comparisons build a chain. Write each fact with a less-than sign, join the chains where they share a name, and read the order. For directions, turn your sketch with each step and keep track of which way you face.",
      definition:
        "- **Chains:** A < B and B < C give A < C. Names with no comparison between them stay unordered.\n" +
        "- **Equal totals:** when two pairs share a total, a larger member of one pair means a smaller partner.\n" +
        "- **Unusual races:** in a slow race the last rider wins; read the rule before ranking.\n" +
        "- **Directions:** north up, east right. A right turn from north faces east; a left turn faces west. Eight points: N, NE, E, SE, S, SW, W, NW.\n" +
        "- **Faulty steering:** when every command is reversed, replace each command with what actually happens, then trace the path.",
      table: {
        columns: ["Facing", "Turn right", "Turn left"],
        rows: [
          { cells: ["North", "East", "West"] },
          { cells: ["East", "South", "North"] },
          { cells: ["South", "West", "East"] },
          { cells: ["West", "North", "South"] },
        ],
      },
      selfCheckExample: {
        prompt: "You walk north, turn right, walk, turn right again and walk. Which way are you facing?",
        steps: ["North, right turn: east.", "East, right turn: south."],
        answer: "South",
      },
      practiceSet: [
        { prompt: "P < Q, R < P. Who is smallest?", answer: "R" },
        { prompt: "Facing east, you turn left twice. Which way do you face?", answer: "West" },
        { prompt: "Which direction lies between north and east?", answer: "North-east" },
      ],
      pyqExampleId: "34ce694c-1435-4254-b081-1b3cb3eb8759",
      traps: [
        {
          title: "Unlinked names",
          body: "If two names are never compared, directly or through a chain, you cannot rank them. Options that do are wrong.",
        },
        {
          title: "Turning on the page",
          body: "A right turn depends on the direction you face, not on the page. Track the facing after every turn.",
        },
        {
          title: "Read the race rule",
          body: "Some races reward the slowest. Apply the stated rule, not the usual one.",
        },
      ],
    },
  ],
};
