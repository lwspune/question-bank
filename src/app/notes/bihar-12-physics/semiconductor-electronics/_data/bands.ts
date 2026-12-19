import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_SE_BANDS_NOTE: SubtopicNote = {
  subtopicName: "Classification of Metals, Conductors and Semiconductors",
  title: "Energy Bands: Conductors, Semiconductors and Insulators",
  oneLineDefinition:
    "In a solid each atomic energy level spreads into a band; the gap E_g between the valence and conduction bands is zero in a conductor, about 1 eV in a semiconductor (silicon 1.1 eV, germanium 0.7 eV) and more than 3 eV in an insulator.",
  whyItMatters:
    "2 questions: the size of a semiconductor's energy gap (2024 MCQ, about 1 eV) and a 2026 long answer on what energy bands are, how they form, and how they separate conductors, semiconductors and insulators.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhpse-bands",
      name: "Energy bands and the energy gap",
      intuition:
        "One atom has sharp energy levels. Pack about 10²³ atoms together and each level smears into a broad band. Whether a material conducts depends on whether its electrons have empty room nearby in energy to move into.",
      definition:
        "- **Formation:** in a solid the outer orbits of neighbouring atoms overlap; by the Pauli principle each atomic level splits into as many close levels as there are atoms, forming a nearly continuous **band**.\n" +
        "- **Valence band:** filled by the valence electrons. **Conduction band:** the band above it, where electrons move freely. **Forbidden gap \\(E_g\\):** the energy range between them with no allowed levels.\n" +
        "- A long answer defines the bands, explains formation, and draws the three band diagrams.",
      table: {
        columns: ["Material", "Band picture", "Energy gap", "Conduction"],
        rows: [
          { cells: ["Conductor (metal)", "Valence and conduction bands overlap, or conduction band partly filled", "Zero", "Easy: many free electrons"] },
          { cells: ["Semiconductor", "Small gap; a few electrons cross it at room temperature", "About 1 eV (Si 1.1, Ge 0.7)", "Small, rises with temperature"], noteAmber: "Board 2024 asked: a semiconductor's gap is about 1 eV." },
          { cells: ["Insulator", "Wide gap; no electron can cross it", "More than 3 eV (diamond about 6 eV)", "Practically none"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the energy gap of silicon?", answer: "About 1.1 eV" },
        { prompt: "What is the forbidden energy gap of a conductor?", answer: "Zero: the bands overlap" },
        { prompt: "Which band holds the valence electrons?", answer: "The valence band" },
      ],
      pyqExampleId: "2d5096fb-8db8-4332-bff5-40efef620e30",
      traps: [
        {
          title: "10 eV for a semiconductor",
          body: "A gap of several eV makes an INSULATOR. Semiconductors have about 1 eV, small enough for heat to push a few electrons across.",
        },
        {
          title: "Conductors have a small gap",
          body: "In a conductor there is NO gap: the bands overlap or the conduction band is partly filled.",
        },
      ],
    },
  ],
};
