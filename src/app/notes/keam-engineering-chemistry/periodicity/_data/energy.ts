import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_PT_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Ionisation Enthalpy and Electronegativity",
  title: "Ionisation Enthalpy and Electronegativity",
  oneLineDefinition:
    "Energy to remove or add an electron, pull on shared electrons, and the exceptions in period 2.",
  whyItMatters:
    "11 questions: 4 from KEAM Pharmacy and 7 from KEAM Engineering (6 from 2026). Nearly every order contains one exception.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecpt-ionisation",
      name: "First ionisation enthalpy",
      intuition:
        "A small atom with a strong nucleus holds its electron tightly. A half-filled or full subshell is a little more stable, and this makes the exceptions.",
      definition:
        "- Rises across a period, falls down a group.\n" +
        "- Period 2: Li \\(<\\) B \\(<\\) Be \\(<\\) C \\(<\\) O \\(<\\) N \\(<\\) F \\(<\\) Ne.\n" +
        "- Be above B: \\(2s^2\\) is full, and a 2p electron is easier to remove.\n" +
        "- N above O: \\(2p^3\\) is half filled.\n" +
        "- The same happens in period 3: Mg above Al, and P above S.\n" +
        "- Noble gases have the highest value in their period.",
      formula: {
        label: "Period 2",
        latex: "Li<B<Be<C<O<N<F<Ne",
      },
      authoredExample: {
        prompt: "Arrange Na, Mg, Al and Si in increasing order of first ionisation enthalpy.",
        steps: [
          "The trend gives Na, Mg, Al, Si.",
          "But Mg has a full \\(3s^2\\), so it stands above Al.",
        ],
        answer: "Na < Al < Mg < Si",
      },
      selfCheckExample: {
        prompt: "Which has the higher first ionisation enthalpy: P or S?",
        steps: [
          "P is \\(3p^3\\), half filled.",
        ],
        answer: "P",
      },
      practiceSet: [
        { prompt: "Higher: K or Na?", answer: "Na" },
        { prompt: "Highest in period 3?", answer: "Ar" },
        { prompt: "Higher: Be or B?", answer: "Be" },
        { prompt: "Element with the highest value of all?", answer: "He" },
      ],
      pyqExampleId: "60080314-8c1f-427b-8b44-0a9c3392df95",
      traps: [
        {
          title: "N and O",
          body: "N is above O. The regular order with O above N is always printed.",
        },
        {
          title: "F stays on top",
          body: "The exception is only between N and O. F is higher than both.",
        },
        {
          title: "S and Se",
          body: "They are in one group, so Se is lower than S. An option exchanges only these two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecpt-affinity",
      name: "Electron gain enthalpy and electronegativity",
      intuition:
        "Both describe attraction for an electron. Electron gain enthalpy is for a free atom, electronegativity for an atom inside a bond.",
      definition:
        "- Electron gain enthalpy becomes more negative across a period and less negative down a group.\n" +
        "- Group 1 in kJ/mol: H \\(-73\\), Li \\(-60\\), Na \\(-53\\), K \\(-48\\).\n" +
        "- Cl is more negative than F, because F is so small that its electrons repel the new one.\n" +
        "- Noble gases have positive values.\n" +
        "- Electronegativity rises across a period and falls down a group. It is not a fixed value for an element.\n" +
        "- It goes with non-metallic character and against metallic character.\n" +
        "- Noble gases in kJ/mol: He +48, Ne +116, Ar +96, Kr +96, Xe +77. Neon is highest.\n" +
        "- Pauling values: Rb 0.8, Na 0.9, I 2.5, Cl 3.0.",
      visualizationSlug: "ssc-periodic-groups",
      formula: {
        label: "Pauling scale, top values",
        latex: "F\\,4.0>O\\,3.5>N\\,3.0",
      },
      authoredExample: {
        prompt: "Which has the most negative electron gain enthalpy: F, Cl, Br or I?",
        steps: [
          "The group trend gives F, but F is very small.",
        ],
        answer: "Cl",
      },
      selfCheckExample: {
        prompt: "Arrange N, P and F in increasing order of electronegativity.",
        steps: [
          "P is below N. F is to the right of N.",
        ],
        answer: "P < N < F",
      },
      practiceSet: [
        { prompt: "Most electronegative element?", answer: "F" },
        { prompt: "More negative: S or O?", answer: "S" },
        { prompt: "Sign for neon?", answer: "positive" },
        { prompt: "Down a group, electronegativity?", answer: "decreases" },
      ],
      pyqExampleId: "a5da98b5-74bb-40f7-87f0-6ca6573bea91",
      traps: [
        {
          title: "Direct or inverse",
          body: "Electronegativity rises with non-metallic character. Statements use the word \"inversely\" to turn it round.",
        },
        {
          title: "Constant value",
          body: "The electronegativity of an element depends on what it is bonded to, so \"constant\" is false.",
        },
        {
          title: "The incorrect statement",
          body: "Both halves of a trend can be reversed in one sentence. Check across and down separately.",
        },
      ],
    },
  ],
};
