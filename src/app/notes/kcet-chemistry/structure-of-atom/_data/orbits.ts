import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_SA_ORBITS_NOTE: SubtopicNote = {
  subtopicName: "Bohr Model and Orbitals",
  title: "Bohr Model and Orbitals",
  oneLineDefinition:
    "Particles in an atom or ion, the energy of an orbit, and the orbitals in a shell.",
  whyItMatters:
    "4 questions, all of them EASY.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccsa-particles",
      name: "Protons, neutrons and electrons",
      intuition:
        "The nucleus never changes when an ion forms. Only the number of electrons changes.",
      definition:
        "- In \\(^A_ZX\\): protons \\(=Z\\), neutrons \\(=A-Z\\).\n" +
        "- Electrons \\(=Z-\\text{charge}\\). A negative ion has **more** electrons, a positive ion has fewer.\n" +
        "- **Isotopes**: same \\(Z\\). **Isobars**: same \\(A\\). **Isotones**: same number of neutrons.\n" +
        "- **Isoelectronic**: same number of electrons, such as \\(\\mathrm{N^{3-}}\\), \\(\\mathrm{O^{2-}}\\), \\(\\mathrm{F^-}\\), \\(\\mathrm{Na^+}\\), \\(\\mathrm{Mg^{2+}}\\), all with 10.",
      formula: {
        label: "Electrons in an ion",
        latex: "e=Z-(\\text{charge with its sign})",
      },
      authoredExample: {
        prompt: "Find the particles in \\(^{27}_{13}\\mathrm{Al}^{3+}\\).",
        steps: [
          "Protons: 13.",
          "Neutrons: \\(27-13=14\\).",
          "Electrons: \\(13-3=10\\).",
        ],
        answer: "13 protons, 14 neutrons, 10 electrons",
      },
      selfCheckExample: {
        prompt: "An ion has 18 electrons and a charge of \\(-1\\), with 18 neutrons. Find its mass number.",
        steps: [
          "\\(Z=18-1=17\\).",
          "\\(A=17+18\\).",
        ],
        answer: "35",
      },
      practiceSet: [
        { prompt: "Electrons in \\(^{40}_{20}\\mathrm{Ca}^{2+}\\)?", answer: "18" },
        { prompt: "Neutrons in \\(^{31}_{15}\\mathrm P\\)?", answer: "16" },
        { prompt: "Electrons in \\(\\mathrm{O^{2-}}\\)?", answer: "10" },
        { prompt: "Are \\(^{14}_6\\mathrm C\\) and \\(^{14}_7\\mathrm N\\) isotopes or isobars?", answer: "isobars" },
      ],
      pyqExampleId: "40085c90-3d87-4daa-a173-e04ecab50558",
      traps: [
        {
          title: "Order of the list",
          body: "The options give protons, neutrons and electrons in that order. 18,16,16 has the right numbers in the wrong places.",
        },
        {
          title: "Taking electrons away for a negative ion",
          body: "\\(\\mathrm{S^{2-}}\\) has gained two electrons: \\(16+2=18\\). For a minus charge the electrons go up.",
        },
        {
          title: "Neutral atom by habit",
          body: "16,16,16 is the neutral sulphur atom. The charge in the symbol is easy to miss.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccsa-bohr",
      name: "Energy of Bohr orbits",
      intuition:
        "A bigger nuclear charge holds the electron more tightly, so the energy is more negative. A higher orbit is held less tightly, so the energy is nearer to zero.",
      definition:
        "- For one-electron species (\\(\\mathrm{H}\\), \\(\\mathrm{He^+}\\), \\(\\mathrm{Li^{2+}}\\)): \\(E_n=-2.18\\times10^{-18}\\dfrac{Z^2}{n^2}\\) J \\(=-13.6\\dfrac{Z^2}{n^2}\\) eV.\n" +
        "- Radius: \\(r_n=52.9\\dfrac{n^2}{Z}\\) pm.\n" +
        "- Speed: \\(v\\propto\\dfrac Zn\\).\n" +
        "- Light is given out in a fall and absorbed in a rise: \\(h\\nu=E_{high}-E_{low}\\).",
      visualizationSlug: "mp-bohr-energy-levels",
      formula: {
        label: "Energy of the nth orbit",
        latex: "E_n=-2.18\\times10^{-18}\\,\\dfrac{Z^2}{n^2}\\ \\text{J}",
      },
      authoredExample: {
        prompt: "Find the energy of the second orbit of \\(\\mathrm{Li^{2+}}\\) in J.",
        steps: [
          "\\(Z=3\\), \\(n=2\\): \\(\\dfrac{9}{4}=2.25\\).",
          "\\(-2.18\\times10^{-18}\\times2.25\\).",
        ],
        answer: "\\(-4.9\\times10^{-18}\\) J",
      },
      selfCheckExample: {
        prompt: "Which orbit of \\(\\mathrm{He^+}\\) has the same energy as the first orbit of hydrogen?",
        steps: [
          "\\(\\dfrac{2^2}{n^2}=1\\).",
        ],
        answer: "\\(n=2\\)",
      },
      practiceSet: [
        { prompt: "Energy of hydrogen for n = 1 in eV?", answer: "−13.6 eV" },
        { prompt: "\\(\\dfrac{Z^2}{n^2}\\) for \\(\\mathrm{He^+}\\), \\(n=1\\)?", answer: "4" },
        { prompt: "Radius of the first orbit of \\(\\mathrm{He^+}\\)?", answer: "26.45 pm" },
        { prompt: "Energy at \\(n=\\infty\\)?", answer: "0" },
      ],
      pyqExampleId: "ea3aeb3b-1b02-4f53-9477-2d465d1fcb46",
      traps: [
        {
          title: "Square of Z",
          body: "For \\(\\mathrm{He^+}\\) the factor is \\(2^2=4\\), not 2. With 2 you would get \\(-4.36\\times10^{-18}\\) J, close to a wrong option.",
        },
        {
          title: "Dividing instead of multiplying",
          body: "\\(-0.545\\times10^{-18}\\) J is \\(\\dfrac{2.18}4\\). That is the energy of the second orbit of hydrogen.",
        },
        {
          title: "Atomic number of the ion",
          body: "\\(Z\\) stays 2 for \\(\\mathrm{He^+}\\) even though it has one electron. \\(Z\\) counts protons.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccsa-orbitals",
      name: "Orbitals, quantum numbers and the wave function",
      intuition:
        "An orbit was a fixed path. An orbital is a region where the electron is likely to be found, and the square of the wave function tells how likely.",
      definition:
        "- Shell letters: K, L, M, N are \\(n=1,2,3,4\\).\n" +
        "- Orbitals in a shell: \\(n^2\\). Electrons in a shell: \\(2n^2\\). Subshells in a shell: \\(n\\).\n" +
        "- Orbitals in a subshell: \\(2l+1\\). So s 1, p 3, d 5, f 7.\n" +
        "- \\(\\psi\\) has no physical meaning. \\(\\psi^2\\) is the **probability density** at a point.\n" +
        "- At a **node**, \\(\\psi^2=0\\). Radial nodes \\(=n-l-1\\), angular nodes \\(=l\\).",
      visualizationSlug: "jee-radial-probability",
      formula: {
        label: "Orbitals and electrons",
        latex: "\\text{orbitals}=n^2,\\qquad\\text{electrons}=2n^2",
      },
      authoredExample: {
        prompt: "How many orbitals and how many electrons can the M shell have?",
        steps: [
          "M is \\(n=3\\).",
          "\\(3^2=9\\) orbitals and \\(2\\times9=18\\) electrons.",
        ],
        answer: "9 orbitals, 18 electrons",
      },
      selfCheckExample: {
        prompt: "How many radial and angular nodes does a 4p orbital have?",
        steps: [
          "Radial: \\(4-1-1=2\\).",
          "Angular: \\(l=1\\).",
        ],
        answer: "2 radial, 1 angular",
      },
      practiceSet: [
        { prompt: "Subshells in the N shell?", answer: "4" },
        { prompt: "Orbitals in the 4f subshell?", answer: "7" },
        { prompt: "Value of the wave function squared at a node?", answer: "0" },
        { prompt: "Electrons in the L shell?", answer: "8" },
      ],
      pyqExampleId: "c35362fc-3e73-46d9-9ef9-c57b4623a7f4",
      traps: [
        {
          title: "Orbitals or electrons",
          body: "For the N shell, 32 is the number of electrons and 16 the number of orbitals. Both were printed.",
        },
        {
          title: "Subshells",
          body: "4 was printed too: it is the number of subshells in the N shell (4s, 4p, 4d, 4f).",
        },
        {
          title: "Psi or psi squared",
          body: "The statement \"has no physical meaning\" is true for \\(\\psi\\) and false for \\(\\psi^2\\).",
        },
      ],
    },
  ],
};
