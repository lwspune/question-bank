import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_NV_FOLDING_NOTE: SubtopicNote = {
  subtopicName: "Paper Folding, Cubes and Dice",
  title: "Paper Folding, Cubes and Dice",
  oneLineDefinition:
    "Fold, cut and unfold a sheet in your head by mirroring across each fold line, and find which faces of a cube or die are opposite from its views or its flat net.",
  whyItMatters:
    "Thirteen questions in the bank: six fold, cut or fit sheets of paper, and seven are about cubes and dice.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgnvfo-fold",
      name: "Folding, cutting and unfolding paper",
      intuition:
        "A fold is a mirror. Everything on the part that moves lands on the other side of the fold line at the same distance, turned over.",
      definition:
        "1. Take the folds one at a time, in the order the arrows show.\n" +
        "2. For each fold, mirror the moving part across the fold line: near the line stays near, far stays far.\n" +
        "3. **Transparent sheet:** marks on the folded-over part show through, so the final figure carries both layers.\n" +
        "4. **Cut, then unfold:** a hole cut through a folded sheet appears once in every layer, mirrored across each fold as you open it.\n" +
        "- A mark lying on the fold line does not move.\n" +
        "- **Pieces into a shape:** match the total area first, then fit the corners.",
      authoredExample: {
        prompt: "A square sheet is folded once, left half over the right, along the vertical middle line. A small round hole is punched near the top edge, close to the fold. How many holes show when it is opened, and where?",
        steps: [
          "The punch goes through two layers.",
          "Opening the fold mirrors the hole across the middle line.",
          "Two holes near the top edge, one on each side of the middle line, the same distance from it.",
        ],
        answer: "Two holes, mirrored about the middle line",
      },
      selfCheckExample: {
        prompt: "A sheet is folded in half and then in half again, and one hole is punched through all layers. How many holes appear when it is opened?",
        steps: ["Two folds make four layers.", "One punch makes a hole in each layer."],
        answer: "4",
      },
      practiceSet: [
        { prompt: "A transparent sheet has an arrow pointing right on its upper half. The upper half is folded down over the lower half. Which way does the arrow point now?", answer: "Right", method: "A fold about a horizontal line swaps top and bottom only, so a level arrow keeps its direction." },
      ],
      pyqExampleId: "94b91609-1eb8-4bd9-b404-7cc6d840b7fa",
      traps: [
        {
          title: "Mirroring the wrong way",
          body: "A fold about a horizontal line swaps top and bottom only. Left and right stay as they were.",
        },
        {
          title: "Forgetting the lower layer",
          body: "On a transparent sheet the marks already on the fixed part stay visible. The answer shows both layers together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgnvfo-cube",
      name: "Opposite faces of cubes and dice",
      intuition:
        "Each face of a cube (घन) touches four others and is opposite one. A face that appears next to four different faces across the views must be opposite the one face it never touches.",
      definition:
        "1. List, for each face, every face seen next to it in the views.\n" +
        "2. A face's opposite is the one face never seen beside it.\n" +
        "3. **Two views sharing a face in the same place:** the faces in matching positions are opposite each other's missing partners; read them off directly.\n" +
        "- **Net (flat sheet):** in a straight row of three squares, the first and third are opposite. In a cross-shaped net, faces two apart in a line are opposite.\n" +
        "- **Data sufficiency:** check whether the facts you have fix the opposite face, or whether two answers still fit.",
      authoredExample: {
        prompt: "A die shows these three views (top, front, right): 2, 3, 4; then 5, 3, 1; then 6, 2, 1. Which number is opposite 3?",
        steps: [
          "Faces seen next to 3: 2, 4, 5 and 1.",
          "The only number never beside 3 is 6.",
          "So 6 is opposite 3.",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt: "A net is a row of four squares A, B, C, D with E above B and F below B. Which face is opposite A?",
        steps: ["In the row of four, faces two apart are opposite.", "A is opposite C (and B is opposite D)."],
        answer: "C",
      },
      practiceSet: [
        { prompt: "A cube's views show red next to blue, green, white and yellow. What colour must be opposite red if the six colours are red, blue, green, white, yellow and black?", answer: "Black", method: "It is the only colour not seen beside red." },
      ],
      pyqExampleId: "87dafff8-a227-4388-98a6-c25c9b8fe87b",
      traps: [
        {
          title: "Two faces in one view taken as opposite",
          body: "Faces seen together in one view are always next to each other. An opposite pair can never appear in the same view.",
        },
        {
          title: "Neighbours in a net",
          body: "Squares side by side in a net are neighbours on the cube. Opposite faces are two squares apart in a straight line.",
        },
      ],
    },
  ],
};
