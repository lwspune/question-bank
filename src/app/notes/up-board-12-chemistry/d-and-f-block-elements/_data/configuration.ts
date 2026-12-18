import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_DF_CONFIGURATION_NOTE: SubtopicNote = {
  subtopicName: "Electronic Configurations of the d-Block Elements",
  title: "Configurations of the Transition Elements and Their Ions",
  oneLineDefinition:
    "What makes an element a transition element, the general configuration of the d- and f-blocks, why chromium and copper break the filling order, and how to write the configuration and unpaired electrons of an ion.",
  whyItMatters:
    "11 questions, six of them from the 2026 paper. UP Board asked the configuration of chromium (2023, 2026) and of copper (2023, 2026), of the ions Cr³⁺ and Cu²⁺ (2026), and the number of unpaired electrons in Cu²⁺ as a one-mark MCQ (2025, 2026). It also asked what transition elements are, with the first series written out (2023), why scandium is a transition element but zinc is not (2024), why copper counts as one although its atom is d¹⁰ (2026), and the general configuration of the d- and f-blocks (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcdf-transition",
      name: "Transition elements and the general configuration",
      intuition:
        "A transition element is recognised by its d subshell: some room must be left in it, either in the neutral atom or in one of the ions the element commonly forms. If the d subshell is full in both, the element sits in the d-block but is not called a transition element.",
      definition:
        "- **Transition element:** an element whose atom, or whose ion in a common oxidation state, has an incompletely filled d subshell.\n" +
        "- **General outer configuration of the d-block:** \\((n-1)d^{1-10}\\,ns^{1-2}\\). Palladium is the one exception the book prints: \\(4d^{10}5s^0\\).\n" +
        "- **General outer configuration of the f-block:** \\((n-2)f^{1-14}\\,(n-1)d^{0-1}\\,ns^2\\).\n" +
        "- **First transition series (3d):** Sc 21, Ti 22, V 23, Cr 24, Mn 25, Fe 26, Co 27, Ni 28, Cu 29, Zn 30. All have the argon core with 4s¹ or 4s² outside; only Cr and Cu have 4s¹.\n" +
        "- **Scandium** (\\(3d^14s^2\\)) qualifies through its atom. **Copper** (\\(3d^{10}4s^1\\)) qualifies through Cu²⁺, which is \\(3d^9\\).\n" +
        "- **Zinc, cadmium and mercury** have \\((n-1)d^{10}ns^2\\): the d subshell is full in the atom and in the +2 ion, so they are not transition elements.",
      formula: {
        label: "General outer configuration of the d-block",
        latex: "(n-1)d^{1-10}\\,ns^{1-2}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "the outermost shell, for example 4 in the first series" },
          { symbol: "\\((n-1)d\\)", meaning: "the d orbitals of the shell below, holding 1 to 10 electrons" },
          { symbol: "\\(ns\\)", meaning: "the outermost s orbital, holding 1 or 2 electrons" },
        ],
      },
      authoredExample: {
        prompt: "Titanium (Z = 22) is [Ar]3d²4s² and cadmium (Z = 48) is [Kr]4d¹⁰5s². Which of them is a transition element? Give the reason.",
        steps: [
          "Definition: a transition element has an incomplete d subshell in the atom or in a common ion.",
          "Titanium: the atom has \\(3d^2\\), far from full. The d subshell is incomplete, so titanium is a transition element.",
          "Cadmium: the atom has \\(4d^{10}\\), full. Its only common ion, \\(\\text{Cd}^{2+}\\), loses the two 5s electrons and is still \\(4d^{10}\\).",
          "The d subshell is full in both, so cadmium is not a transition element.",
        ],
        answer: "Titanium is a transition element; cadmium is not, because it is d¹⁰ in the atom and in Cd²⁺",
      },
      selfCheckExample: {
        prompt: "Scandium forms only the ion Sc³⁺, which has no d electron at all. Why is scandium still called a transition element?",
        steps: [
          "The definition asks for an incomplete d subshell in the atom OR in an ion.",
          "The scandium atom is \\([\\text{Ar}]3d^14s^2\\): one electron in 3d, so the atom itself satisfies the definition.",
        ],
        answer: "Its atom has an incompletely filled 3d subshell (3d¹)",
      },
      practiceSet: [
        { prompt: "Write the outer configuration of vanadium (Z = 23).", answer: "\\([\\text{Ar}]3d^34s^2\\)" },
        { prompt: "Write the general outer configuration of the f-block elements.", answer: "\\((n-2)f^{1-14}\\,(n-1)d^{0-1}\\,ns^2\\)" },
        { prompt: "Why is mercury not counted as a transition element?", answer: "Its 5d subshell is full (5d¹⁰) in the atom and in Hg²⁺" },
        { prompt: "Which d-block element has no electron in its outermost s orbital?", answer: "Palladium, 4d¹⁰5s⁰" },
      ],
      pyqExampleId: "a52d5c14-bddd-41cd-a9e6-d6b37a372708",
      traps: [
        {
          title: "Judging by the atom alone",
          body: "Copper and silver have a full d subshell in the atom, yet both are transition elements because their +2 ions are d⁹. Always check the common ion before saying no.",
        },
        {
          title: "Giving half the reason for zinc",
          body: "Zinc is not a transition element because its 3d subshell is full in the atom AND in Zn²⁺. Mention both; the atom alone is not enough, since copper has a full atom too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcdf-crcu",
      name: "The chromium and copper exceptions",
      intuition:
        "The 3d and 4s orbitals of the first series are very close in energy. When moving one electron from 4s to 3d gives a half-filled (d⁵) or completely filled (d¹⁰) d set, the atom does it, because those sets are extra stable. Chromium and copper are the two places in the series where this happens.",
      definition:
        "- **Expected** by the filling order: Cr \\(3d^44s^2\\), Cu \\(3d^94s^2\\).\n" +
        "- **Actual:** Cr \\([\\text{Ar}]3d^54s^1\\) (half-filled 3d); Cu \\([\\text{Ar}]3d^{10}4s^1\\) (completely filled 3d).\n" +
        "- **Reason:** the energy gap between 3d and 4s is small, and half-filled and completely filled sets of orbitals are relatively more stable (symmetrical distribution and greater exchange energy).\n" +
        "- When the paper says \"write the electronic configuration\", give the full form first, \\(1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,3d^{10}\\,4s^1\\) for copper, then the short form with [Ar]. Note that 3d is written before 4s once the shell is complete.\n" +
        "- The same thing happens lower in the table: molybdenum, below chromium, is \\([\\text{Kr}]4d^55s^1\\).",
      formula: {
        label: "The two exceptions of the 3d series",
        latex: "\\text{Cr: }[\\text{Ar}]\\,3d^5\\,4s^1 \\qquad \\text{Cu: }[\\text{Ar}]\\,3d^{10}\\,4s^1",
      },
      authoredExample: {
        prompt: "Write the full electronic configuration of copper (Z = 29) and give the reason it is not the one expected from the filling order.",
        steps: [
          "After the argon core (18 electrons), 11 electrons are left for 3d and 4s.",
          "Filling order would give \\(3d^94s^2\\).",
          "Moving one 4s electron into 3d completes the 3d set (\\(3d^{10}\\)), which is extra stable, and the 3d and 4s energies are close enough for this to happen.",
          "Full form: \\(1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,3d^{10}\\,4s^1\\); short form \\([\\text{Ar}]3d^{10}4s^1\\).",
        ],
        answer: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹⁰ 4s¹, because a completely filled 3d subshell is extra stable",
      },
      selfCheckExample: {
        prompt: "Molybdenum (Z = 42) is [Kr]4d⁵5s¹, not [Kr]4d⁴5s². Which 3d element behaves the same way, and why?",
        steps: [
          "Molybdenum has a half-filled 4d set with a single 5s electron.",
          "Chromium, directly above it in group 6, does the same with 3d⁵4s¹: a half-filled d set is extra stable.",
        ],
        answer: "Chromium, because a half-filled d subshell is extra stable",
      },
      practiceSet: [
        { prompt: "Which two elements of the first transition series have only one 4s electron?", answer: "Chromium and copper" },
        { prompt: "Which element of the first transition series has the outer configuration 3d⁵4s²?", answer: "Manganese (Z = 25)" },
        { prompt: "Write the short form of the configuration of iron (Z = 26).", answer: "\\([\\text{Ar}]3d^64s^2\\)" },
      ],
      pyqExampleId: "4c08aed6-0076-4e9f-a385-3305092a7979",
      traps: [
        {
          title: "Writing the filling-order answer",
          body: "3d⁴4s² for chromium and 3d⁹4s² for copper are the expected configurations, not the actual ones. The paper gives the mark only for 3d⁵4s¹ and 3d¹⁰4s¹ with the stability reason.",
        },
        {
          title: "Leaving out the reason",
          body: "When the question says \"write and explain\", the configuration alone earns half. Add one line: half-filled and completely filled d sets are extra stable, and the 3d and 4s energies are close.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcdf-ions",
      name: "Configurations and unpaired electrons of ions",
      intuition:
        "An atom of the first series loses its 4s electrons before any 3d electron. So a 3d ion with a charge of +2 or more has no 4s electron left, and counting its d electrons is a one-line sum. The unpaired electrons then follow from filling the five d orbitals singly first.",
      definition:
        "- To form an ion, remove the 4s electrons first, then as many 3d electrons as the charge still needs.\n" +
        "- For a 3d ion of charge +2 or more, the number of 3d electrons is \\(Z - 18 - \\text{charge}\\).\n" +
        "- Start from the true atom: chromium is \\(3d^54s^1\\) and copper \\(3d^{10}4s^1\\), so each loses only one 4s electron before 3d electrons go.\n" +
        "- **Unpaired electrons** (Hund's rule, five d orbitals): \\(d^1\\) to \\(d^5\\) are all unpaired; \\(d^6\\) has 4, \\(d^7\\) 3, \\(d^8\\) 2, \\(d^9\\) 1; \\(d^0\\) and \\(d^{10}\\) have none.",
      formula: {
        label: "3d electrons in a 3d ion of charge +2 or more",
        latex: "n_{3d} = Z - 18 - \\text{charge}",
        symbols: [
          { symbol: "\\(Z\\)", meaning: "atomic number of the metal" },
          { symbol: "\\(18\\)", meaning: "electrons in the argon core" },
        ],
      },
      authoredExample: {
        prompt: "Write the configurations of Mn²⁺ (Z = 25) and Ni²⁺ (Z = 28), and give the number of unpaired electrons in each.",
        steps: [
          "Mn is \\([\\text{Ar}]3d^54s^2\\). Removing the two 4s electrons gives \\(\\text{Mn}^{2+} = [\\text{Ar}]3d^5\\). Check: \\(25 - 18 - 2 = 5\\).",
          "Five electrons in five d orbitals, one in each: 5 unpaired.",
          "Ni is \\([\\text{Ar}]3d^84s^2\\). Removing the two 4s electrons gives \\(\\text{Ni}^{2+} = [\\text{Ar}]3d^8\\). Check: \\(28 - 18 - 2 = 8\\).",
          "Eight electrons in five orbitals: three pairs and two single electrons, so 2 unpaired.",
        ],
        answer: "Mn²⁺ = [Ar]3d⁵ (5 unpaired); Ni²⁺ = [Ar]3d⁸ (2 unpaired)",
      },
      selfCheckExample: {
        prompt: "How many unpaired electrons does Ti³⁺ (Z = 22) have?",
        steps: [
          "\\(22 - 18 - 3 = 1\\), so \\(\\text{Ti}^{3+}\\) is \\([\\text{Ar}]3d^1\\).",
          "A single d electron is unpaired.",
        ],
        answer: "One unpaired electron",
      },
      practiceSet: [
        { prompt: "Write the configuration of Fe³⁺ (Z = 26).", answer: "\\([\\text{Ar}]3d^5\\)" },
        { prompt: "Which has more unpaired electrons, V³⁺ (Z = 23) or Co²⁺ (Z = 27)?", answer: "Co²⁺: it is 3d⁷ with 3 unpaired, against 3d² with 2 for V³⁺" },
        { prompt: "How many unpaired electrons does Zn²⁺ (Z = 30) have?", answer: "None: it is 3d¹⁰" },
      ],
      pyqExampleId: "e6397a62-064c-4362-b9d9-d0332584edf4",
      traps: [
        {
          title: "Taking 3d electrons off before 4s",
          body: "Fe²⁺ is [Ar]3d⁶, not [Ar]3d⁴4s². The outer 4s electrons always leave first.",
        },
        {
          title: "Counting all d electrons as unpaired",
          body: "Up to d⁵ every electron is unpaired; after that they pair. A d⁸ ion has two unpaired electrons, not eight.",
        },
      ],
    },
  ],
};
