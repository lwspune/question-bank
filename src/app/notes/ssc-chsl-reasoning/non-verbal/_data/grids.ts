import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RNV_GRIDS_NOTE: SubtopicNote = {
  subtopicName: "Symbol Grids and Figure Analogy",
  title: "Symbol Grids and Figure Analogy",
  oneLineDefinition:
    "Boxes of five to seven symbols rearranged by two moves that take turns, figure analogies where one change carries over to a new figure, and odd pairs where one pair uses a different change.",
  whyItMatters:
    "Eleven questions in the bank, five from the 2024 shifts and six from the 2025 shifts, with 2 EASY, 4 MODERATE and 5 HARD: every HARD row of the chapter is here. Four of the five symbol grids are HARD, yet each one falls to the same routine of writing the places down and tracking the symbols, so this page repays practice more than any other.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrnvgr-two-moves",
      name: "Two moves taking turns",
      intuition:
        "A symbol grid looks busy, but it is a list of places. Write each figure as that list, see where every symbol goes, and you find that two different moves take turns: one takes figure 1 to 2 and 3 to 4, the other takes 2 to 3 and so also 4 to 5.",
      definition:
        "1. Fix an order for the places, for example the top row left to right, then the centre, then the bottom row left to right, and write each figure as a list in that order.\n" +
        "2. Take one symbol at a time from figure 1 to figure 2 and note the move of each place. Call it move A.\n" +
        "3. Do the same from figure 2 to figure 3. If it is a different move, call it move B and check that move A takes figure 3 to figure 4.\n" +
        "4. Figure 5 comes from figure 4 by move B, the step after an A step.\n" +
        "- **A new symbol:** often one place gets a brand new symbol at each B step, one not seen in any earlier figure.\n" +
        "- **Fast route:** after finding move B, place just two symbols of figure 5 and strike every option that disagrees; then check the new symbol on what is left.",
      authoredExample: {
        prompt:
          "Four letters sit at the corners of a box, read in the order top left, top right, bottom right, bottom left. Figure 1 reads A B C D, figure 2 reads D A B C, figure 3 reads A D C B and figure 4 reads B A D C. What does figure 5 read?",
        steps: [
          "Figure 1 to 2: every letter moves one corner clockwise (A from top left to top right, D from bottom left to top left). That is move A.",
          "Figure 2 to 3: D A B C becomes A D C B, so the top two swap and the bottom two swap. That is move B.",
          "Check: move A on A D C B gives B A D C, which is figure 4.",
          "Figure 5 is move B on B A D C: swap the top pair and the bottom pair.",
        ],
        answer: "A B C D, the same as figure 1",
      },
      selfCheckExample: {
        prompt:
          "A row of five letters changes by two moves that take turns. Move A sends every letter one place right and the last letter to the front. Move B swaps the first two letters and replaces the last letter with a new one. Figure 1 is K L M N O, figure 2 is O K L M N, figure 3 is K O L M P and figure 4 is P K O L M. What is figure 5?",
        steps: [
          "Figures 1 to 2 and 3 to 4 are move A, so figure 4 to 5 is move B.",
          "Swap the first two letters of P K O L M: K P O L.",
          "Replace the last letter, M, with a new letter.",
        ],
        answer: "K P O L followed by a new letter (not M)",
      },
      practiceSet: [
        {
          prompt:
            "In a series of symbol grids one move takes figure 1 to figure 2 and figure 3 to figure 4, and a different move takes figure 2 to figure 3. Which move takes figure 4 to figure 5?",
          answer: "The move that takes figure 2 to figure 3",
        },
        {
          prompt:
            "Four letters at the corners of a box read W X Y Z in the order top left, top right, bottom right, bottom left. Each moves one corner clockwise. What is the new reading in the same order?",
          answer: "Z W X Y",
        },
        {
          prompt:
            "The top row of a grid reads R S T. The row shifts one place right, and the last letter comes round to the left. What does the row read now?",
          answer: "T R S",
        },
        {
          prompt:
            "In a grid series one place gets a new symbol at every second step, and the step to figure 5 is one of those. An option shows only symbols already seen. Can it be the answer?",
          answer: "No",
        },
      ],
      pyqExampleId: "614cacd7-3919-43c8-811a-95ff3c18827f",
      traps: [
        {
          title: "Using the same move twice",
          body:
            "Figure 3 to 4 is the move that also took figure 1 to 2. Figure 4 to 5 is the other move. Applying the 3 to 4 move again gives a figure the setter has placed among the options.",
        },
        {
          title: "Tracking only one symbol",
          body:
            "One symbol can move as if the whole grid shifted along, while the centre or the bottom follows a different path. Track every place, or at least three symbols, before you trust a move.",
        },
        {
          title: "Keeping the symbol that should be replaced",
          body:
            "When a step brings in a new symbol, the old symbol at that place leaves the grid. An option that shows it there again, or anywhere else, is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrnvgr-analogy",
      name: "Figure analogy: copy the one change",
      intuition:
        "In first : second :: third : ?, the second figure is the first after a change. Put that change into words exactly, then do that change, and nothing else, to the third figure.",
      definition:
        "1. Compare figure 1 and figure 2 and name the change: a turn (how many degrees, which way), rows or columns swapped, every sign moved one place clockwise, signs turned upside down, one sign replaced.\n" +
        "2. A change may have two parts, such as moving one corner clockwise AND turning each sign upside down. Check every sign for both.\n" +
        "3. Apply the change to figure 3 and write the result as a list of places.\n" +
        "- **Upside down (a water image):** top and bottom swap, left and right stay. u becomes n, and the arrow of a sign that pointed up now points down.\n" +
        "- **A turn of the whole figure:** use the ring of eight directions; a pointer and everything attached to it turn together.\n" +
        "- **Fast route:** test the easiest feature first (where one letter goes, which way the arrow points) and strike options before checking the rest.",
      authoredExample: {
        prompt:
          "In a figure analogy, figure 1 is a 2 by 2 box reading K L on top and M N below, and figure 2 reads L K on top and N M below. Figure 3 reads E F on top and G H below. What is figure 4?",
        steps: [
          "K and L swapped places, and so did M and N: the left and right columns changed places. The rows stayed where they were.",
          "Do the same to figure 3: E and F swap, G and H swap.",
        ],
        answer: "F E on top and H G below",
      },
      selfCheckExample: {
        prompt:
          "In a figure analogy an arrow pointing north becomes an arrow pointing south-east. A second arrow points west. Under the same change, where does it point?",
        steps: [
          "North to south-east is three places clockwise on the ring of eight directions: a turn of 135 degrees.",
          "Three places clockwise from west: north-west, north, north-east.",
        ],
        answer: "North-east",
      },
      practiceSet: [
        {
          prompt:
            "In a figure analogy, figure 2 is figure 1 turned upside down. Figure 3 shows the letter u. What does figure 4 show?",
          answer: "n",
        },
        {
          prompt:
            "In a figure analogy every sign of figure 1 moves one corner clockwise to make figure 2. In figure 3 the letter R is at the top left. Where is R in figure 4?",
          answer: "At the top right",
        },
        {
          prompt:
            "In a figure analogy, figure 2 is figure 1 with its top and bottom rows swapped. Figure 3 has X and Y on top and P and Q below. What is on top in figure 4?",
          answer: "P and Q",
        },
      ],
      pyqExampleId: "c12a7525-4fe9-4bf8-9c4e-b760bf9fad1c",
      traps: [
        {
          title: "Doing half of a two-part change",
          body:
            "If every sign moved one corner AND turned upside down, an option where the signs moved but stayed upright is wrong. Setters build that option on purpose, so check both parts on each sign.",
        },
        {
          title: "Adding a change of your own",
          body:
            "Do to the third figure only what happened between the first two. If only the rows swapped, every sign keeps its side and stays upright.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrnvgr-odd-pair",
      name: "The odd figure pair",
      intuition:
        "Each option is a pair, a figure and what it becomes. Three pairs use the same change and one uses a different one. Name the change in one pair, then test it on the other three.",
      definition:
        "1. Pick one option and name its change exactly, as in an analogy.\n" +
        "2. Test that change on the other three. If two of them follow it, the one that fails is the odd pair. If two fail, start again from another option.\n" +
        "- **Three changes that look alike in a 2 by 2 box:**\n" +
        "- A 180 degree turn sends top left to bottom right and top right to bottom left: both diagonals swap.\n" +
        "- A left to right mirror swaps the two columns; the rows stay.\n" +
        "- A flip across the diagonal keeps top left and bottom right where they are and swaps only the other two.\n" +
        "- **Lines side by side turned through 180 degrees:** the order of the lines reverses, and each end mark goes to the other end, pointing the other way.\n" +
        "- **Fast route:** watch one corner. Where the top left sign goes already separates the three changes above.",
      authoredExample: {
        prompt:
          "Each option turns a 2 by 2 box of letters, written top row then bottom row, into a second box. (a) AB over CD becomes DC over BA. (b) PQ over RS becomes SR over QP. (c) EF over GH becomes FE over HG. (d) WX over YZ becomes ZY over XW. Which pair is odd?",
        steps: [
          "(a): A goes from top left to bottom right and B from top right to bottom left. Both diagonals swap: a 180 degree turn.",
          "(b) and (d) do the same: S and Z come to the top left.",
          "(c): E stays on the top row and moves to the right. The columns swapped: a mirror, not a turn.",
        ],
        answer: "(c)",
      },
      selfCheckExample: {
        prompt:
          "Three lines stand side by side: the first has a dot at its top, the second a cross at its bottom and the third a ring at its top. The figure is turned through 180 degrees. Describe the new figure from left to right.",
        steps: [
          "The order reverses, so the old third line comes first and the old first line last.",
          "Each mark goes to the other end of its line.",
        ],
        answer: "A ring at the bottom, then a cross at the top, then a dot at the bottom",
      },
      practiceSet: [
        {
          prompt: "A 2 by 2 box reads G H on top and J K below. It is turned through 180 degrees. What does the top row read?",
          answer: "K J",
        },
        {
          prompt: "A 2 by 2 box reads G H on top and J K below. It is mirrored left to right. What does the top row read?",
          answer: "H G",
        },
        {
          prompt: "A 2 by 2 box is turned through 180 degrees. Which corner does the top right sign go to?",
          answer: "The bottom left",
        },
      ],
      pyqExampleId: "35f8d58f-36c6-4ce1-af5a-27368c485fdd",
      traps: [
        {
          title: "Calling a mirror a turn",
          body:
            "In a left to right mirror the top row stays on top; in a 180 degree turn it goes to the bottom. Check whether the top row's signs are still on top before naming the change.",
        },
        {
          title: "Choosing after one option",
          body:
            "The first pair you read may be the odd one. Name its change, but only choose once two other pairs agree with each other and the fourth does not.",
        },
      ],
    },
  ],
};
