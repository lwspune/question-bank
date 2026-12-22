import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EP_EQUIPOTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Equipotential Surfaces",
  title: "Equipotential Surfaces and the Field",
  oneLineDefinition:
    "An equipotential surface is one on which the potential has the same value everywhere, so no work is done in moving a charge along it and the electric field meets it at 90°.",
  whyItMatters:
    "1 question, from 2026: an objective MCQ on the angle between an equipotential surface and the electric field lines. The answer is 90°, and the reason (zero work along the surface) is what a written version of the same question would ask.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjpep-normal-cross",
      name: "Equipotential surfaces and why the field is normal to them",
      intuition:
        "Walk along a level path round a hill and you never go up or down. An equipotential surface is a level path for charge: moving along it changes nothing, so the field can have no part along it. The field must then point straight across the surface, from higher potential to lower.",
      definition:
        "- **Equipotential surface:** a surface with a constant value of potential at all points on it.\n" +
        "- **Work:** moving a charge q between two points A and B on it takes \\(W = q(V_B - V_A) = 0\\).\n" +
        "- **Field is normal:** if \\(\\vec{E}\\) had a component along the surface, moving a test charge against that component would need work. Since the work is zero, the field is at 90° to the surface at every point.\n" +
        "- **Direction:** the field points from a surface of higher potential towards one of lower potential.\n" +
        "- **Spacing:** \\(|\\vec{E}| = \\dfrac{|\\delta V|}{\\delta l}\\), where δl is the normal distance between two surfaces differing by δV. Where the field is strong, the surfaces crowd together.\n" +
        "- **Shapes in the book:** for a single point charge, concentric spheres centred on the charge; for a uniform field, planes at right angles to the field.",
      table: {
        columns: ["Statement", "Correct?", "Why"],
        rows: [
          { cells: ["The field lines cross an equipotential surface at 90°", "Yes", "A field part along the surface would make the work non-zero"], noteAmber: "Board 2026 asked this angle as an MCQ: 90°.", pyqExampleId: "d5a5d67b-c75e-404f-93b1-a1f046a14ea8" },
          { cells: ["Work is needed to move a charge along an equipotential surface", "No", "The potential difference between any two of its points is zero, so W = qΔV = 0"] },
          { cells: ["The field points towards higher potential", "No", "The field points the way the potential falls"] },
          { cells: ["Equipotential surfaces are equally spaced near a point charge", "No", "The field grows close to the charge, so for equal steps of V the spheres come closer together"] },
          { cells: ["The surfaces of a uniform field are planes", "Yes", "The planes are at right angles to the uniform field"] },
        ],
      },
      practiceSet: [
        { prompt: "How much work is done in moving a charge of \\(4\\ \\mu\\)C between two points of an equipotential surface at 120 V?", answer: "Zero" },
        { prompt: "Two equipotential surfaces 5 V apart are 0.25 cm apart in a uniform field. Find the field.", answer: "\\(E = \\dfrac{5}{0.0025} = 2000\\) V/m" },
        { prompt: "A uniform field points along the z-axis. What are its equipotential surfaces?", answer: "Planes at right angles to the z-axis (parallel to the x-y plane)" },
      ],
      pyqExampleId: "d5a5d67b-c75e-404f-93b1-a1f046a14ea8",
      traps: [
        {
          title: "0° picked because the field \"lies along\" the surface",
          body: "A field along the surface would push a charge along it and do work, which cannot happen on an equipotential. The angle is 90°, never 0° or 180°.",
        },
        {
          title: "Field drawn towards higher potential",
          body: "In a sketch of equipotentials with values marked, the arrows on the field lines must point from the higher value to the lower one.",
        },
        {
          title: "A property without its reason",
          body: "In a written answer, give the reason with each property: the field is normal BECAUSE no work is done along the surface. A bare statement earns only part of the mark.",
        },
      ],
    },
  ],
};
