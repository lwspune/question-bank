import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EF_GAUSS_NOTE: SubtopicNote = {
  subtopicName: "Electric Flux and Gauss's Law",
  title: "Electric Flux and Gauss's Law",
  oneLineDefinition:
    "Electric flux through a flat surface is φ = EA cos θ, θ being the angle between the field and the surface's normal; Gauss's law says the total flux out of any closed surface is the enclosed charge divided by ε₀.",
  whyItMatters:
    "2 questions, one from 2024 and one from 2026. The 2024 paper asked, in one line, the total flux from a unit positive charge in air; the 2026 paper asked a written proof that the flux through a surface parallel to the field is zero.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppef-flux",
      name: "Electric flux through a flat surface",
      intuition:
        "Flux measures how much field passes through a surface. Hold a hoop face-on to the field and the most field passes through it; tilt it and less passes; turn it edge-on, so the field runs along its face, and none passes at all.",
      definition:
        "- **Area vector:** a flat surface is given a vector of size A along its normal (perpendicular to the surface).\n" +
        "- **Electric flux:** \\(\\phi = \\vec{E} \\cdot \\vec{A} = EA\\cos\\theta\\), where θ is the angle between \\(\\vec{E}\\) and the area vector. For a curved surface, add \\(\\vec{E} \\cdot \\Delta\\vec{S}\\) over small pieces.\n" +
        "- Flux is a **scalar**. SI unit N m² C⁻¹.\n" +
        "- **Field along the normal** (surface face-on, θ = 0°): \\(\\phi = EA\\), the largest value.\n" +
        "**Proof that the flux through a surface parallel to E is zero:**\n" +
        "- If the surface is parallel to the field, its normal is perpendicular to the field, so θ = 90°.\n" +
        "- \\(\\phi = EA\\cos 90^\\circ = EA \\times 0 = 0\\).\n" +
        "- No field line crosses the surface; the lines only run along it.",
      formula: {
        label: "Electric flux",
        latex: "\\phi = \\vec{E} \\cdot \\vec{A} = EA\\cos\\theta",
        symbols: [
          { symbol: "\\(E\\)", meaning: "electric field, in N/C" },
          { symbol: "\\(A\\)", meaning: "area of the surface, in m²" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the field and the normal to the surface" },
        ],
      },
      authoredExample: {
        prompt: "A uniform field of 500 N/C makes an angle of 60° with the normal to a flat surface of area 0.04 m². Find the flux through the surface.",
        steps: [
          "Given: \\(E = 500\\) N/C, \\(A = 0.04\\) m², θ = 60°.",
          "Formula: \\(\\phi = EA\\cos\\theta\\).",
          "Substitution: \\(\\phi = 500 \\times 0.04 \\times \\cos 60^\\circ = 500 \\times 0.04 \\times 0.5\\).",
          "\\(\\phi = 10\\) N m² C⁻¹.",
        ],
        answer: "10 N m² C⁻¹",
      },
      selfCheckExample: {
        prompt: "A field of \\(2 \\times 10^3\\) N/C passes straight through a flat sheet of area 0.05 m², at right angles to the sheet. Find the flux.",
        steps: ["The field is along the normal, so θ = 0° and \\(\\phi = EA = 2 \\times 10^3 \\times 0.05 = 100\\) N m² C⁻¹."],
        answer: "100 N m² C⁻¹",
      },
      practiceSet: [
        { prompt: "Write the SI unit of electric flux.", answer: "N m² C⁻¹" },
        { prompt: "Is electric flux a scalar or a vector?", answer: "A scalar" },
        { prompt: "For which angle between the field and the normal is the flux through a flat surface largest?", answer: "0°, when the field is along the normal" },
      ],
      pyqExampleId: "2eaf683c-a779-4e41-abff-0fcd1b1af757",
      traps: [
        {
          title: "Angle taken with the surface, not the normal",
          body: "θ in \\(EA\\cos\\theta\\) is measured from the NORMAL. A field running along the surface makes 0° with the surface but 90° with the normal, so the flux is zero, not EA.",
        },
        {
          title: "Proof without the area vector",
          body: "A \"show that\" answer must say why θ is 90°: the area vector is the normal, and the normal is perpendicular to a field that runs along the surface. Then write \\(\\cos 90^\\circ = 0\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppef-gauss-law",
      name: "Gauss's law: flux out of a closed surface",
      intuition:
        "Every field line that leaves a charge has to cross any closed surface drawn round it, whatever the surface's shape or size. So the total flux out depends only on how much charge is inside. A charge outside sends its lines in on one side and out on the other, adding nothing.",
      definition:
        "- **Gauss's law:** the total electric flux through a closed surface is \\(\\dfrac{1}{\\varepsilon_0}\\) times the total charge enclosed: \\(\\oint \\vec{E} \\cdot d\\vec{S} = \\dfrac{q}{\\varepsilon_0}\\).\n" +
        "- q is the ALGEBRAIC sum of the charges inside; charges outside are not counted.\n" +
        "- The flux does not depend on the shape or size of the closed surface.\n" +
        "- A closed surface with no net charge inside has zero total flux.\n" +
        "- \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻², the permittivity of free space; air is taken as free space.\n" +
        "- A charge at the centre of a cube sends one sixth of its flux through each of the six equal faces.",
      formula: {
        label: "Gauss's law",
        latex: "\\phi = \\oint \\vec{E} \\cdot d\\vec{S} = \\frac{q_{enclosed}}{\\varepsilon_0}",
      },
      authoredExample: {
        prompt: "A closed surface holds a charge of \\(17.7\\ \\mu\\)C. Find the total flux out of it. (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "Given: \\(q = 17.7 \\times 10^{-6}\\) C.",
          "Formula: \\(\\phi = \\dfrac{q}{\\varepsilon_0}\\).",
          "Substitution: \\(\\phi = \\dfrac{17.7 \\times 10^{-6}}{8.85 \\times 10^{-12}} = 2 \\times 10^6\\) N m² C⁻¹.",
        ],
        answer: "2 × 10⁶ N m² C⁻¹",
      },
      selfCheckExample: {
        prompt: "A charge of \\(2.655\\ \\mu\\)C sits at the centre of a cube. Find the flux through one face of the cube. (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "Total flux: \\(\\dfrac{2.655 \\times 10^{-6}}{8.85 \\times 10^{-12}} = 3 \\times 10^5\\) N m² C⁻¹.",
          "Six equal faces share it: \\(\\dfrac{3 \\times 10^5}{6} = 5 \\times 10^4\\) N m² C⁻¹.",
        ],
        answer: "5 × 10⁴ N m² C⁻¹",
      },
      practiceSet: [
        { prompt: "What is the total flux out of a closed surface that encloses \\(+3\\ \\mu\\)C and \\(-3\\ \\mu\\)C?", answer: "Zero" },
        { prompt: "A closed sphere round a charge is made twice as large. What happens to the total flux out of it?", answer: "It stays the same" },
        { prompt: "Does a charge placed outside a closed surface change the total flux through it?", answer: "No" },
      ],
      pyqExampleId: "c22bbbfe-18dc-4229-a0ef-d27680b02077",
      traps: [
        {
          title: "1/(4πε₀) in place of 1/ε₀",
          body: "Gauss's law has \\(\\dfrac{q}{\\varepsilon_0}\\). The \\(4\\pi\\) of Coulomb's law cancels against the \\(4\\pi r^2\\) of the sphere, so it does not appear in the flux.",
        },
        {
          title: "Counting a charge outside",
          body: "Only the charge INSIDE the closed surface enters Gauss's law. A charge outside changes the field on the surface but not the total flux.",
        },
      ],
    },
  ],
};
