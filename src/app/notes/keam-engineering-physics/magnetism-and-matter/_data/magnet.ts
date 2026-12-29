import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MM_MAGNET_NOTE: SubtopicNote = {
  subtopicName: "Bar Magnet and Earth's Magnetism",
  title: "Bar Magnet and Earth's Magnetism",
  oneLineDefinition:
    "Magnetic moment, torque, energy and work in a uniform field, and the angle of dip.",
  whyItMatters:
    "8 questions: 1 from KEAM Pharmacy and 7 from KEAM Engineering (4 from 2026). Use cosines for work and sines for torque.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepmm-moment",
      name: "Magnetic moment and field lines",
      intuition:
        "A magnet has two poles that cannot be separated. The magnetic moment tells how strong the pair is.",
      definition:
        "- \\(M=m\\times l\\), pole strength times magnetic length.\n" +
        "- Cut across the length: each half has the same pole strength and half the moment. Cut along the length: half the pole strength and half the moment.\n" +
        "- Orbiting electron: \\(\\dfrac{\\mu}{L}=\\dfrac{e}{2m}\\).\n" +
        "- Field lines are closed loops and never cross. Isolated poles do not exist. Moving charges produce magnetic fields.",
      visualizationSlug: "bar-magnet-field-lines",
      formula: {
        label: "Magnetic moment",
        latex: "M=m\\,l",
      },
      authoredExample: {
        prompt: "A magnet of moment \\(M\\) is cut across into 3 equal pieces. Find the moment of each piece.",
        steps: [
          "The pole strength is unchanged and the length is one third.",
        ],
        answer: "\\(\\dfrac M3\\)",
      },
      selfCheckExample: {
        prompt: "A thin magnetised wire of moment \\(M\\) is bent at its middle into a right angle. Find the new moment.",
        steps: [
          "The poles are now \\(\\sqrt{\\left(\\dfrac l2\\right)^2+\\left(\\dfrac l2\\right)^2}=\\dfrac{l}{\\sqrt2}\\) apart.",
        ],
        answer: "\\(\\dfrac{M}{\\sqrt2}\\)",
      },
      practiceSet: [
        { prompt: "Unit of magnetic moment?", answer: "\\(A\\,m^2\\)" },
        { prompt: "Can two field lines cross?", answer: "no" },
        { prompt: "Moment to angular momentum of an orbiting electron?", answer: "\\(\\dfrac{e}{2m}\\)" },
        { prompt: "Direction of the moment of a magnet?", answer: "from south to north" },
      ],
      pyqExampleId: "c68f8c1a-bb91-4d1f-8d72-832076e4f769",
      traps: [
        {
          title: "Every piece is a magnet",
          body: "Cutting never gives a single pole. The pole strength stays the same if the cut is across the length.",
        },
        {
          title: "Factor two",
          body: "\\(\\dfrac{e}{2m}\\) has a 2 from the area of the orbit. Without it you get the ratio for the spin.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepmm-field",
      name: "Magnet in a uniform field",
      intuition:
        "The two poles feel equal and opposite forces. They cannot move the magnet away, but they turn it towards the field.",
      definition:
        "- Force zero, torque \\(\\vec M\\times\\vec B\\) of size \\(MB\\sin\\theta\\).\n" +
        "- Potential energy \\(U=-MB\\cos\\theta\\), least at \\(\\theta=0\\).\n" +
        "- Work of turning: \\(W=MB(\\cos\\theta_1-\\cos\\theta_2)\\).\n" +
        "- Angle of dip: \\(\\tan\\delta=\\dfrac{B_V}{B_H}\\) and \\(B_H=B\\cos\\delta\\).",
      visualizationSlug: "jee-magnetic-dipole-torque",
      formula: {
        label: "Work of turning",
        latex: "W=MB(\\cos\\theta_1-\\cos\\theta_2)",
      },
      authoredExample: {
        prompt: "Turning a magnet from \\(0^\\circ\\) to \\(60^\\circ\\) needs 3 J. How much more is needed to reach \\(90^\\circ\\)?",
        steps: [
          "\\(MB(1-\\dfrac12)=3\\), so \\(MB=6\\) J.",
          "\\(6\\left(\\dfrac12-0\\right)\\).",
        ],
        answer: "3 J",
      },
      selfCheckExample: {
        prompt: "At a place \\(B_H=0.3\\) G and the dip is \\(45^\\circ\\). Find the vertical component.",
        steps: [
          "\\(B_V=B_H\\tan45^\\circ\\).",
        ],
        answer: "0.3 G",
      },
      practiceSet: [
        { prompt: "Work from \\(0^\\circ\\) to \\(180^\\circ\\)?", answer: "\\(2MB\\)" },
        { prompt: "Net force in a uniform field?", answer: "zero" },
        { prompt: "Dip at the magnetic equator?", answer: "\\(0^\\circ\\)" },
        { prompt: "Dip at the magnetic poles?", answer: "\\(90^\\circ\\)" },
      ],
      pyqExampleId: "0ed1dc88-8acc-4e62-960b-9ab3dd8f6ff9",
      traps: [
        {
          title: "Equal angles, unequal work",
          body: "The second \\(45^\\circ\\) needs more work than the first, because the cosine falls faster there. Repeating the first value is a printed trap.",
        },
        {
          title: "Torque and force",
          body: "\\(\\vec M\\times\\vec B\\) is the torque. The net force in a uniform field is zero.",
        },
        {
          title: "Which component is above",
          body: "\\(\\tan\\delta\\) has the vertical part above. Turning it over gives \\(30^\\circ\\) in place of \\(60^\\circ\\).",
        },
      ],
    },
  ],
};
