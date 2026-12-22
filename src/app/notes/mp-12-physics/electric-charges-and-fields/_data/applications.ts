import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EF_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Applications of Gauss's Law",
  title: "Applications of Gauss's Law",
  oneLineDefinition:
    "With a symmetric Gaussian surface, Gauss's law gives a field in a few lines: a sphere round a point charge gives E = q/(4πε₀r²), and from it Coulomb's law; charge spread over a line, a surface or a volume is described by λ, σ and ρ.",
  whyItMatters:
    "3 questions, one from 2023, one from 2025 and one from 2026. Deriving Coulomb's law from Gauss's law was asked twice: as a written question in 2023 and as an OR in 2025. The 2026 paper asked, as an OR, the definition and SI unit of volume charge density.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppef-coulomb-gauss",
      name: "Coulomb's law from Gauss's law",
      intuition:
        "A point charge looks the same from every direction, so its field must point straight out and have the same size everywhere on a sphere centred on it. That symmetry lets the field come out of the integral, and Gauss's law then hands over E. Put a second charge in that field and Coulomb's law appears.",
      definition:
        "**Derivation** (board written answer):\n" +
        "- Take a point charge \\(+q\\). Draw a sphere of radius r centred on it: the Gaussian surface.\n" +
        "- By symmetry, \\(\\vec{E}\\) is radial and has the same size at every point of the sphere, so it is along each area element \\(d\\vec{S}\\) (θ = 0°).\n" +
        "- Gauss's law: \\(\\oint \\vec{E} \\cdot d\\vec{S} = \\oint E\\,dS = E\\oint dS = E \\times 4\\pi r^2 = \\dfrac{q}{\\varepsilon_0}\\).\n" +
        "- So \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}\\).\n" +
        "- Place a second charge \\(q_0\\) on the sphere. The force on it is \\(F = q_0E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q\\,q_0}{r^2}\\).\n" +
        "- The force is proportional to the product of the charges and to \\(\\dfrac{1}{r^2}\\): this is Coulomb's inverse square law.\n" +
        "- The same steps, with a sphere of radius r round a uniformly charged spherical shell, give the same field outside the shell, as if all its charge sat at the centre.",
      formula: {
        label: "Field and force from Gauss's law",
        latex: "E \\times 4\\pi r^2 = \\frac{q}{\\varepsilon_0} \\;\\Rightarrow\\; F = q_0E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q\\,q_0}{r^2}",
      },
      authoredExample: {
        prompt: "Using Gauss's law, find the electric field 0.2 m from a point charge of 4 nC in air, and the force on a charge of 2 nC placed there.",
        steps: [
          "Given: \\(q = 4 \\times 10^{-9}\\) C, \\(r = 0.2\\) m, \\(q_0 = 2 \\times 10^{-9}\\) C, \\(\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\) N m² C⁻².",
          "Gaussian sphere of radius 0.2 m: \\(E \\times 4\\pi r^2 = \\dfrac{q}{\\varepsilon_0}\\), so \\(E = \\dfrac{9 \\times 10^9 \\times 4 \\times 10^{-9}}{(0.2)^2} = \\dfrac{36}{0.04} = 900\\) N/C, radially outward.",
          "Force: \\(F = q_0E = 2 \\times 10^{-9} \\times 900 = 1.8 \\times 10^{-6}\\) N, repulsive.",
        ],
        answer: "E = 900 N/C; F = 1.8 × 10⁻⁶ N",
      },
      selfCheckExample: {
        prompt: "A hollow sphere of radius 0.1 m carries 5 nC spread evenly over it. Using Gauss's law, find the field 0.5 m from its centre.",
        steps: [
          "The Gaussian sphere of radius 0.5 m encloses all 5 nC.",
          "\\(E = \\dfrac{9 \\times 10^9 \\times 5 \\times 10^{-9}}{(0.5)^2} = \\dfrac{45}{0.25} = 180\\) N/C, radially outward.",
        ],
        answer: "180 N/C",
      },
      practiceSet: [
        { prompt: "Why is the Gaussian surface round a point charge taken as a sphere centred on the charge?", answer: "On it the field is radial and the same size everywhere, so the flux is simply E × 4πr²" },
        { prompt: "Which way does the field point on the Gaussian sphere round a negative point charge?", answer: "Radially inward, towards the charge" },
        { prompt: "What is the area of a Gaussian sphere of radius r?", answer: "4πr²" },
      ],
      pyqExampleId: "25f92eb2-fabe-40bf-ad7a-feafe7b62e43",
      traps: [
        {
          title: "Stopping at the field",
          body: "Getting \\(E = \\dfrac{q}{4\\pi\\varepsilon_0 r^2}\\) derives the field, not Coulomb's law. Finish by placing a second charge \\(q_0\\) and writing \\(F = q_0E\\), then state the inverse square law in words.",
        },
        {
          title: "Skipping the symmetry sentence",
          body: "Say why E comes out of the integral: it is radial and has the same size all over the Gaussian sphere. That sentence carries a mark.",
        },
        {
          title: "No figure",
          body: "Draw the charge at the centre of a dashed sphere of radius r, with radial field arrows and one area element dS. A derivation without its figure loses marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppef-densities",
      name: "Linear, surface and volume charge density",
      intuition:
        "A charged wire, sheet or ball holds far too many charges to count one by one. Instead we say how much charge sits on each metre of the wire, each square metre of the sheet, or each cubic metre of the ball.",
      definition:
        "- **Linear charge density:** \\(\\lambda = \\dfrac{\\Delta Q}{\\Delta l}\\), charge per unit length. Unit C m⁻¹.\n" +
        "- **Surface charge density:** \\(\\sigma = \\dfrac{\\Delta Q}{\\Delta S}\\), charge per unit area. Unit C m⁻².\n" +
        "- **Volume charge density:** \\(\\rho = \\dfrac{\\Delta Q}{\\Delta V}\\), charge per unit volume. Unit C m⁻³.\n" +
        "- The small piece (Δl, ΔS or ΔV) is small to the eye but still holds a very large number of charged particles.\n" +
        "- These densities are what Gauss's law works with for a long wire (λ), a charged sheet (σ) and a charged solid (ρ).",
      table: {
        columns: ["Density", "Formula", "Used for", "SI unit"],
        rows: [
          { cells: ["Linear (λ)", "λ = ΔQ / Δl", "A long wire, a ring", "C m⁻¹"] },
          { cells: ["Surface (σ)", "σ = ΔQ / ΔS", "A plane sheet, a conductor's surface", "C m⁻²"] },
          { cells: ["Volume (ρ)", "ρ = ΔQ / ΔV", "A charged solid sphere", "C m⁻³"], noteAmber: "Board 2026 asked this one: its definition and SI unit.", pyqExampleId: "e6ce45ee-0c99-4efd-a91b-cd251be9ff56" },
        ],
      },
      practiceSet: [
        { prompt: "A plastic ball of volume \\(2 \\times 10^{-3}\\) m³ holds a charge of 6 μC spread evenly through it. Find its volume charge density.", answer: "3 × 10⁻³ C m⁻³" },
        { prompt: "A flat sheet of area 0.25 m² carries 3 μC spread evenly. Find its surface charge density.", answer: "1.2 × 10⁻⁵ C m⁻²" },
        { prompt: "Which charge density has the unit coulomb per metre?", answer: "Linear charge density λ" },
      ],
      pyqExampleId: "e6ce45ee-0c99-4efd-a91b-cd251be9ff56",
      traps: [
        {
          title: "Wrong power of metre in the unit",
          body: "Match the unit to the denominator: per length C m⁻¹, per area C m⁻², per volume C m⁻³. Volume density written as C m⁻² is a common slip.",
        },
        {
          title: "Definition without the unit",
          body: "\"What is volume charge density? Write its unit\" has two parts. Give the definition with \\(\\rho = \\dfrac{\\Delta Q}{\\Delta V}\\) AND end with C m⁻³.",
        },
      ],
    },
  ],
};
