import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_NU_COMPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Atomic Masses and Composition of the Nucleus",
  title: "Nucleons, the Alpha Particle, Isotopes, Isobars and Isotones",
  oneLineDefinition:
    "A nucleus is made of Z protons and N neutrons, together A = Z + N nucleons; an alpha particle is a helium-4 nucleus, and two nuclides are isotopes when Z is the same, isobars when A is the same and isotones when N is the same.",
  whyItMatters:
    "3 questions, all one-mark Part A items: a fill in the blank that wanted the alpha particle named as a helium nucleus (2024), an MCQ asking for a pair of isobars (2026, Exam 1), and a match the column pairing isotopes, isobars and isotones with their examples (2026, Exam 2). Each is won in seconds if you can find Z, A and N for a nuclide and know which one each name keeps the same.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapnu-nucleons",
      name: "Protons, neutrons, mass number and the alpha particle",
      intuition:
        "Every nucleus is a small bundle of two kinds of particle: protons, which carry the positive charge, and neutrons, which carry none. Count the protons and you know the element. Count both together and you know roughly how heavy the nucleus is, because each one weighs about 1 u.",
      definition:
        "- **Proton:** charge \\(+e\\), mass \\(1.00727\\) u. The number of protons is the **atomic number** \\(Z\\).\n" +
        "- **Neutron:** no charge, mass \\(1.00866\\) u, a little heavier than the proton. Found by **James Chadwick in 1932**, when beryllium nuclei were bombarded with alpha particles. The number of neutrons is \\(N\\).\n" +
        "- **Nucleons** is the common name for protons and neutrons. The **mass number** \\(A = Z + N\\) is the total count of nucleons.\n" +
        "- A nuclide is written \\({}^{A}_{Z}X\\): the upper number is \\(A\\), the lower is \\(Z\\). Some papers print it as \\({}_{Z}X^{A}\\); the larger number is still \\(A\\).\n" +
        "- **Atomic mass unit:** \\(1\\ \\text{u}\\) is one twelfth of the mass of a carbon-12 atom, about \\(1.66 \\times 10^{-27}\\) kg.\n" +
        "- **Alpha particle:** a **helium nucleus** \\({}^{4}_{2}\\text{He}\\), with 2 protons and 2 neutrons, charge \\(+2e\\) and no electrons.",
      formula: {
        label: "Mass number and neutron number",
        latex: "A = Z + N, \\qquad N = A - Z, \\qquad \\text{charge of nucleus} = Ze",
        symbols: [
          { symbol: "\\(Z\\)", meaning: "atomic number, the number of protons" },
          { symbol: "\\(N\\)", meaning: "neutron number" },
          { symbol: "\\(A\\)", meaning: "mass number, the number of nucleons" },
          { symbol: "\\(e\\)", meaning: "charge of a proton, 1.6 × 10⁻¹⁹ C" },
        ],
      },
      authoredExample: {
        prompt:
          "For the cobalt nucleus \\({}^{59}_{27}\\text{Co}\\), find the number of protons, neutrons and nucleons, and the charge on the nucleus in coulomb.",
        steps: [
          "Given: \\(A = 59\\), \\(Z = 27\\), \\(e = 1.6 \\times 10^{-19}\\) C.",
          "Protons \\(= Z = 27\\); nucleons \\(= A = 59\\).",
          "Neutrons: \\(N = A - Z = 59 - 27 = 32\\).",
          "Charge: \\(q = Ze = 27 \\times 1.6 \\times 10^{-19} = 4.32 \\times 10^{-18}\\) C.",
        ],
        answer: "27 protons, 32 neutrons, 59 nucleons; charge \\(4.32 \\times 10^{-18}\\) C",
      },
      selfCheckExample: {
        prompt: "A nucleus has mass number 31 and contains 16 neutrons. How many protons does it have?",
        steps: ["\\(Z = A - N = 31 - 16 = 15\\)."],
        answer: "15 protons (it is phosphorus)",
      },
      practiceSet: [
        { prompt: "Define mass number.", answer: "The total number of protons and neutrons (nucleons) in a nucleus" },
        { prompt: "What is the charge of an alpha particle, in terms of the proton charge \\(e\\)?", answer: "\\(+2e\\), because it carries two protons" },
        { prompt: "How many neutrons are there in \\({}^{127}_{53}\\text{I}\\)?", answer: "\\(127 - 53 = 74\\)" },
        { prompt: "Which particle did Chadwick discover in 1932?", answer: "The neutron" },
      ],
      pyqExampleId: "3260e85c-ee21-4202-b7a1-465b97c03efd",
      traps: [
        {
          title: "Alpha particle called a helium atom",
          body: "An alpha particle is a helium NUCLEUS: two protons and two neutrons with no electrons. In a fill in the blank the word is helium; in a written answer say nucleus, not atom.",
        },
        {
          title: "Neutron number as A + Z",
          body: "The neutron number is \\(N = A - Z\\), a subtraction. Adding the two numbers gives nothing physical.",
        },
        {
          title: "Reading the lower number as the mass number",
          body: "However the symbol is printed, the mass number is the larger number and the atomic number the smaller. Swapping them turns every later step wrong.",
        },
        {
          title: "Mass number treated as the mass",
          body: "\\(A\\) is a count of nucleons, always a whole number. The mass of the nucleus in u is close to \\(A\\) but not equal to it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapnu-iso-names",
      name: "Isotopes, isobars and isotones",
      intuition:
        "Give any two nuclides three tests: same number of protons, same total number of nucleons, or same number of neutrons. Each test that passes has its own name. A handy memory hook: isotoPe keeps the Protons, isobAr keeps A, isotoNe keeps the Neutrons.",
      definition:
        "- **Isotopes:** the same atomic number \\(Z\\), different neutron number \\(N\\). They are the same element with the same electrons, so they behave alike in chemistry and sit in one place in the periodic table. Hydrogen has three: protium, deuterium (one neutron) and tritium (two neutrons).\n" +
        "- **Isobars:** the same mass number \\(A\\), different \\(Z\\). They are different elements of nearly the same mass.\n" +
        "- **Isotones:** the same neutron number \\(N = A - Z\\), different \\(Z\\) and different \\(A\\).\n" +
        "- **How to sort a pair:** write \\(Z\\), \\(A\\) and \\(N\\) for both nuclides, then see which one matches. A pair can match none of them.",
      table: {
        columns: ["Term", "What is the same", "What differs", "An example"],
        rows: [
          {
            cells: ["Isotopes", "Atomic number Z", "Neutron number N and mass number A", "Carbon-12 and carbon-14 (Z = 6 for both)"],
            noteAmber: "Board 2026 (Exam 2) asked a match the column pairing all three names with examples.",
          },
          {
            cells: ["Isobars", "Mass number A", "Atomic number Z and neutron number N", "Cobalt-60 (Z = 27) and nickel-60 (Z = 28)"],
            noteAmber: "Board 2026 (Exam 1) asked an MCQ: pick the pair of isobars.",
          },
          { cells: ["Isotones", "Neutron number N", "Atomic number Z and mass number A", "Nitrogen-15 (Z = 7) and oxygen-16 (Z = 8), each with N = 8"] },
          { cells: ["Chemical behaviour", "Isotopes: the same", "Isobars and isotones: different elements, so different chemistry", "Chlorine-35 and chlorine-37 both react as chlorine"] },
        ],
      },
      selfCheckExample: {
        prompt: "Are \\({}^{30}_{14}\\text{Si}\\) and \\({}^{31}_{15}\\text{P}\\) isotopes, isobars or isotones? Show why.",
        steps: [
          "Z differs (14 and 15) and A differs (30 and 31), so they are neither isotopes nor isobars.",
          "\\(N = 30 - 14 = 16\\) and \\(N = 31 - 15 = 16\\): the same neutron number.",
        ],
        answer: "Isotones",
      },
      practiceSet: [
        { prompt: "Classify \\({}^{35}_{17}\\text{Cl}\\) and \\({}^{37}_{17}\\text{Cl}\\).", answer: "Isotopes: the same Z = 17, different A" },
        { prompt: "Show that \\({}^{39}_{19}\\text{K}\\) and \\({}^{40}_{20}\\text{Ca}\\) are isotones.", answer: "\\(39 - 19 = 20\\) and \\(40 - 20 = 20\\): the same neutron number" },
        {
          prompt: "Which pair are isobars: \\({}^{24}_{12}\\text{Mg}\\) and \\({}^{25}_{12}\\text{Mg}\\), or \\({}^{24}_{11}\\text{Na}\\) and \\({}^{24}_{12}\\text{Mg}\\)?",
          answer: "\\({}^{24}_{11}\\text{Na}\\) and \\({}^{24}_{12}\\text{Mg}\\): the same A = 24 with different Z",
        },
      ],
      pyqExampleId: "fe1d595f-610f-49f2-84e0-fe751d47509c",
      traps: [
        {
          title: "Isotopes and isobars swapped",
          body: "Isotopes keep the atomic number (one element); isobars keep the mass number (two elements). In an MCQ the hurried pick is a pair with the same element symbol when the question asks for isobars.",
        },
        {
          title: "Isotones judged by eye",
          body: "Two isotones share no visible number on their symbols. Work out \\(N = A - Z\\) for BOTH nuclides before you match them; skipping this is how a match the column goes wrong.",
        },
        {
          title: "Every pair must be one of the three",
          body: "A pair whose Z, A and N all differ is none of the three. Do not force a name onto it; in a match the column, eliminate the options that pair it wrongly.",
        },
      ],
    },
  ],
};
