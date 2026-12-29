import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_PT_IONISATION_NOTE: SubtopicNote = {
  subtopicName: "Ionisation Enthalpy",
  title: "Ionisation Enthalpy",
  oneLineDefinition:
    "Energy to remove an electron, down a group and across a period.",
  whyItMatters:
    "2 questions, from 2022 and 2023. One needs the trend, the other needs the exception.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccpt-group",
      name: "Trend down a group",
      intuition:
        "Each step down adds a shell. The outer electron is farther away and better shielded, so it leaves more easily.",
      definition:
        "- **Down a group**: atomic radius rises, ionisation enthalpy falls.\n" +
        "- Alkali metals: Li > Na > K > Rb > Cs.\n" +
        "- **Shielding**: inner electrons hide part of the nuclear charge.\n" +
        "- Electronegativity falls down a group as well, and metallic character rises.\n" +
        "- Atomic numbers of group 1: 3, 11, 19, 37, 55.",
      visualizationSlug: "atom-periodic-trends",
      formula: {
        label: "Group 1",
        latex: "\\mathrm{IE:\\ Li>Na>K>Rb>Cs}",
      },
      authoredExample: {
        prompt: "Elements P, Q and R have atomic numbers 9, 17 and 35. Which has the lowest ionisation enthalpy?",
        steps: [
          "They are F, Cl and Br, all in group 17.",
          "It falls down the group.",
        ],
        answer: "R (bromine)",
      },
      selfCheckExample: {
        prompt: "Arrange Mg, Ba and Ca in rising order of ionisation enthalpy.",
        steps: [
          "All are in group 2. The lowest one in the group comes first.",
        ],
        answer: "Ba < Ca < Mg",
      },
      practiceSet: [
        { prompt: "Group of the element with Z = 37?", answer: "1" },
        { prompt: "Larger atom: K or Rb?", answer: "Rb" },
        { prompt: "Easier to ionise: Na or Cs?", answer: "Cs" },
        { prompt: "More metallic: Be or Sr?", answer: "Sr" },
      ],
      pyqExampleId: "0b3bf795-2be7-446d-876c-444a9829d40b",
      traps: [
        {
          title: "Higher atomic number, higher value",
          body: "A larger nuclear charge would raise the value, but the extra shells matter more. In a group it falls as \\(Z\\) rises.",
        },
        {
          title: "Spot the group first",
          body: "19, 37 and 55 differ by 18 and 18. Such gaps mean the same group, so the period trend is not needed.",
        },
        {
          title: "The middle one",
          body: "The right statement was about Y, the middle element. If a statement about the highest or the lowest is wrong, check the one in between.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccpt-period",
      name: "Trend across a period and its breaks",
      intuition:
        "Across a period the nuclear charge grows while the shell stays the same. Full and half-full subshells are a little harder to break, and that makes two breaks.",
      definition:
        "- **Across a period**: ionisation enthalpy rises in general.\n" +
        "- Break 1: Be > B. In B the electron leaves from 2p, which is higher than 2s.\n" +
        "- Break 2: N > O. N has a half-filled 2p³, and in O two electrons share one orbital.\n" +
        "- Period 2: Li < B < Be < C < O < N < F < Ne.\n" +
        "- Period 3 has the same breaks: Mg > Al and P > S.",
      formula: {
        label: "Second period",
        latex: "\\mathrm{Li<B<Be<C<O<N<F<Ne}",
      },
      authoredExample: {
        prompt: "Arrange Na, Al, Mg and Si in rising order of first ionisation enthalpy.",
        steps: [
          "General rise: Na, Mg, Al, Si.",
          "Break: Mg (full 3s) is above Al.",
        ],
        answer: "Na < Al < Mg < Si",
      },
      selfCheckExample: {
        prompt: "Which has the higher first ionisation enthalpy, P or S?",
        steps: [
          "P has a half-filled 3p set.",
        ],
        answer: "P",
      },
      practiceSet: [
        { prompt: "Higher: O or N?", answer: "N" },
        { prompt: "Lowest in period 2?", answer: "Li" },
        { prompt: "Highest in period 2?", answer: "Ne" },
        { prompt: "Higher second ionisation enthalpy: Na or Mg?", answer: "Na" },
      ],
      pyqExampleId: "5a9bee65-5c46-4d5e-bed3-5e79cd29529f",
      traps: [
        {
          title: "The smooth order",
          body: "Li < Be < B < C is the order without the break, and it is printed as an option.",
        },
        {
          title: "Wrong place for the break",
          body: "Only Be and B change places. Li remains the lowest in the row.",
        },
        {
          title: "Second ionisation",
          body: "After one electron has left, the picture changes. \\(\\mathrm{Na^+}\\) has a noble gas shell, so the second value for sodium is very high.",
        },
      ],
    },
  ],
};
