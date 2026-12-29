import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MC_FORCES_NOTE: SubtopicNote = {
  subtopicName: "Forces and Torque on Currents",
  title: "Forces and Torque on Currents",
  oneLineDefinition:
    "Force between parallel wires, torque on a coil, and magnetic moment.",
  whyItMatters:
    "18 questions: 4 from KEAM Pharmacy and 14 from KEAM Engineering (7 from 2026). Check the angle between the field and the normal of the coil.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepmc-parallel",
      name: "Force between parallel wires",
      intuition:
        "Each wire lies in the field of the other. Currents in the same direction attract, which is the opposite of like charges.",
      definition:
        "- \\(\\dfrac Fl=\\dfrac{\\mu_0I_1I_2}{2\\pi d}=\\dfrac{2\\times10^{-7}I_1I_2}{d}\\).\n" +
        "- Same direction: attraction. Opposite directions: repulsion.\n" +
        "- The two forces are equal, even if the currents are not.\n" +
        "- Same force at a new distance: \\(I_1I_2\\propto d\\).",
      formula: {
        label: "Force per metre",
        latex: "\\dfrac Fl=\\dfrac{\\mu_0I_1I_2}{2\\pi d}",
      },
      authoredExample: {
        prompt: "Wires 4 cm apart carry 5 A and 8 A in opposite directions. Find the force per metre.",
        steps: [
          "\\(\\dfrac{2\\times10^{-7}\\times40}{0.04}\\).",
        ],
        answer: "\\(2\\times10^{-4}\\ N\\,m^{-1}\\), repulsive",
      },
      selfCheckExample: {
        prompt: "Two wires carry \\(I\\) each. The distance is made 4 times. What current in each gives the old force?",
        steps: [
          "\\(I^2\\propto d\\).",
        ],
        answer: "\\(2I\\)",
      },
      practiceSet: [
        { prompt: "Both currents doubled: force?", answer: "4 times" },
        { prompt: "Distance doubled: force?", answer: "halved" },
        { prompt: "Both currents reversed: attraction becomes?", answer: "still attraction" },
        { prompt: "1 A and 1 A, 1 m apart: force per metre?", answer: "\\(2\\times10^{-7}\\) N" },
      ],
      pyqExampleId: "48d20d50-bfd2-4d0d-99d8-ccf07afcd112",
      traps: [
        {
          title: "Per unit length",
          body: "If the force per metre is asked, a given length is extra data. Multiply by it only for the total force.",
        },
        {
          title: "One current is reversed",
          body: "Reversing one current changes repulsion to attraction. Doubling it only changes the size.",
        },
        {
          title: "Inverse, not inverse square",
          body: "The force between wires falls with \\(\\dfrac1d\\). So the current grows with \\(\\sqrt d\\), not with \\(d\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepmc-torque",
      name: "Torque on a current loop",
      intuition:
        "In a uniform field the forces on a closed loop add to zero. They can still turn it until its area vector points along the field.",
      definition:
        "- \\(\\tau=NIAB\\sin\\theta\\), with \\(\\theta\\) between the normal (area vector) and \\(\\vec B\\).\n" +
        "- Field in the plane of the coil: \\(\\theta=90^\\circ\\), greatest torque \\(NIAB\\).\n" +
        "- Plane at right angles to the field: \\(\\theta=0\\), no torque.\n" +
        "- Net force on a closed loop is zero, so the force on three arms is minus the force on the fourth.",
      formula: {
        label: "Torque",
        latex: "\\tau=NIAB\\sin\\theta",
      },
      authoredExample: {
        prompt: "A coil of 50 turns and area \\(0.02\\text{ m}^2\\) has 3 A. Its plane is parallel to a field of 0.4 T. Find the torque.",
        steps: [
          "\\(50\\times3\\times0.02\\times0.4\\).",
        ],
        answer: "1.2 N m",
      },
      selfCheckExample: {
        prompt: "The plane of a coil makes \\(60^\\circ\\) with the field. By what factor is the torque less than its greatest value?",
        steps: [
          "The normal makes \\(30^\\circ\\): \\(\\sin30^\\circ\\).",
        ],
        answer: "One half",
      },
      practiceSet: [
        { prompt: "Torque with the plane perpendicular to B?", answer: "zero" },
        { prompt: "Net force on a loop in a uniform field?", answer: "zero" },
        { prompt: "Turns doubled: torque?", answer: "doubled" },
        { prompt: "Final direction of the area vector?", answer: "along B" },
      ],
      pyqExampleId: "adbf086c-d6bc-42a0-85ed-e43f248751f9",
      traps: [
        {
          title: "Plane or normal",
          body: "\"Plane perpendicular to the field\" means the normal is along the field, so the torque is zero. The full value \\(NBIA\\) is printed for those who miss this.",
        },
        {
          title: "Rotation",
          body: "The loop turns only until it is in line. It does not start to rotate for ever.",
        },
        {
          title: "Three arms",
          body: "The other arms together give \\(-\\vec F\\), not \\(-3\\vec F\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepmc-moment",
      name: "Magnetic moment of a loop and an electron",
      intuition:
        "A current loop acts like a small magnet. Its strength is the current times the area it goes around.",
      definition:
        "- \\(m=NIA\\), unit \\(A\\,m^2\\).\n" +
        "- Wire of length \\(l\\) bent into one circle: \\(A=\\dfrac{l^2}{4\\pi}\\), so \\(m=\\dfrac{Il^2}{4\\pi}\\).\n" +
        "- Orbiting electron: \\(\\dfrac{\\mu}{L}=\\dfrac{e}{2m_e}\\), the gyromagnetic ratio, magnetic moment to angular momentum.\n" +
        "- Charge \\(q\\) on a circle of radius \\(a\\): \\(m=\\dfrac{qva}{2}\\).",
      formula: {
        label: "Circle from a wire",
        latex: "m=\\dfrac{Il^2}{4\\pi}",
      },
      authoredExample: {
        prompt: "A wire of 2 m with 5 A is bent into a circle. Find its magnetic moment.",
        steps: [
          "\\(\\dfrac{5\\times4}{4\\pi}\\).",
        ],
        answer: "\\(\\dfrac5\\pi\\ A\\,m^2\\)",
      },
      selfCheckExample: {
        prompt: "The same wire is bent into a square. Find the moment.",
        steps: [
          "Side 0.5 m, area \\(0.25\\text{ m}^2\\).",
        ],
        answer: "\\(1.25\\ A\\,m^2\\)",
      },
      practiceSet: [
        { prompt: "100 turns, 0.01 m², 2 A?", answer: "\\(2\\ A\\,m^2\\)" },
        { prompt: "Same wire wound into 2 turns: moment?", answer: "halved" },
        { prompt: "Radius doubled, same current: moment?", answer: "4 times" },
        { prompt: "Gyromagnetic ratio of an orbiting electron?", answer: "\\(\\dfrac{e}{2m_e}\\)" },
      ],
      pyqExampleId: "9e274eb1-9b7c-4f4c-8a17-40589a01f1e7",
      traps: [
        {
          title: "Circumference first",
          body: "\\(l\\) is the length of the wire, not the radius. Find \\(r=\\dfrac{l}{2\\pi}\\), then the area.",
        },
        {
          title: "Pi above or below",
          body: "\\(\\pi r^2\\) with \\(r=\\dfrac{l}{2\\pi}\\) leaves one \\(\\pi\\) below. The options with \\(\\pi\\) above are wrong.",
        },
        {
          title: "Which over which",
          body: "\\(\\dfrac{e}{2m_e}\\) is moment over angular momentum. One stem had the order reversed, but the options held only this value.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepmc-wire",
      name: "Force on a straight wire",
      intuition:
        "A current is moving charge, so a magnetic field pushes the wire. The part of the wire across the field is what counts.",
      definition:
        "- \\(\\vec F=I\\,\\vec l\\times\\vec B\\), of size \\(BIl\\sin\\theta\\).\n" +
        "- \\(\\theta\\) is the angle between the current and the field.\n" +
        "- Greatest at \\(90^\\circ\\): \\(BIl\\). Zero when the wire is along the field.\n" +
        "- The force is at right angles to both the wire and the field.\n" +
        "- A bent wire: use the straight line between its two ends as \\(\\vec l\\).",
      formula: {
        label: "Force on a wire",
        latex: "F=BIl\\sin\\theta",
      },
      authoredExample: {
        prompt: "A wire of 0.3 m carries 5 A at right angles to a field of 0.4 T. Find the force.",
        steps: [
          "\\(F=0.4\\times5\\times0.3\\).",
        ],
        answer: "0.6 N",
      },
      selfCheckExample: {
        prompt: "A wire lies along the field. What is the force on it?",
        steps: [
          "\\(\\sin0^\\circ=0\\).",
        ],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Force at 30° compared with 90°?", answer: "one half" },
        { prompt: "Current doubled: the force becomes?", answer: "2 times" },
        { prompt: "Force on 1 m with 1 A in 1 T at 90°?", answer: "1 N" },
        { prompt: "Angle for the greatest force?", answer: "90°" },
      ],
      pyqExampleId: "d928641a-a295-4a69-8697-37e31944b1c3",
      traps: [
        {
          title: "Sine, not cosine",
          body: "The angle is measured from the field. If \\(\\sin\\theta=\\dfrac12\\), the angle is \\(30^\\circ\\). The option \\(60^\\circ\\) comes from cosine.",
        },
        {
          title: "Length in metres",
          body: "Change centimetres first. Otherwise the force comes out 100 times too large.",
        },
      ],
    },
  ],
};
