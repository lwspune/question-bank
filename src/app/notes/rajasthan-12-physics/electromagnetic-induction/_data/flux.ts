import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EI_FLUX_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Flux and Faraday's Law",
  title: "Magnetic Flux and Faraday's Law",
  oneLineDefinition:
    "Magnetic flux Φ = BA cos θ is a measure of how much field threads a surface, in weber; electromagnetic induction is the emf that appears whenever this flux changes, and Faraday's law gives its size as the rate of change of flux, ε = −N dΦ/dt.",
  whyItMatters:
    "3 questions, one from each of 2020, 2025 and 2026. The 2020 paper asked you to define magnetic flux, the 2025 paper set a fill in the blank on Faraday's law (the word it wanted was magnetic flux), and the 2026 paper asked in one line what electromagnetic induction is. All three reward an exact definition, so learn each one word for word with its formula and unit.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpei-flux",
      name: "Magnetic flux through a surface",
      intuition:
        "Hold a hoop in a steady stream of field lines. Face the hoop square to the stream and the most lines pass through it. Tilt it and fewer get through. Turn it edge-on and none do. Magnetic flux is that count of lines through the hoop, so it depends on three things: how strong the field is, how big the hoop is, and how it is tilted.",
      definition:
        "- **Magnetic flux** through a plane area A in a uniform field B is \\(\\Phi_B = \\vec{B} \\cdot \\vec{A} = BA\\cos\\theta\\).\n" +
        "- θ is the angle between \\(\\vec{B}\\) and the **area vector** \\(\\vec{A}\\), which points along the normal to the surface. It is not the angle with the surface itself.\n" +
        "- θ = 0°: the field is along the normal and the flux is greatest, BA. θ = 90°: the field lies in the plane of the loop and the flux is zero.\n" +
        "- For a field that varies over a surface, split it into small areas and add: \\(\\Phi_B = \\sum \\vec{B} \\cdot d\\vec{A}\\).\n" +
        "- Flux is a **scalar** (it comes from a dot product). SI unit: the **weber** (Wb), with 1 Wb = 1 T m².",
      formula: {
        label: "Magnetic flux through a plane area",
        latex: "\\Phi_B = \\vec{B} \\cdot \\vec{A} = BA\\cos\\theta",
        symbols: [
          { symbol: "\\(B\\)", meaning: "magnetic field, in tesla" },
          { symbol: "\\(A\\)", meaning: "area of the surface, in square metre" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the field and the normal to the surface" },
        ],
      },
      authoredExample: {
        prompt:
          "A square loop of side 20 cm is placed in a uniform magnetic field of 0.8 T so that the normal to the loop makes an angle of 60° with the field. Find the magnetic flux through the loop.",
        steps: [
          "Given: side = 0.2 m, so \\(A = 0.2 \\times 0.2 = 0.04\\ \\text{m}^2\\); \\(B = 0.8\\ \\text{T}\\); \\(\\theta = 60^\\circ\\).",
          "Formula: \\(\\Phi_B = BA\\cos\\theta\\).",
          "Substitution: \\(\\Phi_B = 0.8 \\times 0.04 \\times \\cos 60^\\circ = 0.8 \\times 0.04 \\times 0.5\\).",
          "Answer: \\(\\Phi_B = 0.016\\ \\text{Wb}\\).",
        ],
        answer: "0.016 Wb",
      },
      selfCheckExample: {
        prompt:
          "A rectangular loop 30 cm by 10 cm has its plane at right angles to a uniform field of 0.4 T. Find the flux through it. What is the flux after the loop is turned through 90° about one of its sides?",
        steps: [
          "\\(A = 0.3 \\times 0.1 = 0.03\\ \\text{m}^2\\). The plane is at right angles to B, so the normal is along B and \\(\\theta = 0^\\circ\\).",
          "\\(\\Phi_B = 0.4 \\times 0.03 \\times \\cos 0^\\circ = 0.012\\ \\text{Wb}\\).",
          "After a quarter turn the field lies in the plane of the loop, \\(\\theta = 90^\\circ\\), so \\(\\Phi_B = 0\\).",
        ],
        answer: "0.012 Wb, then zero",
      },
      practiceSet: [
        { prompt: "Is magnetic flux a scalar or a vector quantity?", answer: "A scalar, since it is the dot product of B and A" },
        { prompt: "Write the SI unit of magnetic flux and express it in tesla and metre.", answer: "The weber; 1 Wb = 1 T m²" },
        { prompt: "A loop of area 0.5 m² has its normal along a uniform field of 0.002 T. Find the flux through it.", answer: "0.001 Wb (1 mWb)" },
      ],
      pyqExampleId: "9a948819-b266-4dac-b6ba-2af0539a0f6c",
      traps: [
        {
          title: "The angle taken from the surface",
          body: "θ in \\(BA\\cos\\theta\\) is measured from the NORMAL to the loop. When a question gives the angle between the field and the plane of the loop, use 90° minus that angle.",
        },
        {
          title: "A definition with no formula or unit",
          body: "A 'define magnetic flux' answer that only says 'number of field lines' loses marks. Add \\(\\Phi_B = BA\\cos\\theta\\), say what θ is, and give the unit, the weber.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpei-faraday",
      name: "Electromagnetic induction and Faraday's law",
      intuition:
        "Faraday pushed a magnet into a coil joined to a galvanometer, and the needle kicked. When the magnet stopped, the needle went back to zero, even with the magnet sitting right inside the coil. Pushing faster gave a bigger kick. The coil was not reacting to the magnet being there; it was reacting to the flux through it changing, and the faster the change, the larger the emf.",
      definition:
        "- **Electromagnetic induction:** the production of an emf in a conductor whenever the magnetic flux linked with it changes. In a closed circuit the emf drives an **induced current**.\n" +
        "- Faraday's experiments: relative motion of a magnet and a coil, or of two coils, gives a current; so does switching the current in a nearby coil on or off with nothing moving. The current lasts only while the flux is changing.\n" +
        "- **Faraday's law:** the magnitude of the induced emf in a circuit is equal to the time rate of change of magnetic flux through the circuit, \\(\\varepsilon = -\\dfrac{d\\Phi_B}{dt}\\).\n" +
        "- For a closely wound coil of N turns the change of flux is the same through every turn, so \\(\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}\\). The minus sign gives the direction (Lenz's law).\n" +
        "- The flux \\(BA\\cos\\theta\\) can be changed by changing B, the area A, or the angle θ.\n" +
        "- In a circuit of resistance R, the induced current is \\(I = \\dfrac{\\varepsilon}{R}\\).",
      formula: {
        label: "Faraday's law for a coil of N turns",
        latex: "\\varepsilon = -N\\frac{d\\Phi_B}{dt}",
        symbols: [
          { symbol: "\\(N\\)", meaning: "number of turns in the coil" },
          { symbol: "\\(\\Phi_B\\)", meaning: "magnetic flux through one turn, in weber" },
          { symbol: "\\(\\varepsilon\\)", meaning: "induced emf, in volt" },
        ],
      },
      authoredExample: {
        prompt:
          "A coil of 80 turns, each of area 0.05 m², has its plane perpendicular to a magnetic field. The field rises steadily from 0.1 T to 0.7 T in 0.3 s. Find the induced emf, and the induced current if the coil has a resistance of 4 Ω.",
        steps: [
          "Given: \\(N = 80\\), \\(A = 0.05\\ \\text{m}^2\\), \\(\\Delta B = 0.7 - 0.1 = 0.6\\ \\text{T}\\), \\(\\Delta t = 0.3\\ \\text{s}\\), \\(R = 4\\ \\Omega\\).",
          "Change of flux through one turn: \\(\\Delta\\Phi_B = A\\,\\Delta B = 0.05 \\times 0.6 = 0.03\\ \\text{Wb}\\).",
          "Formula: \\(|\\varepsilon| = N\\dfrac{\\Delta\\Phi_B}{\\Delta t}\\), \\(I = \\dfrac{\\varepsilon}{R}\\).",
          "Substitution: \\(|\\varepsilon| = 80 \\times \\dfrac{0.03}{0.3} = 8\\ \\text{V}\\); \\(I = \\dfrac{8}{4} = 2\\ \\text{A}\\).",
        ],
        answer: "8 V and 2 A",
      },
      selfCheckExample: {
        prompt:
          "A coil has 250 turns. In 0.05 s the flux through every turn drops from 7 mWb to 3 mWb. How large is the average emf induced in the coil?",
        steps: [
          "Change of flux per turn: 7 mWb to 3 mWb is a fall of 4 mWb, or \\(4 \\times 10^{-3}\\ \\text{Wb}\\).",
          "\\(|\\varepsilon| = N\\dfrac{|\\Delta\\Phi_B|}{\\Delta t} = 250 \\times \\dfrac{4 \\times 10^{-3}}{0.05} = 20\\ \\text{V}\\).",
        ],
        answer: "20 V",
      },
      practiceSet: [
        { prompt: "A bar magnet rests inside a coil and neither of them moves. Is an emf induced in the coil?", answer: "No. The flux is not changing, so there is no induced emf" },
        { prompt: "Name the three quantities that can be changed to change the magnetic flux through a loop.", answer: "The field B, the area A, and the angle θ between the field and the normal" },
        { prompt: "What is the SI unit of the rate of change of magnetic flux?", answer: "The volt (1 Wb s⁻¹ = 1 V)" },
      ],
      pyqExampleId: "01b862c8-6453-49d9-8cf5-e4800bc4d4d4",
      traps: [
        {
          title: "Leaving out the word rate",
          body: "Faraday's law is about the TIME RATE of change of flux, not the change of flux alone. A fill in the blank or a statement that drops 'rate' or 'per unit time' is marked wrong.",
        },
        {
          title: "A steady flux taken to give an emf",
          body: "A strong magnet held still near a coil induces nothing. Only a changing flux induces an emf, and it lasts only while the change goes on.",
        },
        {
          title: "N dropped for a coil",
          body: "For a coil, multiply the rate of change of flux through ONE turn by the number of turns N. Forgetting N makes the emf N times too small.",
        },
      ],
    },
  ],
};
