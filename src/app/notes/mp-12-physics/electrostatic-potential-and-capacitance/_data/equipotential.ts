import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EP_EQUIPOTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Equipotential Surfaces",
  title: "Equipotential Surfaces",
  oneLineDefinition:
    "An equipotential surface has the same potential at every point, so moving a charge along it takes no work and the electric field crosses it at right angles, pointing towards lower potential.",
  whyItMatters:
    "1 question, from 2024: write two characteristics of an equipotential surface, a short written answer. The two the answer needs are zero work along the surface and a field at right angles to it, each with its reason.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mppep-equipotential",
      name: "Characteristics of equipotential surfaces",
      intuition:
        "Picture the contour lines on a map of a hill: every point on one line is at the same height, so walking along it you neither climb nor drop. An equipotential surface is such a contour for potential. The field, like the steepest way down a slope, always cuts straight across the contours.",
      definition:
        "- **Equipotential surface:** a surface with a constant value of potential at all points on it.\n" +
        "- **No work along it:** \\(W = q(V_B - V_A) = 0\\) when A and B lie on the same equipotential.\n" +
        "- **Field normal to it:** if the field had a part along the surface, moving a charge against that part would need work, which cannot happen on an equipotential.\n" +
        "- **Field towards lower potential:** E points from one equipotential to the next lower one.\n" +
        "- **Spacing:** \\(|E| = \\dfrac{|\\delta V|}{\\delta l}\\), measured normal to the surface. For equal steps of potential, the surfaces are closer together where the field is stronger.",
      table: {
        columns: ["Charge arrangement", "Shape of the equipotential surfaces", "Reason"],
        rows: [
          { cells: ["A single point charge", "Concentric spheres centred on the charge", "V = q/(4πε₀r) is the same for every point at one distance r"] },
          { cells: ["A uniform field along the x-axis", "Planes at right angles to the x-axis", "The field is along x, and the surfaces must be normal to it"] },
          { cells: ["Inside and on a charged conductor", "The whole conductor is one equipotential", "The field inside is zero, so the potential does not change"] },
        ],
      },
      practiceSet: [
        { prompt: "How much work is done in carrying a charge of 5 μC between two points on an equipotential surface at 30 V?", answer: "Zero" },
        { prompt: "In a uniform field, two equipotential surfaces 10 V apart are 2 cm apart. Find the field.", answer: "\\(E = \\dfrac{10}{0.02} = 500\\) V/m" },
        { prompt: "A uniform field points along the y-axis. What shape are its equipotential surfaces?", answer: "Planes at right angles to the y-axis" },
      ],
      pyqExampleId: "9c0d0797-9054-4ff9-86b3-127d534f94a7",
      traps: [
        {
          title: "Characteristic without its reason",
          body: "\"The field is perpendicular to the surface\" is a characteristic; add why (a part along the surface would do work). A bare list of two words is not a full written answer.",
        },
        {
          title: "Field drawn along the surface",
          body: "Field lines always cross equipotential surfaces at right angles. A sketch with field lines lying along a surface is wrong.",
        },
        {
          title: "Same spacing everywhere",
          body: "Equipotentials are evenly spaced only in a uniform field. Round a point charge they crowd together close to the charge, where the field is strongest.",
        },
      ],
    },
  ],
};
