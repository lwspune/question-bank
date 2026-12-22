import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EI_MOTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Motional Electromotive Force",
  title: "Motional Electromotive Force",
  oneLineDefinition:
    "A straight conductor of length l moving with speed v at right angles to a uniform field B has an emf ε = Blv across it, from the changing flux Blx of the circuit or from the Lorentz force on its free charges.",
  whyItMatters:
    "2 questions: the 2024 paper asked you to deduce the motional emf of a straight conductor moving in a uniform magnetic field (a long written answer), and the 2026 paper set a six-pair match the column that put motional emf and magnetic flux beside the units and formulas of other chapters.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppei-motional",
      name: "Deriving the motional emf Blv",
      intuition:
        "Slide one side of a wire rectangle along two rails in a magnetic field. The rectangle shrinks or grows, so the flux through it changes and an emf appears, even though the field never changes. Seen from inside the rod, the moving electrons feel a magnetic push along the rod, which piles charge at one end.",
      definition:
        "**Set-up (describe the figure):** a rectangular conductor PQRS lies in a uniform field B perpendicular to its plane. The arm PQ, of length l, slides along the rails towards RS with constant speed v. Let x be the distance of PQ from RS.\n" +
        "- Flux through the circuit: \\(\\Phi_B = Blx\\).\n" +
        "- By Faraday's law: \\(\\varepsilon = -\\dfrac{d\\Phi_B}{dt} = -Bl\\dfrac{dx}{dt}\\).\n" +
        "- As PQ moves towards RS, x decreases, so \\(\\dfrac{dx}{dt} = -v\\).\n" +
        "- Hence \\(\\varepsilon = Blv\\), the **motional emf**.\n" +
        "**Second way (Lorentz force):** a charge q in the rod feels a force \\(qvB\\) along the rod. Moving q from P to Q, this force does work \\(W = qvBl\\). Emf is work per unit charge, so \\(\\varepsilon = \\dfrac{W}{q} = Blv\\).\n" +
        "- B, l and v must be at right angles to one another for \\(Blv\\); a rod moving along the field has no emf.",
      formula: {
        label: "Motional emf",
        latex: "\\varepsilon = Blv",
        symbols: [
          { symbol: "\\(B\\)", meaning: "uniform magnetic field, in tesla" },
          { symbol: "\\(l\\)", meaning: "length of the moving rod, in metre" },
          { symbol: "\\(v\\)", meaning: "speed of the rod at right angles to the field, in m/s" },
        ],
      },
      authoredExample: {
        prompt:
          "A rod 25 cm long slides at 8 m/s along two rails in a field of 0.5 T at right angles to the plane of the rails. The circuit has a total resistance of 2 Ω. Find the emf and the current.",
        steps: [
          "Given: \\(B = 0.5\\ \\text{T}\\), \\(l = 0.25\\ \\text{m}\\), \\(v = 8\\ \\text{m/s}\\), \\(R = 2\\ \\Omega\\).",
          "Formula: \\(\\varepsilon = Blv\\), \\(I = \\dfrac{\\varepsilon}{R}\\).",
          "Substitution: \\(\\varepsilon = 0.5 \\times 0.25 \\times 8 = 1.0\\ \\text{V}\\).",
          "\\(I = \\dfrac{1.0}{2} = 0.5\\ \\text{A}\\).",
        ],
        answer: "1.0 V and 0.5 A",
      },
      selfCheckExample: {
        prompt:
          "A rod 1.2 m long moves at right angles to a field of 0.05 T, and an emf of 0.3 V appears across its ends. Find the speed of the rod.",
        steps: [
          "\\(v = \\dfrac{\\varepsilon}{Bl} = \\dfrac{0.3}{0.05 \\times 1.2} = 5\\ \\text{m/s}\\).",
        ],
        answer: "5 m/s",
      },
      practiceSet: [
        { prompt: "A rod moves along the direction of a uniform magnetic field. What emf is induced across it?", answer: "Zero, because v is along B" },
        { prompt: "The speed of a rod sliding on rails in a magnetic field is doubled. What happens to the motional emf?", answer: "It doubles (ε ∝ v)" },
        { prompt: "Name the force on the free charges of a moving rod that explains the motional emf.", answer: "The Lorentz (magnetic) force, qvB" },
      ],
      pyqExampleId: "0a1a7d8b-a78e-4719-b08d-8d821ab67f69",
      traps: [
        {
          title: "Writing Blv without the derivation",
          body: "A 'deduce' question is marked step by step. Describe the rod on rails, write \\(\\Phi_B = Blx\\), differentiate, use \\(dx/dt = -v\\), and only then write \\(\\varepsilon = Blv\\).",
        },
        {
          title: "No word picture of the figure",
          body: "The figure carries marks. If you cannot draw it neatly, still name the rails, the rod PQ, the length l, the distance x and the direction of B.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppei-units",
      name: "Units and formulas that get matched",
      intuition:
        "A match the column item rewards one habit: from the defining formula, work out the unit. Flux is field times area, emf is flux per second, field is potential per metre. Once those three lines are clear, every pair falls into place.",
      definition:
        "- **Magnetic flux:** from \\(\\varepsilon = d\\Phi/dt\\), a weber is a volt second: 1 Wb = 1 V s = 1 T m².\n" +
        "- **Motional emf** \\(Blv\\) is an emf, so its unit is the volt.\n" +
        "- **Electric flux** \\(\\Phi_E = EA\\), with E in V m⁻¹, so its unit is V m (the same as N m² C⁻¹).\n" +
        "- **Potential gradient** is the change of potential per metre, \\(dV/dr\\), in V m⁻¹.\n" +
        "- **Long solenoid:** the field inside is \\(\\mu_0 nI\\); at either end it is half of this, \\(\\mu_0 nI/2\\).\n" +
        "- Potential gradient and the field at an end of a solenoid were asked in 2026 but are not taught in the present NCERT book, so give them little time beyond these two facts.",
      table: {
        columns: ["Quantity", "Formula", "Unit or value"],
        rows: [
          { cells: ["Magnetic flux", "\\(\\Phi_B = BA\\cos\\theta\\)", "Wb = V s = T m²"], pyqExampleId: "7574ed11-76a4-47f5-8c4c-02b246c21f75", noteAmber: "Board 2026 asked: match magnetic flux with volt × second." },
          { cells: ["Motional emf", "\\(\\varepsilon = Blv\\)", "Volt"] },
          { cells: ["Electric flux", "\\(\\Phi_E = EA\\)", "V m"] },
          { cells: ["Potential gradient", "\\(dV/dr\\)", "V m⁻¹"] },
          { cells: ["Field inside a long solenoid", "\\(\\mu_0 nI\\)", "Tesla"] },
          { cells: ["Field at an end of a long solenoid", "\\(\\mu_0 nI/2\\)", "Tesla, half the value inside"] },
        ],
      },
      practiceSet: [
        { prompt: "Write the SI unit of magnetic field B in terms of weber and metre.", answer: "Wb m⁻² (tesla)" },
        { prompt: "What is the unit of the rate of change of magnetic flux, dΦ/dt?", answer: "Volt" },
        { prompt: "Is magnetic flux a scalar or a vector quantity?", answer: "A scalar" },
      ],
      pyqExampleId: "7574ed11-76a4-47f5-8c4c-02b246c21f75",
      traps: [
        {
          title: "V m and V m⁻¹ swapped",
          body: "Electric flux is field times AREA, so it is V m. Potential gradient is potential per METRE, so it is V m⁻¹. A hurried student matches them the other way.",
        },
        {
          title: "The end field taken as double",
          body: "At an end of a long solenoid the field is \\(\\mu_0 nI/2\\), half the value inside, not twice it. The full \\(\\mu_0 nI\\) belongs to the inside.",
        },
      ],
    },
  ],
};
