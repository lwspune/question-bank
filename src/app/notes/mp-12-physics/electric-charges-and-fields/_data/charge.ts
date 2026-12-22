import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EF_CHARGE_NOTE: SubtopicNote = {
  subtopicName: "Electric Charge and its Basic Properties",
  title: "Electric Charge, its Basic Properties and Charge Density",
  oneLineDefinition:
    "Every free charge is a whole-number multiple of the fundamental charge e = 1.6 × 10⁻¹⁹ C, so q = ±ne, and the number of electrons in a charge is n = q/e.",
  whyItMatters:
    "4 questions, one from 2023, two from 2025 and one from 2026. MP asked what the fundamental charge is and its value (2023, a written answer), the mathematical form of quantisation of charge (2025, one line), how many electrons make up one coulomb (2025, a fill in the blank) and the definition and SI unit of volume charge density (2026, an OR).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppef-quantum",
      name: "The fundamental charge and quantisation",
      intuition:
        "Charge is carried by particles. The electron and the proton carry the smallest charge found free in nature, and nothing smaller is ever handed over. So a body can only gain or lose whole electrons, and its charge goes up or down in fixed steps of e, like a stack of identical coins.",
      definition:
        "- **Fundamental (elementary) charge e:** the smallest charge that exists freely in nature, the size of the charge on one electron or one proton.\n" +
        "- **Value:** \\(e = 1.6 \\times 10^{-19}\\) C (more exactly \\(1.602 \\times 10^{-19}\\) C). An electron carries \\(-e\\) and a proton \\(+e\\).\n" +
        "- **Quantisation of charge:** the charge on any body is a whole-number multiple of e: \\(q = \\pm ne\\), where n = 0, 1, 2, 3 and so on.\n" +
        "- A charge such as 1.5e or 2.5e is impossible for a free body.\n" +
        "- Everyday charges hold so many e's that the steps are far too small to notice, so a large charge behaves as if it could take any value.",
      formula: {
        label: "Quantisation of charge",
        latex: "q = \\pm ne, \\qquad e = 1.6 \\times 10^{-19}\\ \\text{C}",
        symbols: [
          { symbol: "\\(q\\)", meaning: "charge on the body, in coulomb" },
          { symbol: "\\(n\\)", meaning: "a whole number of electrons gained or lost" },
          { symbol: "\\(e\\)", meaning: "the fundamental charge" },
        ],
      },
      authoredExample: {
        prompt: "A dust particle carries a charge of \\(4.8 \\times 10^{-18}\\) C. Is this charge possible? If so, how many fundamental charges does it hold?",
        steps: [
          "Given: \\(q = 4.8 \\times 10^{-18}\\) C, \\(e = 1.6 \\times 10^{-19}\\) C.",
          "Formula: \\(q = ne\\), so \\(n = \\dfrac{q}{e}\\).",
          "Substitution: \\(n = \\dfrac{4.8 \\times 10^{-18}}{1.6 \\times 10^{-19}} = 30\\).",
          "n is a whole number, so the charge is possible.",
        ],
        answer: "Possible: it is 30e",
      },
      selfCheckExample: {
        prompt: "Which of these charges can a body carry: \\(5.6 \\times 10^{-19}\\) C or \\(6.4 \\times 10^{-19}\\) C?",
        steps: [
          "\\(\\dfrac{5.6 \\times 10^{-19}}{1.6 \\times 10^{-19}} = 3.5\\): not a whole number, so not possible.",
          "\\(\\dfrac{6.4 \\times 10^{-19}}{1.6 \\times 10^{-19}} = 4\\): a whole number, so possible.",
        ],
        answer: "Only 6.4 × 10⁻¹⁹ C (it is 4e)",
      },
      practiceSet: [
        { prompt: "Write the charge on a proton in coulomb.", answer: "+1.6 × 10⁻¹⁹ C" },
        { prompt: "Why do we not notice quantisation in charges of everyday size?", answer: "e is so small that an everyday charge holds a huge number of e's, so the steps are too fine to see" },
        { prompt: "In q = ne, what kind of number must n be?", answer: "A whole number (an integer)" },
      ],
      pyqExampleId: "1ea1bfd3-b288-4ff2-8920-1f35fcaa586b",
      traps: [
        {
          title: "Value written without its unit",
          body: "\"Write its value\" wants \\(1.6 \\times 10^{-19}\\) C, with the C. A bare number loses the mark.",
        },
        {
          title: "A fraction of e",
          body: "n in \\(q = ne\\) is always a whole number. If dividing a charge by e gives 2.5 or 3.5, that charge cannot sit on a free body.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppef-electron-count",
      name: "Counting the electrons in a charge",
      intuition:
        "If every electron carries the same tiny charge, then the number of electrons in a charge is just the charge divided by the charge of one electron, the way the number of coins is the total money divided by the value of one coin.",
      definition:
        "- **Number of electrons:** \\(n = \\dfrac{q}{e}\\).\n" +
        "- A body that **gains** electrons becomes **negative**; one that **loses** electrons becomes **positive**.\n" +
        "- **Charge from a count:** \\(q = ne\\), with a minus sign when the electrons were added.\n" +
        "- Keep the answer in standard form: one digit before the decimal point, then the power of ten.",
      formula: {
        label: "Number of electrons in a charge",
        latex: "n = \\frac{q}{e}",
      },
      authoredExample: {
        prompt: "How many electrons must be removed from a neutral metal sphere to give it a charge of \\(+8\\ \\mu\\)C?",
        steps: [
          "Given: \\(q = 8 \\times 10^{-6}\\) C, \\(e = 1.6 \\times 10^{-19}\\) C.",
          "Formula: \\(n = \\dfrac{q}{e}\\).",
          "Substitution: \\(n = \\dfrac{8 \\times 10^{-6}}{1.6 \\times 10^{-19}} = 5 \\times 10^{13}\\).",
          "The sphere is positive, so these electrons are removed.",
        ],
        answer: "5 × 10¹³ electrons removed",
      },
      selfCheckExample: {
        prompt: "A charge of \\(-0.32\\) C flows into a body. How many extra electrons does the body now hold?",
        steps: ["\\(n = \\dfrac{0.32}{1.6 \\times 10^{-19}} = 2 \\times 10^{18}\\)."],
        answer: "2 × 10¹⁸ electrons",
      },
      practiceSet: [
        { prompt: "A neutral body gains \\(10^{15}\\) electrons. What charge does it carry?", answer: "−1.6 × 10⁻⁴ C" },
        { prompt: "How many electrons make up a charge of \\(-4.8\\) nC?", answer: "3 × 10¹⁰ electrons" },
        { prompt: "A body loses electrons. Is its charge positive or negative?", answer: "Positive" },
      ],
      pyqExampleId: "7ca29d90-0a76-468c-a1ac-80b7bba74115",
      traps: [
        {
          title: "The power of ten after dividing by 1.6",
          body: "Dividing by 1.6 can leave a number below 1, such as \\(0.5 \\times 10^{14}\\). Rewrite it as \\(5 \\times 10^{13}\\): the power of ten drops by one. A hurried answer keeps the higher power and is ten times too big.",
        },
        {
          title: "Sign of the charge",
          body: "Adding electrons gives a negative charge, removing them a positive one. Write the sign with the charge, and say \"gained\" or \"lost\" with the count.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppef-densities",
      name: "Linear, surface and volume charge density",
      intuition:
        "A charged wire, sheet or ball holds far too many charges to count one by one. Instead we say how much charge sits on each metre of the wire, each square metre of the sheet, or each cubic metre of the ball.",
      definition:
        "- **Linear charge density:** \\(\\lambda = \\dfrac{\\Delta Q}{\\Delta l}\\), charge per unit length. Unit C m⁻¹.\n" +
        "- **Surface charge density:** \\(\\sigma = \\dfrac{\\Delta Q}{\\Delta S}\\), charge per unit area. Unit C m⁻².\n" +
        "- **Volume charge density:** \\(\\rho = \\dfrac{\\Delta Q}{\\Delta V}\\), charge per unit volume. Unit C m⁻³.\n" +
        "- The small piece (Δl, ΔS or ΔV) is small to the eye but still holds a very large number of charged particles.\n" +
        "- These densities are what Gauss's law works with for a long wire (λ), a charged sheet (σ) and a charged solid (ρ).",
      table: {
        columns: ["Density", "Formula", "Used for", "SI unit"],
        rows: [
          { cells: ["Linear (λ)", "λ = ΔQ / Δl", "A long wire, a ring", "C m⁻¹"] },
          { cells: ["Surface (σ)", "σ = ΔQ / ΔS", "A plane sheet, a conductor's surface", "C m⁻²"] },
          { cells: ["Volume (ρ)", "ρ = ΔQ / ΔV", "A charged solid sphere", "C m⁻³"], noteAmber: "Board 2026 asked this one: its definition and SI unit.", pyqExampleId: "e6ce45ee-0c99-4efd-a91b-cd251be9ff56" },
        ],
      },
      practiceSet: [
        { prompt: "A plastic ball of volume \\(2 \\times 10^{-3}\\) m³ holds a charge of 6 μC spread evenly through it. Find its volume charge density.", answer: "3 × 10⁻³ C m⁻³" },
        { prompt: "A flat sheet of area 0.25 m² carries 3 μC spread evenly. Find its surface charge density.", answer: "1.2 × 10⁻⁵ C m⁻²" },
        { prompt: "Which charge density has the unit coulomb per metre?", answer: "Linear charge density λ" },
      ],
      pyqExampleId: "e6ce45ee-0c99-4efd-a91b-cd251be9ff56",
      traps: [
        {
          title: "Wrong power of metre in the unit",
          body: "Match the unit to the denominator: per length C m⁻¹, per area C m⁻², per volume C m⁻³. Volume density written as C m⁻² is a common slip.",
        },
        {
          title: "Definition without the unit",
          body: "\"What is volume charge density? Write its unit\" has two parts. Give the definition with \\(\\rho = \\dfrac{\\Delta Q}{\\Delta V}\\) AND end with C m⁻³.",
        },
      ],
    },
  ],
};
