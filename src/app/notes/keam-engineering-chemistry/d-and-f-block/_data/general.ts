import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_DF_GENERAL_NOTE: SubtopicNote = {
  subtopicName: "Properties of Transition Elements",
  title: "Properties of Transition Elements",
  oneLineDefinition:
    "Configuration, oxidation states, metallic strength, electrode potential and magnetic moment.",
  whyItMatters:
    "20 questions, 12 from 2025. Start from the number of 3d and 4s electrons.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecdf-states",
      name: "Configuration and oxidation states",
      intuition:
        "The 3d and 4s electrons are close in energy, so both can be used. This is why one metal has many oxidation states.",
      definition:
        "- Order from Sc: \\(3d^14s^2\\), \\(3d^24s^2\\), \\(3d^34s^2\\), Cr \\(3d^54s^1\\), Mn \\(3d^54s^2\\), Fe \\(3d^64s^2\\), ... Cu \\(3d^{10}4s^1\\).\n" +
        "- Pd is \\(4d^{10}5s^0\\).\n" +
        "- Highest state up to Mn = number of 3d and 4s electrons: Sc 3, Ti 4, V 5, Cr 6, Mn 7.\n" +
        "- **Sc** shows only \\(+3\\), **Zn** only \\(+2\\).\n" +
        "- Common states: Cr \\(+3\\) and \\(+6\\), V \\(+5\\), Fe \\(+2\\) and \\(+3\\), Mn \\(+2\\), \\(+4\\) and \\(+7\\).\n" +
        "- When ions form, 4s electrons leave first.\n" +
        "- \\(\\mathrm{Cr^{2+}}\\) is a reducing agent, \\(\\mathrm{Mn^{3+}}\\) an oxidising agent, although both are \\(d^4\\).",
      visualizationSlug: "jee-3d-oxidation-states",
      formula: {
        label: "Highest state up to manganese",
        latex: "\\text{maximum}=n(3d)+n(4s)",
      },
      authoredExample: {
        prompt: "Write the configuration of \\(\\mathrm{Co^{2+}}\\) and give its number of unpaired electrons. \\(Z=27\\).",
        steps: [
          "Co is \\(3d^74s^2\\). The two 4s electrons leave.",
          "\\(3d^7\\): five orbitals, two of them full.",
        ],
        answer: "\\(3d^7\\), 3 unpaired",
      },
      selfCheckExample: {
        prompt: "Find the oxidation number of manganese in \\(\\mathrm{K_2MnO_4}\\).",
        steps: [
          "\\(2+x-8=0\\).",
        ],
        answer: "+6",
      },
      practiceSet: [
        { prompt: "Highest state of titanium?", answer: "+4" },
        { prompt: "Configuration of \\(\\mathrm{Fe^{3+}}\\)?", answer: "\\(3d^5\\)" },
        { prompt: "Metal of the 3d series with the most oxidation states?", answer: "Mn" },
        { prompt: "Only state of zinc?", answer: "+2" },
      ],
      pyqExampleId: "bb325a4a-6c71-4df1-83d1-9347fe3409d7",
      traps: [
        {
          title: "Iron is not above manganese",
          body: "\\(3d^64s^2\\) has more electrons but its highest usual state is \\(+6\\), because paired electrons are hard to use. \\(3d^54s^2\\) gives the highest state.",
        },
        {
          title: "3d leaves last",
          body: "4s is filled first but also emptied first. Taking the electrons from 3d gives a wrong number of unpaired electrons.",
        },
        {
          title: "Chromium and copper",
          body: "Their single 4s electron comes from the stability of \\(d^5\\) and \\(d^{10}\\). Palladium goes further and has no 5s electron.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecdf-metal",
      name: "Metallic character and electrode potential",
      intuition:
        "Unpaired d electrons join in the metallic bond. The more of them, the harder the metal is and the higher it melts.",
      definition:
        "- Highest melting point of all metals: **W**. In the 3d series: Cr is high, Mn is low.\n" +
        "- Atomisation enthalpy in kJ/mol: V 515, Ti 473, Fe 416, Cr 397, Mn 281, Zn 126.\n" +
        "- **Zn, Cd, Hg** are soft and have low melting points: their d shell is full.\n" +
        "- Structures: Cr and V bcc, Ni and Cu ccp. Mn has more than one (X).\n" +
        "- \\(E^\\circ(M^{2+}/M)\\) in volts: V \\(-1.18\\), Cr \\(-0.90\\), Fe \\(-0.44\\), Co \\(-0.28\\), Ni \\(-0.25\\), Cu \\(+0.34\\), the only positive one.\n" +
        "- \\(E^\\circ(M^{3+}/M^{2+})\\): Cr \\(-0.41\\), V \\(-0.26\\), Fe \\(+0.77\\), Mn \\(+1.57\\), Co \\(+1.97\\).",
      formula: {
        label: "Positive potential in the 3d series",
        latex: "E^\\circ(Cu^{2+}/Cu)=+0.34\\ \\text{V}",
      },
      authoredExample: {
        prompt: "Which of Fe, Cu and Ni does not give hydrogen with dilute hydrochloric acid?",
        steps: [
          "A metal must have a negative potential to do so. Only copper is positive.",
        ],
        answer: "Copper",
      },
      selfCheckExample: {
        prompt: "Why is zinc so much softer than iron?",
        steps: [
          "Its ten d electrons are all paired and stay out of the metallic bond.",
        ],
        answer: "No unpaired d electrons",
      },
      practiceSet: [
        { prompt: "Metal with the highest melting point?", answer: "tungsten" },
        { prompt: "Structure of chromium?", answer: "bcc" },
        { prompt: "Which has the higher atomisation enthalpy: V or Mn?", answer: "V" },
        { prompt: "Liquid d-block metal at room temperature?", answer: "mercury" },
      ],
      pyqExampleId: "161561f3-8d49-4c73-8f03-1f7b697c6ed6",
      traps: [
        {
          title: "Zinc missing from the list",
          body: "Zinc has the lowest atomisation enthalpy of the row. If it is not an option, manganese is the lowest.",
        },
        {
          title: "Which couple",
          body: "One KEAM question asks for an order of potentials without naming the couple. The key fits \\(M^{3+}/M^{2+}\\), where Cr is below V.",
        },
        {
          title: "General, but not for zinc",
          body: "\"Hard with high melting points\" is true for transition metals and false for Zn, Cd and Hg.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecdf-magnet",
      name: "Magnetic moment",
      intuition:
        "Each unpaired electron is a tiny magnet. Count them, and the formula gives the moment.",
      definition:
        "- \\(\\mu=\\sqrt{n(n+2)}\\) BM, with \\(n\\) unpaired electrons.\n" +
        "- \\(n=1\\): 1.73. \\(n=2\\): 2.83. \\(n=3\\): 3.87. \\(n=4\\): 4.90. \\(n=5\\): 5.92.\n" +
        "- \\(\\mathrm{Ti^{2+}}\\) 2, \\(\\mathrm{V^{2+}}\\) 3, \\(\\mathrm{Cr^{2+}}\\) 4, \\(\\mathrm{Mn^{2+}}\\) 5, \\(\\mathrm{Fe^{2+}}\\) 4, \\(\\mathrm{Co^{2+}}\\) 3, \\(\\mathrm{Ni^{2+}}\\) 2, \\(\\mathrm{Cu^{2+}}\\) 1, \\(\\mathrm{Zn^{2+}}\\) 0.\n" +
        "- \\(n=0\\): **diamagnetic**, as in \\(\\mathrm{Sc^{3+}}\\), \\(\\mathrm{Zn^{2+}}\\) and \\(\\mathrm{Cu^+}\\). These ions are also colourless.",
      visualizationSlug: "jee-spin-only-moment",
      formula: {
        label: "Spin-only moment",
        latex: "\\mu=\\sqrt{n(n+2)}\\ \\text{BM}",
      },
      authoredExample: {
        prompt: "Find the magnetic moment of \\(\\mathrm{V^{3+}}\\). \\(Z=23\\).",
        steps: [
          "V is \\(3d^34s^2\\), so \\(\\mathrm{V^{3+}}\\) is \\(3d^2\\).",
          "\\(\\sqrt{2\\times4}\\).",
        ],
        answer: "2.83 BM",
      },
      selfCheckExample: {
        prompt: "Which is larger: the moment of \\(\\mathrm{Fe^{3+}}\\) or \\(\\mathrm{Fe^{2+}}\\)?",
        steps: [
          "\\(3d^5\\) has 5 unpaired electrons, \\(3d^6\\) has 4.",
        ],
        answer: "\\(\\mathrm{Fe^{3+}}\\)",
      },
      practiceSet: [
        { prompt: "Moment for one unpaired electron?", answer: "1.73 BM" },
        { prompt: "Unpaired electrons in \\(\\mathrm{Cr^{3+}}\\)?", answer: "3" },
        { prompt: "Is \\(\\mathrm{Cu^+}\\) coloured in its usual salts?", answer: "no" },
        { prompt: "Moment 5.92 BM: unpaired electrons?", answer: "5" },
      ],
      pyqExampleId: "39d09b60-ce14-4317-97cc-14e0165d1b80",
      traps: [
        {
          title: "The first digit",
          body: "The moment starts with the number of unpaired electrons: 3.87 for 3, 4.90 for 4. A value of 4.73 fits no whole number.",
        },
        {
          title: "Past the middle",
          body: "After \\(d^5\\) the electrons pair up. \\(d^8\\) has only two unpaired electrons.",
        },
      ],
    },
  ],
};
