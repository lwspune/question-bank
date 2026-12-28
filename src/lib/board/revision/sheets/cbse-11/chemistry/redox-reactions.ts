import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Chemistry, Ch. 7 Redox Reactions. Checked against the NCERT
 * text (the book's own wording, trimmed). Class 11 has no board papers, so no
 * most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Chemistry",
  subjectRoute: "chemistry",
  chapterName: "Redox Reactions",
  chapterSlug: "redox-reactions",
  source: "NCERT Chemistry Part II (CBSE Class 11), Chapter 7",
  keyPoints: [
    {
      term: "Classical idea",
      text: "**Oxidation:** addition of oxygen or an electronegative element, or removal of hydrogen or an electropositive element. **Reduction:** the reverse. Oxidation and reduction always occur **together** (redox).",
    },
    {
      term: "Electron transfer",
      text: "A redox reaction splits into two **half reactions**: the one that **loses electrons is oxidation**, the one that **gains electrons is reduction**. In 2Na + Cl₂ → 2NaCl, sodium is oxidised and acts as the **reducing agent**; chlorine accepts electrons and is the **oxidising agent**.",
    },
    {
      term: "Competitive electron transfer",
      text: "Zinc in Cu²⁺ solution: zinc dissolves and copper deposits, because Zn gives up electrons more readily. Copper in Ag⁺ solution deposits silver. Ranking metals this way gives the **activity (electrochemical) series**.",
    },
    {
      term: "Oxidation number rules",
      text: "Free element: **0**. Monatomic ion: its charge. **Alkali metals +1**, **alkaline earth +2**. **Fluorine always -1**. **Oxygen -2**, except peroxides (-1), superoxides (-½), OF₂ (+2) and O₂F₂ (+1). **Hydrogen +1**, but -1 in metal hydrides (NaH). Sum is **zero** in a compound and **equals the charge** in an ion.",
    },
    {
      term: "Redox by oxidation number",
      text: "**Oxidation** = increase in oxidation number; **reduction** = decrease. The **oxidant** is the species whose oxidation number falls; the **reductant** the one whose oxidation number rises. **Stock notation** writes the number in Roman numerals: FeO is iron(II) oxide, Fe₂O₃ iron(III) oxide.",
    },
    {
      term: "Fractional oxidation numbers",
      text: "When two or more atoms of one element are present (Na₂S₂O₃, Fe₃O₄, C₃O₂), the number found is the **average** over all those atoms, so it can be a fraction even though each atom has a whole-number state.",
    },
    {
      term: "Combination and decomposition",
      text: "**Combination** A + B → C is redox if A or B (or both) is an element. **Decomposition** gives two or more components, at least one an element. **Not every decomposition is redox**: CaCO₃ → CaO + CO₂ has no change in oxidation number.",
    },
    {
      term: "Displacement",
      text: "X + YZ → XZ + Y. **Metal displacement:** a more reactive metal displaces a less reactive one (Zn displaces Cu). **Non-metal displacement:** alkali metals and Ca, Sr, Ba displace H₂ from cold water; Zn displaces H₂ from acids. Halogens: oxidising power falls from **F₂ to I₂**, so F₂ displaces Cl⁻, Br⁻ and I⁻.",
    },
    {
      term: "Disproportionation",
      text: "An element in one oxidation state is **simultaneously oxidised and reduced**; it must be able to exist in **at least three oxidation states**. Examples: 2H₂O₂ → 2H₂O + O₂; P₄, S₈ and Cl₂ in alkali. **Fluorine does not disproportionate** (it has no positive state), and **ClO₄⁻ cannot** (Cl already at its highest state, +7).",
    },
    {
      term: "Oxidation number method",
      text: "Write the skeleton equation; assign oxidation numbers; **equalise the total increase and decrease** by coefficients; balance charge with **H⁺** (acidic) or **OH⁻** (basic); balance H with **H₂O**; check atoms and charges.",
    },
    {
      term: "Half reaction method",
      text: "Split into oxidation and reduction halves. Balance atoms other than O and H, then **O with H₂O** and **H with H⁺** (in basic medium add OH⁻ to both sides to remove H⁺). **Add electrons** to balance charge, multiply to equalise electrons, add and cancel.",
    },
    {
      term: "Redox titrations",
      text: "**MnO₄⁻ is a self indicator**: the first lasting pink tinge marks the end point. **Cr₂O₇²⁻** is not, so **diphenylamine** is used (intense blue). **Iodometry:** Cu²⁺ frees I₂ from I⁻, which is titrated with thiosulphate using **starch** (blue disappears at the end point).",
    },
    {
      term: "Daniell cell",
      text: "Zn in ZnSO₄ and Cu in CuSO₄, joined by a wire and a **salt bridge** (KCl or NH₄NO₃ in agar). Zn is oxidised at the **anode**; electrons flow through the wire to the **cathode**, reducing Cu²⁺. Current flows opposite to electron flow. A **redox couple** is written oxidised/reduced: Zn²⁺/Zn, Cu²⁺/Cu.",
    },
    {
      term: "Standard electrode potential",
      text: "Measured with unit concentrations, gases at 1 atm and 298 K; the **standard hydrogen electrode is 0.00 V** by convention. A **negative E°** means the couple is a **stronger reducing agent** than H⁺/H₂; a positive E° means a weaker reducing agent (stronger oxidising agent).",
    },
  ],
  formulas: [
    {
      label: "Oxidation number in a neutral compound",
      latex: "\\sum (\\text{oxidation numbers}) = 0",
    },
    {
      label: "Oxidation number in an ion",
      latex: "\\sum (\\text{oxidation numbers}) = \\text{charge on the ion}",
    },
    {
      label: "Dichromate reduction half (acidic)",
      latex: "\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\rightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}",
    },
    {
      label: "Iodometry",
      latex: "\\text{I}_2 + 2\\text{S}_2\\text{O}_3^{2-} \\rightarrow 2\\text{I}^- + \\text{S}_4\\text{O}_6^{2-}",
    },
  ],
  derivations: [
    {
      title: "Balance Fe²⁺ + Cr₂O₇²⁻ in acid (half reaction method)",
      steps: [
        "Oxidation half: \\(\\text{Fe}^{2+} \\rightarrow \\text{Fe}^{3+} + e^-\\).",
        "Reduction half: \\(\\text{Cr}_2\\text{O}_7^{2-} \\rightarrow 2\\text{Cr}^{3+}\\); add \\(7\\text{H}_2\\text{O}\\) for O and \\(14\\text{H}^+\\) for H.",
        "Balance charge: \\(\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\rightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}\\).",
        "Multiply the oxidation half by 6 and add: \\(6\\text{Fe}^{2+} + \\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ \\rightarrow 6\\text{Fe}^{3+} + 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}\\).",
      ],
    },
    {
      title: "Balance MnO₄⁻ + Br⁻ in base (oxidation number method)",
      steps: [
        "Skeleton: \\(\\text{MnO}_4^- + \\text{Br}^- \\rightarrow \\text{MnO}_2 + \\text{BrO}_3^-\\); Mn +7 to +4 (fall 3), Br -1 to +5 (rise 6).",
        "Equalise: \\(2\\text{MnO}_4^- + \\text{Br}^- \\rightarrow 2\\text{MnO}_2 + \\text{BrO}_3^-\\).",
        "Basic medium: add \\(2\\text{OH}^-\\) on the right to balance charge, then \\(\\text{H}_2\\text{O}\\) on the left.",
        "\\(2\\text{MnO}_4^- + \\text{Br}^- + \\text{H}_2\\text{O} \\rightarrow 2\\text{MnO}_2 + \\text{BrO}_3^- + 2\\text{OH}^-\\).",
      ],
    },
    {
      title: "Which chlorine oxoanion cannot disproportionate",
      steps: [
        "Chlorine in ClO⁻, ClO₂⁻, ClO₃⁻, ClO₄⁻ is +1, +3, +5, +7.",
        "In ClO₄⁻ chlorine is at its highest state, +7, so it can only be reduced, not oxidised.",
        "So ClO₄⁻ does not disproportionate; the other three do (for example \\(3\\text{ClO}^- \\rightarrow 2\\text{Cl}^- + \\text{ClO}_3^-\\)).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Zinc in copper nitrate solution",
      labels: ["zinc rod", "Cu²⁺ solution loses blue colour", "copper deposits on zinc"],
    },
    {
      title: "Daniell cell",
      labels: ["Zn anode in ZnSO₄", "Cu cathode in CuSO₄", "salt bridge", "electron flow in wire", "ammeter"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Oxidising agent is reduced",
      body: "The oxidising agent gains electrons and is itself reduced; the reducing agent is oxidised. Do not name the agent after what happens to it.",
    },
    {
      title: "Oxygen is not always -2",
      body: "Peroxides (H₂O₂, Na₂O₂) -1, superoxides (KO₂) -½, OF₂ +2, O₂F₂ +1.",
    },
    {
      title: "Hydrogen in hydrides",
      body: "With a metal (NaH, CaH₂) hydrogen is -1, not +1.",
    },
    {
      title: "Average oxidation number",
      body: "Fe₃O₄ gives +8/3: it is an average of Fe(II) and Fe(III), not a real state of one atom.",
    },
    {
      title: "Every decomposition is not redox",
      body: "Check oxidation numbers. CaCO₃ → CaO + CO₂ has no change, so it is not a redox reaction.",
    },
  ],
};

export default sheet;
