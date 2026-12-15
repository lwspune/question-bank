import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_OD_TY_FLIPPING_NOTE: SubtopicNote = {
  subtopicName: "Flipping and Transforming Letters",
  title: "Flipping and Transforming Letters",
  oneLineDefinition:
    "What happens to letters and words when they are flipped, turned or changed by a rule, and how to work out a rule from examples.",
  whyItMatters:
    "This page has 7 questions, from 2015 to 2025, 4 of them MODERATE and 3 HARD. Two are numerical counts over the whole alphabet, so knowing which letters are symmetric, and about which axis, saves rebuilding all 26 in your head.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucoty-symmetry-flips",
      name: "Symmetry, flips and turns of letters",
      intuition:
        "A letter flipped over a line may look the same, turn into another letter, or become unreadable. Which of these happens depends on the letter's symmetry and on the typeface, so always look at the font you are shown.",
      definition:
        "- **Flip about a horizontal axis** (top swaps with bottom): letters with a top-bottom mirror stay the same; in a plain sans-serif these include **B, C, D, E, H, I, K, O, X** (B and K only if their halves are equal).\n" +
        "- **Flip about a vertical axis** (left swaps with right): **A, H, I, M, O, T, U, V, W, X, Y** stay the same in a plain sans-serif.\n" +
        "- **Letters that become others:** in some typefaces a flipped **M** reads as **W**, a pointed **A** without a crossbar as **V**; **b, d, p, q** turn into one another by flips and turns.\n" +
        "- **Two reflections** about perpendicular axes (top to bottom, then left to right) equal a **half turn** (180 degrees): a word reads backwards with every letter upside down.\n" +
        "- **Half-turn symmetric letters** look the same upside down: **H, I, N, O, S, X, Z**.",
      table: {
        columns: ["Move", "Letters unchanged (plain sans-serif)"],
        rows: [
          { cells: ["Flip top to bottom", "B C D E H I K O X"] },
          { cells: ["Flip left to right", "A H I M O T U V W X Y"] },
          { cells: ["Half turn", "H I N O S X Z"] },
        ],
      },
      selfCheckExample: {
        prompt: "The word NOON is turned through 180 degrees. What does it read?",
        steps: ["A half turn reverses the order of the letters and turns each upside down.", "N and O look the same upside down, and NOON reversed is NOON."],
        answer: "NOON",
      },
      practiceSet: [
        { prompt: "Which of H, N, R stays the same after a half turn?", answer: "H and N" },
        { prompt: "What single move equals a flip top to bottom followed by a flip left to right?", answer: "A half turn (180 degrees)" },
        { prompt: "Does E look the same when flipped top to bottom?", answer: "Yes, in a plain sans-serif" },
      ],
      pyqExampleId: "e525967b-d990-48cf-8bdf-57c9983762b6",
      traps: [
        {
          title: "The font decides",
          body: "In a font where B's top bowl is smaller than its bottom one, B does not survive a top-to-bottom flip. Check the letters shown, not a memorised list.",
        },
        {
          title: "Turn is not flip",
          body: "A turn keeps a letter's handedness; a flip reverses it. A half turn of R is not a flipped R.",
        },
        {
          title: "Becoming another letter counts",
          body: "Read the question: if a flipped letter that reads as a different capital still counts, M turning into W is a yes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucoty-letter-rules",
      name: "Working out a letter rule",
      intuition:
        "Some questions change letters by a rule: rotate upper case one way and lower case the other, or apply a change shown in examples. Find the rule from the complete pairs, write it in words, then apply it step by step.",
      definition:
        "- **State the rule in words** from the given examples before looking at the options: what moved, which way, by how much.\n" +
        "- **Position rules:** letters in odd positions of the alphabet (A, C, E, ...) versus even positions (B, D, F, ...). Find each letter's position first: H is 8th, so it is even.\n" +
        "- **Rotation direction:** clockwise 90 degrees takes a letter's top to the right; anticlockwise takes its top to the left. Do one letter at a time and track where its stem ends up.\n" +
        "- **Analogy grids:** a light tile and its dark partner change the same way each time; work the change out from a complete pair and apply it to the incomplete one.",
      table: {
        columns: ["Step", "Do this"],
        rows: [
          { cells: ["1", "Write the rule in words from the examples"] },
          { cells: ["2", "Find each letter's position or case"] },
          { cells: ["3", "Apply the change one letter at a time"] },
          { cells: ["4", "Compare with options, rejecting any wrong letter"] },
        ],
      },
      selfCheckExample: {
        prompt: "A capital T is rotated 90 degrees clockwise. Where does its crossbar end up?",
        steps: ["Clockwise 90 degrees takes the top to the right side.", "The crossbar was at the top, so it is now a vertical bar on the right, with the stem pointing left."],
        answer: "On the right, upright, with the stem pointing left",
      },
      practiceSet: [
        { prompt: "Is P in an odd or even position of the alphabet?", answer: "Even (16th)" },
        { prompt: "Rotating 90 degrees clockwise, where does a letter's top go?", answer: "To the right" },
        { prompt: "What is the first thing to do with an example-based rule?", answer: "Say the rule in words" },
      ],
      pyqExampleId: "1a31dda2-f850-439e-a60c-bf5ea45debb7",
      traps: [
        {
          title: "Clockwise or anticlockwise",
          body: "Options often show the right letters turned the wrong way. Check each letter's direction separately.",
        },
        {
          title: "Count positions carefully",
          body: "An off-by-one in a letter's alphabet position swaps it between upper and lower case. Count from A = 1.",
        },
      ],
    },
  ],
};
