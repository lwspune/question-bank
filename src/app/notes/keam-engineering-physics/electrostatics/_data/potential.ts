import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_ES_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Potential, Work and Conductors",
  title: "Potential, Work and Conductors",
  oneLineDefinition:
    "Work for each unit of charge, field from potential, and charge on joined conductors.",
  whyItMatters:
    "17 questions: 2 from KEAM Pharmacy and 15 from KEAM Engineering (7 from 2026). Potential is a number, so add it without directions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepes-work",
      name: "Work and potential difference",
      intuition:
        "Potential difference is the work needed for one coulomb. So multiply by the charge to get the work, whatever the path.",
      definition:
        "- \\(W=q(V_B-V_A)\\).\n" +
        "- Charge starting at rest: \\(qV=\\dfrac12mv^2\\).\n" +
        "- Points at equal distance from a charge have equal potential, so \\(W=0\\) between them.\n" +
        "- Work in electron volt: charge in units of \\(e\\) times the volts. \\(1\\text{ eV}=1.6\\times10^{-19}\\) J.\n" +
        "- Two charges: \\(U=\\dfrac{kq_1q_2}{r}\\), and work is the change of \\(U\\). For charged spheres measure from the centres.",
      formula: {
        label: "Work",
        latex: "W=q(V_B-V_A)",
      },
      authoredExample: {
        prompt: "A body of mass 2 g has a charge of \\(4\\ \\mu C\\) and starts from rest. What potential difference gives it 20 m/s?",
        steps: [
          "\\(V=\\dfrac{mv^2}{2q}=\\dfrac{0.002\\times400}{8\\times10^{-6}}\\).",
        ],
        answer: "\\(10^5\\) V",
      },
      selfCheckExample: {
        prompt: "Two charges of \\(1\\ \\mu C\\) are brought from 90 cm to 45 cm. Find the work.",
        steps: [
          "\\(9\\times10^{-3}\\left(\\dfrac{1}{0.45}-\\dfrac{1}{0.9}\\right)\\).",
        ],
        answer: "\\(10^{-2}\\) J",
      },
      practiceSet: [
        { prompt: "20 J for 4 C: potential difference?", answer: "5 V" },
        { prompt: "An electron moves through 100 V: energy?", answer: "100 eV" },
        { prompt: "Work along an equipotential surface?", answer: "zero" },
        { prompt: "Alpha particle through 50 V: energy?", answer: "100 eV" },
      ],
      pyqExampleId: "fd5e24f8-e516-4cab-857d-0af022e89c56",
      traps: [
        {
          title: "Potential at Q, not the difference",
          body: "Add the potential of the first point at the end. The difference alone is one of the options.",
        },
        {
          title: "Path of the triangle",
          body: "The side of the triangle and the size of the charge are not needed when both points are equally far from the source.",
        },
        {
          title: "Squares for force only",
          body: "Potential energy has \\(\\dfrac1r\\), not \\(\\dfrac{1}{r^2}\\). Take the difference of the inverses, not the inverse of the difference.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepes-field",
      name: "Potential and field",
      intuition:
        "The field shows how fast the potential changes with distance, and it points towards lower potential.",
      definition:
        "- \\(E=-\\dfrac{dV}{dx}\\). In a uniform field \\(E=\\dfrac Vd\\).\n" +
        "- \\(V=\\dfrac{kq}{r}\\), with the sign of \\(q\\). Potentials add as numbers.\n" +
        "- \\(1\\ V\\,m^{-1}=1\\ N\\,C^{-1}\\).",
      formula: {
        label: "Field from potential",
        latex: "E=-\\dfrac{dV}{dx}",
      },
      authoredExample: {
        prompt: "\\(V=2x^3-5x\\) volt. Find the size of the field at \\(x=2\\) m.",
        steps: [
          "\\(\\dfrac{dV}{dx}=6x^2-5=19\\).",
        ],
        answer: "19 V/m",
      },
      selfCheckExample: {
        prompt: "Four charges \\(+Q\\) are at the corners of a square, each at a distance \\(d\\) from the centre. Find the potential at the centre.",
        steps: [
          "Each gives the same number, and all are positive.",
        ],
        answer: "\\(\\dfrac{4kQ}{d}\\)",
      },
      practiceSet: [
        { prompt: "100 V across 5 cm: field?", answer: "2000 V/m" },
        { prompt: "Constant potential in a region: field?", answer: "zero" },
        { prompt: "+Q and −Q at equal distances: potential?", answer: "zero" },
        { prompt: "Direction of E compared with the change of V?", answer: "towards lower potential" },
      ],
      pyqExampleId: "7a7a799b-4ec5-4609-8729-320062f85d24",
      traps: [
        {
          title: "Differentiate first",
          body: "Putting \\(x\\) into \\(V\\) gives the potential, not the field.",
        },
        {
          title: "No angles for potential",
          body: "At the corner of a triangle the fields need a vector sum with \\(\\sqrt3\\). The potentials simply add. \\(\\sqrt3K\\) is printed.",
        },
        {
          title: "Metres",
          body: "A gap in cm makes the field 100 times larger than volts divided by centimetres.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepes-conductor",
      name: "Equipotential surfaces and joined conductors",
      intuition:
        "Charge in a metal moves until the whole metal is at one potential. This single fact explains shells, cavities and joined spheres.",
      definition:
        "- Inside a charged conductor or shell: \\(E=0\\), and \\(V\\) equals the value at the surface, not zero.\n" +
        "- Point charge: equipotential surfaces are spheres. Equal and opposite charges: the plane at the middle has \\(V=0\\).\n" +
        "- Spheres joined by a wire: equal \\(V\\), so \\(\\dfrac{q_1}{q_2}=\\dfrac{R_1}{R_2}\\).\n" +
        "- Then \\(\\dfrac{E_1}{E_2}=\\dfrac{\\sigma_1}{\\sigma_2}=\\dfrac{R_2}{R_1}\\): the small sphere has the stronger field.",
      formula: {
        label: "Joined spheres",
        latex: "\\dfrac{q_1}{q_2}=\\dfrac{R_1}{R_2},\\qquad\\dfrac{E_1}{E_2}=\\dfrac{R_2}{R_1}",
      },
      authoredExample: {
        prompt: "Spheres of radius 2 cm and 6 cm share a total charge of \\(16\\ \\mu C\\) through a wire. Find the charge on each.",
        steps: [
          "The charges are in the ratio \\(1:3\\).",
        ],
        answer: "\\(4\\ \\mu C\\) and \\(12\\ \\mu C\\)",
      },
      selfCheckExample: {
        prompt: "A shell of radius 10 cm has 200 V at its surface. Find the potential 4 cm from its centre.",
        steps: [
          "It is inside, so the potential is that of the surface.",
        ],
        answer: "200 V",
      },
      practiceSet: [
        { prompt: "Field inside a charged metal sphere?", answer: "zero" },
        { prompt: "Angle between field lines and equipotential surfaces?", answer: "\\(90^\\circ\\)" },
        { prompt: "Radii 1:5, joined: ratio of the potentials?", answer: "\\(1:1\\)" },
        { prompt: "Radii 1:5, joined: ratio of the charges?", answer: "\\(1:5\\)" },
      ],
      pyqExampleId: "1bb82cee-65e7-4ae0-acd8-2c70d50693f9",
      traps: [
        {
          title: "Zero field, not zero potential",
          body: "At the centre of a shell the potential is the same as at the surface. The option zero mixes the two ideas.",
        },
        {
          title: "Charge up, field down",
          body: "The larger sphere gets more charge but has the weaker field at its surface.",
        },
        {
          title: "Hollow or solid",
          body: "For conductors the charge sits outside in both cases. Only the radius counts.",
        },
      ],
    },
  ],
};
