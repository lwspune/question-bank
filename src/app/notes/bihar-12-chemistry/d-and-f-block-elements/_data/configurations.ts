import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_DF_CONFIGURATIONS_NOTE: SubtopicNote = {
  subtopicName: "Electronic Configurations of the d-Block Elements",
  title: "Electronic Configurations and Unpaired Electrons",
  oneLineDefinition:
    "The d-block elements have the general configuration (n−1)d¹⁻¹⁰ ns¹⁻²; Cr and Cu break the pattern for half-filled and filled d subshells, and an ion loses its 4s electrons before its 3d electrons.",
  whyItMatters:
    "5 questions, all MCQs: one each from 2023, 2025 and 2026 and two from 2024. They ask the configuration of Cu²⁺ (2023) and of copper (2025), the unpaired electrons in Cu²⁺ and which ion has the most unpaired electrons (2024), and the atomic number of an element whose +3 ion is [Ar]3d⁴ (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhcdf-config",
      name: "Writing configurations of atoms and ions",
      intuition:
        "The 4s orbital fills before 3d, but once the 3d orbitals hold electrons they drop below 4s in energy. So when an atom becomes an ion, the 4s electrons leave first.",
      definition:
        "- **General configuration:** \\((n-1)d^{1-10}\\,ns^{1-2}\\).\n" +
        "- **Exceptions:** Cr is \\([\\text{Ar}]\\,3d^5 4s^1\\) (half-filled d), Cu is \\([\\text{Ar}]\\,3d^{10} 4s^1\\) (filled d): half-filled and filled subshells are extra stable.\n" +
        "- **Ions:** remove the 4s electrons first, then 3d. Fe \\([\\text{Ar}]\\,3d^6 4s^2\\) → Fe²⁺ \\(3d^6\\) → Fe³⁺ \\(3d^5\\).\n" +
        "- **Working back from an ion:** electrons in the ion + its charge = Z.",
      formula: {
        label: "Atomic number from an ion",
        latex: "Z = \\text{electrons in the ion} + \\text{charge on the ion}",
      },
      authoredExample: {
        prompt: "A transition metal ion M²⁺ has the configuration [Ar]3d⁶. Find the atomic number and name the metal.",
        steps: [
          "Electrons in M²⁺ = 18 + 6 = 24.",
          "Z = 24 + 2 = 26.",
          "The atom is \\([\\text{Ar}]\\,3d^6 4s^2\\): iron.",
        ],
        answer: "Z = 26, iron",
      },
      selfCheckExample: {
        prompt: "Write the configuration of Cr³⁺ (Z = 24).",
        steps: ["Cr is \\([\\text{Ar}]\\,3d^5 4s^1\\); remove 4s¹ and two 3d electrons."],
        answer: "[Ar]3d³",
      },
      practiceSet: [
        { prompt: "Write the configuration of chromium (Z = 24).", answer: "[Ar]3d⁵4s¹" },
        { prompt: "Write the configuration of Zn²⁺ (Z = 30).", answer: "[Ar]3d¹⁰" },
        { prompt: "Which electrons does Fe lose first when it forms Fe²⁺?", answer: "The two 4s electrons" },
      ],
      pyqExampleId: "0dd088a0-f60a-4ac0-84ab-c5c70b6b43c3",
      traps: [
        {
          title: "Copper as 3d⁹4s²",
          body: "Copper is [Ar]3d¹⁰4s¹: a filled 3d subshell is more stable. The same logic makes Cr 3d⁵4s¹.",
        },
        {
          title: "Removing 3d electrons first",
          body: "Ions lose the 4s electrons FIRST. Cu²⁺ is [Ar]3d⁹, not 3d⁸4s¹.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcdf-unpaired",
      name: "Counting unpaired electrons",
      intuition:
        "Electrons fill the five d orbitals one at a time before any pairing (Hund's rule). So d¹ to d⁵ have that many unpaired electrons, and after d⁵ each new electron pairs one off.",
      definition:
        "- Five d orbitals: \\(d^1\\) to \\(d^5\\) give 1 to 5 unpaired; \\(d^6\\) 4, \\(d^7\\) 3, \\(d^8\\) 2, \\(d^9\\) 1, \\(d^{10}\\) 0.\n" +
        "- Rule for \\(d^n\\) with \\(n > 5\\): unpaired = \\(10 - n\\).\n" +
        "- The most unpaired electrons, 5, belong to \\(d^5\\) ions: Mn²⁺ and Fe³⁺.",
      formula: {
        label: "Unpaired electrons in dⁿ",
        latex: "\\text{unpaired} = n \\ (n \\le 5), \\qquad 10 - n \\ (n > 5)",
      },
      authoredExample: {
        prompt: "How many unpaired electrons are there in Co²⁺ (Z = 27)?",
        steps: [
          "Co is \\([\\text{Ar}]\\,3d^7 4s^2\\); Co²⁺ is \\(3d^7\\).",
          "\\(n = 7 > 5\\): unpaired = 10 − 7 = 3.",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "Which has more unpaired electrons, Ni²⁺ (3d⁸) or Cr³⁺ (3d³)?",
        steps: ["Ni²⁺: 10 − 8 = 2. Cr³⁺: 3."],
        answer: "Cr³⁺ (3 against 2)",
      },
      practiceSet: [
        { prompt: "How many unpaired electrons does Mn²⁺ (Z = 25) have?", answer: "5 (3d⁵)" },
        { prompt: "How many unpaired electrons does Zn²⁺ have?", answer: "None (3d¹⁰)" },
      ],
      pyqExampleId: "077c464c-0a8b-4c66-8e14-15ef5f94d947",
      traps: [
        {
          title: "Counting all d electrons as unpaired",
          body: "Past d⁵ the electrons start pairing: d⁸ has only 2 unpaired, not 8.",
        },
      ],
    },
  ],
};
