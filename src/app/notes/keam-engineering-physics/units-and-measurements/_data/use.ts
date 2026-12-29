import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_UM_USE_NOTE: SubtopicNote = {
  subtopicName: "Using Dimensional Analysis",
  title: "Using Dimensional Analysis",
  oneLineDefinition:
    "Spotting combinations without dimensions, finding unknown powers and testing an expression.",
  whyItMatters:
    "10 questions: 3 from KEAM Pharmacy and 7 from KEAM Engineering (6 of them EASY). Reduce known groups first, then match powers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepum-group",
      name: "Ratios and products that simplify",
      intuition:
        "Many groups can be read without a full expansion. If two parts are the same kind of quantity, their ratio is a pure number.",
      definition:
        "- The inside of \\(\\sin\\), \\(\\cos\\), \\(\\log\\) or an exponent has no dimensions.\n" +
        "- \\(kT\\), \\(pV\\), \\(qV\\), \\(\\dfrac12CV^2\\) and \\(mB\\) (moment times field) are energies.\n" +
        "- \\(R\\), \\(\\omega L\\) and \\(\\dfrac{1}{\\omega C}\\) are all measured in ohm.\n" +
        "- \\(RC\\), \\(\\dfrac LR\\) and \\(\\sqrt{LC}\\) are times.\n" +
        "- \\(\\dfrac{E}{h}\\) is a frequency and \\(\\dfrac Ep\\) is a speed.\n" +
        "- \\(\\dfrac EB\\) is a speed, so \\(\\dfrac BE\\) has the dimensions \\(L^{-1}T\\).\n" +
        "- Decay constant times mean life has no dimensions.",
      formula: {
        label: "Times in circuits",
        latex: "[RC]=\\left[\\dfrac LR\\right]=[\\sqrt{LC}]=T",
      },
      authoredExample: {
        prompt: "Find the dimensions of \\(\\dfrac{CV^2}{h}\\), where \\(C\\) is capacitance, \\(V\\) is potential and \\(h\\) is Planck's constant.",
        steps: [
          "\\(CV^2\\) is an energy.",
          "Energy divided by \\(h\\) is a frequency.",
        ],
        answer: "\\(T^{-1}\\)",
      },
      selfCheckExample: {
        prompt: "In \\(x=A\\sin(kx-\\omega t)\\), find the dimensions of \\(\\dfrac{\\omega}{k}\\).",
        steps: [
          "\\(kx\\) and \\(\\omega t\\) are numbers, so \\(k\\) is \\(L^{-1}\\) and \\(\\omega\\) is \\(T^{-1}\\).",
        ],
        answer: "\\(LT^{-1}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac{pV}{kT}\\)?", answer: "no dimensions" },
        { prompt: "\\(\\dfrac{L}{R}\\)?", answer: "\\(T\\)" },
        { prompt: "\\(\\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}}\\)?", answer: "\\(LT^{-1}\\)" },
        { prompt: "\\(\\dfrac{qV}{mc^2}\\)?", answer: "no dimensions" },
      ],
      pyqExampleId: "dde398f9-d26d-4027-9922-d226ccf984d5",
      traps: [
        {
          title: "Expanding everything",
          body: "\\(\\dfrac{mB}{kT}\\) in base units is long. As energy over energy it is done at once.",
        },
        {
          title: "Which way up",
          body: "Dividing by \\(T^{-2}\\) gives \\(T^{2}\\). The option with \\(T^{-2}\\) is printed too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepum-powers",
      name: "Unknown powers and checking formulas",
      intuition:
        "Write each side in \\(M\\), \\(L\\) and \\(T\\) and compare the powers one by one. A formula whose sides do not match must be wrong.",
      definition:
        "- Put the dimensions into the given product and equate powers.\n" +
        "- Begin with the letter that appears in only one factor.\n" +
        "- Matching dimensions do not prove a formula, since numbers such as \\(2\\pi\\) are not tested.\n" +
        "- To test power, compare with \\(ML^2T^{-3}\\).",
      formula: {
        label: "Comparing powers",
        latex: "M^aL^bT^c=M^pL^qT^s\\ \\Rightarrow\\ a=p,\\ b=q,\\ c=s",
      },
      authoredExample: {
        prompt: "The speed of a wave on a string is \\(v=kF^a\\mu ^b\\), with tension \\(F\\) and mass per length \\(\\mu \\). Find \\(a\\) and \\(b\\).",
        steps: [
          "\\(LT^{-1}=(MLT^{-2})^a(ML^{-1})^b\\).",
          "\\(T\\): \\(-2a=-1\\). \\(M\\): \\(a+b=0\\).",
        ],
        answer: "\\(a=\\dfrac12,\\ b=-\\dfrac12\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(s=\\dfrac{v^2}{a}\\) possible for a distance \\(s\\), speed \\(v\\) and acceleration \\(a\\)?",
        steps: [
          "\\(\\dfrac{L^2T^{-2}}{LT^{-2}}=L\\).",
        ],
        answer: "Yes, the dimensions match.",
      },
      practiceSet: [
        { prompt: "\\(v=k\\,g^ah^b\\): values of \\(a\\) and \\(b\\)?", answer: "\\(\\dfrac12,\\ \\dfrac12\\)" },
        { prompt: "\\(E=k\\,m\\,v^a\\): value of \\(a\\)?", answer: "2" },
        { prompt: "Dimensions of \\(mav\\) (\\(a\\) acceleration)?", answer: "\\(ML^2T^{-3}\\)" },
        { prompt: "Is \\(\\dfrac{mv}{t}\\) a power?", answer: "no, a force" },
      ],
      pyqExampleId: "322fd055-4f6d-4153-8f39-9d711aa4ebf2",
      traps: [
        {
          title: "Sign of the power",
          body: "\\(\\dfrac{1}{2}\\) and \\(-\\dfrac12\\) are printed in every order. The quantity in the denominator has the minus sign.",
        },
        {
          title: "Use the formula as printed",
          body: "A KEAM question on a liquid drop printed \\(r^4\\) in place of \\(r^3\\), and the key followed the printed formula. Work with what is given.",
        },
        {
          title: "Energy is not power",
          body: "\\(mv^2\\) needs one more division by time to become a power.",
        },
      ],
    },
  ],
};
