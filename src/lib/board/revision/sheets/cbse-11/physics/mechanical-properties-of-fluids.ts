import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 9 Mechanical Properties of Fluids. Checked
 * against the NCERT text (the book's own wording, trimmed). Class 11 has no
 * board papers, so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Mechanical Properties of Fluids",
  chapterSlug: "mechanical-properties-of-fluids",
  source: "NCERT Physics Part II (CBSE Class 11), Chapter 9",
  keyPoints: [
    {
      term: "Pressure",
      text: "**P = F/A**, the normal force per unit area; a scalar, unit **pascal** (N m-2). Atmospheric pressure at sea level **1 atm = 1.013 × 10⁵ Pa**. Fluids exert pressure in all directions.",
    },
    {
      term: "Pascal's law",
      text: "The pressure in a fluid at rest is the **same at all points at the same height**. A change in pressure applied to an enclosed fluid is **transmitted undiminished** to every point of the fluid and the walls. Used in the **hydraulic lift** and **hydraulic brakes**: F₂ = F₁(A₂/A₁).",
    },
    {
      term: "Pressure with depth",
      text: "**P = Pa + ρgh** at depth h in a liquid open to the air. **Gauge pressure** = P - Pa = ρgh. Pressure depends only on depth, not on the shape of the vessel: the **hydrostatic paradox**.",
    },
    {
      term: "Measuring pressure",
      text: "**Torricelli's mercury barometer:** the atmosphere holds up about **76 cm (760 mm) of mercury** at sea level. **1 torr = 1 mm of Hg**, used in medicine. A fall of 10 mm or more in the barometer warns of a **storm**. An **open-tube manometer** measures pressure differences.",
    },
    {
      term: "Streamline flow",
      text: "In **steady flow** the velocity at each point does not change with time; the path of a fluid particle is a **streamline**. **No two streamlines cross.** Above a **critical speed** the flow becomes **turbulent**.",
    },
    {
      term: "Equation of continuity",
      text: "For an incompressible fluid **A₁v₁ = A₂v₂ = constant** (conservation of mass). Where the tube narrows and streamlines crowd together, the **speed increases**.",
    },
    {
      term: "Bernoulli's principle",
      text: "Along a streamline **P + ½ρv² + ρgh = constant** (Daniel Bernoulli, 1738): pressure + KE per unit volume + PE per unit volume. It holds for **non-viscous, incompressible, steady** flow, not for turbulent flow. At rest it reduces to P₁ - P₂ = ρg(h₂ - h₁).",
    },
    {
      term: "Applications of Bernoulli",
      text: "**Speed of efflux** from a hole at depth h: **v = √(2gh)** (Torricelli's law, as for free fall). A **spinning ball** curves because air moves faster on one side: the **Magnus effect**. An **aerofoil** crowds streamlines above the wing, so pressure is lower above: **dynamic lift**.",
    },
    {
      term: "Viscosity",
      text: "Internal friction between layers of a fluid. **Coefficient of viscosity η = shearing stress / strain rate**; SI unit **poiseuille (Pl)** = Pa s. Viscosity of **liquids falls with temperature**, of **gases rises**.",
    },
    {
      term: "Stokes' law and terminal velocity",
      text: "Viscous drag on a sphere: **F = 6πηav**. A falling sphere (raindrop) speeds up until drag + buoyancy balance weight, then falls at a constant **terminal velocity vₜ = 2a²(ρ - σ)g/9η**: proportional to the **square of the radius**, inversely to η.",
    },
    {
      term: "Surface tension",
      text: "A **force per unit length** (or **surface energy per unit area**) in the plane of the interface; unit N m-1. Molecules at the surface have extra energy, so a liquid minimises its surface: free **drops and bubbles are spherical**.",
    },
    {
      term: "Angle of contact",
      text: "The angle between the liquid surface and the solid surface **inside the liquid**. **Acute** (water on glass, plastic): the liquid wets the solid. **Obtuse** (water on a lotus leaf, mercury on glass): it forms drops. **Soaps and detergents** reduce the angle (wetting agents); **waterproofing** agents increase it.",
    },
    {
      term: "Excess pressure",
      text: "Inside a **drop** or a bubble in a liquid (one surface): **ΔP = 2S/r**. Inside a **soap bubble** (two surfaces): **ΔP = 4S/r**. Smaller bubbles have larger excess pressure.",
    },
    {
      term: "Capillary rise",
      text: "In a narrow tube of radius a, liquid rises by **h = 2S cos θ / (ρga)**. Water (θ acute) **rises**; for mercury cos θ is negative, so it is **depressed**. Oil rising in a cotton wick is the same effect.",
    },
  ],
  formulas: [
    { label: "Pressure at depth h", latex: "P = P_a + \\rho g h" },
    { label: "Hydraulic lift", latex: "\\frac{F_1}{A_1} = \\frac{F_2}{A_2}" },
    { label: "Equation of continuity", latex: "A_1 v_1 = A_2 v_2" },
    { label: "Bernoulli's equation", latex: "P + \\tfrac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}" },
    { label: "Speed of efflux", latex: "v = \\sqrt{2gh}" },
    { label: "Coefficient of viscosity", latex: "\\eta = \\frac{F/A}{v/l}" },
    { label: "Stokes' law", latex: "F = 6\\pi\\eta a v" },
    {
      label: "Terminal velocity",
      latex: "v_t = \\frac{2a^2(\\rho - \\sigma)g}{9\\eta}",
      symbols: [
        { symbol: "ρ", meaning: "density of the sphere" },
        { symbol: "σ", meaning: "density of the fluid" },
      ],
    },
    { label: "Excess pressure in a drop", latex: "P_i - P_o = \\frac{2S}{r}" },
    { label: "Excess pressure in a soap bubble", latex: "P_i - P_o = \\frac{4S}{r}" },
    { label: "Capillary rise", latex: "h = \\frac{2S\\cos\\theta}{\\rho g a}" },
  ],
  derivations: [
    {
      title: "Bernoulli's equation from work and energy",
      steps: [
        "In time \\(\\Delta t\\) a volume \\(\\Delta V\\) enters at end 1 and leaves at end 2 (continuity).",
        "Net work by pressure: \\((P_1 - P_2)\\Delta V\\).",
        "Change in KE \\(= \\tfrac{1}{2}\\rho\\Delta V(v_2^2 - v_1^2)\\); change in PE \\(= \\rho g\\Delta V(h_2 - h_1)\\).",
        "Work = change in energy: \\(P_1 + \\tfrac{1}{2}\\rho v_1^2 + \\rho g h_1 = P_2 + \\tfrac{1}{2}\\rho v_2^2 + \\rho g h_2\\).",
      ],
    },
    {
      title: "Excess pressure inside a drop",
      steps: [
        "Increase the radius from \\(r\\) to \\(r + \\Delta r\\): extra surface energy \\(= 8\\pi r\\,\\Delta r\\,S\\).",
        "Work by the pressure difference \\(= (P_i - P_o)\\,4\\pi r^2\\Delta r\\).",
        "Equate: \\(P_i - P_o = \\frac{2S}{r}\\). A soap bubble has two surfaces, so \\(\\frac{4S}{r}\\).",
      ],
    },
    {
      title: "Terminal velocity",
      steps: [
        "At terminal velocity the net force is zero: drag + buoyancy = weight.",
        "\\(6\\pi\\eta a v_t + \\tfrac{4}{3}\\pi a^3\\sigma g = \\tfrac{4}{3}\\pi a^3\\rho g\\).",
        "\\(v_t = \\frac{2a^2(\\rho - \\sigma)g}{9\\eta}\\).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Hydraulic lift",
      labels: ["small piston A1, force F1", "large piston A2, force F2", "same pressure throughout the liquid"],
    },
    {
      title: "Streamlines and continuity",
      labels: ["streamlines never cross", "narrow section: lines crowd, speed rises", "A1v1 = A2v2"],
    },
    {
      title: "Magnus effect and aerofoil",
      labels: ["non-spinning ball: symmetric streamlines", "spinning ball: faster flow on one side", "aerofoil: lower pressure above, lift"],
    },
    {
      title: "Angle of contact",
      labels: ["water on lotus leaf: obtuse", "water on clean plastic: acute", "capillary rise and fall"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Soap bubble versus drop",
      body: "A soap bubble has two surfaces: 4S/r. A drop or an air bubble inside a liquid has one: 2S/r.",
    },
    {
      title: "Viscosity and temperature",
      body: "Liquids get less viscous when heated; gases get more viscous.",
    },
    {
      title: "Bernoulli for viscous or turbulent flow",
      body: "Bernoulli's equation assumes zero viscosity, incompressibility and steady flow. It does not apply to turbulent flow.",
    },
    {
      title: "Gauge and absolute pressure",
      body: "A tyre gauge reads P - Pa. Absolute pressure at depth h is Pa + ρgh.",
    },
  ],
};

export default sheet;
