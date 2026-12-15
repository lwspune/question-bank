import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_PF_EVERYDAY_NOTE: SubtopicNote = {
  subtopicName: "Everyday Folds and Transparent Sheets",
  title: "Everyday Folds and Transparent Sheets",
  oneLineDefinition:
    "Folding things from daily life (a shirt, a roti, a book sheet, a screen), and what shows when transparent sheets or letters are folded over.",
  whyItMatters:
    "This page has 12 questions, from 2017 to 2026, 9 of them HARD. They reward picturing a familiar fold exactly, layer by layer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvpf-everyday-folds",
      name: "Everyday folds",
      intuition:
        "Folding a shirt, a roti or a printed sheet is the same as folding paper: each fold puts one part on top of another, face down. Keep track of what faces up and which part ends on top.",
      definition:
        "- **Face up or down:** a part folded over shows its back. Note which side of each part faces you after every fold.\n" +
        "- **On top:** the part folded last lies on top.\n" +
        "- **Printed sheets:** several book pages are printed on one sheet so that, folded and cut, they read in order; pages on the back of a sheet are numbered next to the front.\n" +
        "- **Hinged screens:** panels on hinges fold zig-zag; alternate panels face the same way.\n" +
        "- **Folding cloth:** folding in half and in half again makes a strip a quarter as wide, with four layers.\n" +
        "- **Shadows in folded art:** a shadow drawn on a folded card must run straight down the wall and along the floor once folded.",
      table: {
        columns: ["Object", "What to track"],
        rows: [
          { cells: ["Shirt or cloth", "Which panel is on top, face up or down"] },
          { cells: ["Book sheet", "Page numbers front and back"] },
          { cells: ["Hinged screen", "Alternate panels face the same way"] },
          { cells: ["Folded card art", "Lines continue across the fold"] },
        ],
      },
      selfCheckExample: {
        prompt: "A napkin has a red spot on the top-left corner of its front. You fold it in half, bringing the left half over onto the right half. Where is the spot now?",
        steps: ["The left half flips over onto the right.", "Its front now faces down, so the spot is hidden underneath the top layer, at the top-right."],
        answer: "Top-right, facing down (hidden)",
      },
      practiceSet: [
        { prompt: "Which part lies on top after a series of folds?", answer: "The part folded last" },
        { prompt: "A cloth is folded in half twice. How many layers?", answer: "4" },
        { prompt: "In a zig-zag screen of six panels, which panels face the same way?", answer: "Alternate ones: 1, 3, 5 and 2, 4, 6" },
      ],
      pyqExampleId: "81d1313d-8bc9-499a-930c-c8446000c6f5",
      traps: [
        {
          title: "Forgetting the flip",
          body: "A folded part shows its back. A pattern on its front is hidden unless the material is see-through.",
        },
        {
          title: "Top and bottom layers",
          body: "The order of folds decides which layer shows. The last fold made is the one on top.",
        },
        {
          title: "Familiar but exact",
          body: "Everyday objects tempt guessing. Fold step by step exactly as the question shows.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvpf-transparent",
      name: "Transparent sheets and folded letters",
      intuition:
        "A transparent sheet hides nothing: when it is folded, everything drawn on the folded part flips across the fold and lies over what is already there. The final picture is the original plus every mirrored part.",
      definition:
        "- **Folding a transparent sheet:** each folded part is mirrored across the fold line and added to the part below; nothing disappears.\n" +
        "- **Several folds:** do them one at a time, adding the mirrored lines each time.\n" +
        "- **Completing a motif:** the flaps must fill exactly the gaps in the middle panel; any line left broken rules the option out.\n" +
        "- **Dipping a folded fan:** dye reaches only the part dipped; opened, the coloured band repeats on every fold.\n" +
        "- **Folded letters:** a letter folded once shows a straight edge along the fold, with one half lying over the other.",
      table: {
        columns: ["Material", "After folding"],
        rows: [
          { cells: ["Opaque paper", "Front of the flap hidden"] },
          { cells: ["Transparent sheet", "Flap's drawing mirrored and added"] },
          { cells: ["Folded fan dipped in dye", "Band repeats on every fold"] },
        ],
      },
      selfCheckExample: {
        prompt: "A transparent square has a dot in its top-left corner. It is folded in half, left over right. Where do you see the dot?",
        steps: ["The left half flips across the middle line.", "The dot moves to the mirror position: top-right."],
        answer: "Top-right, still visible through the sheet",
      },
      practiceSet: [
        { prompt: "Does anything disappear when a transparent sheet is folded?", answer: "No, it is mirrored and added" },
        { prompt: "A folded fan is dipped at its tip. Where does the colour appear when opened?", answer: "Along the edge, repeated on every fold" },
        { prompt: "What does a letter folded once show along the fold?", answer: "A straight edge" },
      ],
      pyqExampleId: "8167c558-ad47-4a84-8d9f-400743272fe0",
      traps: [
        {
          title: "Mirror, then add",
          body: "Do not just shift the flap's drawing across; reflect it across the fold line.",
        },
        {
          title: "Broken lines",
          body: "If the folded pieces leave a gap in any line of the target, that option is wrong.",
        },
        {
          title: "One fold at a time",
          body: "With several folds, finish one completely before starting the next, or lines land in the wrong place.",
        },
      ],
    },
  ],
};
