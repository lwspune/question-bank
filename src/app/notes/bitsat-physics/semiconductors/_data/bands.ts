import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_SC_BANDS_NOTE: SubtopicNote = {
  subtopicName: "Energy Bands and Doping",
  title: "Energy Bands and Doping",
  oneLineDefinition:
    "Band gaps that separate metals, semiconductors and insulators, and currents in a transistor.",
  whyItMatters:
    "2 questions, 1 of them EASY. Learn the gap sizes and the transistor current relations.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bitpsc-gap",
      name: "Band gap and type of solid",
      intuition:
        "Electrons can carry current only if they reach the conduction band. The wider the gap above the filled band, the fewer get there.",
      definition:
        "- The **valence band** holds the bonding electrons; the **conduction band** is above it.\n" +
        "- The gap between them is the forbidden energy gap.\n" +
        "- Heat lifts electrons across a small gap, leaving holes behind.\n" +
        "- **n-type**: donor atoms add electrons. **p-type**: acceptor atoms add holes.",
      table: {
        columns: ["Solid","Band gap","Conduction"],
        rows: [
          { cells: ["Metal","None, bands overlap","Very good"] },
          { cells: ["Semiconductor","About 1 eV","Rises with heating"] },
          { cells: ["Silicon","About 1.1 eV","Semiconductor"] },
          { cells: ["Germanium","About 0.7 eV","Semiconductor"] },
          { cells: ["Insulator","More than 3 eV","Almost none"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which has the larger band gap, silicon or germanium?",
        steps: [
          "Silicon is near 1.1 eV, germanium near 0.7 eV.",
        ],
        answer: "Silicon",
      },
      practiceSet: [
        { prompt: "Majority carriers in n-type?", answer: "Electrons" },
        { prompt: "Acceptor doping gives which type?", answer: "p-type" },
        { prompt: "Does resistance of a semiconductor fall on heating?", answer: "Yes" },
        { prompt: "Band gap of a metal?", answer: "Zero" },
      ],
      pyqExampleId: "80eea6ab-df13-4d95-8aed-7a905163e8eb",
      traps: [
        {
          title: "Insulator given a semiconductor gap",
          body: "A gap near 1 eV is a semiconductor. An insulator's gap is several times larger.",
        },
        {
          title: "Heating a semiconductor",
          body: "Unlike a metal, its conductivity rises on heating because more carriers are produced.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpsc-currents",
      name: "Currents in a common emitter transistor",
      intuition:
        "The emitter current splits into a large collector current and a tiny base current. The two gain factors are just two ways of comparing these.",
      definition:
        "- \\(I_E=I_C+I_B\\).\n" +
        "- \\(\\alpha=\\dfrac{I_C}{I_E}\\) (less than 1), \\(\\beta=\\dfrac{I_C}{I_B}\\).\n" +
        "- \\(\\beta=\\dfrac{\\alpha}{1-\\alpha}\\).\n" +
        "- \\(I_C\\) follows from the voltage drop across the collector resistor: \\(I_C=\\dfrac{V_R}{R_C}\\).",
      formula: {
        label: "Current gains",
        latex: "\\beta=\\dfrac{\\alpha}{1-\\alpha}",
      },
      authoredExample: {
        prompt: "The drop across a \\(1\\,k\\Omega\\) collector resistor is 1.96 V and \\(\\alpha=0.98\\). Find \\(I_B\\).",
        steps: [
          "\\(I_C=1.96\\) mA, \\(\\beta=49\\).",
          "\\(I_B=\\dfrac{1.96}{49}\\) mA.",
        ],
        answer: "\\(40\\,\\mu\\)A",
      },
      selfCheckExample: {
        prompt: "Find \\(\\alpha\\) if \\(\\beta=99\\).",
        steps: [
          "\\(\\alpha=\\dfrac{\\beta}{1+\\beta}\\).",
        ],
        answer: "\\(0.99\\)",
      },
      practiceSet: [
        { prompt: "\\(\\alpha=0.9\\). \\(\\beta\\)?", answer: "\\(9\\)" },
        { prompt: "\\(I_C=2\\) mA, \\(I_B=0.02\\) mA. \\(\\beta\\)?", answer: "\\(100\\)" },
        { prompt: "\\(I_C=4.9\\) mA, \\(I_E=5\\) mA. \\(\\alpha\\)?", answer: "\\(0.98\\)" },
        { prompt: "\\(I_E=3\\) mA, \\(I_C=2.9\\) mA. \\(I_B\\)?", answer: "\\(0.1\\) mA" },
      ],
      pyqExampleId: "95ee272d-1152-428b-a6e4-f17f7426b32e",
      traps: [
        {
          title: "Using the supply voltage for the current",
          body: "The collector current comes from the drop across the resistor, not from the supply voltage.",
        },
        {
          title: "Alpha used as beta",
          body: "\\(I_B=\\dfrac{I_C}{\\beta}\\). Find \\(\\beta\\) from \\(\\alpha\\) first.",
        },
        {
          title: "Unit slips",
          body: "mA divided by a number can give a value in \\(\\mu\\)A. Convert before matching.",
        },
      ],
    },
  ],
};
