import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EF_GAUSS_NOTE: SubtopicNote = {
  subtopicName: "Electric Flux and Gauss's Law",
  title: "Electric Flux and Gauss's Law",
  oneLineDefinition:
    "Electric flux through a surface is the field times the area it crosses, φ = E·A (unit V m); Gauss's law says the flux out of any closed surface equals the charge inside divided by ε₀.",
  whyItMatters:
    "6 questions, one from 2022, two each from 2024 and 2025 and one from 2026. Gauss's law itself came as a statement-and-proof long answer (2022) and as an MCQ on what the flux is proportional to (2025); the unit of flux came in 2026. Three ask the flux out of a closed surface holding dipoles (2024 twice, 2025): it is zero.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpef-gauss-law",
      name: "Electric flux and Gauss's law",
      intuition:
        "Think of field lines as arrows passing through a surface. Flux counts how many cross it. Around a charge, every line that leaves must cross any closed surface drawn round it, whatever its shape, so the total count depends only on the charge inside.",
      definition:
        "- **Electric flux:** \\(\\Delta\\phi = \\vec{E} \\cdot \\Delta\\vec{S} = E\\,\\Delta S\\cos\\theta\\), θ being the angle between E and the outward normal. It is a scalar.\n" +
        "- **Unit of flux:** N m² C⁻¹, which is the same as V m (field in V m⁻¹ times area in m²).\n" +
        "- **Gauss's law:** the total flux through a closed surface is \\(\\dfrac{1}{\\varepsilon_0}\\) times the total charge enclosed: \\(\\oint \\vec{E} \\cdot d\\vec{S} = \\dfrac{q}{\\varepsilon_0}\\).\n" +
        "**Proof for a point charge** (board long answer):\n" +
        "- Put q at the centre of a sphere of radius r (the Gaussian surface).\n" +
        "- On the sphere \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}\\), radial, so it is along the outward normal of every element dS.\n" +
        "- \\(\\phi = \\oint E\\,dS = E \\times 4\\pi r^2 = \\dfrac{q}{4\\pi\\varepsilon_0 r^2} \\times 4\\pi r^2 = \\dfrac{q}{\\varepsilon_0}\\).\n" +
        "- The answer has no r in it, and any other closed surface round q is crossed by the same lines, so it holds for every shape.\n" +
        "- A charge OUTSIDE the surface adds nothing: each of its lines that enters also leaves.",
      formula: {
        label: "Gauss's law",
        latex: "\\phi = \\oint \\vec{E} \\cdot d\\vec{S} = \\frac{q_{enclosed}}{\\varepsilon_0}",
      },
      authoredExample: {
        prompt: "A closed surface holds charges of \\(+6\\ \\mu\\)C and \\(-2\\ \\mu\\)C; a charge of \\(+5\\ \\mu\\)C sits outside it. Find the net flux out of the surface. (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "Only the charge inside counts: \\(q = 6 - 2 = 4\\ \\mu\\)C.",
          "\\(\\phi = \\dfrac{q}{\\varepsilon_0} = \\dfrac{4 \\times 10^{-6}}{8.85 \\times 10^{-12}} = 4.52 \\times 10^5\\) N m² C⁻¹.",
        ],
        answer: "4.52 × 10⁵ V m",
      },
      selfCheckExample: {
        prompt: "A uniform field of 300 N/C crosses a flat area of 0.2 m² at right angles. Find the flux through it.",
        steps: ["\\(\\phi = EA\\cos 0^\\circ = 300 \\times 0.2 = 60\\) N m² C⁻¹."],
        answer: "60 V m",
      },
      practiceSet: [
        { prompt: "Does the flux through a closed surface depend on its shape or size?", answer: "No. It depends only on the charge enclosed." },
        { prompt: "What is the flux through a surface placed parallel to a uniform field?", answer: "Zero (θ = 90°)" },
        { prompt: "Is electric flux a scalar or a vector?", answer: "A scalar" },
      ],
      pyqExampleId: "d7f9d423-7090-45fa-aa30-542734770a6e",
      traps: [
        {
          title: "Unit of flux taken as V m²",
          body: "Flux is field × area = (V m⁻¹)(m²) = V m. V m² would need the field in volt, which is a potential, not a field.",
        },
        {
          title: "Counting a charge outside the surface",
          body: "Only enclosed charge enters Gauss's law. A charge outside changes the field on the surface but not the total flux through it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpef-dipole-flux",
      name: "Zero net charge means zero net flux",
      intuition:
        "A dipole is a plus and a minus. The lines that leave the plus all come back into the minus inside the same surface, so as many cross outward as inward and the net count is zero.",
      definition:
        "- The flux out of a closed surface is \\(\\dfrac{q_{enclosed}}{\\varepsilon_0}\\), with \\(q_{enclosed}\\) the ALGEBRAIC sum of the charges inside.\n" +
        "- A dipole has \\(+q\\) and \\(-q\\): net charge zero, so the net flux is zero, whatever its dipole moment.\n" +
        "- n dipoles inside: net charge \\(n(q - q) = 0\\), flux still zero.\n" +
        "- Zero net flux does NOT mean zero field on the surface: the field is there, but the outward and inward flux cancel.",
      formula: {
        label: "Net flux of a neutral group",
        latex: "\\phi = \\frac{(+q) + (-q)}{\\varepsilon_0} = 0",
      },
      authoredExample: {
        prompt: "A closed box holds three dipoles and a charge of \\(-8.85\\ \\mu\\)C. Find the net flux out of the box. (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "The dipoles add no net charge. Enclosed charge = \\(-8.85 \\times 10^{-6}\\) C.",
          "\\(\\phi = \\dfrac{-8.85 \\times 10^{-6}}{8.85 \\times 10^{-12}} = -1 \\times 10^6\\) N m² C⁻¹ (net flux is INTO the box).",
        ],
        answer: "−1 × 10⁶ V m",
      },
      selfCheckExample: {
        prompt: "A closed surface holds a hydrogen atom (one proton and one electron). What is the net flux out of it?",
        steps: ["Net charge \\(= +e - e = 0\\), so \\(\\phi = 0\\)."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "If the net flux out of a closed surface is zero, must the field on it be zero?", answer: "No. Only the net enclosed charge is zero; the field can be non-zero." },
        { prompt: "What is the flux out of a closed surface with a dipole of moment p inside?", answer: "Zero, for any p" },
      ],
      pyqExampleId: "93595a01-02e1-4e4f-b47b-3175950b8f36",
      traps: [
        {
          title: "Picking nq/ε₀ for n dipoles",
          body: "Each dipole carries +q and −q, so n dipoles enclose zero net charge. nq/ε₀ counts only the positive charges.",
        },
        {
          title: "Using the dipole moment in Gauss's law",
          body: "Gauss's law takes the enclosed CHARGE, not the dipole moment. The value of p given in the question is a distraction.",
        },
      ],
    },
  ],
};
