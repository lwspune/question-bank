import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_DN_EMISSION_NOTE: SubtopicNote = {
  subtopicName: "Electron Emission",
  title: "Electron Emission and the Work Function",
  oneLineDefinition:
    "Free electrons are held inside a metal; the least energy that pulls one out through the surface is the work function φ₀, and it can be supplied by heat, a strong field or light.",
  whyItMatters:
    "4 questions, one in each year from 2023 to 2026, and all four ask the same thing: define the work function of a (photosensitive) surface, once with its unit (2023). It is a 1 or 2 mark definition, and the same φ₀ then appears in every photoelectric sum of the next two pages.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppdn-work-function",
      name: "Work function and the ways of emission",
      intuition:
        "Electrons roam freely inside a metal but stop at its surface, as if at the edge of a shallow pit. To lift one over the edge you must pay a fixed entry fee of energy. That fee is the work function, and it differs from metal to metal.",
      definition:
        "The **work function** φ₀ of a metal is the **minimum energy** needed to remove an electron from its surface. It is usually measured in **electron volts** (1 eV = 1.6 × 10⁻¹⁹ J). It depends on the metal and on the state of its surface, and is lowest for metals such as caesium and potassium, which is why they are used in photocells. The energy can be supplied in three ways.",
      table: {
        columns: ["Kind of emission", "Energy supplied by", "Example"],
        rows: [
          { cells: ["Thermionic emission", "Heat: the metal is made red hot", "Filament of a cathode-ray tube"], pyqExampleId: "94d114db-9028-47ea-be32-cd22da4c4c22" },
          { cells: ["Field emission", "A very strong electric field (about 10⁸ V/m)", "Spark across a sharp point"] },
          { cells: ["Photoelectric emission", "Light of high enough frequency", "Photocell, solar cell"] },
          { cells: ["Unit of work function", "Electron volt (eV); joule in SI", "Caesium about 2.1 eV, platinum about 5.6 eV"] },
        ],
      },
      practiceSet: [
        { prompt: "Define work function and write its unit.", answer: "The least energy needed to remove an electron from a metal surface; eV (or J)" },
        { prompt: "Convert a work function of 3 eV to joules.", answer: "4.8 × 10⁻¹⁹ J" },
      ],
      pyqExampleId: "94d114db-9028-47ea-be32-cd22da4c4c22",
      traps: [
        {
          title: "Energy of any electron",
          body: "The work function is the MINIMUM energy, for the electrons nearest the surface. Deeper electrons need more, which is why emitted electrons have a range of energies.",
        },
      ],
    },
  ],
};
