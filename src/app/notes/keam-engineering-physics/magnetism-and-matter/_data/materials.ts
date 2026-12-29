import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MM_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Materials",
  title: "Magnetic Materials",
  oneLineDefinition:
    "Susceptibility, permeability and the three types of material with their examples.",
  whyItMatters:
    "11 questions: 3 from KEAM Pharmacy and 8 from KEAM Engineering (4 from 2025). Learn the sign, the size and the examples.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepmm-chi",
      name: "Susceptibility and permeability",
      intuition:
        "Susceptibility tells how strongly a material is magnetised by a field. Its sign tells whether the material helps or opposes the field.",
      definition:
        "- \\(\\mu_r=1+\\chi\\) and \\(\\mu=\\mu_0\\mu_r\\).\n" +
        "- Diamagnetic: \\(\\chi\\) small and negative, \\(\\mu_r<1\\).\n" +
        "- Paramagnetic: \\(\\chi\\) small and positive, \\(\\mu_r\\) slightly above 1.\n" +
        "- Ferromagnetic: \\(\\chi\\) and \\(\\mu_r\\) very large.\n" +
        "- Superconductor: \\(\\chi=-1\\), \\(\\mu_r=0\\).\n" +
        "- Paramagnetic: \\(\\chi\\propto\\dfrac1T\\).",
      formula: {
        label: "Relative permeability",
        latex: "\\mu_r=1+\\chi",
      },
      authoredExample: {
        prompt: "A material has \\(\\mu_r=1.0002\\). Find \\(\\chi\\) and name the type.",
        steps: [
          "\\(\\chi=\\mu_r-1\\).",
          "Small and positive.",
        ],
        answer: "\\(2\\times10^{-4}\\), paramagnetic",
      },
      selfCheckExample: {
        prompt: "A material has \\(\\chi=-2\\times10^{-5}\\). Is it pulled into a strong field or pushed out?",
        steps: [
          "Negative susceptibility means diamagnetic.",
        ],
        answer: "Pushed weakly towards the weaker field",
      },
      practiceSet: [
        { prompt: "\\(\\chi=499\\): \\(\\mu_r\\)?", answer: "500" },
        { prompt: "\\(\\mu_r=0\\): \\(\\chi\\)?", answer: "−1" },
        { prompt: "Unit of susceptibility?", answer: "none" },
        { prompt: "Sign of χ for a paramagnet?", answer: "positive" },
      ],
      pyqExampleId: "b5822aca-467f-45b6-b604-ff0e7491e8a2",
      traps: [
        {
          title: "Plus or minus one",
          body: "\\(\\chi\\) is one less than \\(\\mu_r\\). For vacuum \\(\\mu_r=1\\) and \\(\\chi=0\\), which is a quick check.",
        },
        {
          title: "Relative or absolute",
          body: "\\(\\chi=\\mu_r-1\\) uses the relative permeability, not \\(\\mu\\).",
        },
        {
          title: "Negative and small",
          body: "A negative and large value belongs to no ordinary material. Diamagnetism is weak.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepmm-types",
      name: "Examples and uses of materials",
      intuition:
        "Atoms without a permanent moment give diamagnetism. Atoms with one give paramagnetism, and in a few metals the moments line up together in domains.",
      definition:
        "- Diamagnetic: bismuth, copper, lead, silicon, mercury, silver, water. No permanent moment, moves to the weaker field.\n" +
        "- Paramagnetic: aluminium, magnesium, calcium, lithium, chromium, tungsten, oxygen. Moves to the stronger field.\n" +
        "- Ferromagnetic: iron, cobalt, nickel, gadolinium.\n" +
        "- Above the Curie temperature a ferromagnet becomes paramagnetic.\n" +
        "- An electromagnet is used where the field must be changed, as in a picture tube.",
      formula: {
        label: "Curie's law for a paramagnet",
        latex: "\\chi\\propto\\dfrac1T",
      },
      authoredExample: {
        prompt: "Sort these: cobalt, bismuth, aluminium.",
        steps: [
          "Cobalt stands with iron and nickel.",
          "Bismuth is weakly repelled.",
          "Aluminium is weakly attracted.",
        ],
        answer: "Ferromagnetic, diamagnetic, paramagnetic",
      },
      selfCheckExample: {
        prompt: "Why is soft iron, and not steel, used for the core of an electromagnet?",
        steps: [
          "It loses its magnetism easily when the current stops, and is magnetised strongly by a small field.",
        ],
        answer: "Low retentivity and high permeability",
      },
      practiceSet: [
        { prompt: "Copper?", answer: "diamagnetic" },
        { prompt: "Magnesium?", answer: "paramagnetic" },
        { prompt: "Gadolinium?", answer: "ferromagnetic" },
        { prompt: "Iron above its Curie temperature?", answer: "paramagnetic" },
      ],
      pyqExampleId: "ce34a46d-fca2-4443-8136-779ea387d65c",
      traps: [
        {
          title: "Metals are not all alike",
          body: "Copper, silver, lead and mercury are metals but diamagnetic. Aluminium is paramagnetic.",
        },
        {
          title: "Permanent moment",
          body: "Only paramagnetic and ferromagnetic atoms have a permanent moment. A statement that gives one to silver is false.",
        },
        {
          title: "Two of one type",
          body: "A pair such as aluminium and magnesium is not wrong because of a false name. Both are of the same type, while the question wants one of each.",
        },
        {
          title: "Tungsten and gadolinium",
          body: "The less known names decide. Gadolinium is ferromagnetic, tungsten is not.",
        },
      ],
    },
  ],
};
