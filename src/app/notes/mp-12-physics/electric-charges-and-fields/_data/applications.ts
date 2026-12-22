import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EF_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Applications of Gauss's Law",
  title: "Applications of Gauss's Law",
  oneLineDefinition:
    "With a symmetric Gaussian surface, Gauss's law gives a field in a few lines: a sphere round a point charge gives E = q/(4πε₀r²), and from it Coulomb's law; charge spread over a line, a surface or a volume is described by λ, σ and ρ.",
  whyItMatters:
    "2 questions, from 2023 and 2025: deriving Coulomb's law from Gauss's law, asked twice, as a written question in 2023 and as an OR in 2025.",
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
  ],
};
