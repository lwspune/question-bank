import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EI_MOTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Motional Electromotive Force",
  title: "Motional Electromotive Force",
  oneLineDefinition:
    "A straight rod of length l moving with speed v at right angles to a uniform field B has an emf ε = Blv across it, because the flux Blx of the circuit it closes keeps changing.",
  whyItMatters:
    "2 questions: the 2025 paper asked you to derive the expression for the motional emf of a rod moving in a uniform magnetic field (3 marks), and the 2026 Exam 1 paper asked you to write the expression and explain its terms (2 marks). Learn the derivation step by step and the meaning of B, l and v.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapei-rodderive",
      name: "Deriving the motional emf Blv",
      intuition:
        "Picture a rectangle of wire with one side free to slide. As that side moves, the rectangle's area changes, so the flux through it changes, and an emf appears even though the field itself is steady. The faster the side slides, the faster the area changes and the bigger the emf.",
      definition:
        "**Set-up (describe the figure):** a rectangular conductor PQRS lies in a uniform magnetic field B perpendicular to its plane. The arm PQ, of length l, is free to slide on the rails and moves towards RS with constant speed v. Let x be the distance RQ at time t.\n" +
        "- Area of the loop PQRS: \\(lx\\). Flux through it: \\(\\Phi_B = Blx\\).\n" +
        "- By Faraday's law: \\(\\varepsilon = -\\dfrac{d\\Phi_B}{dt} = -Bl\\dfrac{dx}{dt}\\).\n" +
        "- PQ moves towards RS, so x decreases: \\(\\dfrac{dx}{dt} = -v\\).\n" +
        "- Hence \\(\\varepsilon = Blv\\). This is the **motional emf**.\n" +
        "**Second way (Lorentz force):** a charge q in PQ moving with the rod feels a force \\(qvB\\) along the rod. Carrying q from P to Q, this force does work \\(W = qvBl\\), and emf is work per unit charge: \\(\\varepsilon = \\dfrac{W}{q} = Blv\\).\n" +
        "- B, l and v must be at right angles to one another for the emf to be \\(Blv\\).",
      formula: {
        label: "Motional emf from the changing flux",
        latex: "\\Phi_B = Blx, \\qquad \\varepsilon = -\\frac{d\\Phi_B}{dt} = Blv",
      },
      authoredExample: {
        prompt:
          "A rod PQ 40 cm long slides at 2.5 m/s towards RS on a pair of rails in a uniform field of 0.6 T at right angles to the plane of the rails. Find the rate at which the flux through PQRS changes, and hence the induced emf.",
        steps: [
          "Given: \\(B = 0.6\\ \\text{T}\\), \\(l = 0.4\\ \\text{m}\\), \\(\\dfrac{dx}{dt} = -2.5\\ \\text{m/s}\\).",
          "Formula: \\(\\dfrac{d\\Phi_B}{dt} = Bl\\dfrac{dx}{dt}\\).",
          "Substitution: \\(\\dfrac{d\\Phi_B}{dt} = 0.6 \\times 0.4 \\times (-2.5) = -0.6\\ \\text{Wb/s}\\).",
          "Induced emf: \\(\\varepsilon = -\\dfrac{d\\Phi_B}{dt} = 0.6\\ \\text{V}\\).",
        ],
        answer: "The flux falls at 0.6 Wb/s, so the emf is 0.6 V",
      },
      selfCheckExample: {
        prompt:
          "A rod 0.2 m long lies on rails 0.5 m from the closed end RS, in a field of 1.5 T at right angles to the rails. Find the flux through the loop. The rod then moves 0.1 m closer to RS in 0.04 s. Find the average emf.",
        steps: [
          "\\(\\Phi = Blx = 1.5 \\times 0.2 \\times 0.5 = 0.15\\ \\text{Wb}\\).",
          "Change of flux: \\(\\Delta\\Phi = Bl\\,\\Delta x = 1.5 \\times 0.2 \\times 0.1 = 0.03\\ \\text{Wb}\\).",
          "\\(|\\varepsilon| = \\dfrac{0.03}{0.04} = 0.75\\ \\text{V}\\).",
        ],
        answer: "0.15 Wb; 0.75 V",
      },
      practiceSet: [
        { prompt: "In the derivation of the motional emf, why is dx/dt written as minus v?", answer: "Because x, the distance of the rod from RS, decreases as the rod moves towards RS" },
        { prompt: "Write the work done by the magnetic force in carrying a charge q along a rod of length l moving at speed v at right angles to a field B, and hence the emf.", answer: "W = qvBl, so ε = W/q = Blv" },
        { prompt: "A rod moves along its own length through a magnetic field. Is an emf induced between its ends?", answer: "No. The magnetic force on its charges is not along the rod" },
      ],
      pyqExampleId: "b565201d-53a5-4030-861a-f7b11e5aa3f8",
      traps: [
        {
          title: "Jumping straight to Blv",
          body: "A 'derive' question is marked step by step. Describe the rod on the rails, write \\(\\Phi_B = Blx\\), differentiate, use \\(dx/dt = -v\\), and only then write \\(\\varepsilon = Blv\\).",
        },
        {
          title: "The sign of dx/dt dropped",
          body: "With x measured from RS and the rod moving towards RS, \\(dx/dt = -v\\). Leaving out this line leaves a stray minus sign in the answer.",
        },
        {
          title: "No word picture of the figure",
          body: "The figure carries marks. Even without a neat drawing, name the rails, the rod PQ, its length l, the distance x and the direction of B.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapei-rodterms",
      name: "Using ε = Blv and naming its terms",
      intuition:
        "Blv is a simple product: a stronger field, a longer rod or a faster rod each give a bigger emf in proportion. Join the rod's ends through a resistance and that emf drives a current like any cell would.",
      definition:
        "- **Motional emf:** \\(\\varepsilon = Blv\\).\n" +
        "- \\(B\\): the uniform magnetic field, in tesla, at right angles to the rod and to its velocity.\n" +
        "- \\(l\\): the length of the conductor, in metre.\n" +
        "- \\(v\\): the speed of the conductor at right angles to the field, in metre per second.\n" +
        "- \\(\\varepsilon\\) comes out in volt.\n" +
        "- If the circuit has total resistance R, the induced current is \\(I = \\dfrac{Blv}{R}\\).",
      formula: {
        label: "Motional emf and the current it drives",
        latex: "\\varepsilon = Blv, \\qquad I = \\frac{Blv}{R}",
        symbols: [
          { symbol: "\\(B\\)", meaning: "magnetic field, in tesla" },
          { symbol: "\\(l\\)", meaning: "length of the conductor, in metre" },
          { symbol: "\\(v\\)", meaning: "speed at right angles to the field, in metre per second" },
          { symbol: "\\(R\\)", meaning: "total resistance of the circuit, in ohm" },
        ],
      },
      authoredExample: {
        prompt:
          "A rod 80 cm long slides at 6 m/s across a pair of rails in a field of 0.25 T at right angles to the plane of the rails. The circuit has a total resistance of 4 Ω. Find the motional emf and the current.",
        steps: [
          "Given: \\(B = 0.25\\ \\text{T}\\), \\(l = 0.8\\ \\text{m}\\), \\(v = 6\\ \\text{m/s}\\), \\(R = 4\\ \\Omega\\).",
          "Formula: \\(\\varepsilon = Blv\\), \\(I = \\dfrac{\\varepsilon}{R}\\).",
          "Substitution: \\(\\varepsilon = 0.25 \\times 0.8 \\times 6 = 1.2\\ \\text{V}\\).",
          "\\(I = \\dfrac{1.2}{4} = 0.3\\ \\text{A}\\).",
        ],
        answer: "1.2 V and 0.3 A",
      },
      selfCheckExample: {
        prompt:
          "An emf of 0.45 V appears across a rod moving at 3 m/s at right angles to a field of 0.3 T. Find the length of the rod.",
        steps: ["\\(l = \\dfrac{\\varepsilon}{Bv} = \\dfrac{0.45}{0.3 \\times 3} = 0.5\\ \\text{m}\\)."],
        answer: "0.5 m",
      },
      practiceSet: [
        { prompt: "Write the SI unit of each quantity in ε = Blv.", answer: "ε in volt, B in tesla, l in metre, v in metre per second" },
        { prompt: "The length of a sliding rod and its speed are both doubled in the same field. What happens to the motional emf?", answer: "It becomes four times as large" },
        { prompt: "A rod 0.5 m long moves at 4 m/s at right angles to a field of 0.2 T. Find the emf across it.", answer: "ε = 0.2 × 0.5 × 4 = 0.4 V" },
      ],
      pyqExampleId: "89e8fe9d-6756-4e16-bfa4-6815e3d0821f",
      traps: [
        {
          title: "Terms named without the condition",
          body: "'Explain the terms' wants each symbol AND the condition that B, l and v are at right angles to one another. Without it the expression is only half explained.",
        },
        {
          title: "Centimetres left in",
          body: "Put l in metre before multiplying. A rod of 80 cm is 0.8 m; using 80 makes the emf a hundred times too big.",
        },
      ],
    },
  ],
};
