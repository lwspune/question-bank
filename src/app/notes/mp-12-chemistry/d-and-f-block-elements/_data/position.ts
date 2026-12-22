import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_DF_POSITION_NOTE: SubtopicNote = {
  subtopicName: "Position in the Periodic Table",
  title: "The d-Block and the f-Block: Where They Sit and How Many",
  oneLineDefinition:
    "The d-block (groups 3 to 12) fills the (n−1)d orbitals in four transition series of ten elements each, forty in all; the f-block, set apart at the foot of the table, fills the (n−2)f orbitals.",
  whyItMatters:
    "5 questions: one from 2023, two from 2024 and two from 2026. The written answers ask three differences between d-block and f-block elements (2023) and the definition of d-block elements with two of their properties (2024). The one-mark parts ask the general configuration of the f-block (2024), the total number of d-block elements and a blank on what Zn, Cd and Hg are not considered to be (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcdf-block-compare",
      name: "d-block and f-block elements compared",
      intuition:
        "Picture the periodic table as a building. The d-block is the wide middle floor between the s-block and the p-block, where a d subshell one shell inside the outer shell fills. The f-block is the pair of rows kept below the building, where a subshell two shells inside fills.",
      definition:
        "- **d-block element:** the last electron enters an \\((n-1)d\\) orbital. General configuration \\((n-1)d^{1-10}\\,ns^{1-2}\\) (palladium is the exception, \\(4d^{10}5s^0\\)).\n" +
        "- **f-block element:** the last electron enters an \\((n-2)f\\) orbital. General configuration \\((n-2)f^{1-14}\\,(n-1)d^{0-1}\\,ns^2\\).\n" +
        "- **Properties of d-block elements** that a 2-mark answer can name: variable oxidation states, coloured ions, paramagnetism, complex formation, catalytic action, high melting points.\n" +
        "- For \"write three differences\", write each point as a matched pair: what the d-block does, then what the f-block does.",
      table: {
        columns: ["Point", "d-block (transition)", "f-block (inner transition)"],
        rows: [
          { cells: ["Subshell being filled", "(n−1)d", "(n−2)f"] },
          { cells: ["Place in the table", "Middle, groups 3 to 12", "Two rows at the foot of the table"] },
          { cells: ["Number of series", "Four: 3d, 4d, 5d, 6d", "Two: lanthanoids (4f) and actinoids (5f)"] },
          { cells: ["Oxidation states", "Many, varying from element to element", "Mainly +3 for the lanthanoids"] },
          {
            cells: ["Other name", "Transition elements", "Inner transition elements"],
            noteAmber: "Board 2023 asked three such differences; 2024 asked the definition of d-block elements with two properties.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Into which orbital does the last electron enter in an f-block element?", answer: "An (n−2)f orbital: 4f for the lanthanoids, 5f for the actinoids" },
        { prompt: "Why are f-block elements called inner transition elements?", answer: "Their last electron enters an f subshell two shells inside the outer shell, deeper than the d subshell of the transition elements" },
        { prompt: "To which block do the elements of groups 3 to 12 belong?", answer: "The d-block" },
      ],
      pyqExampleId: "0364f8ea-720b-45ea-b082-d859acd9d53e",
      traps: [
        {
          title: "Writing (n−1)f for the f-block",
          body: "The f-block fills the \\((n-2)f\\) subshell, two shells inside the outer one. \\((n-1)\\) goes with the d-block.",
        },
        {
          title: "A difference with one side missing",
          body: "\"d-block elements form coloured ions\" alone earns nothing as a difference. State what the f-block does on the same point.",
        },
        {
          title: "Every d-block atom has an outer s electron",
          body: "Palladium is \\(4d^{10}5s^0\\). That is why the general formula carries \\(ns^{1-2}\\) with palladium named as the exception.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcdf-series-forty",
      name: "The four transition series and group 12",
      intuition:
        "Each long period from period 4 to period 7 has ten places where d orbitals fill. Four rows of ten places give forty d-block elements.",
      definition:
        "- **Four series:** 3d (Sc to Zn), 4d (Y to Cd), 5d (La and Hf to Hg) and 6d (Ac and Rf to Cn), ten elements each: 4 × 10 = 40 d-block elements.\n" +
        "- **Transition metal (IUPAC):** a metal with an incomplete d subshell in its neutral atom or in its ions.\n" +
        "- **Zn, Cd and Hg** (group 12) have \\(d^{10}\\) in the atom and in their common ions, so they are not regarded as transition elements, though they are d-block elements.\n" +
        "- **Cu and Ag** have a full d subshell in the atom, but Cu²⁺ (\\(3d^9\\)) and Ag²⁺ (\\(4d^9\\)) are incomplete, so both are transition elements.",
      table: {
        columns: ["Series", "Period", "Elements", "Atomic numbers"],
        rows: [
          { cells: ["3d", "4", "Sc to Zn", "21 to 30"] },
          { cells: ["4d", "5", "Y to Cd", "39 to 48"] },
          { cells: ["5d", "6", "La, then Hf to Hg", "57, then 72 to 80"] },
          {
            cells: ["6d", "7", "Ac, then Rf to Cn", "89, then 104 to 112"],
            noteAmber: "Board 2026 asked the total number of d-block elements and why Zn, Cd and Hg are not called transition elements.",
          },
        ],
      },
      practiceSet: [
        { prompt: "How many elements are there in the 4d series, and which are the first and last?", answer: "Ten, from yttrium (39) to cadmium (48)" },
        { prompt: "Copper is [Ar]3d¹⁰4s¹. Why is it still a transition element?", answer: "Its common ion Cu²⁺ is 3d⁹, an incomplete d subshell" },
        { prompt: "Name the group whose members are d-block elements but not transition elements.", answer: "Group 12: zinc, cadmium and mercury" },
      ],
      pyqExampleId: "86efcb9e-8143-4cd8-bcee-9325e23cd736",
      traps: [
        {
          title: "Forgetting the 6d series",
          body: "A student who counts only 3d, 4d and 5d gets 30. The 6d series (Ac, then Rf to Cn) has ten places too.",
        },
        {
          title: "Calling zinc a transition metal",
          body: "Zinc sits in the d-block, but its atom (\\(3d^{10}4s^2\\)) and its ion Zn²⁺ (\\(3d^{10}\\)) both have full d orbitals. It is a d-block element, not a transition element.",
        },
        {
          title: "Ruling out copper because its atom is d¹⁰",
          body: "Cu is \\(3d^{10}4s^1\\), but Cu²⁺ is \\(3d^9\\). An incomplete d subshell in a common ion is enough to make it a transition element.",
        },
      ],
    },
  ],
};
