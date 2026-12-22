import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EF_GAUSS_NOTE: SubtopicNote = {
  subtopicName: "Electric Flux and Gauss's Law",
  title: "Electric Flux and Gauss's Law",
  oneLineDefinition:
    "Electric flux through a small flat area is E ΔS cos θ, θ being the angle between the field and the normal, and Gauss's law says the total flux out of any closed surface is the net charge inside it divided by ε₀.",
  whyItMatters:
    "1 question: 2024 Exam 1 asked students to state and explain Gauss's law, for 2 marks. The same statement opens the 5-mark wire question of 2026 Exam 2, so learn it word for word with its points of explanation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapef-flux",
      name: "Electric flux through a surface",
      intuition:
        "Flux counts how much field passes through a surface. A window facing the wind lets the most air through, and one turned edge-on lets none. In the same way a surface facing the field has the most flux, and one lying along the field has none.",
      definition:
        "- **Area vector:** a small flat area ΔS is given a vector \\(\\Delta\\vec{S}\\) along its normal; on a closed surface the normal points outward.\n" +
        "- **Flux:** \\(\\Delta\\phi = \\vec{E} \\cdot \\Delta\\vec{S} = E\\,\\Delta S\\cos\\theta\\), where θ is the angle between the field and the normal.\n" +
        "- Flux is a scalar. SI unit N m² C⁻¹.\n" +
        "- Flux leaving a closed surface counts as positive, flux entering it as negative.\n" +
        "- θ = 0° gives the largest flux, E ΔS; θ = 90° gives zero.",
      formula: {
        label: "Electric flux through a small area",
        latex: "\\Delta\\phi = \\vec{E} \\cdot \\Delta\\vec{S} = E\\,\\Delta S\\cos\\theta",
        symbols: [
          { symbol: "\\(E\\)", meaning: "electric field, in N/C" },
          { symbol: "\\(\\Delta S\\)", meaning: "area of the small surface, in m²" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the field and the normal to the surface" },
        ],
      },
      authoredExample: {
        prompt: "A uniform field of 800 N/C makes an angle of 60° with the normal to a flat plate of area 0.05 m². Find the flux through the plate.",
        steps: [
          "Given: \\(E = 800\\) N/C, \\(\\Delta S = 0.05\\) m², θ = 60°.",
          "Formula: \\(\\phi = E\\,\\Delta S\\cos\\theta\\).",
          "Substitution: \\(\\phi = 800 \\times 0.05 \\times \\cos 60^\\circ = 40 \\times 0.5\\).",
          "\\(\\phi = 20\\) N m² C⁻¹.",
        ],
        answer: "20 N m² C⁻¹",
      },
      selfCheckExample: {
        prompt: "A flat card of area 0.02 m² lies with its face along a uniform field of 3000 N/C, so the field runs along the card. Find the flux through the card.",
        steps: ["The normal to the card is at right angles to the field, so θ = 90° and \\(\\phi = E\\,\\Delta S\\cos 90^\\circ = 0\\)."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Is electric flux a scalar or a vector? Give its SI unit.", answer: "A scalar; N m² C⁻¹" },
        { prompt: "A field of 250 N/C crosses an area of 0.4 m² at right angles to the area. Find the flux.", answer: "100 N m² C⁻¹" },
        { prompt: "Is flux entering a closed surface counted as positive or negative?", answer: "Negative" },
      ],
      traps: [
        {
          title: "Angle taken from the surface",
          body: "θ is the angle between the field and the NORMAL to the surface, not the surface itself. A field that runs along a surface gives zero flux.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapef-gauss-law",
      name: "Gauss's law: statement and explanation",
      intuition:
        "Draw any closed bag round some charges. Every field line from a charge inside must come out through the bag somewhere, whatever the bag's shape. A charge outside sends its lines in on one side and out on the other, so it adds nothing. The total flux out of the bag therefore depends only on the charge inside.",
      definition:
        "- **Statement:** the total electric flux through a closed surface S is \\(\\dfrac{1}{\\varepsilon_0}\\) times the total charge enclosed by S: \\(\\oint_S \\vec{E} \\cdot d\\vec{S} = \\dfrac{q}{\\varepsilon_0}\\).\n" +
        "**Points of explanation:**\n" +
        "- The closed surface is called a Gaussian surface. The law holds for a closed surface of any shape or size.\n" +
        "- q is the algebraic sum of the charges INSIDE the surface; charges outside do not change the total flux.\n" +
        "- The field E in the integral is the field of ALL the charges, inside and outside.\n" +
        "- If the surface holds no net charge, the total flux is zero, though the field on the surface need not be zero.\n" +
        "- The law gives the field easily when symmetry makes E the same size all over the surface: a long wire, a plane sheet, a spherical shell.",
      formula: {
        label: "Gauss's law",
        latex: "\\oint_S \\vec{E} \\cdot d\\vec{S} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}",
        symbols: [
          { symbol: "\\(\\oint_S\\)", meaning: "sum over the whole closed surface" },
          { symbol: "\\(q_{\\text{enc}}\\)", meaning: "net charge inside the closed surface" },
          { symbol: "\\(\\varepsilon_0\\)", meaning: "permittivity of free space, 8.854 × 10⁻¹² C² N⁻¹ m⁻²" },
        ],
      },
      authoredExample: {
        prompt: "A closed surface encloses charges of \\(+3\\ \\mu\\)C and \\(-1.23\\ \\mu\\)C, and a charge of \\(+6\\ \\mu\\)C lies outside it. Find the total flux out of the surface. (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "Given: charge enclosed \\(q = 3 + (-1.23) = 1.77\\ \\mu\\)C \\(= 1.77 \\times 10^{-6}\\) C. The charge outside is not counted.",
          "Formula: \\(\\phi = \\dfrac{q}{\\varepsilon_0}\\).",
          "Substitution: \\(\\phi = \\dfrac{1.77 \\times 10^{-6}}{8.85 \\times 10^{-12}} = 2 \\times 10^5\\) N m² C⁻¹.",
        ],
        answer: "2 × 10⁵ N m² C⁻¹",
      },
      selfCheckExample: {
        prompt: "A point charge sits at the centre of a cube. The flux through each face of the cube is \\(1 \\times 10^4\\) N m² C⁻¹. Find the charge. (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "By symmetry all six faces carry equal flux, so the total flux is \\(6 \\times 10^4\\) N m² C⁻¹.",
          "\\(q = \\varepsilon_0 \\phi = 8.85 \\times 10^{-12} \\times 6 \\times 10^4 = 5.31 \\times 10^{-7}\\) C.",
        ],
        answer: "5.31 × 10⁻⁷ C",
      },
      practiceSet: [
        { prompt: "A closed box holds a charge of +2 nC and a charge of −2 nC, and nothing else. Find the total flux out of the box.", answer: "Zero, since the net enclosed charge is zero" },
        { prompt: "A sphere drawn round a charge is replaced by a cube round the same charge. What happens to the total flux?", answer: "It stays q/ε₀; the shape of the closed surface does not matter" },
        { prompt: "What name is given to the closed surface used to apply Gauss's law?", answer: "A Gaussian surface" },
      ],
      pyqExampleId: "7969d7d5-d123-414a-8bb5-7ac64c158b2a",
      traps: [
        {
          title: "Counting charges outside",
          body: "Only the charge INSIDE the closed surface goes into q/ε₀. A charge outside sends as much flux in as it takes out.",
        },
        {
          title: "Zero flux read as zero field",
          body: "Zero total flux means zero net charge inside, not zero field on the surface. A charge outside still makes a field all over the surface.",
        },
        {
          title: "The word closed left out",
          body: "Gauss's law is about a CLOSED surface. \"The flux through a surface is q/ε₀\" drops the key word, since an open surface has no inside. \"Explain\" then wants two or three of the points above.",
        },
      ],
    },
  ],
};
