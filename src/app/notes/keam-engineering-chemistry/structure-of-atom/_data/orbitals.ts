import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_SA_ORBITALS_NOTE: SubtopicNote = {
  subtopicName: "Quantum Numbers and Orbitals",
  title: "Quantum Numbers and Orbitals",
  oneLineDefinition:
    "What each quantum number tells, which sets are allowed, nodes, orbital energy and configurations.",
  whyItMatters:
    "20 questions: 7 from KEAM Pharmacy and 13 from KEAM Engineering (6 from 2025). The largest page of the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecsa-numbers",
      name: "The four quantum numbers",
      intuition:
        "Four numbers are the full address of an electron: its shell, subshell, orbital and spin.",
      definition:
        "- \\(n\\) (principal): size and energy. \\(n=1,2,3,\\dots\\)\n" +
        "- \\(l\\) (azimuthal): shape. \\(l=0\\) to \\(n-1\\). s, p, d, f are \\(0,1,2,3\\).\n" +
        "- \\(m_l\\) (magnetic): orientation. \\(-l\\) to \\(+l\\), so \\(2l+1\\) values.\n" +
        "- \\(m_s\\) (spin): \\(+\\dfrac12\\) or \\(-\\dfrac12\\).\n" +
        "- Orbitals in a shell: \\(n^2\\). Electrons: \\(2n^2\\).\n" +
        "- Electrons in a subshell: \\(2(2l+1)\\).",
      formula: {
        label: "Orbitals and electrons",
        latex: "\\text{orbitals}=n^2,\\qquad\\text{electrons}=2n^2",
      },
      authoredExample: {
        prompt: "Is the set \\(n=4\\), \\(l=1\\), \\(m_l=-1\\), \\(m_s=-\\dfrac12\\) allowed, and which orbital is it?",
        steps: [
          "\\(l=1\\) is below 4, \\(m_l=-1\\) lies from \\(-1\\) to \\(+1\\), and the spin is allowed.",
        ],
        answer: "Yes, 4p",
      },
      selfCheckExample: {
        prompt: "How many electrons of one atom can have \\(n=4\\) and \\(l=3\\)?",
        steps: [
          "\\(2(2\\times3+1)\\).",
        ],
        answer: "14",
      },
      practiceSet: [
        { prompt: "Orbitals in the shell n = 4?", answer: "16" },
        { prompt: "Orbital with n = 5, l = 0?", answer: "5s" },
        { prompt: "Values of \\(m_l\\) for a p subshell?", answer: "3" },
        { prompt: "Number that gives the shape?", answer: "\\(l\\)" },
      ],
      pyqExampleId: "07feebfa-a8f5-454f-8b0f-a7af7a735c7b",
      traps: [
        {
          title: "\\(l\\) equal to \\(n\\)",
          body: "\\(l\\) stops at \\(n-1\\). Sets with \\(l=n\\) look normal, but there is no 2d or 3f orbital.",
        },
        {
          title: "Orbitals or electrons",
          body: "\\(n^2\\) is orbitals and \\(2n^2\\) is electrons. Statements swap the two.",
        },
        {
          title: "Shape and orientation",
          body: "\\(l\\) gives the shape and \\(m_l\\) the direction. In matching questions these two are exchanged.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecsa-nodes",
      name: "Nodes, orbital energy and configuration",
      intuition:
        "The square of the wave function tells where the electron is likely to be found. Where it is zero there is a node.",
      definition:
        "- Angular nodes \\(=l\\). Radial nodes \\(=n-l-1\\). Total \\(=n-1\\).\n" +
        "- \\(|\\psi|^2\\) is the probability density at a point.\n" +
        "- s orbitals are spheres, the same in all directions. p and d are not.\n" +
        "- Hydrogen: energy depends only on \\(n\\), so 2s and 2p are equal.\n" +
        "- Other atoms: lower \\((n+l)\\) is filled first. For equal \\((n+l)\\) the lower \\(n\\) is first.\n" +
        "- Quantised energy comes from the wave nature of the electron.\n" +
        "- Exceptions: Cr is \\(3d^54s^1\\) and Cu is \\(3d^{10}4s^1\\).\n" +
        "- Four of the \\(d\\) orbitals have four lobes. \\(d_{z^2}\\) has two lobes and a ring.\n" +
        "- The energy of the same orbital falls as Z rises: \\(E_{2s}(\\mathrm{H})>E_{2s}(\\mathrm{Li})>E_{2s}(\\mathrm{Na})>E_{2s}(\\mathrm{K})\\).\n" +
        "- Half filled and full subshells are stable: small shielding, small repulsion, large exchange energy.\n" +
        "- More exceptions in the next row: Nb, Mo, Ru, Rh, Pd, Ag.",
      visualizationSlug: "jee-radial-probability",
      formula: {
        label: "Nodes",
        latex: "\\text{radial}=n-l-1,\\qquad\\text{angular}=l",
      },
      authoredExample: {
        prompt: "Find the radial and angular nodes of a 5p orbital.",
        steps: [
          "\\(n=5\\) and \\(l=1\\): angular 1, radial \\(5-1-1=3\\).",
        ],
        answer: "3 radial and 1 angular",
      },
      selfCheckExample: {
        prompt: "Write the outer configuration of manganese, \\(Z=25\\).",
        steps: [
          "Seven electrons after argon: two in 4s, five in 3d.",
        ],
        answer: "\\([Ar]3d^54s^2\\)",
      },
      practiceSet: [
        { prompt: "Total nodes of a 3d orbital?", answer: "2" },
        { prompt: "Radial nodes of 2s?", answer: "1" },
        { prompt: "In hydrogen, which is lower: 3s or 3d?", answer: "equal" },
        { prompt: "Filled first: 4s or 3d?", answer: "4s" },
      ],
      pyqExampleId: "6da761c2-cfbb-4b8a-980a-4eb24c8c7e2c",
      traps: [
        {
          title: "Order of the two numbers",
          body: "Read which node is named first. The pair 2, 1 is right for one order only.",
        },
        {
          title: "Hydrogen is special",
          body: "The \\((n+l)\\) rule is for atoms with many electrons. In hydrogen all orbitals of a shell have the same energy.",
        },
        {
          title: "Tc is regular",
          body: "Technetium keeps \\(4d^55s^2\\). Do not use the exception of chromium for it.",
        },
      ],
    },
  ],
};
