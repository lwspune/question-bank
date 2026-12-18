import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EF_GAUSS_NOTE: SubtopicNote = {
  subtopicName: "Electric Flux and Gauss's Law",
  title: "Electric Flux and Gauss's Law",
  oneLineDefinition:
    "Electric flux through a surface, Gauss's law for any closed surface, sharing flux by symmetry, and the net flux through a cylinder or cube in a given field.",
  whyItMatters:
    "13 questions, from every paper from 2023 to 2026. The unit of electric flux is the most repeated one-marker (2023 twice, 2024, 2025), and the flux as a dot product of two vectors came in 2023 and 2025. Gauss's law is stated with a consequence: flux through a bigger sphere (2024), n dipoles inside a surface (2025), a cylinder along a uniform field (2026), and zero enclosed charge (2026). The 2025 paper put a charge at the mouth of a cylindrical vessel, and the 2026 long answer asked for the flux through each face of a cylinder in a field pointing away on both sides.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppef-flux",
      name: "Electric flux",
      intuition:
        "Flux counts how much field passes through a surface. A sheet held square to the field catches the most field lines; turned edge-on it catches none. So the flux is the field times the area times the cosine of the angle between the field and the normal to the surface.",
      definition:
        "- **Area vector** \\(\\vec{A}\\): size = area, direction = normal to the surface (outward for a closed surface).\n" +
        "- **Electric flux:** \\(\\phi = \\vec{E}\\cdot\\vec{A} = EA\\cos\\theta\\) for a uniform field and a flat surface, θ being the angle between \\(\\vec{E}\\) and the normal. In general \\(\\phi = \\int \\vec{E}\\cdot d\\vec{A}\\).\n" +
        "- Flux is a **scalar**. It is proportional to the number of field lines crossing the surface.\n" +
        "- **Unit:** N m² C⁻¹, which is the same as V m (since N/C = V/m). Dimensions [M L³ T⁻³ A⁻¹].\n" +
        "- With vectors given in components, take the dot product: \\((E_x\\hat{i} + E_y\\hat{j})\\cdot(A\\hat{j}) = E_y A\\).",
      formula: {
        label: "Electric flux",
        latex: "\\phi = \\vec{E}\\cdot\\vec{A} = EA\\cos\\theta",
      },
      authoredExample: {
        prompt:
          "A field \\(\\vec{E} = (5\\hat{i} - 2\\hat{j} + 6\\hat{k})\\) N/C passes through a flat surface \\(\\vec{A} = (3\\hat{k})\\) m². Find the flux.",
        steps: [
          "\\(\\phi = \\vec{E}\\cdot\\vec{A}\\). Only the components along \\(\\hat{k}\\) survive the dot product.",
          "\\(\\phi = 6 \\times 3 = 18\\) N m² C⁻¹.",
        ],
        answer: "18 N m² C⁻¹ (18 V m)",
      },
      selfCheckExample: {
        prompt: "A surface of 0.5 m² is in a uniform field of 200 N/C. Find the flux when its normal is at 60° to the field.",
        steps: ["\\(\\phi = 200 \\times 0.5 \\times \\cos 60^\\circ = 50\\) N m² C⁻¹."],
        answer: "50 N m² C⁻¹",
      },
      practiceSet: [
        { prompt: "Give two units of electric flux.", answer: "N m² C⁻¹ and V m" },
        { prompt: "Is electric flux a scalar or a vector?", answer: "A scalar" },
        { prompt: "What is the flux through a surface placed parallel to the field?", answer: "Zero" },
      ],
      pyqExampleId: "cab1f7a1-ea0c-4c21-897a-29bb1fc8d169",
      traps: [
        {
          title: "Volt per metre for flux",
          body: "V/m is the unit of FIELD. Flux is field × area: (V/m) × m² = V m. The options often place both side by side.",
        },
        {
          title: "Angle with the surface",
          body: "θ is the angle between the field and the NORMAL. If the angle with the surface is given, use 90° minus it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppef-gauss-law",
      name: "Gauss's law",
      intuition:
        "Wrap any closed surface round some charges. The total flux out of it depends only on the charge inside, not on the surface's shape or size. A charge outside sends as many lines in as out, so it adds nothing.",
      definition:
        "- **Statement:** the total electric flux through a closed surface is \\(\\dfrac{1}{\\varepsilon_0}\\) times the net charge enclosed: \\(\\oint \\vec{E}\\cdot d\\vec{A} = \\dfrac{q}{\\varepsilon_0}\\).\n" +
        "- It holds for any shape and size of closed surface. A bigger sphere round the same charge has the same flux.\n" +
        "- **No charge inside** (or a net charge of zero, as with dipoles): total flux = 0. The field on the surface need NOT be zero; it is the in and out flux that cancel.\n" +
        "- The field \\(\\vec{E}\\) on the surface is due to all charges, inside and outside, but q counts only the charge inside.\n" +
        "- The closed surface chosen is called a **Gaussian surface**.\n" +
        "- **Closed surface in a uniform field** (a cylinder or cube with no charge inside): flux in at one end equals flux out at the other, so the net flux is zero.",
      formula: {
        label: "Gauss's law",
        latex: "\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enclosed}}}{\\varepsilon_0}",
      },
      authoredExample: {
        prompt:
          "A closed surface holds charges of \\(+9\\ \\mu\\text{C}\\), \\(-4\\ \\mu\\text{C}\\) and \\(+3\\ \\mu\\text{C}\\); a charge of \\(+12\\ \\mu\\text{C}\\) lies outside it. Find the net flux through the surface.",
        steps: [
          "Only the charge inside counts: \\(q = 9 - 4 + 3 = 8\\ \\mu\\text{C}\\).",
          "\\(\\phi = \\dfrac{q}{\\varepsilon_0} = \\dfrac{8 \\times 10^{-6}}{8.85 \\times 10^{-12}} = 9.04 \\times 10^5\\) N m² C⁻¹.",
        ],
        answer: "9.04 × 10⁵ N m² C⁻¹",
      },
      selfCheckExample: {
        prompt: "The flux through a sphere of radius 3 cm round a charge is 20 V m. What is the flux through a sphere of radius 9 cm round the same charge?",
        steps: ["The flux depends only on the charge enclosed, which is the same."],
        answer: "20 V m",
      },
      practiceSet: [
        { prompt: "What is the net flux through a closed surface that holds several dipoles?", answer: "Zero: each dipole's net charge is zero" },
        { prompt: "The charge inside a Gaussian surface is zero. Must the field on the surface be zero?", answer: "No: only the net flux is zero" },
        { prompt: "Does a charge outside a closed surface change the net flux through it?", answer: "No" },
      ],
      pyqExampleId: "d2b9d2b8-8ff7-4bff-936b-02cad13e609e",
      traps: [
        {
          title: "Zero flux read as zero field",
          body: "With no charge inside, the NET flux is zero, but field lines can still pass in and out. The field at points of the surface is generally not zero.",
        },
        {
          title: "Bigger surface, more flux",
          body: "Flux does not grow with the size of the surface. The field gets weaker as 1/r² while the area grows as r², and the two cancel.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppef-flux-symmetry",
      name: "Sharing flux by symmetry",
      intuition:
        "When a charge sits at a special point of a surface that is not closed, imagine copies of the surface that together close it round the charge. The total is q/ε₀, and symmetry shares it equally among the copies.",
      definition:
        "- **Charge at the centre of a cube:** the 6 faces share the flux equally, \\(\\dfrac{q}{6\\varepsilon_0}\\) each.\n" +
        "- **Charge at the centre of the open end of a vessel (a hemisphere or a cylinder):** a second identical vessel would close the surface, so one vessel gets half: \\(\\dfrac{q}{2\\varepsilon_0}\\).\n" +
        "- **Charge at a corner of a cube:** 8 cubes would enclose it, so one cube gets \\(\\dfrac{q}{8\\varepsilon_0}\\).\n" +
        "- The trick works only when the copies are identical and placed symmetrically about the charge.",
      formula: {
        label: "Flux through one of n identical parts",
        latex: "\\phi_{\\text{part}} = \\frac{q}{n\\,\\varepsilon_0}",
      },
      authoredExample: {
        prompt: "A charge of \\(+17.7\\ \\text{nC}\\) is placed at the centre of a cube. Find the flux through one face.",
        steps: [
          "Total flux: \\(\\dfrac{q}{\\varepsilon_0} = \\dfrac{17.7 \\times 10^{-9}}{8.85 \\times 10^{-12}} = 2000\\) N m² C⁻¹.",
          "Six equal faces share it: \\(\\dfrac{2000}{6} = 333\\) N m² C⁻¹.",
        ],
        answer: "333 N m² C⁻¹",
      },
      selfCheckExample: {
        prompt: "A charge q sits at the centre of the flat face of a hemispherical bowl. What flux passes through the curved surface?",
        steps: ["Two such bowls would enclose the charge, so each gets half of \\(q/\\varepsilon_0\\)."],
        answer: "q/(2ε₀)",
      },
      practiceSet: [
        { prompt: "A charge q is at a corner of a cube. What flux passes through the cube?", answer: "q/(8ε₀)" },
        { prompt: "A charge q is at the centre of a cube. What flux passes through two of its faces together?", answer: "q/(3ε₀)" },
      ],
      pyqExampleId: "c463cc4f-a03f-4773-83c4-5a80a0dc6112",
      traps: [
        {
          title: "Full q/ε₀ for an open vessel",
          body: "Gauss's law gives q/ε₀ only for a CLOSED surface. A vessel open at the end where the charge sits is half of a closed surface, so it gets q/(2ε₀).",
        },
        {
          title: "Symmetry without equal parts",
          body: "Equal sharing needs identical copies around the charge. A charge off the centre of a cube does not send q/(6ε₀) through each face.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppef-flux-cylinder",
      name: "Flux through a cylinder or cube in a given field",
      intuition:
        "For a closed box in a field along one axis, only the faces across that axis carry flux; the sides parallel to the field carry none. Add the outward flux of each end, then Gauss's law turns the total into the charge inside.",
      definition:
        "- Curved surface of a cylinder along the field, or the side faces of a cube: the field is along the surface, so \\(\\phi = 0\\) there.\n" +
        "- Each end face: \\(\\phi = \\vec{E}\\cdot\\vec{A}\\) with \\(\\vec{A}\\) pointing OUT of the box. Flux leaving is positive, flux entering is negative.\n" +
        "- **Uniform field:** flux in at one end = flux out at the other, so the net flux and the charge inside are zero.\n" +
        "- **Field pointing away on both sides** (\\(+E\\hat{i}\\) for x > 0, \\(-E\\hat{i}\\) for x < 0): both ends have outward flux EA, so the net flux is 2EA and the charge inside is \\(q = \\varepsilon_0 \\times 2EA\\).",
      formula: {
        label: "Net flux and the charge inside",
        latex: "\\phi_{\\text{net}} = \\sum \\vec{E}\\cdot\\vec{A}_{\\text{out}}, \\qquad q = \\varepsilon_0\\,\\phi_{\\text{net}}",
      },
      authoredExample: {
        prompt:
          "A cylinder of end radius 7 cm lies along the x-axis with its centre at the origin. The field is \\(+50\\hat{i}\\) N/C for x > 0 and \\(-50\\hat{i}\\) N/C for x < 0. Find the flux through each end, through the curved surface, and the charge inside.",
        steps: [
          "End area: \\(A = \\pi r^2 = \\dfrac{22}{7} \\times (0.07)^2 = 1.54 \\times 10^{-2}\\) m².",
          "Right end (outward normal \\(+\\hat{i}\\)): \\(\\phi_1 = 50 \\times 1.54 \\times 10^{-2} = 0.77\\) N m² C⁻¹.",
          "Left end (outward normal \\(-\\hat{i}\\), field \\(-50\\hat{i}\\)): \\(\\phi_2 = +0.77\\) N m² C⁻¹.",
          "Curved surface: the field is along it, \\(\\phi_3 = 0\\).",
          "Net flux = 1.54 N m² C⁻¹, so \\(q = 8.85 \\times 10^{-12} \\times 1.54 = 1.36 \\times 10^{-11}\\) C.",
        ],
        answer: "0.77, 0.77 and 0 N m² C⁻¹; q = 1.36 × 10⁻¹¹ C",
      },
      selfCheckExample: {
        prompt: "A closed cylinder lies with its axis along a uniform field. What is the net flux through it?",
        steps: ["Flux in at one end equals flux out at the other; the curved surface carries none."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "What is the flux through the curved surface of a cylinder whose axis is along a uniform field?", answer: "Zero" },
        { prompt: "The net outward flux through a closed box is 1.13 × 10⁵ N m² C⁻¹. What charge is inside?", answer: "About 1 μC (q = ε₀φ)" },
      ],
      pyqExampleId: "0a354a98-30d6-46cb-8305-8bbbd3a871b8",
      traps: [
        {
          title: "Giving the left end a negative flux",
          body: "Check the field on EACH end against the outward normal. If the field also points away from the box on the left, the flux there is outward and positive too.",
        },
        {
          title: "Forgetting ε₀ in the charge",
          body: "The charge inside is ε₀ times the net flux, a very small number in coulombs. Dividing by ε₀ instead gives an absurdly large charge.",
        },
      ],
    },
  ],
};
