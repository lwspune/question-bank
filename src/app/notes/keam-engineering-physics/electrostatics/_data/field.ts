import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_ES_FIELD_NOTE: SubtopicNote = {
  subtopicName: "Electric Field and Gauss's Law",
  title: "Electric Field and Gauss's Law",
  oneLineDefinition:
    "Field of point charges, wires, shells and spheres, and flux through a closed surface.",
  whyItMatters:
    "14 questions: 2 from KEAM Pharmacy and 12 from KEAM Engineering (7 from 2026). Add fields as vectors, and count only enclosed charge.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepes-point",
      name: "Field and force on a charge",
      intuition:
        "The field is the force on one unit of positive charge. So it points away from a positive charge and towards a negative one.",
      definition:
        "- \\(\\vec E=\\dfrac{\\vec F}{q}\\) and \\(E=\\dfrac{kq}{r^2}\\) for a point charge.\n" +
        "- Midpoint of unlike equal charges: the two fields point the same way and add, towards the negative charge.\n" +
        "- Midpoint of like equal charges: the fields cancel.\n" +
        "- Drop at rest in a field: \\(qE=mg\\).",
      visualizationSlug: "field-lines-charge",
      formula: {
        label: "Point charge",
        latex: "E=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}",
      },
      authoredExample: {
        prompt: "Charges \\(+2\\ \\mu C\\) and \\(-2\\ \\mu C\\) are 60 cm apart. Find the field at the midpoint.",
        steps: [
          "Each gives \\(\\dfrac{9\\times10^9\\times2\\times10^{-6}}{0.09}=2\\times10^5\\).",
          "They add.",
        ],
        answer: "\\(4\\times10^5\\ N\\,C^{-1}\\), towards the negative charge",
      },
      selfCheckExample: {
        prompt: "A drop of mass \\(1.6\\times10^{-15}\\) kg floats in a field of \\(10^4\\ N\\,C^{-1}\\) (\\(g=10\\)). How many electronic charges has it?",
        steps: [
          "\\(q=\\dfrac{mg}{E}=1.6\\times10^{-18}\\) C.",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "Midpoint of two equal positive charges: field?", answer: "zero" },
        { prompt: "Direction of the field of a negative charge?", answer: "towards it" },
        { prompt: "Force on \\(2\\ \\mu C\\) in a field of 500 N/C?", answer: "\\(10^{-3}\\) N" },
        { prompt: "Distance halved: field of a point charge?", answer: "4 times" },
      ],
      pyqExampleId: "561f1a8b-086a-449e-9479-3d74bef5ce30",
      traps: [
        {
          title: "Half the distance",
          body: "The midpoint is at half of the separation. Using the full separation makes the answer 4 times too small.",
        },
        {
          title: "One field or both",
          body: "After finding the field of one charge, double it. The single value is printed too.",
        },
        {
          title: "Zero is for like charges",
          body: "Fields cancel at the middle only if the charges have the same sign.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepes-flux",
      name: "Electric flux and Gauss's law",
      intuition:
        "Flux counts the field lines that leave a closed surface. Every line that leaves without entering must have started on a charge inside.",
      definition:
        "- \\(\\phi=\\dfrac{q_{in}}{\\varepsilon_0}\\), for a surface of any shape and size.\n" +
        "- Outward flux is positive and inward flux is negative.\n" +
        "- Charges outside add nothing to the total.\n" +
        "- A cube with surface charge density \\(\\sigma\\) has \\(q=6a^2\\sigma\\).\n" +
        "- Charge at the centre of a cube: \\(\\dfrac{q}{6\\varepsilon_0}\\) through each face.",
      formula: {
        label: "Gauss's law",
        latex: "\\phi=\\dfrac{q_{in}}{\\varepsilon_0}",
      },
      authoredExample: {
        prompt: "Flux of \\(2\\times10^4\\) enters and \\(7\\times10^4\\) leaves a closed surface (SI). Find the charge inside in terms of \\(\\varepsilon_0\\).",
        steps: [
          "Net flux \\(=7\\times10^4-2\\times10^4\\).",
        ],
        answer: "\\(5\\times10^4\\,\\varepsilon_0\\) coulomb",
      },
      selfCheckExample: {
        prompt: "A sphere of radius \\(R\\) has charge \\(q\\) inside. Its radius is doubled. What happens to the flux?",
        steps: [
          "The charge inside is the same.",
        ],
        answer: "It stays the same.",
      },
      practiceSet: [
        { prompt: "Total flux with +q and −q inside?", answer: "zero" },
        { prompt: "Unit of flux?", answer: "\\(N\\,m^2\\,C^{-1}\\)" },
        { prompt: "Flux through one face, charge \\(q\\) at the centre of a cube?", answer: "\\(\\dfrac{q}{6\\varepsilon_0}\\)" },
        { prompt: "Charge outside only: net flux?", answer: "zero" },
      ],
      pyqExampleId: "eb034b84-0f31-4d1b-8e64-91e687489547",
      traps: [
        {
          title: "Sign of the inward flux",
          body: "If more enters than leaves, the net charge is negative. The same size with the positive sign is printed.",
        },
        {
          title: "Six faces",
          body: "The surface of a cube is \\(6a^2\\). Using one face gives a sixth of the flux.",
        },
        {
          title: "Charge density in square centimetres",
          body: "If both the side and the density use cm, the cm cancel. Do not change only one of them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepes-shapes",
      name: "Fields of wires, spheres and conductors",
      intuition:
        "Symmetry fixes the direction of the field, and Gauss's law then gives its size. Each shape has its own power of the distance.",
      definition:
        "- Long wire: \\(E=\\dfrac{\\lambda}{2\\pi\\varepsilon_0r}\\), so \\(\\lambda=2\\pi\\varepsilon_0Er\\).\n" +
        "- Shell or conducting sphere: zero inside, \\(\\dfrac{kq}{R^2}\\) at the surface, \\(\\dfrac{kq}{r^2}\\) outside.\n" +
        "- Just outside a conductor: \\(E=\\dfrac{\\sigma}{\\varepsilon_0}\\), perpendicular to the surface, outward if positive.\n" +
        "- \\(n\\) drops joined: radius \\(n^{1/3}r\\), charge \\(nq\\), charge density \\(n^{1/3}\\) times, potential \\(n^{2/3}\\) times.\n" +
        "- A charge near an isolated conducting sheet induces the opposite charge on the near face and its own kind on the far face. Beyond the sheet only the far face matters.",
      visualizationSlug: "jee-gauss-field-graphs",
      formula: {
        label: "Long charged wire",
        latex: "E=\\dfrac{\\lambda}{2\\pi\\varepsilon_0r}",
      },
      authoredExample: {
        prompt: "27 equal charged drops join into one. Find the ratio of the surface charge density of the big drop to that of a small one.",
        steps: [
          "\\(R=3r\\) and \\(Q=27q\\).",
          "\\(\\dfrac{27}{9}\\).",
        ],
        answer: "\\(3:1\\)",
      },
      selfCheckExample: {
        prompt: "A sphere of radius 20 cm has a charge of \\(4\\times10^{-12}\\) C. Find the field at its surface.",
        steps: [
          "\\(\\dfrac{9\\times10^9\\times4\\times10^{-12}}{0.04}\\).",
        ],
        answer: "\\(0.9\\ N\\,C^{-1}\\)",
      },
      practiceSet: [
        { prompt: "Distance from a long wire doubled: field?", answer: "halved" },
        { prompt: "Field inside a charged shell?", answer: "zero" },
        { prompt: "Angle between the field and a conductor's surface?", answer: "\\(90^\\circ\\)" },
        { prompt: "Charge of 10⁶ electrons?", answer: "\\(1.6\\times10^{-13}\\) C" },
      ],
      pyqExampleId: "6f1d60ab-fa7a-414b-923c-93a472843356",
      traps: [
        {
          title: "Wire, not point",
          body: "For a long wire the field falls with \\(\\dfrac1r\\). The option with \\(\\dfrac{1}{r^2}\\) is for a point charge.",
        },
        {
          title: "Small to big",
          body: "The big drop has the larger surface density. If the small one is named first, the ratio is less than 1.",
        },
        {
          title: "Inside is not maximum",
          body: "A shell has no field at its centre, though its potential there is not zero.",
        },
      ],
    },
  ],
};
