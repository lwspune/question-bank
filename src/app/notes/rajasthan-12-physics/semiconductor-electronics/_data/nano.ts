import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_SE_NANO_NOTE: SubtopicNote = {
  subtopicName: "Nanotechnology",
  title: "Nanotechnology: Working at the Nanometre Scale",
  oneLineDefinition:
    "Nanotechnology is the study, design and use of materials and devices about 1 to 100 nm in size (1 nm = 10⁻⁹ m), where the very small size gives materials new properties; it is used in electronics, medicine and new materials.",
  whyItMatters:
    "1 question, a short answer in the 2020 paper on the old RBSE syllabus: what nanotechnology is. The present NCERT book does not teach it and no later Rajasthan paper in this bank asked it, so learn a two-line definition with the size scale and one use, and move on.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjpse-nanoscale",
      name: "What nanotechnology is",
      intuition:
        "A nanometre is to a metre roughly what a small marble is to the whole Earth. When a piece of material is cut down to a few nanometres, it is made of so few atoms that it can behave quite unlike a large lump of the same material.",
      definition:
        "- **Nanometre:** \\(1\\ \\text{nm} = 10^{-9}\\ \\text{m}\\), one billionth of a metre.\n" +
        "- **Nanotechnology:** the study, design and use of materials and devices on the scale of about 1 to 100 nm.\n" +
        "- At this size materials show **new properties** that the same material in bulk does not have, because of the very small size.\n" +
        "- **Uses:** smaller and faster electronic chips, medicine (carrying a drug to the place in the body where it is needed), and new strong, light materials.\n" +
        "- A full answer gives the definition, the size scale with 1 nm in metres, and one use.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          { cells: ["Size of a nanometre", "\\(10^{-9}\\) m"] },
          {
            cells: ["Scale of nanotechnology", "About 1 to 100 nm"],
            noteAmber: "Board 2020 asked: what is nanotechnology?",
          },
          { cells: ["Why it is special", "Materials show new properties because of their very small size"] },
          { cells: ["Uses", "Electronics, medicine (drug delivery), new materials"] },
        ],
      },
      practiceSet: [
        { prompt: "How many nanometres make one micrometre?", answer: "1000" },
        { prompt: "Write 50 nm in metres.", answer: "\\(5 \\times 10^{-8}\\) m" },
        { prompt: "Give one use of nanotechnology in medicine.", answer: "Carrying a drug to the exact place in the body where it is needed (drug delivery)" },
      ],
      pyqExampleId: "01c24c7e-576e-42a4-bacb-7bb71c1c8aad",
      traps: [
        {
          title: "A nanometre taken as 10⁻⁶ m",
          body: "\\(10^{-6}\\) m is a micrometre. A nanometre is a thousand times smaller: \\(10^{-9}\\) m.",
        },
        {
          title: "A definition with no size",
          body: "\"Nanotechnology is a modern technology\" says nothing. Name the scale (about 1 to 100 nm) and that the small size gives new properties.",
        },
      ],
    },
  ],
};
