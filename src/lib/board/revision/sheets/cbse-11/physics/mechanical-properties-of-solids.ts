import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 8 Mechanical Properties of Solids. Checked
 * against the NCERT text (the book's own wording, trimmed). Class 11 has no
 * board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Mechanical Properties of Solids",
  chapterSlug: "mechanical-properties-of-solids",
  source: "NCERT Physics Part II (CBSE Class 11), Chapter 8",
  keyPoints: [
    {
      term: "Elasticity and plasticity",
      text: "**Elasticity:** the property by which a body tends to **regain its original size and shape** when the deforming force is removed. Bodies that do not regain it (putty, mud) are **plastic**. No real body is perfectly elastic.",
    },
    {
      term: "Stress",
      text: "A deformed body develops an equal and opposite **restoring force**; **stress = restoring force per unit area = F/A**. Unit **N m-2 (pascal)**, dimensions [M L-1 T-2]. **Tensile** or **compressive** (longitudinal), **shearing** (tangential) and **hydraulic** (equal to the pressure all round).",
    },
    {
      term: "Strain",
      text: "**Longitudinal strain** = ΔL/L. **Shearing strain** = Δx/L = tan θ ≈ θ. **Volume strain** = ΔV/V (no change of shape). Strain is a ratio, so it has **no units or dimensions**.",
    },
    {
      term: "Hooke's law",
      text: "For **small deformations**, **stress ∝ strain**: stress = k × strain, k the **modulus of elasticity** (unit Pa). It is an **empirical law** valid for most materials.",
    },
    {
      term: "Stress-strain curve",
      text: "O to A: linear, Hooke's law holds (the **proportional region**). A to B: still elastic but not proportional. B: **yield point (elastic limit)**, stress = **yield strength σᵧ**. Beyond it, **permanent set**: strain stays even when stress is zero. D: **ultimate tensile strength σᵤ**. E: **fracture**.",
    },
    {
      term: "Ductile, brittle, elastomers",
      text: "If D and E are **far apart** the material is **ductile**; if **close**, **brittle**. **Elastomers** (rubber, the elastic tissue of the aorta) can be stretched to large strains and have a large elastic region, but do not obey Hooke's law over most of it.",
    },
    {
      term: "Young's modulus",
      text: "**Y = tensile (or compressive) stress / longitudinal strain = (F/A)/(ΔL/L)**. For metals Y is large: they need a large force for a small change in length. Steel has a higher Y than copper, brass or aluminium, so it is preferred in heavy machines and structures.",
    },
    {
      term: "Shear modulus",
      text: "**G = shearing stress / shearing strain = (F/A)/θ**, also called the **modulus of rigidity**. It is generally **less than Young's modulus** (for most materials G ≈ Y/3). Only solids have a shear modulus.",
    },
    {
      term: "Bulk modulus",
      text: "**B = -p/(ΔV/V)**; the minus sign keeps B **positive**, since volume falls as pressure rises. **Compressibility k = 1/B**. Solids have the largest B, liquids less, gases the least: **solids are least compressible**, because neighbouring atoms are tightly coupled.",
    },
    {
      term: "Poisson's ratio",
      text: "A stretched wire also gets thinner. **Poisson's ratio = lateral strain / longitudinal strain = (Δd/d)/(ΔL/L)**: a pure number with no units.",
    },
    {
      term: "Elastic potential energy",
      text: "Work done stretching a wire is stored as **elastic potential energy**: **u = ½ × stress × strain** per unit volume, so U = ½ × stress × strain × volume.",
    },
    {
      term: "Crane ropes",
      text: "The extension must stay below the elastic limit: **A ≥ Mg/σᵧ**. For 10 tonnes and mild steel (σᵧ ≈ 300 × 10⁶ N m-2) the radius is about 1 cm; with a safety factor of ten, about **3 cm**. Ropes are many **thin wires braided** together for flexibility and strength.",
    },
    {
      term: "Beams and pillars",
      text: "A beam loaded at the centre sags by **δ = Wl³/(4bd³Y)**: use a large **Y**, and increase the **depth d** rather than the breadth. A deep bar may **buckle**, so beams use an **I-shaped section**: large load-bearing surface and enough depth, with less weight. A pillar with **distributed ends** carries more load than one with rounded ends.",
    },
  ],
  formulas: [
    { label: "Stress", latex: "\\sigma = \\frac{F}{A}" },
    { label: "Longitudinal and volume strain", latex: "\\varepsilon = \\frac{\\Delta L}{L},\\quad \\frac{\\Delta V}{V}" },
    { label: "Young's modulus", latex: "Y = \\frac{F/A}{\\Delta L/L} = \\frac{FL}{A\\,\\Delta L}" },
    { label: "Shear modulus", latex: "G = \\frac{F/A}{\\Delta x/L} = \\frac{F}{A\\theta}" },
    { label: "Bulk modulus", latex: "B = -\\frac{p}{\\Delta V/V},\\quad k = \\frac{1}{B}" },
    { label: "Poisson's ratio", latex: "\\nu = \\frac{\\Delta d/d}{\\Delta L/L}" },
    { label: "Elastic energy per unit volume", latex: "u = \\tfrac{1}{2}\\,\\sigma\\,\\varepsilon" },
    { label: "Sag of a centrally loaded beam", latex: "\\delta = \\frac{Wl^3}{4bd^3Y}" },
    { label: "Crane rope area", latex: "A \\ge \\frac{Mg}{\\sigma_y}" },
  ],
  derivations: [
    {
      title: "Elastic potential energy of a stretched wire",
      steps: [
        "Force to stretch by \\(l\\): \\(F = \\frac{YA\\,l}{L}\\).",
        "Work for extension \\(\\Delta L\\): \\(W = \\int_0^{\\Delta L}\\frac{YA\\,l}{L}dl = \\tfrac{1}{2}\\frac{YA(\\Delta L)^2}{L}\\).",
        "Divide by volume \\(AL\\): \\(u = \\tfrac{1}{2}Y\\left(\\frac{\\Delta L}{L}\\right)^2 = \\tfrac{1}{2}\\,\\text{stress} \\times \\text{strain}\\).",
      ],
    },
    {
      title: "Thickness of a crane rope for 10 tonnes",
      steps: [
        "Load \\(W = 10^4 \\times 9.8\\) N; mild steel \\(\\sigma_y \\approx 300 \\times 10^6\\) N m⁻².",
        "\\(A \\ge \\frac{10^4 \\times 9.8}{300 \\times 10^6} = 3.3 \\times 10^{-4}\\ \\text{m}^2\\), radius about 1 cm.",
        "With a safety factor of about ten in load, a radius of about 3 cm is used.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Stress-strain curve for a metal",
      labels: ["O to A: linear (Hooke's law)", "B: yield point", "D: ultimate tensile strength", "E: fracture", "permanent set"],
    },
    {
      title: "Types of stress",
      labels: ["tensile: elongation ΔL", "shearing: deformed by angle θ", "hydraulic: uniform pressure, volume change"],
    },
    {
      title: "Cross-sections of a beam",
      labels: ["rectangular bar", "thin deep bar buckles", "I-section for load bearing"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "More elastic means stretches more",
      body: "Steel is more elastic than rubber: a larger Y means it resists deformation more, not that it stretches more.",
    },
    {
      title: "Sign of bulk modulus",
      body: "B = -p/(ΔV/V). ΔV is negative for a positive pressure, so B comes out positive.",
    },
    {
      title: "Units of strain",
      body: "Strain and Poisson's ratio have no units. Modulus has the unit of stress (Pa).",
    },
    {
      title: "Elastic limit and proportional limit",
      body: "Hooke's law ends at A, the end of the proportional region; the body is still elastic up to the yield point B.",
    },
  ],
};

export default sheet;
