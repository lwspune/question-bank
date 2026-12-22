import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EI_FLUX_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Flux and Faraday's Law",
  title: "Magnetic Flux and Faraday's Law",
  oneLineDefinition:
    "Magnetic flux Φ = BA cos θ is the field passing through a surface, measured in weber; Faraday's law says an emf is induced whenever the flux linked with a circuit changes, ε = −N dΦ/dt.",
  whyItMatters:
    "1 question: the 2026 paper (an OR choice) asked you to state Faraday's laws of electromagnetic induction and explain the second law. It is a written answer, so learn both laws in words, then the equation with N and the minus sign.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppei-faraday",
      name: "Magnetic flux and Faraday's two laws",
      intuition:
        "Think of field lines as rain and the loop as a window. Flux is how much rain comes through the window. A coil only reacts when that amount is CHANGING: a still magnet beside a still coil, however strong, gives nothing. Move either one, change the current in a nearby coil, or turn the coil, and a current appears for as long as the change lasts.",
      definition:
        "- **Magnetic flux:** \\(\\Phi_B = \\vec{B} \\cdot \\vec{A} = BA\\cos\\theta\\), where θ is the angle between B and the area vector (the normal to the surface). Flux is a **scalar**; its SI unit is the **weber** (Wb), 1 Wb = 1 T m².\n" +
        "- **First law:** whenever the magnetic flux linked with a circuit changes, an emf is induced in it. The emf lasts only while the flux is changing.\n" +
        "- **Second law:** the magnitude of the induced emf equals the time rate of change of the magnetic flux through the circuit: \\(\\varepsilon = -\\dfrac{d\\Phi_B}{dt}\\).\n" +
        "- **Explaining the second law:** for a closely wound coil of N turns every turn has the same change of flux, so the emfs add: \\(\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}\\). The faster the flux changes, the bigger the emf. The minus sign is Lenz's law.\n" +
        "- **Ways to change the flux:** change B (move a magnet, or change the current in a nearby coil), change the area A, or change the angle θ (turn the coil).",
      formula: {
        label: "Faraday's law for a coil of N turns",
        latex: "\\varepsilon = -N\\frac{d\\Phi_B}{dt}, \\qquad \\Phi_B = BA\\cos\\theta",
        symbols: [
          { symbol: "\\(N\\)", meaning: "number of turns of the coil" },
          { symbol: "\\(\\Phi_B\\)", meaning: "magnetic flux through one turn, in weber" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the field and the normal to the coil" },
        ],
      },
      authoredExample: {
        prompt:
          "A coil of 150 turns and area 0.02 m² has its plane at right angles to a magnetic field. The field falls steadily from 0.6 T to 0.2 T in 0.1 s. Find the induced emf.",
        steps: [
          "Given: \\(N = 150\\), \\(A = 0.02\\ \\text{m}^2\\), \\(\\Delta B = 0.2 - 0.6 = -0.4\\ \\text{T}\\), \\(\\Delta t = 0.1\\ \\text{s}\\), \\(\\theta = 0^\\circ\\).",
          "Change of flux per turn: \\(\\Delta\\Phi = A\\,\\Delta B = 0.02 \\times (-0.4) = -0.008\\ \\text{Wb}\\).",
          "Formula: \\(\\varepsilon = -N\\dfrac{\\Delta\\Phi}{\\Delta t}\\).",
          "Substitution: \\(\\varepsilon = -150 \\times \\dfrac{-0.008}{0.1} = 12\\ \\text{V}\\).",
        ],
        answer: "12 V",
      },
      selfCheckExample: {
        prompt:
          "A loop of area 0.03 m² sits in a uniform field of 0.5 T with the PLANE of the loop at 30° to the field. Find the flux through the loop.",
        steps: [
          "The plane is at 30° to B, so the normal is at \\(90^\\circ - 30^\\circ = 60^\\circ\\) to B.",
          "\\(\\Phi = BA\\cos 60^\\circ = 0.5 \\times 0.03 \\times 0.5 = 0.0075\\ \\text{Wb}\\).",
        ],
        answer: "0.0075 Wb",
      },
      practiceSet: [
        { prompt: "The flux linked with a coil stays fixed at 2 Wb for 5 s. What emf is induced in the coil during that time?", answer: "Zero, because the flux is not changing" },
        { prompt: "What is the flux through a loop whose plane lies along a uniform magnetic field?", answer: "Zero (the normal is at 90° to the field)" },
        { prompt: "Write 1 weber in terms of tesla and metre.", answer: "1 Wb = 1 T m²" },
      ],
      pyqExampleId: "70ea21bc-f0f3-482b-9ea4-d4c197152fbb",
      traps: [
        {
          title: "θ read from the plane of the loop",
          body: "In \\(BA\\cos\\theta\\), θ is measured from the NORMAL to the loop. If a question gives the angle with the plane, subtract it from 90° first.",
        },
        {
          title: "A strong field must give an emf",
          body: "Only a CHANGE of flux induces an emf. A coil resting in a strong steady field has no induced emf at all.",
        },
        {
          title: "Leaving out N in the second law",
          body: "For a coil, the emf is \\(N\\) times the rate of change of flux through one turn. Writing \\(\\varepsilon = -d\\Phi/dt\\) for a 150-turn coil gives an answer 150 times too small.",
        },
      ],
    },
  ],
};
