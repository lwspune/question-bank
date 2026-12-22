import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_DD_TURNS_NOTE: SubtopicNote = {
  subtopicName: "Direction Sense",
  title: "Direction Sense",
  oneLineDefinition:
    "Which way a person faces after a list of right and left turns, or which way they faced before them: a right turn is a quarter turn clockwise and a left turn a quarter turn anticlockwise.",
  whyItMatters:
    "Five questions in the bank, all EASY and all from the 2025 shifts. None needs a drawing: count the turns, cancel rights against lefts, and read the answer off the compass. Every walk on the next page is built from the same turns.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslddtu-compass",
      name: "The compass and a single turn",
      intuition:
        "Stand facing north. East is on your right hand, west on your left and south behind you. A right turn swings you a quarter of a circle clockwise, a left turn a quarter anticlockwise. Every question in this chapter is a chain of these quarter turns.",
      definition:
        "- **The four main directions**, in clockwise order: North, East, South, West, then back to North.\n" +
        "- **A right turn** moves one place forward in that order. **A left turn** moves one place back.\n" +
        "- **An about turn** (half a circle) faces the opposite way: North and South swap, East and West swap.\n" +
        "- **The four corner directions** lie halfway between two main ones: North-east, South-east, South-west, North-west. The word north or south always comes first.\n" +
        "- Right and left belong to the person walking, not to you reading the question. Always turn from the way that person is facing.\n" +
        "- **Fast route:** say the order N, E, S, W under your breath. For a right turn take the next letter, for a left turn the one before.",
      formula: {
        label: "Value of a turn",
        latex: "\\text{Right} = +90^\\circ, \\quad \\text{Left} = -90^\\circ, \\quad \\text{About turn} = 180^\\circ",
      },
      authoredExample: {
        prompt: "Rekha is facing west. She turns right, and then turns right again. Which way is she facing now?",
        steps: [
          "Clockwise order: N, E, S, W. From west, a right turn takes the next letter, which wraps round to north.",
          "From north, a second right turn faces east.",
          "Two right turns make an about turn, and east is indeed the opposite of west.",
        ],
        answer: "East",
      },
      selfCheckExample: {
        prompt: "Arjun is facing south. He makes an about turn and then turns left. Which way is he facing now?",
        steps: [
          "An about turn from south faces north.",
          "A left turn from north takes the letter before N in the order N, E, S, W, which is W.",
        ],
        answer: "West",
      },
      practiceSet: [
        { prompt: "A person facing north turns right. Which way does the person face now?", answer: "East" },
        { prompt: "A person facing west turns left. Which way does the person face now?", answer: "South" },
        { prompt: "Which direction lies halfway between south and west?", answer: "South-west" },
        { prompt: "A person facing east makes an about turn. Which way does the person face now?", answer: "West" },
      ],
      traps: [
        {
          title: "Turning by your own right hand",
          body:
            "A person facing south has west on his right, even though west sits on the left of a map with north at the top. Take every turn from the way the person in the question faces, never from the page.",
        },
        {
          title: "Writing east-north for north-east",
          body:
            "The corner between north and east is called north-east, and the one between south and west is south-west. The word north or south always comes first, and SSC's options are printed that way.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslddtu-net",
      name: "Net turn: rights minus lefts",
      intuition:
        "A right turn and a left turn undo each other, so only the difference between them matters. Four quarter turns the same way bring you back to where you began, so a large net turn can always be cut down by fours.",
      definition:
        "- **Net turn = rights minus lefts.** A positive answer is that many right turns, a negative one that many left turns.\n" +
        "- **Cut it down by 4:** four turns one way make a full circle. A net of 0 or 4 leaves the facing unchanged.\n" +
        "- A net of 2 either way is an about turn.\n" +
        "- A net of 3 rights is the same as 1 left, and a net of 3 lefts is the same as 1 right.\n" +
        "- The order of the turns does not change the final facing. It only changes the path walked.\n" +
        "- **Fast route:** cancel the turns in pairs before you start turning. A list of 8 turns usually shrinks to one quarter turn or none.",
      formula: {
        label: "Net turn",
        latex: "\\text{Net} = R - L",
        symbols: [
          { symbol: "R", meaning: "the number of right turns" },
          { symbol: "L", meaning: "the number of left turns" },
        ],
      },
      authoredExample: {
        prompt: "Sunil is facing north. He turns right 5 times and left 2 times. Which way is he facing at the end?",
        steps: [
          "Net turn: 5 rights minus 2 lefts leaves 3 rights.",
          "Three rights are the same as one left.",
          "One left from north faces west. Check by turning right three times: north, east, south, west.",
        ],
        answer: "West",
      },
      selfCheckExample: {
        prompt: "Meena is facing west. She turns left 6 times and right once. Which way is she facing at the end?",
        steps: [
          "Net turn: 6 lefts minus 1 right leaves 5 lefts.",
          "Cut down by 4: 5 lefts are the same as 1 left.",
          "One left from west faces south.",
        ],
        answer: "South",
      },
      practiceSet: [
        { prompt: "A person facing east turns right 2 times and left 4 times. Which way does the person face at the end?", answer: "West", method: "Net 2 lefts is an about turn." },
        { prompt: "A person facing south turns right 7 times. Which way does the person face at the end?", answer: "East", method: "7 rights cut down by 4 leave 3 rights, which equal 1 left." },
        { prompt: "A person turns left 4 times and right 4 times. How does the final facing compare with the first?", answer: "It is the same direction." },
        { prompt: "Which single turn has the same effect as three right turns?", answer: "One left turn" },
      ],
      pyqExampleId: "354b9c7f-316f-4932-badf-3d2cbcd2e377",
      traps: [
        {
          title: "Reading equal turns as an about turn",
          body:
            "Three rights and three lefts cancel completely, so the person faces the same way as at the start. An about turn needs a net of two turns one way.",
        },
        {
          title: "Turning three times when one turn will do",
          body:
            "Three quarter turns one way equal one quarter turn the other way. Tracing three turns one by one is where most slips happen, so swap a net of 3 for a single turn the other way first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslddtu-back",
      name: "Working back from the final direction",
      intuition:
        "Some questions give the final facing and ask for the first, or give the first and last and ask which list of turns joins them. Both are the net-turn rule run the other way: find the net turn, then undo it or match it.",
      definition:
        "1. **To find the starting direction:** work out the net turn, then apply the opposite turn to the final direction. A net of 1 right is undone by 1 left.\n" +
        "2. **To pick a list of turns:** find the net turn from the first facing to the target (east to south is 1 right; east to north is 1 left, which is also 3 rights). Then count rights minus lefts in each option and cut it down by 4.\n" +
        "3. **Check** the answer by turning forward from the start you found.\n\n" +
        "**Fast route:** an option with as many rights as lefts ends where it began. Strike those options first; usually only two remain.",
      authoredExample: {
        prompt: "Kiran walks out of a gate, takes 2 right turns and 1 left turn, and is now facing south. In which direction did he start?",
        steps: [
          "Net turn: 2 rights minus 1 left leaves 1 right.",
          "Undo it: one left turn from south faces east.",
          "Check forward: east, right to south, right to west, left to south.",
        ],
        answer: "East",
      },
      selfCheckExample: {
        prompt:
          "Pooja is facing north. Which of these lists of turns leaves her facing west? (a) Right, Right, Left (b) Left, Left, Left, Right (c) Right, Left, Left (d) Left, Right, Right, Left",
        steps: [
          "North to west is one left turn, so the list needs a net of 1 left.",
          "(a) net 1 right. (b) net 2 lefts. (d) 2 of each, net 0.",
          "(c) 1 right and 2 lefts, net 1 left.",
        ],
        answer: "(c) Right, Left, Left",
      },
      practiceSet: [
        { prompt: "After two left turns a person faces south. Which way did the person face at first?", answer: "North", method: "Two turns make an about turn." },
        { prompt: "After three right turns and no left turn, a person faces north. Which way did the person face at first?", answer: "East", method: "Three rights equal one left, undone by one right from north." },
        { prompt: "A person facing west wants to face south. What net turn is needed?", answer: "One left turn, or three right turns" },
        { prompt: "After one right turn and four left turns a person faces north. Which way did the person face at first?", answer: "West", method: "Net 3 lefts equal 1 right, undone by 1 left from north." },
      ],
      pyqExampleId: "1a2aeade-a7ac-430f-b0eb-567c058f9005",
      traps: [
        {
          title: "Undoing a turn with the same turn",
          body:
            "To work back, a right turn is undone by a left. If a person ends facing west after three right turns, turning right three more times from west gives south, but the start was north.",
        },
        {
          title: "Matching the target and forgetting the start",
          body:
            "The net turn depends on both ends. Facing south from east needs 1 right, but facing south from north needs an about turn, so the same list of turns cannot fit both.",
        },
      ],
    },
  ],
};
