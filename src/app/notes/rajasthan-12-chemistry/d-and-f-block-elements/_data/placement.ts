import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_DF_PLACEMENT_NOTE: SubtopicNote = {
  subtopicName: "Position in the Periodic Table",
  title: "Where the d-Block Sits and Which Elements Count as Transition Elements",
  oneLineDefinition:
    "The d-block is the middle part of the table, groups 3 to 12, where the d orbitals of the second-last shell fill in four rows (3d, 4d, 5d, 6d); a transition element is one with an incomplete d subshell in the atom or in a common ion.",
  whyItMatters:
    "1 question: a 2026 MCQ gives zinc, cadmium, cerium and rutherfordium and asks which one is a transition element. The answer needs two rules at once: group 12 metals are left out, and cerium belongs to the f-block.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcdf-pick-transition",
      name: "Picking out a transition element",
      intuition:
        "Think of the d-block as a long middle corridor with four floors. Every room on those floors is a d-block element, but only rooms whose d shelf is not yet full get the name transition element. Zinc's room has a full shelf, and cerium is not on the corridor at all: it lives in the f-block rows kept below the table.",
      definition:
        "- **d-block:** groups 3 to 12, between the s-block and the p-block. The incoming electron goes into an \\((n-1)d\\) orbital.\n" +
        "- **Four transition series:** 3d (Sc to Zn), 4d (Y to Cd), 5d (La, then Hf to Hg) and 6d (Ac, then Rf to Cn).\n" +
        "- **Transition element:** a metal with an incompletely filled d subshell in its neutral atom or in one of its common ions.\n" +
        "- **Zn, Cd, Hg and Cn** have \\((n-1)d^{10}ns^2\\) in the ground state and \\(d^{10}\\) in their usual +2 ions, so they are d-block elements but not transition elements.\n" +
        "- **f-block elements** such as Ce, Nd, Th or U are inner transition elements, a separate group, so they are never the answer to \"which is a transition element\".\n" +
        "- Order of work for a pick-one MCQ: strike out any f-block name, strike out group 12, and check the d count of what is left.",
      table: {
        columns: ["Series", "Period", "First and last members", "Group 12 member (not transition)"],
        rows: [
          { cells: ["3d", "4", "Scandium to zinc", "Zinc"] },
          { cells: ["4d", "5", "Yttrium to cadmium", "Cadmium"] },
          { cells: ["5d", "6", "Lanthanum, then hafnium to mercury", "Mercury"] },
          {
            cells: ["6d", "7", "Actinium, then rutherfordium to copernicium", "Copernicium"],
            noteAmber: "Board 2026 asked which of four elements is a transition element: only the 6d member qualified.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which of these is a transition element: mercury, manganese or neodymium?", answer: "Manganese (3d⁵4s², a partly filled d subshell). Mercury is group 12 and neodymium is a lanthanoid" },
        { prompt: "Silver is [Kr]4d¹⁰5s¹. Why is it still called a transition element?", answer: "Its ion Ag²⁺ is 4d⁹, an incompletely filled d subshell" },
        { prompt: "Name the four series of transition elements by the subshell they fill.", answer: "3d, 4d, 5d and 6d" },
      ],
      pyqExampleId: "eda40e73-fac8-4713-b0b4-8932e0d5ae31",
      traps: [
        {
          title: "Taking every d-block metal as a transition element",
          body: "Zinc, cadmium, mercury and copernicium sit in the d-block, yet their d subshell is full in the atom and in the +2 ion. In a pick-one MCQ they are the first options to strike out.",
        },
        {
          title: "Choosing an f-block element",
          body: "Cerium and thorium are inner transition elements. The word \"inner\" puts them in a different family, so they do not answer \"which is a transition element\".",
        },
        {
          title: "Stopping at three series",
          body: "The 6d series (actinium, then rutherfordium onwards) is the fourth transition series. A heavy, man-made element such as rutherfordium can be the correct transition element.",
        },
      ],
    },
  ],
};
