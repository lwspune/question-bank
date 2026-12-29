import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_EQ_CONSTANT_NOTE: SubtopicNote = {
  subtopicName: "Equilibrium Constant",
  title: "Equilibrium Constant",
  oneLineDefinition:
    "Kc from amounts, amounts from Kc, and the change to Kp.",
  whyItMatters:
    "3 questions, all of them MODERATE.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcceq-kc",
      name: "Finding Kc and equilibrium amounts",
      intuition:
        "When a reaction stops changing, the ratio of products to reactants has reached a fixed value. You can use it both ways.",
      definition:
        "- Make three rows: start, change, equilibrium. The change follows the coefficients.\n" +
        "- \\(K_c=\\dfrac{[C]^c[D]^d}{[A]^a[B]^b}\\) for \\(\\mathrm{aA}+\\mathrm{bB}\\rightleftharpoons \\mathrm{cC}+\\mathrm{dD}\\).\n" +
        "- If \\(\\Delta n=0\\), the volume cancels, so you may use moles.\n" +
        "- \\(Q<K\\): goes forward. \\(Q>K\\): goes back.\n" +
        "- If both sides are perfect squares, take the square root of \\(K\\) first.",
      formula: {
        label: "Reaction quotient test",
        latex: "Q<K\\Rightarrow\\text{forward},\\qquad Q>K\\Rightarrow\\text{backward}",
      },
      authoredExample: {
        prompt: "\\(\\mathrm{A}+\\mathrm{B}\\rightleftharpoons \\mathrm{C}+\\mathrm{D}\\) has \\(K=9\\). It starts with 1 mol each of A and B only, in 1 L. Find [C].",
        steps: [
          "\\(\\dfrac{x^2}{(1-x)^2}=9\\), so \\(\\dfrac x{1-x}=3\\).",
          "\\(x=3-3x\\).",
        ],
        answer: "0.75 M",
      },
      selfCheckExample: {
        prompt: "2 mol of \\(\\mathrm{AB_2}\\) is heated in 1 L: \\(\\mathrm{2AB_2}\\rightleftharpoons \\mathrm{2AB}+\\mathrm{B_2}\\). At equilibrium 1 mol of it has broken up. Find \\(K_c\\).",
        steps: [
          "\\([AB_2]=1\\), \\([AB]=1\\), \\([B_2]=0.5\\).",
          "\\(\\dfrac{1^2\\times0.5}{1^2}\\).",
        ],
        answer: "0.5 mol/L",
      },
      practiceSet: [
        { prompt: "\\(K\\) for the reverse if \\(K=100\\)?", answer: "0.01" },
        { prompt: "\\(Q=5\\), \\(K=2\\): direction?", answer: "backward" },
        { prompt: "\\(K\\) when the equation is doubled, first \\(K=3\\)?", answer: "9" },
        { prompt: "Unit of \\(K_c\\) when \\(\\Delta n=0\\)?", answer: "none" },
      ],
      pyqExampleId: "1513b41a-3e7c-4347-8915-7b728b9dfaa4",
      traps: [
        {
          title: "x is not the answer",
          body: "\\(x=0.818\\) was an option. Product D started at 1 M, so the answer is \\(1+x=1.818\\) M.",
        },
        {
          title: "Half dissociated, half formed",
          body: "From 2 molecules of HI you get one \\(\\mathrm{H_2}\\) and one \\(\\mathrm{I_2}\\). So 0.5 mol of HI gives 0.25 mol of each, not 0.5.",
        },
        {
          title: "Square root of 100",
          body: "\\(\\dfrac{1+x}{1-x}=10\\), not 100. Forgetting the root gives an \\(x\\) too close to 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcceq-kp",
      name: "Changing Kc to Kp",
      intuition:
        "Pressure of a gas and its concentration are tied by \\(p=CRT\\). Each mole of gas brings one factor of \\(RT\\).",
      definition:
        "- \\(K_p=K_c(RT)^{\\Delta n_g}\\), so \\(K_c=\\dfrac{K_p}{(RT)^{\\Delta n_g}}\\).\n" +
        "- \\(\\Delta n_g\\) = gas moles on the right \\(-\\) gas moles on the left.\n" +
        "- Pressure in atm: \\(R=0.082\\). Pressure in bar: \\(R=0.083\\). \\(T\\) is always in kelvin.\n" +
        "- \\(\\mathrm{N_2}+\\mathrm{3H_2}\\rightleftharpoons \\mathrm{2NH_3}\\): \\(\\Delta n_g=-2\\), so \\(K_c>K_p\\).",
      formula: {
        label: "Relation",
        latex: "K_p=K_c(RT)^{\\Delta n_g}",
      },
      authoredExample: {
        prompt: "\\(\\mathrm{2SO_2}+\\mathrm{O_2}\\rightleftharpoons \\mathrm{2SO_3}\\) has \\(K_p=0.5\\) atm⁻¹ at 1000 K. Find \\(K_c\\).",
        steps: [
          "\\(\\Delta n_g=-1\\).",
          "\\(K_c=0.5\\times(0.082\\times1000)\\).",
        ],
        answer: "41 L/mol",
      },
      selfCheckExample: {
        prompt: "\\(\\mathrm{PCl_5}\\rightleftharpoons \\mathrm{PCl_3}+\\mathrm{Cl_2}\\) has \\(K_c=0.04\\) mol/L at 500 K. Find \\(K_p\\) in atm.",
        steps: [
          "\\(\\Delta n_g=1\\).",
          "\\(0.04\\times0.082\\times500\\).",
        ],
        answer: "1.64 atm",
      },
      practiceSet: [
        { prompt: "\\(\\Delta n_g\\) for \\(\\mathrm{2NO_2}\\rightleftharpoons \\mathrm{N_2O_4}\\)?", answer: "−1" },
        { prompt: "500 °C in kelvin?", answer: "773 K" },
        { prompt: "\\(K_p=K_c\\) when?", answer: "\\(\\Delta n_g=0\\)" },
        { prompt: "R for pressure in atm and volume in L?", answer: "0.082" },
      ],
      pyqExampleId: "45156735-df7f-4c85-ad03-1be6ed42bb4d",
      traps: [
        {
          title: "Celsius left in",
          body: "One option has 500 in place of 773. Temperature inside \\(RT\\) is in kelvin.",
        },
        {
          title: "R in joules",
          body: "8.314 J/(K mol) does not fit atm and litres. Match \\(R\\) to the unit of pressure.",
        },
        {
          title: "Sign of the power",
          body: "Two options differ only in the powers \\(2\\) and \\(-2\\). \\(\\Delta n_g=2-4=-2\\), and it stays in the bottom as \\((RT)^{-2}\\).",
        },
      ],
    },
  ],
};
