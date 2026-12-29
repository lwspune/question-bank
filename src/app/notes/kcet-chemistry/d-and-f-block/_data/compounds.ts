import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_DF_COMPOUNDS_NOTE: SubtopicNote = {
  subtopicName: "Copper, Permanganate and Lanthanoids",
  title: "Copper, Permanganate and Lanthanoids",
  oneLineDefinition:
    "Two well-known oxidising agents, and the 4f elements.",
  whyItMatters:
    "7 questions, all of them EASY. Four are about the lanthanoids.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccdf-permanganate",
      name: "Copper(II) halides and permanganate titrations",
      intuition:
        "Copper(II) and permanganate both take electrons easily. Iodide, iron(II) and hydrogen sulphide give them.",
      definition:
        "- \\(\\mathrm{2Cu^{2+}}+\\mathrm{4I^-}\\rightarrow \\mathrm{Cu_2I_2}+\\mathrm{I_2}\\). So \\(\\mathrm{CuI_2}\\) does not exist.\n" +
        "- \\(\\mathrm{MnO_4^-}\\) in acid: \\(\\mathrm{Fe^{2+}}\\) to \\(\\mathrm{Fe^{3+}}\\), **\\(\\mathrm{H_2S}\\) to S**, \\(\\mathrm{C_2O_4^{2-}}\\) to \\(\\mathrm{CO_2}\\), \\(\\mathrm{NO_2^-}\\) to \\(\\mathrm{NO_3^-}\\).\n" +
        "- **Only dilute \\(\\mathrm{H_2SO_4}\\)** is used in titrations. HCl would be oxidised to \\(\\mathrm{Cl_2}\\), and \\(\\mathrm{HNO_3}\\) is itself an oxidising agent.\n" +
        "- No indicator is needed: the first drop in excess turns the solution pink.\n" +
        "- With oxalic acid, warm to about 60 °C.",
      formula: {
        label: "With hydrogen sulphide",
        latex: "\\mathrm{2MnO_4^-+5H_2S+6H^+\\to2Mn^{2+}+5S+8H_2O}",
      },
      authoredExample: {
        prompt: "Why is the reading of permanganate too high if HCl is used in the titration of iron(II)?",
        steps: [
          "Some permanganate is spent on chloride ions.",
        ],
        answer: "Extra permanganate oxidises chloride to chlorine",
      },
      selfCheckExample: {
        prompt: "How many moles of \\(\\mathrm{H_2S}\\) does 0.4 mol of \\(\\mathrm{MnO_4^-}\\) oxidise in acid?",
        steps: [
          "\\(0.4\\times\\dfrac52\\).",
        ],
        answer: "1 mol",
      },
      practiceSet: [
        { prompt: "Oxidation state of copper in the white iodide?", answer: "+1" },
        { prompt: "Colour at the end point of a permanganate titration?", answer: "pale pink" },
        { prompt: "Acid used with permanganate?", answer: "dilute sulphuric" },
        { prompt: "Sulphur in hydrogen sulphide: oxidation number?", answer: "−2" },
      ],
      pyqExampleId: "2a090913-13c7-4cef-abe8-9f603eec54b9",
      traps: [
        {
          title: "Sulphur dioxide as product",
          body: "With \\(\\mathrm{H_2S}\\) the product is sulphur, a pale solid, not \\(\\mathrm{SO_2}\\).",
        },
        {
          title: "Oxidised and reduced in one option",
          body: "Read both halves. \\(\\mathrm{H_2S}\\) is at the lowest state of sulphur, so it can only be oxidised.",
        },
        {
          title: "Nitric acid is a strong acid",
          body: "The reason is not its strength. It would oxidise some iron(II) before the permanganate does.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccdf-lanthanoids",
      name: "Lanthanoids",
      intuition:
        "The 4f electrons are deep inside and shield poorly. So all these elements look alike and get slowly smaller from La to Lu.",
      definition:
        "- Common state **\\(+3\\)**. **\\(+4\\)**: Ce, also Pr and Tb. **\\(+2\\)**: Eu, Yb, Sm.\n" +
        "- \\(\\mathrm{Ce^{4+}}\\) is a good **oxidising agent**, used in titrations. \\(\\mathrm{Eu^{2+}}\\) is reducing.\n" +
        "- **Promethium** (Pm, 61) is the only radioactive one.\n" +
        "- Colour of the ions comes from **f-f** transitions.\n" +
        "- **Lanthanoid contraction**: size falls from La to Lu. So Zr and Hf have nearly the same radius.\n" +
        "- **Misch metal**: about 95% lanthanoids, **5% iron**, traces of S, C, Ca, Al. Used in lighter flints and bullets.",
      visualizationSlug: "neet-lanthanoid-contraction",
      formula: {
        label: "Cause of the contraction",
        latex: "\\text{poor shielding by }4f\\Rightarrow\\text{radius falls, La to Lu}",
      },
      authoredExample: {
        prompt: "Why does \\(\\mathrm{Ce^{4+}}\\) go back to \\(\\mathrm{Ce^{3+}}\\) so readily, although it has an empty 4f set?",
        steps: [
          "+3 is the common state for all lanthanoids.",
        ],
        answer: "It prefers +3, so it takes an electron and oxidises others",
      },
      selfCheckExample: {
        prompt: "\\(\\mathrm{Eu^{2+}}\\) has which 4f configuration that explains its stability?",
        steps: [
          "Eu is 4f⁷6s². It loses the two 6s electrons.",
        ],
        answer: "Half-filled 4f⁷",
      },
      practiceSet: [
        { prompt: "Main metal added to lanthanoids in misch metal?", answer: "iron" },
        { prompt: "Commonest oxidation state?", answer: "+3" },
        { prompt: "Radioactive lanthanoid?", answer: "promethium" },
        { prompt: "Pair of elements with equal size because of the contraction?", answer: "Zr and Hf" },
      ],
      pyqExampleId: "4f2a67cb-c871-4671-a643-1b2938f5bf93",
      traps: [
        {
          title: "d-d for a lanthanoid ion",
          body: "d-d belongs to the transition metals. In the lanthanoids the jump is within 4f, so it is f-f.",
        },
        {
          title: "Samarium and europium",
          body: "Both are known for \\(+2\\). For \\(+4\\) the answer is cerium.",
        },
        {
          title: "Lanthanum in the list",
          body: "La, Ce and Pr all have stable isotopes. Promethium has none.",
        },
      ],
    },
  ],
};
