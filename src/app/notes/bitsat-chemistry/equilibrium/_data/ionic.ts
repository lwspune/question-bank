import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_EQ_IONIC_NOTE: SubtopicNote = {
  subtopicName: "Ions in Water and the Equilibrium Constant",
  title: "Ions in Water and the Equilibrium Constant",
  oneLineDefinition:
    "Work out pH, buffer, solubility and gas equilibrium constants.",
  whyItMatters:
    "11 questions, 6 of them EASY. Nearly all are short calculations.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitceq-kpkc",
      name: "Relation between Kp and Kc",
      intuition:
        "Pressure of a gas is its concentration times \\(RT\\). So the two constants differ by a power of \\(RT\\).",
      definition:
        "- \\(\\Delta n_g\\) = moles of **gaseous** products minus moles of gaseous reactants.\n" +
        "- Solids and pure liquids are left out.\n" +
        "- \\(\\Delta n_g=0\\) gives \\(K_p=K_c\\).\n" +
        "- \\(\\Delta n_g>0\\): multiply \\(K_c\\) by a positive power of \\(RT\\). \\(\\Delta n_g<0\\): by a negative power.",
      formula: {
        label: "Gas reaction constants",
        latex: "K_p=K_c(RT)^{\\Delta n_g}",
      },
      authoredExample: {
        prompt: "Write \\(K_p\\) in terms of \\(K_c\\) for \\(\\mathrm{2SO_2(g)}+\\mathrm{O_2(g)}\\rightleftharpoons \\mathrm{2SO_3(g)}\\).",
        steps: [
          "\\(\\Delta n_g=2-3=-1\\).",
        ],
        answer: "\\(K_p=K_c(RT)^{-1}\\)",
      },
      selfCheckExample: {
        prompt: "For \\(\\mathrm{CaCO_3(s)}\\rightleftharpoons \\mathrm{CaO(s)}+\\mathrm{CO_2(g)}\\), what is \\(\\Delta n_g\\)?",
        steps: [
          "Only the gas is counted.",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "\\(\\Delta n_g\\) for \\(\\mathrm{H_2}+\\mathrm{I_2}\\rightleftharpoons \\mathrm{2HI}\\)?", answer: "0" },
        { prompt: "\\(\\Delta n_g\\) for \\(\\mathrm{PCl_5}\\rightleftharpoons \\mathrm{PCl_3}+\\mathrm{Cl_2}\\)?", answer: "1" },
        { prompt: "\\(K_p\\) for \\(\\Delta n_g=2\\)?", answer: "\\(K_c(RT)^2\\)" },
        { prompt: "Units of \\(R\\) with pressure in bar?", answer: "L bar per K per mol" },
      ],
      pyqExampleId: "e7697bb2-6be3-4d46-adfb-2e459887256d",
      traps: [
        {
          title: "Reactants minus products",
          body: "Subtracting in the wrong order flips the sign of the power. It is always products minus reactants.",
        },
        {
          title: "Counting solids",
          body: "Only gases enter \\(\\Delta n_g\\). A solid on either side does not change the power.",
        },
        {
          title: "Power forgotten",
          body: "\\(K_p\\) equals \\(K_c\\) only when the gas moles are the same on both sides. Check this before choosing that option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitceq-ph",
      name: "pH and acid strength",
      intuition:
        "A stronger acid releases more hydrogen ions, so its pH is lower.",
      definition:
        "- \\(pH=-\\log[H^+]\\), and \\(pH+pOH=14\\) at \\(25^\\circ\\)C.\n" +
        "- Strong acid: fully ionised, \\([H^+]\\) equals its concentration.\n" +
        "- Weak acid: \\([H^+]=\\sqrt{K_a c}\\), so larger \\(K_a\\) means lower pH.\n" +
        "- Strength order to know: \\(\\mathrm{HCl}\\) > \\(\\mathrm{HNO_2}\\) and \\(\\mathrm{HCOOH}\\) > \\(\\mathrm{CH_3COOH}\\).\n" +
        "- An alkyl group pushes electrons and weakens an acid.\n" +
        "- Useful logs: \\(\\log 2=0.30\\), \\(\\log 3=0.48\\), \\(\\log 5=0.70\\).",
      visualizationSlug: "acid-ph-scale-strip",
      formula: {
        label: "pH of a number in standard form",
        latex: "pH=b-\\log a\\quad([H^+]=a\\times10^{-b})",
      },
      authoredExample: {
        prompt: "Find the pH when \\([H^+]=2.5\\times10^{-4}\\) M.",
        steps: [
          "\\(\\log 2.5=\\log 10-2\\log 2=0.40\\).",
          "\\(pH=4-0.40\\).",
        ],
        answer: "3.60",
      },
      selfCheckExample: {
        prompt: "Find the pH of 0.001 M \\(\\mathrm{NaOH}\\).",
        steps: [
          "\\(pOH=3\\).",
          "\\(pH=14-3\\).",
        ],
        answer: "11",
      },
      practiceSet: [
        { prompt: "pH of 0.01 M \\(\\mathrm{HCl}\\)?", answer: "2" },
        { prompt: "Which has lower pH at equal concentration, \\(\\mathrm{HF}\\) or \\(\\mathrm{HCl}\\)?", answer: "\\(\\mathrm{HCl}\\)" },
        { prompt: "\\([H^+]\\) when pH is 5?", answer: "\\(10^{-5}\\) M" },
        { prompt: "pH of \\([H^+]=2\\times10^{-3}\\) M?", answer: "2.70" },
      ],
      pyqExampleId: "e20dbdf9-d652-43ac-a66c-3f72b225d6ad",
      traps: [
        {
          title: "Strength and pH go opposite ways",
          body: "The strongest acid has the smallest pH. Read whether the question asks for the order of strength or of pH.",
        },
        {
          title: "Sign of the mantissa",
          body: "In \\(a\\times10^{-b}\\), subtract \\(\\log a\\) from \\(b\\). Adding it gives a wrong option that looks right.",
        },
        {
          title: "Weak acid as strong",
          body: "For a weak acid \\([H^+]\\) is far below its concentration. Do not take \\(-\\log c\\) as its pH.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitceq-buffer",
      name: "Buffers and salt solutions",
      intuition:
        "A weak acid with its salt holds the pH near \\(pK_a\\). At the equivalence point only the salt is left, and its anion makes the water basic.",
      definition:
        "- Buffer: \\(pH=pK_a+\\log\\dfrac{[salt]}{[acid]}\\). Moles may replace concentrations.\n" +
        "- At **half neutralisation** salt equals acid, so \\(pH=pK_a\\).\n" +
        "- Salt of weak acid and strong base: \\(pH=7+\\tfrac12(pK_a+\\log c)\\).\n" +
        "- Salt of weak base and strong acid: \\(pH=7-\\tfrac12(pK_b+\\log c)\\).\n" +
        "- At equivalence, use the **diluted** salt concentration \\(c\\).",
      visualizationSlug: "imat-titration-curve",
      formula: {
        label: "Henderson equation",
        latex: "pH=pK_a+\\log\\dfrac{n_{salt}}{n_{acid}}",
      },
      authoredExample: {
        prompt: "50 mL of 0.2 M propanoic acid (\\(pK_a=4.87\\)) is mixed with 25 mL of 0.1 M sodium propanoate. Find the pH.",
        steps: [
          "Acid is 10 mmol and salt is 2.5 mmol.",
          "\\(pH=4.87+\\log 0.25=4.87-0.60\\).",
        ],
        answer: "4.27",
      },
      selfCheckExample: {
        prompt: "At the equivalence point the salt of an acid with \\(pK_a=4.86\\) is 0.02 M. Find the pH.",
        steps: [
          "\\(\\log 0.02=-1.70\\).",
          "\\(pH=7+\\dfrac12(4.86-1.70)\\).",
        ],
        answer: "8.58",
      },
      practiceSet: [
        { prompt: "pH when salt and acid are equal and \\(pK_a=3.9\\)?", answer: "3.9" },
        { prompt: "pH when salt is 10 times the acid and \\(pK_a=4\\)?", answer: "5" },
        { prompt: "Nature of \\(\\mathrm{NH_4Cl}\\) solution?", answer: "acidic" },
        { prompt: "Nature of \\(\\mathrm{NaCN}\\) solution?", answer: "basic" },
      ],
      pyqExampleId: "d9d25b79-475a-470c-9477-fe87895dd931",
      traps: [
        {
          title: "Volumes matter",
          body: "Equal molarity does not mean equal moles. Multiply each molarity by its own volume first.",
        },
        {
          title: "Equivalence is not pH 7",
          body: "A weak acid with a strong base ends above 7. Only a strong acid with a strong base ends at 7.",
        },
        {
          title: "Half equivalence",
          body: "At the half point the ratio is one and no concentration is needed. Do not bring in the total molarity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitceq-ksp",
      name: "Solubility product and common ion",
      intuition:
        "An ion already in the water pushes a dissolving or ionising equilibrium back. A complexing agent does the opposite and pulls an ion out.",
      definition:
        "- For \\(AB_2\\): \\(K_{sp}=[A^{2+}][B^-]^2\\).\n" +
        "- With a **common ion**, take its concentration from the strong electrolyte and ignore the tiny part from the sparingly soluble one.\n" +
        "- A **strong base** also holds back a weak base: \\([OH^-]\\) comes almost wholly from the strong one.\n" +
        "- Complex formation: overall \\(K=K_{sp}\\times K_f\\), and solubility rises.",
      visualizationSlug: "cet-common-ion-solubility",
      formula: {
        label: "Dissolving through a complex",
        latex: "\\dfrac{s}{C-2s}=\\sqrt{K_{sp}K_f}",
      },
      authoredExample: {
        prompt: "Find the solubility of \\(\\mathrm{CaF_2}\\) (\\(K_{sp}=3.2\\times10^{-11}\\)) in 0.1 M \\(\\mathrm{NaF}\\).",
        steps: [
          "\\([F^-]=0.1\\) M.",
          "\\(s=\\dfrac{3.2\\times10^{-11}}{(0.1)^2}\\).",
        ],
        answer: "\\(3.2\\times10^{-9}\\) M",
      },
      selfCheckExample: {
        prompt: "\\(\\mathrm{AgBr}\\) has \\(K_{sp}=5\\times10^{-13}\\). With \\(K_f=1.6\\times10^7\\) for \\(\\mathrm{[Ag(NH_3)_2]^+}\\), find its solubility in 1 M \\(\\mathrm{NH_3}\\).",
        steps: [
          "\\(K=8\\times10^{-6}\\), so \\(\\sqrt K=2.8\\times10^{-3}\\).",
          "\\(s\\approx 2.8\\times10^{-3}(1-2s)\\).",
        ],
        answer: "About \\(2.8\\times10^{-3}\\) M",
      },
      practiceSet: [
        { prompt: "Solubility of \\(\\mathrm{AgCl}\\) in 0.1 M \\(\\mathrm{NaCl}\\) if \\(K_{sp}=10^{-10}\\)?", answer: "\\(10^{-9}\\) M" },
        { prompt: "\\([OH^-]\\) in 0.05 M \\(\\mathrm{KOH}\\) plus a weak base?", answer: "about 0.05 M" },
        { prompt: "Does adding \\(\\mathrm{Na_2SO_4}\\) raise or lower the solubility of \\(\\mathrm{BaSO_4}\\)?", answer: "lowers it" },
        { prompt: "\\(K_{sp}\\) of a 1:1 salt with solubility \\(10^{-4}\\) M?", answer: "\\(10^{-8}\\)" },
      ],
      pyqExampleId: "28afe14f-4d4e-48af-8a27-fe8610baaa10",
      traps: [
        {
          title: "Square the common ion",
          body: "The power in \\(K_{sp}\\) still applies to the common ion. Put its whole concentration in the bracket.",
        },
        {
          title: "Doubling the common ion",
          body: "The factor 2 comes from the salt that dissolves, not from the added strong electrolyte.",
        },
        {
          title: "Ligand used up",
          body: "Two ligand molecules go into each complex ion, so the free ligand is \\(C-2s\\).",
        },
      ],
    },
  ],
};
