import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_NU_COMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Atomic Masses and Composition of the Nucleus",
  title: "Nucleons, the Neutron, Isotopes and Isobars",
  oneLineDefinition:
    "A nucleus is built of Z protons and A − Z neutrons, its mass is measured in atomic mass units (1 u is one twelfth of a carbon-12 atom), and nuclides that share Z, A or N are called isotopes, isobars and isotones.",
  whyItMatters:
    "2 questions, both one line each in the paper: a 2025 fill in the blank on who discovered the neutron, and a 2026 written question asking you to define isobars and radioactivity. Each needs the exact name or the exact condition, so learn the definitions word for word with one example.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpnu-nucleons",
      name: "Protons, neutrons and the atomic mass unit",
      intuition:
        "Atoms are far too light to weigh in kilograms, so the masses are compared with one carbon-12 atom cut into twelve equal shares. A proton and a neutron each weigh a little more than one share, and that is why most atomic masses sit close to whole numbers.",
      definition:
        "- **Atomic mass unit:** \\(1\\ \\text{u}\\) is one twelfth of the mass of a \\({}^{12}\\text{C}\\) atom, \\(1.660539 \\times 10^{-27}\\) kg.\n" +
        "- **Proton:** mass 1.00727 u, charge \\(+e\\), stable when free.\n" +
        "- **Neutron:** mass 1.00866 u, no charge, slightly heavier than the proton. A free neutron is unstable: it breaks into a proton, an electron and an antineutrino, with a mean life of about 1000 s. Inside a nucleus it is stable.\n" +
        "- **Discovery of the neutron:** **James Chadwick, 1932.** Beryllium struck by alpha particles gave out a neutral radiation; Chadwick showed it was a stream of neutral particles with nearly the mass of a proton. He received the Nobel Prize in Physics in 1935.\n" +
        "- **Counting:** \\(Z\\) protons, \\(N\\) neutrons, mass number \\(A = Z + N\\). Protons and neutrons together are **nucleons**. A nuclide is written \\({}^{A}_{Z}X\\).\n" +
        "- The atomic mass of an element is the mean of its isotopes' masses, each weighted by how common it is.",
      formula: {
        label: "Mass number and neutron number",
        latex: "A = Z + N, \\qquad N = A - Z, \\qquad 1\\ \\text{u} = 1.660539 \\times 10^{-27}\\ \\text{kg}",
        symbols: [
          { symbol: "\\(Z\\)", meaning: "atomic number: how many protons" },
          { symbol: "\\(N\\)", meaning: "neutron number" },
          { symbol: "\\(A\\)", meaning: "mass number: how many nucleons in all" },
        ],
      },
      authoredExample: {
        prompt:
          "Magnesium is a mix of three isotopes: 23.99 u (79%), 24.99 u (10%) and 25.98 u (11%). Find the atomic mass of magnesium.",
        steps: [
          "Given: masses 23.99 u, 24.99 u and 25.98 u with shares 79%, 10% and 11%.",
          "Formula: atomic mass \\(= \\dfrac{79 \\times 23.99 + 10 \\times 24.99 + 11 \\times 25.98}{100}\\).",
          "Substitution: \\(\\dfrac{1895.21 + 249.90 + 285.78}{100} = \\dfrac{2430.89}{100}\\).",
          "Answer: about 24.31 u. The mixture is why the value is not a whole number.",
        ],
        answer: "About 24.31 u",
      },
      selfCheckExample: {
        prompt: "How many protons, neutrons and nucleons does \\({}^{39}_{19}\\text{K}\\) have?",
        steps: ["Protons \\(Z = 19\\). Nucleons \\(A = 39\\). Neutrons \\(N = 39 - 19 = 20\\)."],
        answer: "19 protons, 20 neutrons, 39 nucleons",
      },
      practiceSet: [
        { prompt: "Is a free neutron stable? What does it break into?", answer: "No. It breaks into a proton, an electron and an antineutrino, with a mean life of about 1000 s" },
        { prompt: "Which is heavier, a proton or a neutron?", answer: "The neutron: 1.00866 u against 1.00727 u" },
        { prompt: "What did beryllium give out when struck by alpha particles in Chadwick's experiment?", answer: "A neutral radiation, which turned out to be neutrons" },
        { prompt: "What is one atomic mass unit, in kilogram?", answer: "\\(1.660539 \\times 10^{-27}\\) kg, one twelfth of a carbon-12 atom" },
      ],
      pyqExampleId: "a46ee61f-a5bd-44d0-aa10-140ab06dfa65",
      traps: [
        {
          title: "Rutherford named for the neutron",
          body: "Rutherford's scattering experiment found the nucleus. The neutron was found by Chadwick, in 1932. A fill in the blank wants the surname spelt right.",
        },
        {
          title: "Mass number read as the number of protons",
          body: "A counts protons AND neutrons. The number of protons is Z, the lower number; the neutrons are A − Z.",
        },
        {
          title: "1 u taken as a hydrogen atom",
          body: "The atomic mass unit is defined from carbon-12: one twelfth of one \\({}^{12}\\text{C}\\) atom. A hydrogen atom is 1.00783 u, not exactly 1 u.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpnu-nuclide-families",
      name: "Isotopes, isobars and isotones",
      intuition:
        "Compare two nuclides by asking which number they share. Share the protons and they are the same element (isotopes). Share only the total of nucleons and they are different elements of the same mass (isobars). Share only the neutrons and they are isotones.",
      definition:
        "- **Isotopes:** same atomic number Z, different neutron number N, so different A. Same electrons, so the same chemistry and the same place in the periodic table: \\({}^{12}_{6}\\text{C}\\) and \\({}^{14}_{6}\\text{C}\\).\n" +
        "- **Isobars:** same mass number A, different Z, so different elements: \\({}^{40}_{18}\\text{Ar}\\) and \\({}^{40}_{20}\\text{Ca}\\); the book's pair is \\({}^{3}_{1}\\text{H}\\) and \\({}^{3}_{2}\\text{He}\\).\n" +
        "- **Isotones:** same neutron number N, different Z: \\({}^{13}_{6}\\text{C}\\) and \\({}^{14}_{7}\\text{N}\\), each with 7 neutrons.\n" +
        "- **Radioactivity** (asked with isobars in 2026): the spontaneous decay of an unstable nucleus, giving out alpha or beta particles or gamma rays. It is taught on the Radioactivity page of this chapter.",
      table: {
        columns: ["Name", "What is the same", "What differs", "A pair to quote"],
        rows: [
          { cells: ["Isotopes", "Atomic number Z", "Neutron number N and mass number A", "¹²C and ¹⁴C"] },
          {
            cells: ["Isobars", "Mass number A", "Atomic number Z and neutron number N", "⁴⁰Ar and ⁴⁰Ca, or ³H and ³He"],
            noteAmber: "Board 2026 asked for the definition of isobars, together with radioactivity.",
          },
          { cells: ["Isotones", "Neutron number N", "Atomic number Z and mass number A", "¹³C and ¹⁴N"] },
          { cells: ["Chemistry", "Isotopes: the same element", "Isobars and isotones: different elements", "¹²C and ¹⁴C both burn to carbon dioxide"] },
        ],
      },
      selfCheckExample: {
        prompt: "Are \\({}^{40}_{18}\\text{Ar}\\) and \\({}^{40}_{20}\\text{Ca}\\) isotopes, isobars or isotones? Give the reason.",
        steps: ["Both have A = 40, but Z is 18 and 20, and N is 22 and 20."],
        answer: "Isobars: the same mass number, different atomic numbers",
      },
      practiceSet: [
        { prompt: "Show that \\({}^{13}_{6}\\text{C}\\) and \\({}^{14}_{7}\\text{N}\\) are isotones.", answer: "\\(13 - 6 = 7\\) and \\(14 - 7 = 7\\): the same neutron number" },
        { prompt: "How many neutrons do \\({}^{12}_{6}\\text{C}\\) and \\({}^{14}_{6}\\text{C}\\) each have?", answer: "6 and 8" },
        { prompt: "Why do two isotopes of an element have the same chemical properties?", answer: "They have the same number of protons, so the same number of electrons" },
      ],
      pyqExampleId: "85e4eed6-e1ea-4861-994a-ae214e5dd0c0",
      traps: [
        {
          title: "Isobars defined as the same element",
          body: "Isobars have the same mass number but DIFFERENT atomic numbers, so they are different elements. The same element with a different mass is an isotope.",
        },
        {
          title: "A definition without its condition",
          body: "Writing only an example, or only \"same mass\", loses the mark. State what is the same AND what differs, then give one pair.",
        },
        {
          title: "Isotones and isotopes mixed up",
          body: "Isotones share the number of neutrons (the n in isotoNe). Isotopes share the number of protons (the p in isotoPe).",
        },
      ],
    },
  ],
};
