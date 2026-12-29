import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_EQ_CONSTANT_NOTE: SubtopicNote = {
  subtopicName: "Equilibrium Constant",
  title: "Equilibrium Constant",
  oneLineDefinition:
    "Kc from concentrations, Kp from Kc, and the link between K and Gibbs energy.",
  whyItMatters:
    "22 questions: 5 from KEAM Pharmacy and 17 from KEAM Engineering (half of the chapter, 6 of them from 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keceq-kc",
      name: "Kc and equilibrium concentrations",
      intuition:
        "At equilibrium the forward and backward rates are equal, so the ratio of products to reactants stays fixed at a given temperature.",
      definition:
        "- For \\(\\mathrm{aA}+\\mathrm{bB}\\rightleftharpoons \\mathrm{cC}+\\mathrm{dD}\\): \\(K_c=\\dfrac{[C]^c[D]^d}{[A]^a[B]^b}\\).\n" +
        "- Pure solids and liquids are left out.\n" +
        "- Reverse the equation: \\(\\dfrac1K\\). Double it: \\(K^2\\). Halve it: \\(\\sqrt K\\). Add two equations: multiply.\n" +
        "- \\(K>10^3\\): nearly complete. \\(K<10^{-3}\\): hardly any reaction.\n" +
        "- With equal starting amounts \\(a\\) and \\(\\mathrm{X_2}+\\mathrm{Y_2}\\rightleftharpoons \\mathrm{2XY}\\): \\(\\dfrac{2x}{a-x}=\\sqrt{K_c}\\).\n" +
        "- The unit of \\(K_c\\) is \\((\\text{mol/L})^{\\Delta n}\\).",
      formula: {
        label: "Law of equilibrium",
        latex: "K_c=\\dfrac{[C]^c[D]^d}{[A]^a[B]^b}",
      },
      authoredExample: {
        prompt: "\\(\\mathrm{A}+\\mathrm{B}\\rightleftharpoons \\mathrm{2C}\\) has \\(K_c=4\\). It starts with 0.6 M of A and 0.6 M of B. Find [C] at equilibrium.",
        steps: [
          "\\(\\dfrac{2x}{0.6-x}=2\\).",
          "\\(2x=1.2-2x\\), so \\(x=0.3\\).",
        ],
        answer: "0.6 M",
      },
      selfCheckExample: {
        prompt: "\\(\\mathrm{2A}\\rightleftharpoons \\mathrm{B}\\) has \\(K_c=50\\) and \\([A]=0.1\\) M at equilibrium. Find \\([B]\\).",
        steps: [
          "\\([B]=50\\times(0.1)^2\\).",
        ],
        answer: "0.5 M",
      },
      practiceSet: [
        { prompt: "\\(\\mathrm{A}\\rightleftharpoons \\mathrm{B}\\) has \\(K=5\\). \\(K\\) for \\(\\mathrm{B}\\rightleftharpoons \\mathrm{A}\\)?", answer: "0.2" },
        { prompt: "\\(K=9\\): for half of the equation?", answer: "3" },
        { prompt: "\\(K=10^{20}\\): which side is favoured?", answer: "products" },
        { prompt: "[A] = 2, [B] = 6 for \\(\\mathrm{A}\\rightleftharpoons \\mathrm{B}\\): \\(K_c\\)?", answer: "3" },
      ],
      pyqExampleId: "7b8a148d-e637-40e0-a7a8-ad68bb776743",
      traps: [
        {
          title: "Power left out",
          body: "In the formation of ammonia the concentration of hydrogen is cubed. Without the cube the answer is wrong but looks simple.",
        },
        {
          title: "\\(2x\\) and \\(x\\)",
          body: "If \\(x\\) of each reactant is used, \\(2x\\) of product forms. Read whether the product or the amount used is asked.",
        },
        {
          title: "Square root forgotten",
          body: "From \\(K_c\\) you get \\([XY]^2\\) first. The value before the root is a different power of ten.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keceq-kp",
      name: "Kp and its relation to Kc",
      intuition:
        "For gases it is easier to measure pressure than concentration. The gas law changes one constant into the other.",
      definition:
        "- \\(K_p=K_c(RT)^{\\Delta n_g}\\), with \\(\\Delta n_g\\) = gaseous products \\(-\\) gaseous reactants.\n" +
        "- \\(\\Delta n_g=0\\): \\(K_p=K_c\\). Examples: \\(\\mathrm{H_2}+\\mathrm{I_2}\\rightleftharpoons \\mathrm{2HI}\\) and \\(\\mathrm{N_2}+\\mathrm{O_2}\\rightleftharpoons \\mathrm{2NO}\\).\n" +
        "- \\(\\Delta n_g=+1\\): \\(\\mathrm{PCl_5}\\rightleftharpoons \\mathrm{PCl_3}+\\mathrm{Cl_2}\\). \\(\\Delta n_g=-2\\): \\(\\mathrm{N_2}+\\mathrm{3H_2}\\rightleftharpoons \\mathrm{2NH_3}\\).\n" +
        "- Solids do not count, so for \\(\\mathrm{CaCO_3}\\rightleftharpoons \\mathrm{CaO}+\\mathrm{CO_2}\\), \\(K_p=p_{CO_2}\\).",
      formula: {
        label: "The two constants",
        latex: "K_p=K_c(RT)^{\\Delta n_g}",
      },
      authoredExample: {
        prompt: "\\(\\mathrm{N_2O_4}\\rightleftharpoons \\mathrm{2NO_2}\\) has \\(K_c=0.02\\) mol/L at 400 K. Find \\(K_p\\) with \\(R=0.083\\) L bar/(K mol).",
        steps: [
          "\\(\\Delta n_g=1\\).",
          "\\(0.02\\times0.083\\times400\\).",
        ],
        answer: "0.664 bar",
      },
      selfCheckExample: {
        prompt: "\\(\\mathrm{A(g)}\\rightleftharpoons \\mathrm{2B(g)}\\) has \\(p_A=0.5\\) bar and \\(p_B=2\\) bar at equilibrium. Find \\(K_p\\).",
        steps: [
          "\\(\\dfrac{2^2}{0.5}\\).",
        ],
        answer: "8 bar",
      },
      practiceSet: [
        { prompt: "\\(\\Delta n_g\\) for \\(\\mathrm{2SO_2}+\\mathrm{O_2}\\rightleftharpoons \\mathrm{2SO_3}\\)?", answer: "−1" },
        { prompt: "\\(\\Delta n_g\\) for \\(\\mathrm{C(s)}+\\mathrm{CO_2}\\rightleftharpoons \\mathrm{2CO}\\)?", answer: "1" },
        { prompt: "\\(\\Delta n_g=0\\): relation?", answer: "\\(K_p=K_c\\)" },
        { prompt: "\\(K_p\\) for \\(\\mathrm{NH_4HS(s)}\\rightleftharpoons \\mathrm{NH_3}+\\mathrm{H_2S}\\) with each gas at 2 bar?", answer: "4 \\(\\text{bar}^2\\)" },
      ],
      pyqExampleId: "849559df-5c86-4464-bf08-cca0aff40683",
      traps: [
        {
          title: "Counting the solid",
          body: "\\(\\mathrm{CaCO_3}\\) decomposes to one gas, so \\(\\Delta n_g=1\\). Solids look like equal numbers on both sides and tempt you to say zero.",
        },
        {
          title: "Dividing or multiplying",
          body: "For \\(\\Delta n_g=1\\), \\(K_c=\\dfrac{K_p}{RT}\\), which is the smaller number at high temperature.",
        },
        {
          title: "Factor 2 in pressure",
          body: "In \\(\\mathrm{CO_2}+\\mathrm{C}\\rightleftharpoons \\mathrm{2CO}\\), using up \\(x\\) of \\(\\mathrm{CO_2}\\) makes \\(2x\\) of \\(\\mathrm{CO}\\). One KEAM answer fits only if this 2 is dropped; the right value there is 1.2 bar.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keceq-gibbs",
      name: "Equilibrium constant and Gibbs energy",
      intuition:
        "A large fall in Gibbs energy means that the reaction goes far before it stops.",
      definition:
        "- \\(\\Delta G^\\circ=-2.303RT\\log K\\).\n" +
        "- At 298 K, \\(2.303RT=5.7\\) kJ/mol.\n" +
        "- \\(\\Delta G^\\circ<0\\): \\(K>1\\). \\(\\Delta G^\\circ>0\\): \\(K<1\\). \\(\\Delta G^\\circ=0\\): \\(K=1\\).\n" +
        "- At equilibrium \\(\\Delta G=0\\), not \\(\\Delta G^\\circ\\).",
      formula: {
        label: "From K",
        latex: "\\Delta G^\\circ=-2.303RT\\log K",
      },
      authoredExample: {
        prompt: "Find \\(\\Delta G^\\circ\\) at 298 K for \\(K=10^4\\). Take \\(2.303RT=5.7\\) kJ/mol.",
        steps: [
          "\\(-5.7\\times4\\).",
        ],
        answer: "−22.8 kJ/mol",
      },
      selfCheckExample: {
        prompt: "\\(\\Delta G^\\circ=+17.1\\) kJ/mol at 298 K. Find \\(K\\).",
        steps: [
          "\\(\\log K=-\\dfrac{17.1}{5.7}=-3\\).",
        ],
        answer: "\\(10^{-3}\\)",
      },
      practiceSet: [
        { prompt: "\\(K=100\\): \\(\\log K\\)?", answer: "2" },
        { prompt: "\\(K<1\\): sign of \\(\\Delta G^\\circ\\)?", answer: "positive" },
        { prompt: "\\(\\Delta G^\\circ=0\\): \\(K\\)?", answer: "1" },
        { prompt: "\\(\\Delta G\\) at equilibrium?", answer: "0" },
      ],
      pyqExampleId: "f166226d-033f-4851-b0a0-97359aa694ba",
      traps: [
        {
          title: "Minus twice",
          body: "For a very small \\(K\\) the log is negative, and the minus sign in the formula makes the answer positive.",
        },
        {
          title: "\\(K\\) or \\(\\log K\\)",
          body: "The question may ask for \\(\\log K\\). Then stop there and do not take the antilog.",
        },
      ],
    },
  ],
};
