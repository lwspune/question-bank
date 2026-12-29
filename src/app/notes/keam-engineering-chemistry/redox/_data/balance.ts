import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_RD_BALANCE_NOTE: SubtopicNote = {
  subtopicName: "Redox Reactions and Titration",
  title: "Redox Reactions and Titration",
  oneLineDefinition:
    "What oxidation and reduction mean, balancing in acid, and volumes in a titration.",
  whyItMatters:
    "5 questions: 1 from KEAM Pharmacy and 4 from KEAM Engineering (2 of them MODERATE). Electrons lost and gained must match.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecrd-terms",
      name: "Meaning of oxidation and reduction",
      intuition:
        "The older meaning uses oxygen and hydrogen, the newer one electrons. Both give the same result.",
      definition:
        "- **Oxidation**: gains oxygen, loses hydrogen, loses electrons, oxidation number rises, positive charge rises.\n" +
        "- **Reduction**: loses oxygen, gains hydrogen, gains electrons, oxidation number falls, positive charge falls.",
      formula: {
        label: "In electrons",
        latex: "Fe^{2+}\\rightarrow Fe^{3+}+e^-\\ \\text{(oxidation)}",
      },
      authoredExample: {
        prompt: "In \\(\\mathrm{H_2S}+\\mathrm{Cl_2}\\rightarrow \\mathrm{2HCl}+\\mathrm{S}\\), what happens to \\(\\mathrm{H_2S}\\) and to \\(\\mathrm{Cl_2}\\)?",
        steps: [
          "\\(\\mathrm{H_2S}\\) loses hydrogen: oxidised. \\(\\mathrm{Cl_2}\\) gains hydrogen: reduced.",
        ],
        answer: "\\(\\mathrm{H_2S}\\) is oxidised, \\(\\mathrm{Cl_2}\\) is reduced",
      },
      selfCheckExample: {
        prompt: "Is \\(\\mathrm{Sn^{4+}}\\rightarrow \\mathrm{Sn^{2+}}\\) oxidation or reduction?",
        steps: [
          "Two electrons are gained.",
        ],
        answer: "Reduction",
      },
      practiceSet: [
        { prompt: "Loss of electrons?", answer: "oxidation" },
        { prompt: "Addition of hydrogen?", answer: "reduction" },
        { prompt: "\\(\\mathrm{Cl^-}\\rightarrow \\mathrm{\\dfrac12Cl_2}\\)?", answer: "oxidation" },
        { prompt: "Oxidation number falls?", answer: "reduction" },
      ],
      pyqExampleId: "a82cf8f5-3a57-4468-8440-b9053824aab1",
      traps: [
        {
          title: "Negative charge falls",
          body: "When \\(\\mathrm{Cl^-}\\) becomes \\(\\mathrm{Cl_2}\\) the negative charge falls. This is oxidation, the same as a rise of positive charge.",
        },
        {
          title: "The incorrect one",
          body: "These questions ask for the statement that does not fit. Four options describe the same process and one describes the other.",
        },
        {
          title: "One without the other",
          body: "Oxidation never happens alone. If one substance loses electrons, another takes them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecrd-titrate",
      name: "Balancing in acid and redox titration",
      intuition:
        "The electrons given out by one side must all be taken by the other. This gives the ratio, and the ratio gives the volume.",
      definition:
        "- Balance the electrons first, then O with \\(\\mathrm{H_2O}\\), then H with \\(\\mathrm{H^+}\\). At the end check the charge.\n" +
        "- Electrons taken: \\(\\mathrm{MnO_4^-}\\) 5 (in acid), \\(\\mathrm{Cr_2O_7^{2-}}\\) 6.\n" +
        "- Electrons given: \\(\\mathrm{Fe^{2+}}\\) 1, \\(\\mathrm{C_2O_4^{2-}}\\) 2, \\(\\mathrm{FeC_2O_4}\\) 3, \\(\\mathrm{I^-}\\) 1.\n" +
        "- Titration: \\(\\dfrac{M_1V_1}{n_1}=\\dfrac{M_2V_2}{n_2}\\), with \\(n\\) the coefficients in the equation.",
      visualizationSlug: "neet-redox-balance",
      formula: {
        label: "Titration",
        latex: "\\dfrac{M_1V_1}{n_1}=\\dfrac{M_2V_2}{n_2}",
      },
      authoredExample: {
        prompt: "\\(\\mathrm{MnO_4^-}+\\mathrm{5Fe^{2+}}+\\mathrm{8H^+}\\rightarrow \\mathrm{Mn^{2+}}+\\mathrm{5Fe^{3+}}+\\mathrm{4H_2O}\\). What volume of 0.02 M permanganate oxidises 20 mL of 0.1 M \\(\\mathrm{Fe^{2+}}\\)?",
        steps: [
          "\\(\\mathrm{Fe^{2+}}\\): \\(20\\times0.1=2\\) mmol. Permanganate: \\(\\dfrac25=0.4\\) mmol.",
          "\\(\\dfrac{0.4}{0.02}\\).",
        ],
        answer: "20 mL",
      },
      selfCheckExample: {
        prompt: "How many moles of \\(\\mathrm{Fe^{2+}}\\) does one mole of dichromate oxidise in acid?",
        steps: [
          "Two Cr go from \\(+6\\) to \\(+3\\): 6 electrons.",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Electrons gained by \\(\\mathrm{MnO_4^-}\\) in acid?", answer: "5" },
        { prompt: "Moles of \\(\\mathrm{H_2C_2O_4}\\) for 2 mol of \\(\\mathrm{MnO_4^-}\\)?", answer: "5" },
        { prompt: "Which is balanced last in acid: electrons or H?", answer: "H" },
        { prompt: "Water formed from one \\(\\mathrm{Cr_2O_7^{2-}}\\) and iron(II)?", answer: "7" },
      ],
      pyqExampleId: "810773dd-533c-4fd0-b1ad-0212d78f9fee",
      traps: [
        {
          title: "Atoms balanced, charge not",
          body: "Add the charges on both sides. A printed equation can have equal atoms of one element and still fail on charge or oxygen.",
        },
        {
          title: "Iron and oxalate both react",
          body: "In ferrous oxalate both parts are oxidised, so one formula unit gives 3 electrons, not 2.",
        },
        {
          title: "Ratio upside down",
          body: "Permanganate takes many electrons, so less of it is needed. If its volume comes out larger at equal strength, the ratio is inverted.",
        },
      ],
    },
  ],
};
