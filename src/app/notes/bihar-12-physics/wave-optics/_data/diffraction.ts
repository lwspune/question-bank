import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_WO_DIFFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Diffraction",
  title: "Diffraction of Light",
  oneLineDefinition:
    "Diffraction is the bending of light round the edges of an obstacle or aperture into the geometrical shadow, noticeable when the opening is comparable to the wavelength; a single slit of width a gives minima at a sin θ = nλ and a central maximum twice as wide as the others.",
  whyItMatters:
    "2 questions, both short answers: what diffraction of light means (2022) and two differences between interference and diffraction (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhpwo-diffraction",
      name: "Diffraction and how it differs from interference",
      intuition:
        "Sound bends round a doorway easily because its waves are about a metre long. Light bends too, but its waves are so short that you only notice it at very narrow slits or very sharp edges.",
      definition:
        "- **Diffraction:** bending of light round the edges of an obstacle or aperture and its spreading into the region of geometrical shadow. Noticeable when the obstacle or slit is comparable to the wavelength.\n" +
        "- **Single slit** of width a: minima at \\(a\\sin\\theta = n\\lambda\\); angular width of the central maximum \\(\\dfrac{2\\lambda}{a}\\); linear width on a screen at D, \\(\\dfrac{2\\lambda D}{a}\\).\n" +
        "- A narrower slit gives a **wider** central maximum.",
      table: {
        columns: ["Interference", "Diffraction"],
        rows: [
          { cells: ["Superposition of waves from two coherent sources", "Superposition of wavelets from different parts of the same wavefront"] },
          { cells: ["All bright fringes equally bright", "Central maximum brightest; others fall off quickly"] },
          { cells: ["Fringes of equal width", "Central maximum twice as wide as the others"], noteAmber: "Board 2025 asked two differences between interference and diffraction." },
          { cells: ["Dark fringes perfectly dark", "Minima not perfectly dark"] },
        ],
      },
      practiceSet: [
        { prompt: "When is diffraction of light noticeable?", answer: "When the slit or obstacle is comparable in size to the wavelength" },
        { prompt: "What happens to the central maximum if the slit is made narrower?", answer: "It becomes wider" },
        { prompt: "Write the condition for the first minimum of a single slit.", answer: "a sin θ = λ" },
      ],
      pyqExampleId: "ce3b04ad-a18b-4672-9c20-6d84aad9f2ac",
      traps: [
        {
          title: "Wider slit, wider pattern",
          body: "The central maximum's width is 2λD/a: a WIDER slit gives a NARROWER pattern.",
        },
        {
          title: "Diffraction needs two sources",
          body: "Diffraction is from different parts of ONE wavefront. Two coherent sources is the mark of interference.",
        },
      ],
    },
  ],
};
