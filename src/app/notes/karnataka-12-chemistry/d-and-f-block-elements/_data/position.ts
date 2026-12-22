import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_DF_POSITION_NOTE: SubtopicNote = {
  subtopicName: "Position in the Periodic Table",
  title: "Transition Elements: The d-Block and Its Four Series",
  oneLineDefinition:
    "The d-block fills the middle of the periodic table, groups 3 to 12, in four series (3d, 4d, 5d, 6d); a transition element is a metal with an incomplete d subshell in its atom or in its common ions.",
  whyItMatters:
    "1 question: a 2-mark written question in 2026 (Exam 1) asks what transition elements are and wants one example. Both marks need the definition in terms of an incomplete d subshell and a correct element.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacdf-incomplete-d",
      name: "What makes an element a transition element",
      intuition:
        "Look at the subshell just inside the outer shell. If it is a d subshell that is not yet full, either in the atom or in the ion the element usually forms, the element is a transition element. If it stays full at every step, the element only sits in the d-block.",
      definition:
        "- **d-block:** the large middle part of the periodic table, groups 3 to 12, between the s-block and the p-block. Here the d orbitals of the second last shell receive electrons.\n" +
        "- **Four series:** 3d (Sc to Zn), 4d (Y to Cd), 5d (La and Hf to Hg) and 6d (Ac and Rf to Cn).\n" +
        "- **General outer configuration:** \\((n-1)d^{1-10}\\,ns^{1-2}\\), with palladium as the exception (\\(4d^{10}5s^0\\)).\n" +
        "- **Transition element (IUPAC):** a metal with an incomplete d subshell in the neutral atom or in its ions.\n" +
        "- **Zn, Cd and Hg** (group 12) have \\(d^{10}\\) in the ground state and in their common oxidation states, so they are not regarded as transition elements.\n" +
        "- **A full 2-mark answer:** the definition with the words \"incompletely filled d subshell\", then one example such as iron, chromium or copper.",
      table: {
        columns: ["Element", "Atom", "Common ion", "Transition element?"],
        rows: [
          {
            cells: ["Iron", "[Ar]3d⁶4s²", "Fe³⁺, 3d⁵", "Yes: d subshell incomplete"],
            noteAmber: "Board 2026 (Exam 1) asked what transition elements are, with an example.",
          },
          { cells: ["Chromium", "[Ar]3d⁵4s¹", "Cr³⁺, 3d³", "Yes: d subshell incomplete"] },
          { cells: ["Copper", "[Ar]3d¹⁰4s¹", "Cu²⁺, 3d⁹", "Yes: the ion has an incomplete d subshell"] },
          { cells: ["Zinc", "[Ar]3d¹⁰4s²", "Zn²⁺, 3d¹⁰", "No: full d subshell in atom and ion"] },
          { cells: ["Mercury", "[Xe]4f¹⁴5d¹⁰6s²", "Hg²⁺, 5d¹⁰", "No: full d subshell in atom and ion"] },
        ],
      },
      practiceSet: [
        { prompt: "Cadmium is [Kr]4d¹⁰5s² and forms Cd²⁺. Is it a transition element?", answer: "No. Its 4d subshell is full in the atom and in Cd²⁺, so it is a d-block element but not a transition element" },
        { prompt: "Name the four series of the d-block.", answer: "3d (Sc to Zn), 4d (Y to Cd), 5d (La and Hf to Hg) and 6d (Ac and Rf to Cn)" },
        { prompt: "Which d-block element has the outer configuration 4d¹⁰5s⁰?", answer: "Palladium, the exception to the general configuration" },
      ],
      pyqExampleId: "395b7a2a-186d-458e-b611-e87f936d8811",
      traps: [
        {
          title: "Every d-block element is a transition element",
          body: "Zinc, cadmium and mercury are in the d-block, but their d subshell is full in the atom and in the common ion. Do not give zinc as your example.",
        },
        {
          title: "Judging copper by its atom only",
          body: "Copper's atom is \\(3d^{10}4s^1\\), a full d subshell. Its common ion Cu²⁺ is \\(3d^9\\), which is incomplete, so copper IS a transition element.",
        },
        {
          title: "A definition without the d subshell",
          body: "\"Elements between the s-block and the p-block\" gives the position, not the definition. The mark goes for \"incompletely filled d subshell in the atom or its ions\".",
        },
      ],
    },
  ],
};
