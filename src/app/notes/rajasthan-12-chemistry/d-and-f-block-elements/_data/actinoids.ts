import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_DF_ACTINOIDS_NOTE: SubtopicNote = {
  subtopicName: "The Actinoids",
  title: "The Actinoids: Members and How They Differ from the Lanthanoids",
  oneLineDefinition:
    "The actinoids are the fourteen elements after actinium, thorium (90) to lawrencium (103), which formally fill the 5f subshell; all are radioactive, the early members show oxidation states well above +3, and their contraction is larger from element to element than in the lanthanoids.",
  whyItMatters:
    "1 question: a 2025 MCQ gives thorium, cerium, cadmium and chromium and asks which is an element of the actinoid series. Telling the two f-block series apart, and both from the d-block, is all it needs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcdf-actinoid-spot",
      name: "Recognising an actinoid and comparing it with a lanthanoid",
      intuition:
        "The two f-block rows sit one above the other at the foot of the table. The upper row (Ce to Lu) fills 4f; the lower row (Th to Lr) fills 5f. The 5f orbitals are less buried than 4f, so actinoids use more of their electrons in bonding, and they behave in a more varied way.",
      definition:
        "- **Members:** thorium (90) to lawrencium (103). Actinium (89) is discussed with them but is not one of the fourteen.\n" +
        "- **Configuration:** \\(7s^2\\) in all, with variable filling of 5f and 6d. Thorium is \\([\\text{Rn}]\\,6d^2 7s^2\\): its first 5f electron comes in only from protactinium onwards.\n" +
        "- **Radioactive:** every actinoid is radioactive; the later members live from a day down to about 3 minutes (lawrencium).\n" +
        "- **Oxidation states:** +3 in general, but the first half goes higher: Th +4, Pa +5, U +6 and Np +7. The 5f, 6d and 7s levels have comparable energies.\n" +
        "- **Actinoid contraction:** greater from element to element than the lanthanoid contraction, because 5f electrons shield poorly.\n" +
        "- To spot an actinoid in a list, check the atomic number: 90 to 103. Cerium, neodymium and gadolinium are lanthanoids; cadmium and chromium are d-block metals.",
      table: {
        columns: ["Point", "Lanthanoids", "Actinoids"],
        rows: [
          {
            cells: ["Members", "Cerium to lutetium (58 to 71)", "Thorium to lawrencium (90 to 103)"],
            noteAmber: "Board 2025 asked which of four elements belongs to the actinoid series.",
          },
          { cells: ["Subshell filled", "4f", "5f"] },
          { cells: ["Oxidation states", "Mainly +3", "+3, and up to +7 in the first half (Np)"] },
          { cells: ["5f or 4f in bonding", "4f deeply buried, little part in bonding", "5f less buried, takes part in bonding far more"] },
          { cells: ["Contraction", "Smaller from element to element", "Greater from element to element"] },
        ],
      },
      practiceSet: [
        { prompt: "Which actinoid reaches the highest oxidation state, and what is that state?", answer: "Neptunium, +7" },
        { prompt: "Give the reason for the larger spread of oxidation states among actinoids compared with lanthanoids.", answer: "Their 5f, 6d and 7s levels have comparable energies, so a varying number of electrons can be used" },
        { prompt: "How many elements form the actinoid series, and which subshell do they fill?", answer: "Fourteen, filling 5f" },
      ],
      pyqExampleId: "11faec2b-7a73-4cb8-8344-721699f3de7f",
      traps: [
        {
          title: "Mixing up the two f-block rows",
          body: "Cerium starts the lanthanoids (4f) and thorium starts the actinoids (5f). Learn the first member of each row with its atomic number.",
        },
        {
          title: "Ruling out thorium because its atom has no 5f electron",
          body: "Thorium is \\(6d^2 7s^2\\), yet it is counted as the first actinoid. Membership goes by position after actinium, not by a 5f electron in the ground state.",
        },
      ],
    },
  ],
};
