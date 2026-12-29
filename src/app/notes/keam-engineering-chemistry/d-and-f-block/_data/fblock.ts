import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_DF_FBLOCK_NOTE: SubtopicNote = {
  subtopicName: "Lanthanoids and Actinoids",
  title: "Lanthanoids and Actinoids",
  oneLineDefinition:
    "Lanthanoid contraction, reactions and uses of lanthanoids, and oxidation states of actinoids.",
  whyItMatters:
    "18 questions: 7 from KEAM Pharmacy and 11 from KEAM Engineering (5 from 2025). Think of the +3 state first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecdf-contraction",
      name: "Lanthanoid contraction",
      intuition:
        "4f electrons shield the nucleus poorly. With each new proton the outer electrons are pulled in a little more.",
      definition:
        "- Size of \\(\\mathrm{Ln^{3+}}\\) falls steadily from La to Lu.\n" +
        "- Order: La, Ce, Pr, Nd, Pm, Sm, Eu, Gd, Tb, Dy, Ho, Er, Tm, Yb, Lu.\n" +
        "- Results: Zr and Hf have almost equal radii (160 and 159 pm), the lanthanoids are hard to separate, and \\(\\mathrm{Lu(OH)_3}\\) is less basic than \\(\\mathrm{La(OH)_3}\\).\n" +
        "- Actinoid contraction is larger from element to element, since 5f shields even less.\n" +
        "- Same effect in the pair Mo and W: nearly equal radii.\n" +
        "- Atomic radii in pm: Sm 180, Eu 199, Gd 180.",
      visualizationSlug: "neet-lanthanoid-contraction",
      formula: {
        label: "The trend",
        latex: "Z\\uparrow\\ \\Rightarrow\\ r(Ln^{3+})\\downarrow",
      },
      authoredExample: {
        prompt: "Arrange \\(\\mathrm{Eu^{3+}}\\), \\(\\mathrm{Lu^{3+}}\\) and \\(\\mathrm{Pr^{3+}}\\) in increasing size.",
        steps: [
          "\\(Z\\): Pr 59, Eu 63, Lu 71. The largest \\(Z\\) is the smallest ion.",
        ],
        answer: "Lu < Eu < Pr",
      },
      selfCheckExample: {
        prompt: "Why do zirconium and hafnium occur together in nature?",
        steps: [
          "Their radii are nearly equal after the contraction.",
        ],
        answer: "Lanthanoid contraction",
      },
      practiceSet: [
        { prompt: "Largest tripositive lanthanoid ion?", answer: "\\(\\mathrm{La^{3+}}\\)" },
        { prompt: "Smallest?", answer: "\\(\\mathrm{Lu^{3+}}\\)" },
        { prompt: "More basic: hydroxide of La or Lu?", answer: "La" },
        { prompt: "Poor shielding by which electrons?", answer: "4f" },
      ],
      pyqExampleId: "40dd672d-4aaf-4194-b67a-df6763e7e9b0",
      traps: [
        {
          title: "Direction of the signs",
          body: "The right order can be printed backwards with the same sign. Put the highest atomic number at the small end.",
        },
        {
          title: "Promethium",
          body: "Pm (61) stands between Nd and Sm, so it is smaller than Ce.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecdf-lanthanoid",
      name: "Chemistry of lanthanoids",
      intuition:
        "All lanthanoids easily lose three electrons. So their formulas are the same, with the ion \\(+3\\).",
      definition:
        "- Common state \\(+3\\). Also: Ce and Tb \\(+4\\), Eu and Yb \\(+2\\).\n" +
        "- \\(4f^0\\): \\(\\mathrm{La^{3+}}\\), \\(\\mathrm{Ce^{4+}}\\). \\(4f^7\\): \\(\\mathrm{Gd^{3+}}\\), \\(\\mathrm{Eu^{2+}}\\), \\(\\mathrm{Tb^{4+}}\\). \\(4f^{14}\\): \\(\\mathrm{Yb^{2+}}\\), \\(\\mathrm{Lu^{3+}}\\).\n" +
        "- Oxygen: \\(\\mathrm{Ln_2O_3}\\). Sulphur: \\(\\mathrm{Ln_2S_3}\\). Halogen: \\(\\mathrm{LnX_3}\\). Nitrogen: \\(\\mathrm{LnN}\\). Water: \\(\\mathrm{Ln(OH)_3}+\\mathrm{H_2}\\). Carbon at 2773 K: \\(\\mathrm{LnC_2}\\).\n" +
        "- **Mischmetall**: about 95% lanthanoids and 5% iron, used in bullets and lighter flints.\n" +
        "- Outer configurations: Eu \\(4f^76s^2\\), Gd \\(4f^75d^16s^2\\).\n" +
        "- The sum of the first two ionisation enthalpies is close to that of calcium.",
      formula: {
        label: "Burning in oxygen",
        latex: "4Ln+3O_2\\rightarrow2Ln_2O_3",
      },
      authoredExample: {
        prompt: "Why is \\(\\mathrm{Ce^{4+}}\\) a strong oxidising agent, although it has a noble gas configuration?",
        steps: [
          "The \\(+3\\) state is the common one for all lanthanoids.",
        ],
        answer: "It tends to go back to \\(\\mathrm{Ce^{3+}}\\)",
      },
      selfCheckExample: {
        prompt: "Which configuration has \\(\\mathrm{Eu^{2+}}\\)? Eu is \\([Xe]4f^76s^2\\).",
        steps: [
          "The two 6s electrons leave.",
        ],
        answer: "\\([Xe]4f^7\\)",
      },
      practiceSet: [
        { prompt: "Formula of the lanthanoid nitride?", answer: "LnN" },
        { prompt: "Gas formed from lanthanoids and acids?", answer: "hydrogen" },
        { prompt: "4f electrons in \\(\\mathrm{Lu^{3+}}\\)?", answer: "14" },
        { prompt: "Iron in mischmetall?", answer: "about 5%" },
      ],
      pyqExampleId: "9c96ff72-990b-4dde-96e9-ee74cc857b90",
      traps: [
        {
          title: "Half-filled in which state",
          body: "Gd has \\(4f^7\\) as an atom and as \\(\\mathrm{Gd^{3+}}\\). Terbium has \\(4f^7\\) only in its \\(+4\\) state.",
        },
        {
          title: "Not one sulphur",
          body: "With \\(\\mathrm{Ln^{3+}}\\) and \\(\\mathrm{S^{2-}}\\) the charges need the ratio 2 to 3. \\(\\mathrm{LnS}\\) is offered as well.",
        },
        {
          title: "Other alloys",
          body: "Bell metal, bronze and German silver are copper alloys. Only mischmetall has lanthanoids.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecdf-actinoid",
      name: "Actinoids",
      intuition:
        "In actinoids the 5f, 6d and 7s levels are close together. So more electrons can take part than in the lanthanoids.",
      definition:
        "- Common state \\(+3\\). Highest: Th \\(+4\\), Pa \\(+5\\), U \\(+6\\), Np and Pu \\(+7\\), Am \\(+6\\).\n" +
        "- All are radioactive.\n" +
        "- f-block: 58 to 71 and 90 to 103, 28 elements.\n" +
        "- General configuration: \\((n-2)f^{1-14}(n-1)d^{0-1}ns^2\\).\n" +
        "- U is \\([Rn]5f^36d^17s^2\\).\n" +
        "- Actinoids are highly reactive metals, mostly when finely divided.",
      formula: {
        label: "f-block configuration",
        latex: "(n-2)f^{1-14}(n-1)d^{0-1}ns^2",
      },
      authoredExample: {
        prompt: "Which has the higher maximum oxidation state: thorium or neptunium?",
        steps: [
          "Th has only four electrons outside radon. Np can use seven.",
        ],
        answer: "Neptunium, +7",
      },
      selfCheckExample: {
        prompt: "Why do actinoids show more oxidation states than lanthanoids?",
        steps: [
          "Compare the energies of the outer levels.",
        ],
        answer: "5f, 6d and 7s have nearly equal energies",
      },
      practiceSet: [
        { prompt: "Highest state of thorium?", answer: "+4" },
        { prompt: "Highest state of protactinium?", answer: "+5" },
        { prompt: "Last actinoid (Z = 103)?", answer: "lawrencium" },
        { prompt: "Are all actinoids radioactive?", answer: "yes" },
      ],
      pyqExampleId: "8dabd695-909d-4c12-afd4-0d12a12a9f1b",
      traps: [
        {
          title: "Falls after plutonium",
          body: "The highest state rises from Th to Np and then falls. Curium and berkelium do not reach \\(+7\\).",
        },
        {
          title: "f and d labels",
          body: "In the general configuration f is \\((n-2)\\) and d is \\((n-1)\\). The false statement exchanges or changes these.",
        },
      ],
    },
  ],
};
