import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L1_GLANDS_NOTE: SubtopicNote = {
  subtopicName: "Glands and their Secretions",
  title: "Organs and Their Proteins: Correlation Items",
  oneLineDefinition:
    "The pancreas makes insulin and trypsin, the pituitary gland makes various hormones, and other organs make their own proteins from amino acids; the board turns these pairs into correlation items.",
  whyItMatters:
    "One question, from the 2024 board paper: a one-mark correlation that pairs an organ with the protein it makes. Learn the organ and protein pairs of the book's diagram and read which side of the pair is missing.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2l1-glands",
      name: "Completing an organ and protein correlation",
      intuition:
        "A correlation is a pair of pairs. Work out how the first two words are linked, then find the word that links to the third in the same way.",
      definition:
        "- A correlation item gives one complete pair and half of a second pair, as in **Organ : Protein :: Organ : ____**.\n" +
        "- First name the link in the complete pair (here: the organ and the protein it makes). Then apply the **same link** to the second pair.\n" +
        "- The pancreas and the pituitary gland are glands; the book lists their products with the proteins of the other organs: **pancreas: insulin, trypsin**; **pituitary gland: various hormones**.\n" +
        "- If the organ is missing instead, work backwards: the protein **ossein** points to **bones**, **actin and myosin** to **muscles**.",
      table: {
        columns: ["Organ", "Protein to write"],
        rows: [
          { cells: ["Pancreas", "Insulin or trypsin"] },
          { cells: ["Pituitary gland", "Various hormones"] },
          { cells: ["Skin", "Melanin or keratin"] },
          { cells: ["Bones", "Ossein"] },
          { cells: ["Muscles", "Actin or myosin"] },
          { cells: ["Blood", "Haemoglobin or antibodies"] },
        ],
      },
      practiceSet: [
        { prompt: "Complete: Blood : Haemoglobin :: Muscles : ____", answer: "Actin (or myosin)" },
        { prompt: "Complete: Bones : Ossein :: Pituitary gland : ____", answer: "Various hormones" },
        { prompt: "Complete: Keratin : Skin :: Antibodies : ____", answer: "Blood" },
      ],
      pyqExampleId: "3ac34877-1b49-4adc-a4f4-8abd21816865",
      traps: [
        {
          title: "Reversing the order of the pair",
          body: "Keep the second pair in the same order as the first. If the first is organ then protein, the answer must be a protein.",
        },
      ],
    },
  ],
};
