import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EP_EQUIPOTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Equipotential Surfaces",
  title: "Equipotential Surfaces",
  oneLineDefinition:
    "A surface on which the potential is the same everywhere: no work is done moving a charge along it, the field meets it at right angles, and two such surfaces never cross.",
  whyItMatters:
    "2 questions, both two-mark short answers: whether two equipotential surfaces can intersect, with the reason (2025), and what an equipotential surface is (2026). The board also asks for the shapes of these surfaces in the potential pages' long answers, so learn the table below.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppep-surfaces",
      name: "Equipotential surfaces: meaning and properties",
      intuition:
        "Think of the contour lines on a map: each joins places at the same height, and you walk along one without climbing. An equipotential surface joins points at the same potential, so a charge moved along it gains or loses no energy, and the field, like the steepest slope, points straight across it.",
      definition:
        "- **Equipotential surface:** a surface every point of which is at the same electric potential.\n" +
        "- The work done in moving a charge between two points of it is zero, because the work is the charge times the potential difference, and that difference is zero.\n" +
        "- The field is always normal to the surface: a component along it would do work on a charge moving along it.\n" +
        "- Surfaces drawn for equal steps of potential are closer together where the field is stronger.",
      table: {
        columns: ["Source or property", "Equipotential surfaces"],
        rows: [
          { cells: ["Point charge", "Concentric spheres centred on the charge"] },
          { cells: ["Uniform field", "Planes at right angles to the field lines"] },
          { cells: ["Long straight charged wire", "Coaxial cylinders round the wire"] },
          { cells: ["Charged conductor", "Its whole surface (and its inside) is at one potential"] },
          {
            cells: ["Two surfaces never cross", "At a crossing one point would have two potentials, and the field would have two directions there"],
            pyqExampleId: "16c77ab1-da44-4784-8fcf-d8188364eb8b",
            noteAmber: "UP Board 2025 asked this with the reason.",
          },
          { cells: ["Work along the surface", "Zero for any charge"] },
          { cells: ["Field direction", "Normal to the surface, from higher to lower potential"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the shape of the equipotential surfaces of a point charge?", answer: "Concentric spheres" },
        { prompt: "How much work is done moving a charge of 3 C along an equipotential surface?", answer: "Zero" },
        { prompt: "At what angle does the field meet an equipotential surface?", answer: "90°" },
      ],
      pyqExampleId: "16c77ab1-da44-4784-8fcf-d8188364eb8b",
      traps: [
        {
          title: "Zero work, so zero field",
          body: "No work is done moving a charge ALONG the surface, but the field across the surface can be large. Zero work does not mean zero field.",
        },
        {
          title: "Equal spacing in every field",
          body: "Equipotentials for equal steps of V are equally spaced only in a uniform field. Round a point charge they crowd together near the charge.",
        },
      ],
    },
  ],
};
