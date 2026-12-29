import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_PT_SIZE_NOTE: SubtopicNote = {
  subtopicName: "Atomic and Ionic Size",
  title: "Atomic and Ionic Size",
  oneLineDefinition:
    "How the radius of atoms and ions changes across a period, down a group, and with charge.",
  whyItMatters:
    "9 questions: 4 from KEAM Pharmacy and 5 from KEAM Engineering (2 from 2024). For ions, count the electrons before comparing.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecpt-atom",
      name: "Atomic radius",
      intuition:
        "Across a period the nucleus pulls harder on the same shell. Down a group a new shell is added.",
      definition:
        "- Left to right in a period: radius falls.\n" +
        "- Down a group: radius rises.\n" +
        "- Diagonal pairs are close. Metallic radii in pm: B 88, Be 111, Al 143, Li 152, Mg 160.\n" +
        "- Noble gas radii are van der Waals radii, so do not compare them with covalent radii.\n" +
        "- The largest atoms are at the lower left: caesium.",
      visualizationSlug: "atom-periodic-trends",
      formula: {
        label: "Pull on outer electrons",
        latex: "Z_{eff}=Z-\\sigma",
      },
      authoredExample: {
        prompt: "Arrange Na, Al, Cl and K in increasing order of radius.",
        steps: [
          "Period 3: Cl, Al, Na with rising radius. K is below Na.",
        ],
        answer: "Cl < Al < Na < K",
      },
      selfCheckExample: {
        prompt: "Which is larger: S or O?",
        steps: [
          "Same group, and S is one period below.",
        ],
        answer: "S",
      },
      practiceSet: [
        { prompt: "Largest atom of period 3 (no noble gas)?", answer: "Na" },
        { prompt: "Smallest: Li, Be, B?", answer: "B" },
        { prompt: "Down group 1: radius?", answer: "increases" },
        { prompt: "Mg or Ca larger?", answer: "Ca" },
      ],
      pyqExampleId: "05ef2c82-f637-4859-a002-ab0664ec3380",
      traps: [
        {
          title: "Li and Mg",
          body: "Mg (160 pm) is larger than Li (152 pm), although it lies further to the right. One full shell more wins.",
        },
        {
          title: "Read least or largest",
          body: "The two ends of the row are both options. Underline the word in the stem.",
        },
        {
          title: "More electrons is not larger",
          body: "Fluorine has more electrons than boron but is smaller, because the shell is the same and the nucleus is stronger.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecpt-ion",
      name: "Ions and isoelectronic species",
      intuition:
        "Losing electrons makes a particle smaller, gaining makes it larger. With equal electrons, only the nuclear charge decides.",
      definition:
        "- Cation \\(<\\) its atom \\(<\\) its anion.\n" +
        "- **Isoelectronic**: the same number of electrons.\n" +
        "- 10 electrons: \\(\\mathrm{N^{3-},O^{2-},F^-,Na^+,Mg^{2+},Al^{3+}}\\).\n" +
        "- 18 electrons: \\(\\mathrm{P^{3-},S^{2-},Cl^-,K^+,Ca^{2+},Sc^{3+}}\\).\n" +
        "- In such a series the radius falls as \\(Z\\) rises.",
      formula: {
        label: "Electrons in an ion",
        latex: "\\text{electrons}=Z-\\text{charge}",
      },
      authoredExample: {
        prompt: "Arrange \\(\\mathrm{S^{2-}}\\), \\(\\mathrm{Cl^-}\\), \\(\\mathrm{K^+}\\) and \\(\\mathrm{Ca^{2+}}\\) in decreasing order of size.",
        steps: [
          "All have 18 electrons. \\(Z\\) is 16, 17, 19, 20.",
        ],
        answer: "\\(\\mathrm{S^{2-}}\\) > \\(\\mathrm{Cl^-}\\) > \\(\\mathrm{K^+}\\) > \\(\\mathrm{Ca^{2+}}\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(\\mathrm{Sc^{2+}}\\) isoelectronic with argon?",
        steps: [
          "\\(21-2=19\\) electrons.",
        ],
        answer: "No, \\(\\mathrm{Sc^{3+}}\\) is",
      },
      practiceSet: [
        { prompt: "Electrons in \\(\\mathrm{O^{2-}}\\)?", answer: "10" },
        { prompt: "Larger: \\(\\mathrm{Fe^{2+}}\\) or \\(\\mathrm{Fe^{3+}}\\)?", answer: "\\(\\mathrm{Fe^{2+}}\\)" },
        { prompt: "Largest of \\(\\mathrm{N^{3-}}\\), \\(\\mathrm{O^{2-}}\\), \\(\\mathrm{F^-}\\)?", answer: "\\(\\mathrm{N^{3-}}\\)" },
        { prompt: "Smaller: Na or \\(\\mathrm{Na^+}\\)?", answer: "\\(\\mathrm{Na^+}\\)" },
      ],
      pyqExampleId: "42d0ec64-d46f-467c-a5f1-808718126c8c",
      traps: [
        {
          title: "Charge or nuclear charge",
          body: "In a series of equal electrons the most positive ion is the smallest and the most negative the largest.",
        },
        {
          title: "Scandium",
          body: "\\(\\mathrm{Sc^{2+}}\\) has 19 electrons, \\(\\mathrm{Sc^{3+}}\\) has 18. Options use the wrong charge on purpose.",
        },
        {
          title: "Two periods in one set",
          body: "\\(\\mathrm{Mg^{2+}}\\) has 10 electrons and \\(\\mathrm{Ca^{2+}}\\) has 18. Equal charge does not mean equal electrons.",
        },
      ],
    },
  ],
};
