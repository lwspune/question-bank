import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_EF_FIELD_NOTE: SubtopicNote = {
  subtopicName: "Electric Field, Field Lines and Dipoles",
  title: "Electric Field, Field Lines and Dipoles",
  oneLineDefinition:
    "The electric field as force per unit charge, the force it puts on a charge whatever its motion, field lines, and the electric dipole with its field, torque and net force.",
  whyItMatters:
    "This page has 5 questions. Two use the field directly: the force on a moving charge in a uniform field (2023) and a charged copper ball held up in oil by a field (2024). Three are about dipoles: how the dipole field falls with distance (2023), force and torque in a non-uniform field (2024) and the net force in a uniform field (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpef-field",
      name: "Electric field of a point charge and the force it exerts",
      intuition:
        "A charge changes the space around it: any other charge placed there feels a force. The electric field at a point is that force per unit positive charge. Once you know the field, the force on any charge q is just qE, along E for a positive charge and against it for a negative one. A magnetic field cares about velocity; an electric field does not.",
      definition:
        "- \\(\\vec{E} = \\dfrac{\\vec{F}}{q}\\), in N/C (equal to V/m). Force on a charge: \\(\\vec{F} = q\\vec{E}\\), whatever its velocity.\n" +
        "- Point charge: \\(E = \\dfrac{kq}{r^{2}}\\), radially outward for +q, inward for −q.\n" +
        "- A charged body held still by a field: the electric force balances the weight less any upthrust, \\(qE = (\\rho - \\rho_{\\text{fluid}})Vg\\).\n" +
        "- **Field lines** start on positive charges and end on negative ones, never cross, are crowded where the field is strong, and form no closed loops.",
      formula: {
        label: "Electric field",
        latex: "\\vec{E} = \\frac{\\vec{F}}{q}, \\qquad E = \\frac{kq}{r^{2}}, \\qquad \\vec{F} = q\\vec{E}",
      },
      authoredExample: {
        prompt: "An electron is in a uniform field of \\(2 \\times 10^{4}\\) N/C. Find the force on it and its acceleration (mass \\(9.1 \\times 10^{-31}\\) kg).",
        steps: [
          "\\(F = eE = 1.6 \\times 10^{-19} \\times 2 \\times 10^{4} = 3.2 \\times 10^{-15}\\ \\text{N}\\), opposite to the field.",
          "\\(a = \\dfrac{F}{m} = \\dfrac{3.2 \\times 10^{-15}}{9.1 \\times 10^{-31}} \\approx 3.5 \\times 10^{15}\\ \\text{m/s}^{2}\\).",
        ],
        answer: "\\(3.2 \\times 10^{-15}\\) N against the field; about \\(3.5 \\times 10^{15}\\ \\text{m/s}^{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the electric field 3 m from a point charge of 2 µC.",
        steps: ["\\(E = \\dfrac{kq}{r^{2}} = \\dfrac{9 \\times 10^{9} \\times 2 \\times 10^{-6}}{9} = 2 \\times 10^{3}\\ \\text{N/C}\\)."],
        answer: "\\(2 \\times 10^{3}\\) N/C, pointing away from the charge",
      },
      practiceSet: [
        { prompt: "Can two electric field lines cross each other?", answer: "No; the field would have two directions at one point" },
        { prompt: "A proton and an electron sit in the same uniform field. How do the forces on them compare?", answer: "Equal in size, opposite in direction" },
        { prompt: "The distance from a point charge is doubled. What happens to the field?", answer: "It falls to a quarter" },
        { prompt: "Is N/C the same unit as V/m?", answer: "Yes" },
      ],
      pyqExampleId: "a75af555-3427-4c5e-8f63-ab132332c8d6",
      traps: [
        {
          title: "An electric field ignores velocity",
          body: "The force qE does not depend on how the charge moves. A force perpendicular to the velocity is the magnetic case, not the electric one.",
        },
        {
          title: "Subtract the upthrust in a fluid",
          body: "A body held still in oil needs qE equal to its weight minus the buoyant force, \\((\\rho - \\rho_{\\text{oil}})Vg\\), not its full weight.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpef-dipole",
      name: "The electric dipole: field, torque and net force",
      intuition:
        "A dipole is a pair of equal and opposite charges a small distance apart. Far away the two charges nearly cancel, so the field falls off faster than a single charge's, as \\(1/r^{3}\\). In a uniform field the two charges feel equal and opposite forces: no net force, but a twist that turns the dipole toward the field. Only a non-uniform field can also pull it as a whole.",
      definition:
        "- Dipole moment: \\(p = q \\times 2a\\), directed from −q to +q.\n" +
        "- Field far away: on the axis \\(E = \\dfrac{2kp}{r^{3}}\\), on the equatorial line \\(E = \\dfrac{kp}{r^{3}}\\). Both fall as \\(\\dfrac{1}{r^{3}}\\), and the axial field is twice the equatorial one.\n" +
        "- In a **uniform** field: net force zero, torque \\(\\tau = pE\\sin\\theta\\) (\\(\\vec{\\tau} = \\vec{p} \\times \\vec{E}\\)), largest at 90°, zero when p is along E.\n" +
        "- In a **non-uniform** field: the forces on the two charges differ, so there is a net force; with p parallel to E the torque is still zero.",
      formula: {
        label: "Dipole",
        latex: "p = q(2a), \\qquad E_{\\text{axis}} = \\frac{2kp}{r^{3}}, \\qquad E_{\\text{equator}} = \\frac{kp}{r^{3}}, \\qquad \\tau = pE\\sin\\theta",
      },
      authoredExample: {
        prompt:
          "A dipole of moment \\(4 \\times 10^{-9}\\) C m makes 30° with a uniform field of \\(5 \\times 10^{4}\\) N/C. Find the torque on it and the net force.",
        steps: [
          "\\(\\tau = pE\\sin\\theta = 4 \\times 10^{-9} \\times 5 \\times 10^{4} \\times 0.5 = 1 \\times 10^{-4}\\ \\text{N m}\\).",
          "The field is uniform, so the forces on the two charges cancel: net force zero.",
        ],
        answer: "Torque \\(10^{-4}\\) N m; net force zero",
      },
      selfCheckExample: {
        prompt: "At the same large distance r from a short dipole, what is the ratio of the field on its axis to the field on its equatorial line?",
        steps: ["\\(\\dfrac{2kp/r^{3}}{kp/r^{3}} = 2\\)."],
        answer: "2 : 1",
      },
      practiceSet: [
        { prompt: "At what angle to a uniform field is the torque on a dipole greatest?", answer: "90°" },
        { prompt: "In which direction does the dipole moment point?", answer: "From the negative charge to the positive charge" },
        { prompt: "How does a dipole's field change when the distance is doubled, far from the dipole?", answer: "It falls to one eighth" },
        { prompt: "In which orientation is a dipole in stable equilibrium in a uniform field?", answer: "With p along E" },
      ],
      pyqExampleId: "505ffe6f-bf2a-4f1d-b4cc-3f94645f64bd",
      traps: [
        {
          title: "Uniform field: torque yes, force no",
          body: "A dipole in a uniform field can turn but cannot be pushed along: the net force is zero for every orientation. A non-uniform field is needed for a net force.",
        },
        {
          title: "Dipole field goes as 1/r³",
          body: "A point charge's field falls as \\(1/r^{2}\\), but a dipole's falls as \\(1/r^{3}\\) because its two charges nearly cancel far away.",
        },
      ],
    },
  ],
};
