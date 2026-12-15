import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_PF_SHEETS_NOTE: SubtopicNote = {
  subtopicName: "Folding and Cutting Sheets",
  title: "Folding and Cutting Sheets",
  oneLineDefinition:
    "What a sheet looks like when it is folded, cut or punched and opened again, what rolled strips and loops become when cut, and how many pieces cuts can make.",
  whyItMatters:
    "This page has 14 questions, from 2015 to 2026, 10 of them HARD. Every one is solved by undoing the folds one by one, mirroring the cut each time.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvpf-fold-cut",
      name: "Fold, cut and unfold",
      intuition:
        "A cut through a folded sheet goes through every layer. When you unfold, each fold line acts as a mirror: the cut appears once on each side, reflected across the fold.",
      definition:
        "- **Unfold in reverse:** undo the last fold first, mirroring every cut and hole across that fold line, then the fold before it.\n" +
        "- **Layers:** after n folds in half, a sheet has 2 to the power n layers, so one punch makes up to that many holes.\n" +
        "- **Holes on the fold:** a hole cut on a fold line opens into one hole twice as wide, not two holes.\n" +
        "- **Edges:** a cut that does not reach the outer edge stays a hole; one that reaches an edge makes a notch.\n" +
        "- **Thirds and diagonals:** folds into thirds stack three layers; a diagonal fold mirrors across the diagonal.\n" +
        "- **Halving a shape:** two identical halves have equal areas; count grid squares first, then test each cut line.",
      table: {
        columns: ["Folds in half", "Layers", "Holes from one punch"],
        rows: [
          { cells: ["1", "2", "2"] },
          { cells: ["2", "4", "4"] },
          { cells: ["3", "8", "8"] },
        ],
      },
      selfCheckExample: {
        prompt: "A square is folded in half left to right, then in half top to bottom. A small hole is punched near the folded corner, away from both folds. How many holes when opened?",
        steps: ["Two folds make 4 layers.", "The hole is not on a fold line, so each layer gets its own hole."],
        answer: "4 holes, one in each quarter, mirrored about both folds",
      },
      practiceSet: [
        { prompt: "How many layers after folding a sheet in half three times?", answer: "8" },
        { prompt: "A semicircle is cut on the fold of a folded sheet. What appears when opened?", answer: "A full circle" },
        { prompt: "Which fold do you undo first?", answer: "The last one made" },
      ],
      pyqExampleId: "f7305925-c669-4f9f-923a-e43b3a700a99",
      traps: [
        {
          title: "Mirror, not copy",
          body: "Unfolding reflects the cut across the fold. A copied (not mirrored) shape in an option is wrong for any asymmetric cut.",
        },
        {
          title: "Holes on folds",
          body: "A cut on the fold line does not double into two holes; it opens into one wider hole.",
        },
        {
          title: "Wrong order",
          body: "Undoing the first fold first puts mirrored cuts on the wrong axis. Always undo in reverse order.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvpf-rolls-cuts",
      name: "Rolled strips, loops and counting cuts",
      intuition:
        "A rolled strip is many layers stacked in a ring, so one punch or slanted cut goes through every turn. A loop with a twist has surprising sides. And straight cuts make the most pieces when every new cut crosses all the old ones.",
      definition:
        "- **Punching a roll:** the punch cuts every turn of the roll; unrolled, the holes repeat along the strip, spaced by one turn's length, which grows for outer turns.\n" +
        "- **Slanted cuts through a roll:** each turn is cut at a slant, giving a repeating pattern along the strip.\n" +
        "- **Loops with a twist:** a band with a half twist has one side and one edge; cutting it along the middle gives one longer loop, not two.\n" +
        "- **Two crossed loops glued:** cutting each along its middle gives a square frame.\n" +
        "- **Maximum pieces from straight cuts:** each new cut adds one more piece than the number of earlier cuts it crosses, so make every cut cross all the others.",
      table: {
        columns: ["Earlier cuts the new cut crosses", "Pieces it adds"],
        rows: [
          { cells: ["0", "1"] },
          { cells: ["1", "2"] },
          { cells: ["2", "3"] },
        ],
      },
      selfCheckExample: {
        prompt: "A cake has 2 straight cuts that cross, giving 4 pieces. A third straight cut crosses both. How many pieces now?",
        steps: ["It crosses 2 earlier cuts, so it passes through 2 + 1 = 3 pieces.", "Each of those is split in two, adding 3 pieces: 4 + 3."],
        answer: "7 pieces",
      },
      practiceSet: [
        { prompt: "How many sides does a loop with a half twist have?", answer: "One" },
        { prompt: "A pin is pushed through one side of a roll with 5 turns. How many holes are in the strip when unrolled?", answer: "5, one per turn" },
        { prompt: "How many pieces can 2 straight cuts make at most?", answer: "4" },
      ],
      pyqExampleId: "e90cdf23-f37c-4dac-9890-f2070f433e6e",
      traps: [
        {
          title: "Outer turns are longer",
          body: "In a roll, outer turns are longer than inner ones, so holes along the unrolled strip get farther apart.",
        },
        {
          title: "Parallel cuts waste",
          body: "Cuts that do not cross add only one piece each. The maximum needs every pair of cuts to cross.",
        },
        {
          title: "Twists change the result",
          body: "A twisted band behaves differently from a plain loop when cut. Check for a twist before predicting.",
        },
      ],
    },
  ],
};
