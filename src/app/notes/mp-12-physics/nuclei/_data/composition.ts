import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_NU_COMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Atomic Masses and Composition of the Nucleus",
  title: "Atomic Mass Unit, Nucleons, Isotopes and Isobars",
  oneLineDefinition:
    "Nuclear masses are measured in atomic mass units (1 u is one twelfth of a carbon-12 atom, about 1.66 × 10⁻²⁷ kg); a nucleus holds Z protons and A − Z neutrons, and nuclides are isotopes when Z is the same, isobars when A is the same and isotones when N is the same.",
  whyItMatters:
    "4 questions, three from 2023 and one from 2024. Two are one-mark MCQs: the mass of a neutron in kilogram (2023) and naming tritium and helium-3 as isobars (2024). The 2023 written question asked what isotopes are, with two isotopes of hydrogen, and its OR asked what an isobar is, with an example. So learn each definition with its condition and one example from the book.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppnu-masses",
      name: "The atomic mass unit and the masses of the nucleons",
      intuition:
        "A kilogram is far too big to weigh an atom, so physicists pick a tiny unit of their own: one twelfth of a carbon-12 atom. On that scale a proton and a neutron each weigh just over 1 u, which is why atomic masses come out close to whole numbers.",
      definition:
        "- **Atomic mass unit:** \\(1\\ \\text{u} = \\dfrac{1}{12}\\) of the mass of one \\({}^{12}\\text{C}\\) atom \\(= 1.660539 \\times 10^{-27}\\) kg.\n" +
        "- **Proton:** \\(m_p = 1.00727\\) u \\(= 1.67262 \\times 10^{-27}\\) kg, charge \\(+e\\), stable.\n" +
        "- **Neutron:** \\(m_n = 1.00866\\) u \\(= 1.6749 \\times 10^{-27}\\) kg, no charge. Discovered by **James Chadwick in 1932** (Nobel Prize 1935). A free neutron is unstable, with a mean life of about 1000 s; inside a nucleus it is stable.\n" +
        "- **Electron:** \\(m_e = 0.00055\\) u, so the hydrogen atom (1.00783 u) is a proton plus one electron.\n" +
        "- **Nucleons:** protons and neutrons. \\(Z\\) = protons, \\(N\\) = neutrons, \\(A = Z + N\\) = nucleons. A nuclide is written \\({}^{A}_{Z}X\\).\n" +
        "- **Average atomic mass** of an element = the abundance-weighted mean of its isotopes' masses.",
      formula: {
        label: "Atomic mass unit and mass number",
        latex: "1\\ \\text{u} = \\frac{\\text{mass of one } {}^{12}\\text{C atom}}{12} = 1.660539 \\times 10^{-27}\\ \\text{kg}, \\qquad A = Z + N",
        symbols: [
          { symbol: "\\(Z\\)", meaning: "atomic number, the number of protons" },
          { symbol: "\\(N\\)", meaning: "neutron number" },
          { symbol: "\\(A\\)", meaning: "mass number, the number of nucleons" },
        ],
      },
      authoredExample: {
        prompt:
          "Chlorine has two isotopes of masses 34.98 u and 36.98 u, with relative abundances 75.4% and 24.6%. Find the average atomic mass of chlorine.",
        steps: [
          "Given: \\(m_1 = 34.98\\) u at 75.4%, \\(m_2 = 36.98\\) u at 24.6%.",
          "Formula: average mass \\(= \\dfrac{75.4\\,m_1 + 24.6\\,m_2}{100}\\).",
          "Substitution: \\(\\dfrac{75.4 \\times 34.98 + 24.6 \\times 36.98}{100} = \\dfrac{2637.49 + 909.71}{100}\\).",
          "Answer: about 35.47 u, which is why chlorine's atomic mass is not a whole number.",
        ],
        answer: "About 35.47 u",
      },
      selfCheckExample: {
        prompt: "Taking \\(m_n = 1.00866\\) u and \\(m_e = 0.00055\\) u, about how many times heavier is a neutron than an electron?",
        steps: ["\\(\\dfrac{1.00866}{0.00055} \\approx 1834\\)."],
        answer: "About 1834 times",
      },
      practiceSet: [
        { prompt: "Who discovered the neutron, and in which year?", answer: "James Chadwick, in 1932" },
        { prompt: "What is the mean life of a free neutron?", answer: "About 1000 s; a free neutron decays into a proton, an electron and an antineutrino" },
        { prompt: "How many protons and how many neutrons are there in \\({}^{16}_{8}\\text{O}\\)?", answer: "8 protons and 8 neutrons" },
        { prompt: "Define the atomic mass unit.", answer: "One twelfth of the mass of one carbon-12 atom" },
      ],
      pyqExampleId: "39b8754d-53c2-4db8-8df2-99d7d61d0388",
      traps: [
        {
          title: "The power of ten in the neutron's mass",
          body: "The options carry the same digits and differ only in the power of ten, so learn a nucleon's mass in kilogram WITH its power, as given above. The electron's mass is written with a power four lower, and a mass in grams with a power three higher: these are the options a hurried student picks.",
        },
        {
          title: "A neutron lighter than a proton",
          body: "The neutron is slightly HEAVIER: 1.00866 u against 1.00727 u for the proton.",
        },
        {
          title: "1 u from the hydrogen atom",
          body: "1 u is defined as one twelfth of a carbon-12 ATOM, not the mass of a hydrogen atom or of a proton.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppnu-isotopes",
      name: "Isotopes, isobars and isotones",
      intuition:
        "Three questions sort any pair of nuclides: do they have the same number of protons, the same total of nucleons, or the same number of neutrons? Same protons means the same element, so isotopes behave alike in chemistry; isobars are different elements that happen to weigh the same.",
      definition:
        "- **Isotopes:** nuclides of the same element, with the **same Z but different N** (so different A). Their electrons are the same, so their chemical properties are the same and they sit in the same place in the periodic table.\n" +
        "- Hydrogen has three isotopes: protium \\({}^{1}_{1}\\text{H}\\), deuterium \\({}^{2}_{1}\\text{H}\\) (one proton, one neutron) and tritium \\({}^{3}_{1}\\text{H}\\) (one proton, two neutrons). Tritium is unstable and is made in laboratories.\n" +
        "- **Isobars:** nuclides with the **same A but different Z**, so they are different elements: \\({}^{3}_{1}\\text{H}\\) and \\({}^{3}_{2}\\text{He}\\).\n" +
        "- **Isotones:** nuclides with the **same N but different Z**: \\({}^{198}_{80}\\text{Hg}\\) and \\({}^{197}_{79}\\text{Au}\\), each with 118 neutrons.",
      table: {
        columns: ["Term", "Same", "Different", "Example from the book"],
        rows: [
          {
            cells: ["Isotopes", "Atomic number Z", "Neutron number N and mass number A", "¹H, ²H and ³H; chlorine of 34.98 u and 36.98 u"],
            noteAmber: "Board 2023 asked what isotopes are and two isotopes of hydrogen.",
          },
          {
            cells: ["Isobars", "Mass number A", "Atomic number Z and neutron number N", "³H and ³He"],
            noteAmber: "Board 2023 (the OR) asked what an isobar is; 2024 gave ³H and ³He as an MCQ.",
          },
          { cells: ["Isotones", "Neutron number N", "Atomic number Z and mass number A", "¹⁹⁸Hg and ¹⁹⁷Au"] },
          { cells: ["Chemical behaviour", "Isotopes: identical", "Isobars and isotones: different elements", "Gold has 32 isotopes, A = 173 to 204, all chemically gold"] },
        ],
      },
      selfCheckExample: {
        prompt: "Are \\({}^{235}_{92}\\text{U}\\) and \\({}^{238}_{92}\\text{U}\\) isotopes, isobars or isotones? Give the reason.",
        steps: ["Both have Z = 92 but A differs (235 and 238), so N differs (143 and 146)."],
        answer: "Isotopes: same Z, different N",
      },
      practiceSet: [
        { prompt: "Show that \\({}^{198}_{80}\\text{Hg}\\) and \\({}^{197}_{79}\\text{Au}\\) are isotones.", answer: "\\(198 - 80 = 118\\) and \\(197 - 79 = 118\\): the same neutron number" },
        { prompt: "Gold has isotopes from A = 173 to A = 204. How many protons does every gold nucleus have, if Z = 79?", answer: "79, because isotopes share the atomic number" },
        { prompt: "Why do isotopes of an element sit in the same place in the periodic table?", answer: "They have the same number of protons, so the same electrons and the same chemical behaviour" },
      ],
      pyqExampleId: "262d3032-e638-4a02-846d-9db4e0c12e65",
      traps: [
        {
          title: "Isotopes and isobars swapped",
          body: "Isotopes share the atomic number (same element); isobars share the mass number (different elements). Write the condition in every definition: a definition without it loses the mark.",
        },
        {
          title: "Isotopes differ in protons",
          body: "Isotopes have the same protons and electrons. Only the number of neutrons, and so the mass, differs.",
        },
        {
          title: "Isotone read as isotope",
          body: "Isotone has an n in it: the same number of NEUTRONS. ¹⁹⁸Hg and ¹⁹⁷Au are isotones, not isotopes, since they are different elements.",
        },
      ],
    },
  ],
};
