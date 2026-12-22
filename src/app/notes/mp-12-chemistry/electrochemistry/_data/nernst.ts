import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_EC_NERNST_NOTE: SubtopicNote = {
  subtopicName: "Nernst Equation",
  title: "Nernst Equation: Potential at Any Concentration and Gibbs Energy",
  oneLineDefinition:
    "The Nernst equation corrects a standard electrode potential for concentration, E = E° − (0.059/n) log(1/[Mⁿ⁺]) at 298 K, and the cell potential gives the Gibbs energy of the cell reaction through ΔrG° = −nFE°cell.",
  whyItMatters:
    "2 questions, both written: the 2023 paper asked to write and derive the Nernst equation (the OR to the Daniell cell diagram), and the 2026 paper asked the standard Gibbs energy of the Daniell cell reaction from its standard potential.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcec-nernstlaw",
      name: "Writing and deriving the Nernst equation",
      intuition:
        "A standard potential holds only when every ion is at 1 M. If the metal ion is more dilute, the electrode finds it harder to reduce the ion, so its reduction potential drops a little. The Nernst equation says exactly how much, using a log of the concentration.",
      definition:
        "Derivation for the electrode reaction \\(\\text{M}^{n+}(aq) + ne^- \\rightarrow \\text{M(s)}\\), one step a line:\n" +
        "- Start from thermodynamics: \\(\\Delta G = \\Delta G^{\\circ} + RT\\ln Q\\).\n" +
        "- A pure solid has unit concentration, so \\(Q = \\dfrac{1}{[\\text{M}^{n+}]}\\).\n" +
        "- Put in \\(\\Delta G = -nFE\\) and \\(\\Delta G^{\\circ} = -nFE^{\\circ}\\): \\(-nFE = -nFE^{\\circ} + RT\\ln\\dfrac{1}{[\\text{M}^{n+}]}\\).\n" +
        "- Divide every term by \\(-nF\\): \\(E = E^{\\circ} - \\dfrac{RT}{nF}\\ln\\dfrac{1}{[\\text{M}^{n+}]}\\).\n" +
        "- Change ln to log (\\(\\ln x = 2.303\\log x\\)) and put \\(R = 8.314\\) J K⁻¹ mol⁻¹, \\(T = 298\\) K, \\(F = 96487\\) C mol⁻¹: \\(\\dfrac{2.303RT}{F} = 0.059\\) V.\n" +
        "- So \\(E = E^{\\circ} - \\dfrac{0.059}{n}\\log\\dfrac{1}{[\\text{M}^{n+}]}\\).\n" +
        "- For a whole cell \\(aA + bB \\rightarrow cC + dD\\): \\(E_{\\text{cell}} = E^{\\circ}_{\\text{cell}} - \\dfrac{0.059}{n}\\log\\dfrac{[C]^c[D]^d}{[A]^a[B]^b}\\).",
      formula: {
        label: "Nernst equation at 298 K",
        latex: "E_{(\\text{M}^{n+}/\\text{M})} = E^{\\circ}_{(\\text{M}^{n+}/\\text{M})} - \\frac{0.059}{n}\\log\\frac{1}{[\\text{M}^{n+}]}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of electrons in the electrode reaction" },
          { symbol: "\\([\\text{M}^{n+}]\\)", meaning: "molar concentration of the metal ion" },
          { symbol: "\\(E^{\\circ}\\)", meaning: "standard electrode potential (ion at 1 M)" },
        ],
      },
      authoredExample: {
        prompt: "Find the electrode potential of a nickel rod dipped in 0.01 M Ni²⁺ solution at 298 K. (\\(E^{\\circ}_{\\text{Ni}^{2+}/\\text{Ni}} = -0.25\\) V)",
        steps: [
          "Given: \\(E^{\\circ} = -0.25\\) V, \\(n = 2\\), \\([\\text{Ni}^{2+}] = 0.01\\) M.",
          "Formula: \\(E = E^{\\circ} - \\dfrac{0.059}{n}\\log\\dfrac{1}{[\\text{Ni}^{2+}]}\\).",
          "Substitution: \\(E = -0.25 - \\dfrac{0.059}{2}\\log\\dfrac{1}{0.01} = -0.25 - 0.0295 \\times 2\\).",
          "\\(E = -0.25 - 0.059 = -0.309\\) V.",
        ],
        answer: "−0.309 V",
      },
      selfCheckExample: {
        prompt: "Find the potential of a silver electrode in 0.001 M Ag⁺ solution at 298 K. (\\(E^{\\circ}_{\\text{Ag}^{+}/\\text{Ag}} = +0.80\\) V)",
        steps: [
          "\\(n = 1\\): \\(E = 0.80 - 0.059\\log\\dfrac{1}{0.001} = 0.80 - 0.059 \\times 3\\).",
          "\\(E = 0.80 - 0.177 = 0.623\\) V.",
        ],
        answer: "0.623 V",
      },
      practiceSet: [
        { prompt: "What is the value of \\(\\dfrac{2.303RT}{F}\\) at 298 K?", answer: "0.059 V" },
        { prompt: "Why is the concentration of a solid metal left out of the Nernst equation?", answer: "A pure solid is taken to have unit concentration" },
        { prompt: "An electrode has its ion at exactly 1 M. How does E compare with E°?", answer: "They are equal, because log 1 = 0" },
      ],
      pyqExampleId: "1354436d-e738-4882-8af4-d9b472390a9e",
      traps: [
        {
          title: "Turning the fraction upside down",
          body: "For a reduction electrode the log term is \\(\\log\\dfrac{1}{[\\text{M}^{n+}]}\\) (products over reactants), with a MINUS sign in front. Writing \\(\\log[\\text{M}^{n+}]\\) with the same minus sign flips the answer.",
        },
        {
          title: "Using 0.059 for every n",
          body: "The factor is \\(\\dfrac{0.059}{n}\\). For a two-electron electrode such as Zn²⁺/Zn or Cu²⁺/Cu it is 0.0295, not 0.059.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcec-gibbsenergy",
      name: "Gibbs energy from the cell potential",
      intuition:
        "A cell that pushes electrons with a bigger voltage can do more electrical work, and the most work a reaction can do is the fall in its Gibbs energy. So a positive cell potential always goes with a negative ΔG: a reaction that runs on its own.",
      definition:
        "- The reversible electrical work of a cell is \\(nFE_{\\text{cell}}\\), and it equals the decrease in Gibbs energy: \\(\\Delta_r G = -nFE_{\\text{cell}}\\).\n" +
        "- Under standard conditions: \\(\\Delta_r G^{\\circ} = -nFE^{\\circ}_{\\text{cell}}\\).\n" +
        "- \\(n\\) is the number of electrons that pass in the balanced cell reaction; \\(F = 96487\\) C mol⁻¹ (about 96500).\n" +
        "- \\(E^{\\circ}_{\\text{cell}}\\) positive gives \\(\\Delta_r G^{\\circ}\\) negative: the reaction is spontaneous.\n" +
        "- The answer comes out in J mol⁻¹; divide by 1000 for kJ mol⁻¹.",
      formula: {
        label: "Standard Gibbs energy of a cell reaction",
        latex: "\\Delta_r G^{\\circ} = -nFE^{\\circ}_{\\text{cell}}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "electrons transferred in the balanced cell reaction" },
          { symbol: "\\(F\\)", meaning: "Faraday constant, 96487 C mol⁻¹" },
        ],
      },
      authoredExample: {
        prompt: "For the cell reaction \\(\\text{Fe(s)} + 2\\text{Ag}^{+}(aq) \\rightarrow \\text{Fe}^{2+}(aq) + 2\\text{Ag(s)}\\), \\(E^{\\circ}_{\\text{cell}} = 1.24\\) V. Calculate \\(\\Delta_r G^{\\circ}\\). (F = 96500 C mol⁻¹)",
        steps: [
          "Given: Fe gives 2 electrons to two Ag⁺ ions, so \\(n = 2\\); \\(E^{\\circ}_{\\text{cell}} = 1.24\\) V.",
          "Formula: \\(\\Delta_r G^{\\circ} = -nFE^{\\circ}_{\\text{cell}}\\).",
          "Substitution: \\(\\Delta_r G^{\\circ} = -2 \\times 96500 \\times 1.24\\) J mol⁻¹.",
          "\\(\\Delta_r G^{\\circ} = -239320\\) J mol⁻¹ \\(= -239.32\\) kJ mol⁻¹.",
        ],
        answer: "−239.32 kJ mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A one-electron cell reaction has \\(\\Delta_r G^{\\circ} = -96.5\\) kJ mol⁻¹. Find \\(E^{\\circ}_{\\text{cell}}\\). (F = 96500 C mol⁻¹)",
        steps: [
          "Change kJ to J first: 96.5 kJ mol⁻¹ = 96500 J mol⁻¹.",
          "\\(E^{\\circ}_{\\text{cell}} = -\\dfrac{\\Delta_r G^{\\circ}}{nF} = \\dfrac{96500}{1 \\times 96500}\\) V.",
        ],
        answer: "1.00 V",
      },
      practiceSet: [
        { prompt: "A cell has a positive \\(E^{\\circ}_{\\text{cell}}\\). What is the sign of \\(\\Delta_r G^{\\circ}\\)?", answer: "Negative: the reaction is spontaneous" },
        { prompt: "How many electrons are transferred in \\(\\text{Mg} + 2\\text{Ag}^{+} \\rightarrow \\text{Mg}^{2+} + 2\\text{Ag}\\)?", answer: "Two (n = 2)" },
      ],
      pyqExampleId: "49a82588-a86c-41d8-b81d-86f0c97ce9f9",
      traps: [
        {
          title: "Dropping the minus sign",
          body: "\\(\\Delta_r G^{\\circ} = -nFE^{\\circ}\\). A positive answer for a working cell is wrong: a cell that gives current has a negative Gibbs energy change.",
        },
        {
          title: "Taking n from one coefficient",
          body: "n is the number of ELECTRONS that move, read from the balanced half-reactions. In \\(2\\text{Al} + 3\\text{Cu}^{2+} \\rightarrow 2\\text{Al}^{3+} + 3\\text{Cu}\\), n is 6, not 2 or 3.",
        },
      ],
    },
  ],
};
