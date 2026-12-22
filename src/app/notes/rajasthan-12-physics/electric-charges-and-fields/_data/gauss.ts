import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EF_GAUSS_NOTE: SubtopicNote = {
  subtopicName: "Electric Flux and Gauss's Law",
  title: "Electric Flux and Gauss's Law",
  oneLineDefinition:
    "Electric flux through a small flat area is φ = E ΔS cos θ, θ being the angle between the field and the normal to the area, with SI unit N C⁻¹ m²; Gauss's law says the total flux through any closed surface equals the charge it encloses divided by ε₀.",
  whyItMatters:
    "1 question, a 2025 MCQ on the SI unit of electric flux. The page also states Gauss's law, which the next page uses to find the field of a line charge, a plane sheet and a spherical shell.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpef-flux-count",
      name: "Electric flux and its unit",
      intuition:
        "Think of field lines as rain and the surface as a window. Face the window to the rain and the most rain gets through; tilt it and less gets through; turn it edge-on and none does. Flux is that amount: field strength times area, reduced by how much the surface is tilted away.",
      definition:
        "- **Area vector:** a small flat area is given a vector \\(\\Delta\\vec{S}\\) of size ΔS along its normal.\n" +
        "- **Electric flux:** \\(\\Delta\\phi = \\vec{E} \\cdot \\Delta\\vec{S} = E\\,\\Delta S\\cos\\theta\\), where θ is the angle between \\(\\vec{E}\\) and the normal.\n" +
        "- For a large or curved surface, add \\(\\vec{E} \\cdot \\Delta\\vec{S}\\) over all its small pieces.\n" +
        "- Flux is a **scalar**. Its SI unit comes from field times area: N C⁻¹ m² (newton metre squared per coulomb).\n" +
        "- Field along the normal (θ = 0°): \\(\\phi = E\\,\\Delta S\\), the most. Field along the surface (θ = 90°): \\(\\phi = 0\\).\n" +
        "- For a closed surface the normal points outward: flux of lines going out counts positive, of lines coming in negative.",
      formula: {
        label: "Electric flux",
        latex: "\\Delta\\phi = \\vec{E} \\cdot \\Delta\\vec{S} = E\\,\\Delta S\\cos\\theta",
        symbols: [
          { symbol: "\\(E\\)", meaning: "electric field, in N/C" },
          { symbol: "\\(\\Delta S\\)", meaning: "area of the small surface, in m²" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the field and the normal to the surface" },
        ],
      },
      authoredExample: {
        prompt: "A uniform field of \\(3 \\times 10^3\\) N/C crosses a flat plate of area 0.02 m². The field makes an angle of 60° with the normal to the plate. Find the electric flux through the plate.",
        steps: [
          "Given: \\(E = 3 \\times 10^3\\) N/C, \\(\\Delta S = 0.02\\) m², θ = 60°.",
          "Formula: \\(\\phi = E\\,\\Delta S\\cos\\theta\\).",
          "Substitution: \\(\\phi = 3 \\times 10^3 \\times 0.02 \\times \\cos 60^\\circ = 60 \\times 0.5\\).",
          "\\(\\phi = 30\\) N C⁻¹ m².",
        ],
        answer: "30 N C⁻¹ m²",
      },
      selfCheckExample: {
        prompt: "A field of 400 N/C passes through a flat card of area 0.15 m², at right angles to the card. Find the flux through it.",
        steps: ["The field is along the normal, so θ = 0° and \\(\\phi = E\\,\\Delta S = 400 \\times 0.15 = 60\\) N C⁻¹ m²."],
        answer: "60 N C⁻¹ m²",
      },
      practiceSet: [
        { prompt: "Is electric flux a scalar or a vector quantity?", answer: "A scalar" },
        { prompt: "A flat surface lies along a uniform field, so that the field runs parallel to its face. What is the flux through it?", answer: "Zero, because the field makes 90° with the normal" },
        { prompt: "From which direction is the angle θ in the flux formula measured?", answer: "From the normal to the surface" },
      ],
      pyqExampleId: "8005ab19-c7c1-4dec-8bf0-936c30820850",
      traps: [
        {
          title: "Area put under the line",
          body: "Flux grows with area, so the metre squared sits on TOP in its unit, beside the newton, and only the coulomb is below. Build the unit from field times area rather than guessing among options.",
        },
        {
          title: "Angle taken from the surface",
          body: "θ is measured from the NORMAL. A field lying along the surface makes 90° with the normal, so its flux is zero, not E ΔS.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpef-closed-surface",
      name: "Gauss's law",
      intuition:
        "Every field line that starts on a charge inside a closed bag has to come out through the bag somewhere, whatever its shape. So the total flux out depends only on the charge inside. Lines from a charge sitting outside the bag pass right through it: each one that enters also leaves, so the outside charge adds nothing to the total.",
      definition:
        "- **Gauss's law:** the total electric flux through a closed surface S is \\(\\dfrac{1}{\\varepsilon_0}\\) times the total charge q enclosed by S: \\(\\phi = \\oint \\vec{E} \\cdot d\\vec{S} = \\dfrac{q}{\\varepsilon_0}\\).\n" +
        "- q is the algebraic sum of all charges inside. Charges outside are not counted.\n" +
        "- The result does not depend on the shape or size of the closed surface.\n" +
        "- If the closed surface encloses no net charge, the total flux through it is zero.\n" +
        "- The closed surface chosen to apply the law is called the **Gaussian surface**. It must not pass through a point charge.\n" +
        "- The law is most useful when symmetry makes E the same at every point of a well-chosen surface.",
      formula: {
        label: "Gauss's law",
        latex: "\\phi = \\oint \\vec{E} \\cdot d\\vec{S} = \\frac{q_{enclosed}}{\\varepsilon_0}",
      },
      authoredExample: {
        prompt: "A closed surface encloses a charge of \\(8.854 \\times 10^{-9}\\) C. Find the total electric flux through it. (\\(\\varepsilon_0 = 8.854 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "Given: \\(q = 8.854 \\times 10^{-9}\\) C.",
          "Formula: \\(\\phi = \\dfrac{q}{\\varepsilon_0}\\).",
          "Substitution: \\(\\phi = \\dfrac{8.854 \\times 10^{-9}}{8.854 \\times 10^{-12}} = 1000\\) N C⁻¹ m².",
        ],
        answer: "1000 N C⁻¹ m²",
      },
      selfCheckExample: {
        prompt: "A closed surface contains charges of \\(+6\\ \\mu\\)C and \\(-2\\ \\mu\\)C, and a charge of \\(+9\\ \\mu\\)C lies just outside it. Find the total flux through the surface. (\\(\\varepsilon_0 = 8.854 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "Only the charges inside count: \\(q = 6 - 2 = 4\\ \\mu\\)C.",
          "\\(\\phi = \\dfrac{4 \\times 10^{-6}}{8.854 \\times 10^{-12}} = 4.52 \\times 10^5\\) N C⁻¹ m².",
        ],
        answer: "4.52 × 10⁵ N C⁻¹ m²",
      },
      practiceSet: [
        { prompt: "A Gaussian sphere round a point charge is made three times as large. What happens to the total flux through it?", answer: "It stays the same" },
        { prompt: "A point charge sits at the centre of a cube. What fraction of its total flux passes through one face?", answer: "One sixth" },
        { prompt: "A closed surface holds equal and opposite charges. What is the total flux through it?", answer: "Zero" },
      ],
      traps: [
        {
          title: "Counting charges outside",
          body: "Only the charge INSIDE the closed surface enters \\(\\dfrac{q}{\\varepsilon_0}\\). A charge outside changes the field on the surface, but not the total flux.",
        },
      ],
    },
  ],
};
