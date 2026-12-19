import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_DF_LANTHANOIDS_NOTE: SubtopicNote = {
  subtopicName: "The Lanthanoids",
  title: "The Lanthanoids: Configuration, +3 State and Contraction",
  oneLineDefinition:
    "The lanthanoids are the fourteen elements from cerium (58) to lutetium (71) that fill the 4f subshell; their configuration is [Xe]4f¹⁻¹⁴5d⁰⁻¹6s², their common oxidation state is +3, and their size shrinks steadily (lanthanoid contraction).",
  whyItMatters:
    "4 questions: two from 2025 and one each from 2023 and 2026. A 2023 short answer asks the important oxidation states of the lanthanides. The MCQs ask what lutetium is and the general configuration of the lanthanides (2025), and their most common oxidation state (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcdf-lanthanoid-config",
      name: "Members and configuration of the lanthanoids",
      intuition:
        "After lanthanum, the next fourteen electrons go into the deeply buried 4f subshell. The outer shells stay the same, so all fourteen elements behave almost alike.",
      definition:
        "- **Lanthanoids:** the 14 elements after lanthanum, Ce (58) to Lu (71), filling the 4f subshell.\n" +
        "- **General configuration:** \\([\\text{Xe}]\\,4f^{1-14}\\,5d^{0-1}\\,6s^2\\), written generally as \\((n-2)f^{1-14}(n-1)s^2p^6d^{0-1}ns^2\\) with n = 6.\n" +
        "- **Lanthanoid contraction:** the atomic and ionic radii decrease steadily from La to Lu, because a 4f electron shields the growing nuclear charge poorly. As a result Zr and Hf have almost the same radius.",
      table: {
        columns: ["Point", "Lanthanoids", "Actinoids"],
        rows: [
          { cells: ["Subshell filled", "4f", "5f"] },
          { cells: ["Range", "Ce (58) to Lu (71)", "Th (90) to Lr (103)"] },
          { cells: ["Common oxidation state", "+3", "+3, with many others"] },
          { cells: ["Radioactive", "Only promethium", "All of them"] },
        ],
      },
      practiceSet: [
        { prompt: "Which subshell is filled in the lanthanoids?", answer: "4f" },
        { prompt: "What is lanthanoid contraction?", answer: "The steady decrease in atomic and ionic radius from La to Lu" },
        { prompt: "Why do Zr and Hf have almost the same size?", answer: "Lanthanoid contraction cancels the expected increase in size of Hf" },
      ],
      pyqExampleId: "95a87d7b-f486-40b4-8642-b31e7b9f03af",
      traps: [
        {
          title: "Filling 5d or 6f",
          body: "Lanthanoids fill the 4f subshell, written (n−2)f with n = 6. Actinoids fill 5f.",
        },
        {
          title: "Lutetium as a transition element",
          body: "Lutetium (Z = 71) is the LAST lanthanoid, with a full 4f¹⁴.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcdf-lanthanoid-states",
      name: "Oxidation states of the lanthanoids",
      intuition:
        "Losing the two 6s electrons and one more (5d or 4f) is easy for every lanthanoid, so +3 is everywhere. A few go to +2 or +4 when that leaves an empty, half-filled or full 4f subshell.",
      definition:
        "- **+3** is the common and most stable oxidation state of all lanthanoids.\n" +
        "- **+4:** Ce (4f⁰), Tb (4f⁷). Ce⁴⁺ is a good oxidising agent (it returns to +3).\n" +
        "- **+2:** Eu (4f⁷), Yb (4f¹⁴). Eu²⁺ is a reducing agent.",
      table: {
        columns: ["Ion", "4f electrons", "Why it exists"],
        rows: [
          { cells: ["Ce⁴⁺", "4f⁰", "Empty 4f; an oxidant"] },
          { cells: ["Eu²⁺", "4f⁷", "Half-filled 4f; a reductant"] },
          { cells: ["Tb⁴⁺", "4f⁷", "Half-filled 4f"] },
          { cells: ["Yb²⁺", "4f¹⁴", "Filled 4f"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is Ce⁴⁺ an oxidising agent?", answer: "It tends to return to the stable +3 state by gaining an electron" },
        { prompt: "Name a lanthanoid that shows +2.", answer: "Europium (or ytterbium)" },
      ],
      pyqExampleId: "db862b4a-cafc-49f7-868a-38185d4ff902",
      traps: [
        {
          title: "+2 as the common state",
          body: "The common state is +3. +2 and +4 appear only where the 4f subshell becomes empty, half-filled or full.",
        },
      ],
    },
  ],
};
