import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Chemistry, Ch. 6 Equilibrium. Checked against the NCERT text
 * (the book's own wording, trimmed). Class 11 has no board papers, so no most
 * asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Chemistry",
  subjectRoute: "chemistry",
  chapterName: "Equilibrium",
  chapterSlug: "equilibrium",
  source: "NCERT Chemistry Part I (CBSE Class 11), Chapter 6",
  keyPoints: [
    {
      term: "Dynamic equilibrium",
      text: "At equilibrium the **rates of the forward and reverse processes become equal**, so concentrations stop changing, but both processes go on. Shown with **radioactive sugar** (saturated solution) and with **D₂** in Haber's synthesis of ammonia. It is reached only in a **closed system** at constant temperature, from either direction.",
    },
    {
      term: "Physical equilibria",
      text: "Solid-liquid (ice and water at the melting point), liquid-vapour (equilibrium **vapour pressure**), solid-vapour (**sublimation**, iodine, camphor) and dissolution: a saturated solution, and gases in liquids (**Henry's law**: mass of gas dissolved is proportional to its pressure).",
    },
    {
      term: "Law of chemical equilibrium",
      text: "**Guldberg and Waage** (1864). For aA + bB ⇌ cC + dD, **Kc = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ**, constant at a fixed temperature. Reversing the reaction gives **1/Kc**; multiplying the equation by n gives **Kcⁿ**.",
    },
    {
      term: "Kp and Kc",
      text: "For gases, partial pressures replace concentrations: **Kp = Kc (RT)^Δn**, Δn = moles of gaseous products minus gaseous reactants. If Δn = 0, Kp = Kc. Use R = 0.0831 bar L mol-1 K-1 with pressures in bar.",
    },
    {
      term: "Heterogeneous equilibria",
      text: "More than one phase. A **pure solid or pure liquid** has constant molar concentration, so it is **left out** of K: for CaCO₃(s) ⇌ CaO(s) + CO₂(g), **Kp = pCO₂**.",
    },
    {
      term: "Using K",
      text: "**Large K (> 10³):** products predominate. **Small K (< 10-3):** reactants predominate. **10-3 to 10³:** appreciable amounts of both. **Reaction quotient Q** has the same form with any concentrations: **Q < K** forward, **Q > K** reverse, **Q = K** at equilibrium.",
    },
    {
      term: "K and Gibbs energy",
      text: "**ΔG = ΔG° + RT ln Q**; at equilibrium ΔG = 0, so **ΔG° = -RT ln K**. Negative ΔG° gives K > 1 (products favoured); positive ΔG° gives K < 1.",
    },
    {
      term: "Le Chatelier's principle",
      text: "A change in conditions shifts the equilibrium **to counteract the change**. Add a reactant: shifts forward. **Raise pressure:** shifts to **fewer gaseous moles**. **Inert gas at constant volume:** no effect. **Raise temperature:** favours the **endothermic** direction and changes K (NH₃ synthesis is exothermic, so higher T lowers its yield).",
    },
    {
      term: "Catalyst",
      text: "A catalyst opens a **lower energy pathway** and speeds both forward and reverse reactions equally. It **does not affect the equilibrium composition** or K; it only helps reach equilibrium sooner. Haber: iron catalyst, about **500 °C and 200 atm**.",
    },
    {
      term: "Acids and bases",
      text: "**Arrhenius:** acids give H⁺, bases OH⁻ in water (aqueous only). **Brönsted-Lowry:** acid = **proton donor**, base = **proton acceptor**; a **conjugate pair** differs by one proton, and a strong acid has a weak conjugate base. **Lewis:** acid = **electron pair acceptor** (BF₃, H⁺), base = donor (NH₃, OH⁻).",
    },
    {
      term: "Ionic product of water and pH",
      text: "**Kw = [H₃O⁺][OH⁻] = 1 × 10-14 M²** at 298 K. **pH = -log[H⁺]**; pure water pH 7; acidic < 7, basic > 7. **pH + pOH = pKw = 14**. Kw rises with temperature.",
    },
    {
      term: "Weak acids and bases",
      text: "**Ka** and **Kb** measure strength: larger Ka, stronger acid; **pKa = -log Ka**. For a weak acid of concentration c and degree of ionisation α, **Ka = cα²/(1-α)** ≈ cα². For a conjugate pair **Ka × Kb = Kw**. Adding a common ion suppresses ionisation (**common ion effect**).",
    },
    {
      term: "Salt hydrolysis and buffers",
      text: "Salt of weak acid + strong base (CH₃COONa): basic. Strong acid + weak base (NH₄Cl): acidic. Weak acid + weak base: **pH = 7 + ½(pKa - pKb)**. A **buffer** resists change in pH on dilution or on adding a little acid or alkali: acetic acid + sodium acetate (about pH 4.75).",
    },
    {
      term: "Solubility product",
      text: "For a sparingly soluble salt in a saturated solution, **Ksp** = product of ion concentrations, each raised to its coefficient. If **Qsp > Ksp**, precipitation occurs; if Qsp < Ksp, more dissolves. A **common ion** lowers the solubility of the salt.",
    },
  ],
  formulas: [
    { label: "Equilibrium constant", latex: "K_c = \\frac{[C]^c[D]^d}{[A]^a[B]^b}" },
    {
      label: "Kp and Kc",
      latex: "K_p = K_c (RT)^{\\Delta n}",
      symbols: [{ symbol: "Δn", meaning: "moles of gaseous products minus moles of gaseous reactants" }],
    },
    { label: "Gibbs energy and K", latex: "\\Delta G = \\Delta G^\\circ + RT\\ln Q,\\quad \\Delta G^\\circ = -RT\\ln K" },
    { label: "Ionic product of water", latex: "K_w = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = 1.0 \\times 10^{-14}\\ \\text{M}^2" },
    { label: "pH", latex: "\\text{pH} = -\\log[\\text{H}^+],\\quad \\text{pH} + \\text{pOH} = 14" },
    {
      label: "Weak acid",
      latex: "K_a = \\frac{c\\alpha^2}{1-\\alpha} \\approx c\\alpha^2",
      symbols: [
        { symbol: "c", meaning: "initial concentration of the acid" },
        { symbol: "α", meaning: "degree of ionisation" },
      ],
    },
    { label: "Conjugate pair", latex: "K_a \\times K_b = K_w,\\quad \\text{p}K_a + \\text{p}K_b = 14" },
    { label: "Salt of weak acid and weak base", latex: "\\text{pH} = 7 + \\tfrac{1}{2}(\\text{p}K_a - \\text{p}K_b)" },
    {
      label: "Henderson-Hasselbalch (acidic buffer)",
      latex: "\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{A}^-]}{[\\text{HA}]}",
    },
    { label: "Solubility product of MxAy", latex: "K_{sp} = (xS)^x (yS)^y = x^x y^y S^{x+y}" },
  ],
  derivations: [
    {
      title: "Kp = Kc(RT)^Δn",
      steps: [
        "For an ideal gas \\(p = \\frac{n}{V}RT = [\\text{gas}]RT\\).",
        "Substitute \\(p_i = [i]RT\\) for each species in \\(K_p = \\frac{p_C^c\\,p_D^d}{p_A^a\\,p_B^b}\\).",
        "\\(K_p = \\frac{[C]^c[D]^d}{[A]^a[B]^b}(RT)^{(c+d)-(a+b)} = K_c(RT)^{\\Delta n}\\).",
      ],
    },
    {
      title: "Ka × Kb = Kw for a conjugate pair",
      steps: [
        "\\(K_a(\\text{NH}_4^+) = \\frac{[\\text{H}_3\\text{O}^+][\\text{NH}_3]}{[\\text{NH}_4^+]}\\) and \\(K_b(\\text{NH}_3) = \\frac{[\\text{NH}_4^+][\\text{OH}^-]}{[\\text{NH}_3]}\\).",
        "Multiply: \\(K_a \\times K_b = [\\text{H}_3\\text{O}^+][\\text{OH}^-] = K_w\\).",
      ],
    },
    {
      title: "Ksp and solubility of zirconium phosphate",
      steps: [
        "\\(\\text{Zr}_3(\\text{PO}_4)_4(s) \\rightleftharpoons 3\\text{Zr}^{4+} + 4\\text{PO}_4^{3-}\\); with molar solubility \\(S\\), \\([\\text{Zr}^{4+}] = 3S\\), \\([\\text{PO}_4^{3-}] = 4S\\).",
        "\\(K_{sp} = (3S)^3(4S)^4 = 6912\\,S^7\\).",
        "\\(S = \\left(K_{sp}/(3^3 \\times 4^4)\\right)^{1/7}\\).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Attainment of chemical equilibrium",
      labels: ["concentration against time", "reactants fall", "products rise", "both level off at equilibrium"],
    },
    {
      title: "Predicting the direction of the reaction",
      labels: ["Qc < Kc: forward", "Qc = Kc: equilibrium", "Qc > Kc: reverse"],
    },
    {
      title: "Effect of adding H₂ to H₂ + I₂ ⇌ 2HI",
      labels: ["[H₂] jumps up", "[I₂] falls", "[HI] rises", "new equilibrium"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Solids and liquids in K",
      body: "Leave pure solids and pure liquids out of Kc and Kp. Writing [CaCO₃] or [H₂O(l)] into the expression is wrong.",
    },
    {
      title: "Catalyst and K",
      body: "A catalyst never changes K or the equilibrium mixture. Only temperature changes the value of K.",
    },
    {
      title: "Inert gas",
      body: "An inert gas added at constant volume has no effect: partial pressures and molar concentrations do not change. Only a gas that is a reactant or product changes Q.",
    },
    {
      title: "Ksp with coefficients",
      body: "For A₂X₃, [A³⁺] = 2S and [X²⁻] = 3S, so Ksp = (2S)²(3S)³ = 108S⁵. Do not forget the coefficient inside the bracket.",
    },
    {
      title: "pH of very dilute acid",
      body: "For 10-8 M HCl the pH is not 8: add the 10-7 M H⁺ from water. An acid solution can never be basic.",
    },
  ],
};

export default sheet;
