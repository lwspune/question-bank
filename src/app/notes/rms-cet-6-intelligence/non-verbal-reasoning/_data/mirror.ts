import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_NV_MIRROR_NOTE: SubtopicNote = {
  subtopicName: "Mirror and Water Images",
  title: "Mirror and Water Images",
  oneLineDefinition:
    "A mirror at the side swaps left and right but keeps top and bottom; water below swaps top and bottom but keeps left and right; a letter looks the same in a mirror only if its left half matches its right half.",
  whyItMatters:
    "Five of the fifteen questions: one EASY, three MODERATE and the chapter's HARD question. Three ask for the mirror image of a figure or of the word MALAYALAM, one for a reflection in a horizontal line, and one for the capital letter that changes in water.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6nvmi-images",
      name: "Mirror and water images",
      intuition:
        "Hold a page up to a mirror: the right side of the page appears on the left, but the top stays at the top. A reflection in still water is the other way: the top is now at the bottom, while left and right stay put.",
      definition:
        "- **Mirror image** (mirror on the left or right): **left and right swap**; top and bottom stay.\n" +
        "- In a word, the **order of letters reverses** and **each letter flips**.\n" +
        "- **Water image** (reflection in a horizontal line): **top and bottom swap**; left and right stay.\n" +
        "- A letter stays the same in a **mirror** if it has a **vertical line of symmetry**, and in **water** if it has a **horizontal** one.\n" +
        "- Check the options for one feature at a time: an arrow's direction, a shaded corner, which side a small shape is on.",
      table: {
        columns: ["Unchanged in", "Capital letters"],
        rows: [
          { cells: ["A mirror", "A, H, I, M, O, T, U, V, W, X, Y"] },
          { cells: ["Water", "B, C, D, E, H, I, K, O, X"] },
          { cells: ["Both", "H, I, O, X"] },
        ],
        caption: "A is the same in a mirror but turns upside down in water.",
      },
      selfCheckExample: {
        prompt: "Which letter looks the same in a mirror: P, T, R or J?",
        steps: ["Only one has a vertical line of symmetry."],
        answer: "T",
      },
      practiceSet: [
        { prompt: "Which letter looks the same in water: B, A, M or T?", answer: "B" },
        { prompt: "A clock showing 3:00 is seen in a mirror. What time does the image show?", answer: "9:00" },
        { prompt: "Which word looks the same in a mirror: MOM, BOB, DAD or NUN?", answer: "MOM" },
        { prompt: "Which letter looks the same in both a mirror and water: E, H, M or B?", answer: "H" },
      ],
      pyqExampleId: "ad1c1c65-6d44-49b2-97e5-c219e4b2f14e",
      traps: [
        {
          title: "Turning a mirror image upside down",
          body: "A side mirror never changes top and bottom. An upside-down option is a water image.",
        },
        {
          title: "Reversing the letters but not flipping them",
          body: "In a mirror, a word is written backwards and each letter is also flipped: an L faces the other way.",
        },
        {
          title: "Forgetting small marks",
          body: "Arrow heads and shaded corners move to the other side too; check them before choosing.",
        },
      ],
    },
  ],
};
