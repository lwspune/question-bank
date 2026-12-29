import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_ES_DIPOLE_NOTE: SubtopicNote = {
  subtopicName: "Electric Dipole",
  title: "Electric Dipole",
  oneLineDefinition:
    "Field and potential of a dipole, and its torque and energy in a uniform field.",
  whyItMatters:
    "9 questions, none from KEAM Pharmacy, 8 of them EASY. Sine for torque, cosine for work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepes-own",
      name: "Field and potential of a dipole",
      intuition:
        "Seen from far away, the two charges nearly cancel. So the effect falls faster with distance than for a single charge.",
      definition:
        "- \\(p=q\\times2a\\), from \\(-q\\) to \\(+q\\).\n" +
        "- Far on the axis: \\(E=\\dfrac{2kp}{r^3}\\). On the perpendicular bisector: \\(E=\\dfrac{kp}{r^3}\\), opposite to \\(\\vec p\\).\n" +
        "- Potential on the axis: \\(V=\\dfrac{kp}{r^2}\\). On the perpendicular bisector: zero.",
      formula: {
        label: "Far point on the axis",
        latex: "E=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2p}{r^3}",
      },
      authoredExample: {
        prompt: "The field far from a dipole on its axis is 80 N/C. Find it at double the distance.",
        steps: [
          "\\(\\dfrac{80}{2^3}\\).",
        ],
        answer: "10 N/C",
      },
      selfCheckExample: {
        prompt: "The potential on the axis at a distance \\(r\\) is 90 V. Find it at \\(3r\\).",
        steps: [
          "\\(\\dfrac{90}{9}\\).",
        ],
        answer: "10 V",
      },
      practiceSet: [
        { prompt: "Unit of dipole moment?", answer: "C m" },
        { prompt: "Axis to bisector at the same far distance: ratio of fields?", answer: "\\(2:1\\)" },
        { prompt: "Total charge of a dipole?", answer: "zero" },
        { prompt: "Potential at the centre of a dipole?", answer: "zero" },
      ],
      pyqExampleId: "ce0cade0-bb35-4d4b-b54e-645ef35b25c1",
      traps: [
        {
          title: "One power more than a charge",
          body: "A charge has \\(\\dfrac{1}{r^2}\\) for the field and \\(\\dfrac1r\\) for the potential. A dipole has \\(\\dfrac{1}{r^3}\\) and \\(\\dfrac{1}{r^2}\\).",
        },
        {
          title: "Inversely proportional to",
          body: "\"Inversely proportional to \\(r^2\\)\" and \"proportional to \\(r^{-2}\\)\" say the same. An option with \\(r^{-2}\\) after the word inversely is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepes-torque",
      name: "Torque on a dipole",
      intuition:
        "The two ends are pulled in opposite directions. In a uniform field these pulls are equal, so the dipole turns but does not move off.",
      definition:
        "- \\(\\vec\\tau=\\vec p\\times\\vec E\\), of size \\(pE\\sin\\theta\\).\n" +
        "- Greatest at \\(90^\\circ\\), zero at \\(0^\\circ\\) and \\(180^\\circ\\).\n" +
        "- Net force in a uniform field is zero.\n" +
        "- In a non-uniform field there is also a net force.",
      visualizationSlug: "cet-dipole-torque",
      formula: {
        label: "Torque",
        latex: "\\tau=pE\\sin\\theta",
      },
      authoredExample: {
        prompt: "A dipole of length 4 cm at \\(30^\\circ\\) to a field of \\(10^5\\) N/C has a torque of 8 N m. Find each charge.",
        steps: [
          "\\(p=\\dfrac{8}{10^5\\times0.5}=1.6\\times10^{-4}\\) C m.",
          "\\(q=\\dfrac{p}{0.04}\\).",
        ],
        answer: "\\(4\\times10^{-3}\\) C",
      },
      selfCheckExample: {
        prompt: "The torque is 5 N m at \\(30^\\circ\\). Find the greatest torque in the same field.",
        steps: [
          "\\(pE=\\dfrac{5}{\\sin30^\\circ}\\).",
        ],
        answer: "10 N m",
      },
      practiceSet: [
        { prompt: "Torque at \\(90^\\circ\\)?", answer: "\\(pE\\)" },
        { prompt: "Torque when p is along E?", answer: "zero" },
        { prompt: "Torque at \\(60^\\circ\\)?", answer: "\\(\\dfrac{\\sqrt3}{2}pE\\)" },
        { prompt: "Net force in a uniform field?", answer: "zero" },
      ],
      pyqExampleId: "5e97a194-db05-409d-8176-d1a064efcdc3",
      traps: [
        {
          title: "Order of the angles",
          body: "From \\(30^\\circ\\) to \\(45^\\circ\\) the torque rises, so the factor is above 1. The inverse \\(\\dfrac{1}{\\sqrt2}\\) is printed.",
        },
        {
          title: "Length in metres",
          body: "Change cm to m before dividing. The answer may be asked in mC, which is another change.",
        },
        {
          title: "Cross, not dot",
          body: "\\(\\vec P\\cdot\\vec E\\) is an energy without direction. A torque is a cross product.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepes-work",
      name: "Work of turning a dipole",
      intuition:
        "A dipole along the field has the least energy. Turning it away stores energy, and only the first and last angles matter.",
      definition:
        "- \\(U=-pE\\cos\\theta\\).\n" +
        "- \\(W=pE(\\cos\\theta_1-\\cos\\theta_2)\\).\n" +
        "- From \\(0^\\circ\\): \\(W=pE(1-\\cos\\theta)\\).\n" +
        "- Equal angles on both sides of the field have the same energy.",
      formula: {
        label: "Work",
        latex: "W=pE(\\cos\\theta_1-\\cos\\theta_2)",
      },
      authoredExample: {
        prompt: "A dipole of \\(5\\ \\mu C\\,m\\) in a field of \\(2\\times10^6\\) V/m is turned from \\(0^\\circ\\) to \\(90^\\circ\\). Find the work.",
        steps: [
          "\\(pE=10\\) J.",
          "\\(10(1-0)\\).",
        ],
        answer: "10 J",
      },
      selfCheckExample: {
        prompt: "Find the work to turn a dipole from \\(60^\\circ\\) to \\(120^\\circ\\).",
        steps: [
          "\\(pE\\left(\\dfrac12+\\dfrac12\\right)\\).",
        ],
        answer: "\\(pE\\)",
      },
      practiceSet: [
        { prompt: "Work from \\(0^\\circ\\) to \\(180^\\circ\\)?", answer: "\\(2pE\\)" },
        { prompt: "Position of stable equilibrium?", answer: "\\(\\theta=0^\\circ\\)" },
        { prompt: "Potential energy at \\(90^\\circ\\)?", answer: "zero" },
        { prompt: "Work from \\(-30^\\circ\\) to \\(30^\\circ\\)?", answer: "zero" },
      ],
      pyqExampleId: "c3bb27e4-8167-4668-aee9-9afea51621d4",
      traps: [
        {
          title: "Sine is for torque",
          body: "Work uses cosines. \\(pE\\sin\\theta\\) is not an energy change.",
        },
        {
          title: "Cosine of a negative angle",
          body: "\\(\\cos(-45^\\circ)=\\cos45^\\circ\\). A turn through \\(90^\\circ\\) across the field can need no work at all.",
        },
      ],
    },
  ],
};
