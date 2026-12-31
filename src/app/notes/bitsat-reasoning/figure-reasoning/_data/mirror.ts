import type { SubtopicNote } from "@/app/notes/_types";

export const BITR_FI_MIRROR_NOTE: SubtopicNote = {
  subtopicName: "Mirror Images and Paper Folding",
  title: "Mirror Images and Paper Folding",
  oneLineDefinition:
    "Reflecting letters and shapes, and opening a folded and cut paper.",
  whyItMatters:
    "7 questions, 3 of them EASY. A mirror and an unfolded sheet follow the same rule: reflect across a line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitrfi-reflect",
      name: "Mirror images",
      intuition:
        "A mirror on the side swaps left and right only. Top stays top and bottom stays bottom.",
      definition:
        "- **Order reverses**: the last letter of the word comes first in the image.\n" +
        "- **Each character flips**: left to right, never upside down.\n" +
        "- **Symmetric letters**: A, H, I, M, O, T, U, V, W, X, Y look the same.\n" +
        "- **Direction**: East and West swap, North and South do not.\n" +
        "- **Objects**: the part nearest the mirror stays nearest to it.",
      visualizationSlug: "ssc-mirror-water-image",
      formula: {
        label: "Vertical mirror",
        latex: "\\text{left}\\leftrightarrow\\text{right},\\quad \\text{up stays up}",
      },
      authoredExample: {
        prompt: "Which way does an arrow pointing South-East point in a mirror placed upright on its right?",
        steps: [
          "East becomes West, South stays South.",
        ],
        answer: "South-West",
      },
      selfCheckExample: {
        prompt: "A clock hand points to 3. In a side mirror, where does it point?",
        steps: [
          "3 is the right side, which becomes the left.",
        ],
        answer: "At 9",
      },
      practiceSet: [
        { prompt: "Mirror of the word TOM (side mirror): reads as?", answer: "MOT with each letter flipped" },
        { prompt: "Does the letter O change?", answer: "No" },
        { prompt: "A dot at top left goes to?", answer: "top right" },
        { prompt: "Arrow pointing West becomes?", answer: "East" },
      ],
      pyqExampleId: "be31cbc6-e7ab-477d-9efb-83fb80e722d6",
      traps: [
        {
          title: "Upside down flip",
          body: "A choice may turn one letter or digit upside down. A side mirror never does that.",
        },
        {
          title: "Order not reversed",
          body: "An option with each letter flipped but the old order is wrong, as is one with the new order and unflipped letters.",
        },
        {
          title: "Checking only the first few",
          body: "Wrong choices often differ in one character. Compare all of them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitrfi-fold",
      name: "Unfolding cut paper",
      intuition:
        "Unfold in the reverse order. Each time you open a fold, every cut gets a mirror copy across that crease.",
      definition:
        "- **Reverse order**: open the last fold first.\n" +
        "- **Mirror at the crease**: the copy is flipped, not slid.\n" +
        "- **Two folds**: one cut becomes four.\n" +
        "- **Upright crease**: left and right flip.\n" +
        "- **Level crease**: top and bottom flip.",
      visualizationSlug: "imat-paper-folding",
      formula: {
        label: "Cuts after k folds",
        latex: "\\text{copies}=2^{k}",
      },
      authoredExample: {
        prompt: "A sheet is folded once from top to bottom. A small triangle pointing up is cut in the folded lower half. What does the opened sheet show?",
        steps: [
          "The crease is level.",
          "The copy is flipped top to bottom, so it points down, above the crease.",
        ],
        answer: "A triangle pointing up below and one pointing down above",
      },
      selfCheckExample: {
        prompt: "A paper is folded twice and one hole is punched through all layers. How many holes appear?",
        steps: [
          "\\(2^2=4\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Folded once, 3 cuts: holes after opening?", answer: "6" },
        { prompt: "Crease upright: which way does a copy flip?", answer: "left to right" },
        { prompt: "Folded three times, 1 cut through all layers: holes?", answer: "8" },
        { prompt: "Which fold do you open first?", answer: "the last one" },
      ],
      pyqExampleId: "c72fa960-09f4-4367-848c-5ca3c985628e",
      traps: [
        {
          title: "Sliding the cut",
          body: "An option where all four quarters look alike has copied the cut without flipping it. Each copy must be a mirror image of its neighbour.",
        },
        {
          title: "One flip only",
          body: "A choice may be right across one crease and wrong across the other. Test both pairs of halves.",
        },
      ],
    },
  ],
};
