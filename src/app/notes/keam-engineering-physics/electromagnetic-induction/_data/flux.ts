import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_EI_FLUX_NOTE: SubtopicNote = {
  subtopicName: "Flux and Induced EMF",
  title: "Flux and Induced EMF",
  oneLineDefinition:
    "Magnetic flux, Faraday's law, and the emf of a rod that moves in a field.",
  whyItMatters:
    "10 questions: 3 from KEAM Pharmacy and 7 from KEAM Engineering (5 from 2025). Find the flux before and after, then divide by the time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepei-faraday",
      name: "Magnetic flux and Faraday's law",
      intuition:
        "Flux counts the field lines through a coil. While the number changes, an emf appears, and it opposes the change.",
      definition:
        "- \\(\\Phi=NBA\\cos\\theta\\), with \\(\\theta\\) between the field and the normal of the coil.\n" +
        "- \\(\\varepsilon=-N\\dfrac{\\Delta\\Phi}{\\Delta t}\\). The minus sign is Lenz's law.\n" +
        "- Plane at right angles to the field: greatest flux. Plane along the field: no flux.\n" +
        "- Turned over by \\(180^\\circ\\): the change is \\(2NBA\\).\n" +
        "- Uses: generator, transformer, induction furnace (eddy currents). Laminated cores reduce eddy currents.\n" +
        "- A magnet that falls through a closed ring is opposed by the induced current, so its acceleration is less than \\(g\\).",
      formula: {
        label: "Average emf",
        latex: "\\varepsilon=\\dfrac{NBA(\\cos\\theta_1-\\cos\\theta_2)}{\\Delta t}",
      },
      authoredExample: {
        prompt: "A coil of 100 turns and \\(50\\text{ cm}^2\\) has its plane perpendicular to a field of 0.2 T. It is turned by \\(90^\\circ\\) in 0.1 s. Find the average emf.",
        steps: [
          "\\(NBA=100\\times0.2\\times50\\times10^{-4}=0.1\\) Wb.",
          "\\(\\dfrac{0.1}{0.1}\\).",
        ],
        answer: "1 V",
      },
      selfCheckExample: {
        prompt: "A coil of \\(2\\text{ m}^2\\) in a field of 3 T has a flux of 3 Wb. Find the angle between the field and the normal.",
        steps: [
          "\\(\\cos\\theta=\\dfrac{3}{6}\\).",
        ],
        answer: "\\(60^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Unit of magnetic flux?", answer: "weber" },
        { prompt: "Steady flux: emf?", answer: "zero" },
        { prompt: "Law behind the minus sign: which conservation?", answer: "energy" },
        { prompt: "Same change of flux in half the time: emf?", answer: "doubled" },
      ],
      pyqExampleId: "6479bdf7-3fb9-42f1-9afe-5f4f38f6f8c4",
      traps: [
        {
          title: "Plane or normal",
          body: "\"Plane perpendicular to the field\" gives the full flux, not zero. Zero is printed as an option.",
        },
        {
          title: "Square centimetres",
          body: "\\(150\\text{ cm}^2\\) is \\(1.5\\times10^{-2}\\text{ m}^2\\). An error here moves the decimal point of the emf.",
        },
        {
          title: "Who found what",
          body: "Induced emf belongs to Faraday and Lenz. The Biot-Savart law gives the field of a current.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepei-motional",
      name: "Motional emf",
      intuition:
        "When a rod cuts field lines, the free charges in it are pushed to one end. The rod then acts like a cell.",
      definition:
        "- \\(\\varepsilon=Blv\\), when field, length and velocity are at right angles.\n" +
        "- In a closed circuit: \\(I=\\dfrac{Blv}{R}\\), force \\(F=\\dfrac{B^2l^2v}{R}\\), power \\(P=\\dfrac{B^2l^2v^2}{R}\\).\n" +
        "- The power you supply becomes heat in the resistance.\n" +
        "- Rod turning about one end: \\(\\varepsilon=\\dfrac12B\\omega l^2\\).",
      visualizationSlug: "jee-moving-rod-emf",
      formula: {
        label: "Moving rod",
        latex: "\\varepsilon=Blv,\\qquad P=\\dfrac{B^2l^2v^2}{R}",
      },
      authoredExample: {
        prompt: "A 0.4 m rod moves at 5 m/s across a field of 0.5 T in a circuit of \\(2\\ \\Omega\\). Find the emf and the power needed.",
        steps: [
          "\\(\\varepsilon=0.5\\times0.4\\times5=1\\) V.",
          "\\(P=\\dfrac{1^2}{2}\\).",
        ],
        answer: "1 V and 0.5 W",
      },
      selfCheckExample: {
        prompt: "A 1 m rod turns about one end at 20 rad/s in a field of 0.3 T. Find the emf.",
        steps: [
          "\\(\\dfrac12\\times0.3\\times20\\).",
        ],
        answer: "3 V",
      },
      practiceSet: [
        { prompt: "Speed doubled: emf?", answer: "doubled" },
        { prompt: "Speed doubled: force needed?", answer: "doubled" },
        { prompt: "Rod moves along the field: emf?", answer: "zero" },
        { prompt: "Direction of the magnetic force on the rod?", answer: "against the motion" },
      ],
      pyqExampleId: "d172435e-f53c-47e5-bd18-5f1c766ec4d8",
      traps: [
        {
          title: "Force or power",
          body: "The force is proportional to \\(v\\), but power is force times speed, so it goes with \\(v^2\\).",
        },
        {
          title: "Centimetres",
          body: "Write the length of the rod in metres.",
        },
      ],
    },
  ],
};
