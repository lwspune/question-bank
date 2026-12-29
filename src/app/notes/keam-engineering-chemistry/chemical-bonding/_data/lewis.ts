import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_CB_LEWIS_NOTE: SubtopicNote = {
  subtopicName: "Lewis Structures and Bond Parameters",
  title: "Lewis Structures and Bond Parameters",
  oneLineDefinition:
    "Counting valence electrons, sigma and pi bonds, and comparing bond order, length and enthalpy.",
  whyItMatters:
    "19 questions: 9 from KEAM Pharmacy and 10 from KEAM Engineering (5 from 2026). Counting is quick; the order of bond lengths needs memory.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keccb-octet",
      name: "Lewis structures, octet exceptions and resonance",
      intuition:
        "Most atoms share electrons until they have eight. Knowing the few molecules that break this rule is enough for most questions.",
      definition:
        "- **Incomplete octet**: \\(\\mathrm{BeH_2}\\), \\(\\mathrm{BCl_3}\\), \\(\\mathrm{AlCl_3}\\).\n" +
        "- **Odd electron**: \\(\\mathrm{NO}\\) (11 valence electrons), \\(\\mathrm{NO_2}\\) (17).\n" +
        "- **Expanded octet**: \\(\\mathrm{PF_5}\\) has 10, \\(\\mathrm{SF_6}\\) has 12, \\(\\mathrm{IF_7}\\) has 14 electrons around the central atom.\n" +
        "- **Resonance**: one Lewis structure is not enough, as in \\(\\mathrm{O_3}\\), \\(\\mathrm{CO_3^{2-}}\\) and benzene. The real bonds are all equal, between single and double.\n" +
        "- \\(\\mathrm{CO_2}\\) is \\(\\mathrm{O=C=O}\\) with two lone pairs on each oxygen.\n" +
        "- \\(\\mathrm{H_2SO_4}\\) has 12 electrons around sulphur. \\(\\mathrm{SCl_2}\\) has a complete octet.",
      visualizationSlug: "bond-ionic-covalent-formation",
      formula: {
        label: "Electrons around the central atom",
        latex: "2\\times(\\text{bond pairs}+\\text{lone pairs})",
      },
      authoredExample: {
        prompt: "How many electrons are around sulphur in \\(\\mathrm{SF_4}\\)?",
        steps: [
          "S has 6 valence electrons and uses 4 in bonds, so 1 lone pair remains.",
          "\\(2(4+1)\\).",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt: "Does \\(\\mathrm{NO_2}\\) obey the octet rule?",
        steps: [
          "\\(5+2\\times6=17\\) valence electrons, an odd number.",
        ],
        answer: "No, one atom has an incomplete octet",
      },
      practiceSet: [
        { prompt: "Electrons around B in \\(\\mathrm{BF_3}\\)?", answer: "6" },
        { prompt: "Resonance structures of \\(\\mathrm{CO_3^{2-}}\\)?", answer: "3" },
        { prompt: "Valence electrons in \\(\\mathrm{CO_2}\\)?", answer: "16" },
        { prompt: "Lone pairs on each F in \\(\\mathrm{CF_4}\\)?", answer: "3" },
      ],
      pyqExampleId: "227c14e4-02a1-4040-a3a4-979946b0fbf5",
      traps: [
        {
          title: "Forgetting lone pairs",
          body: "\\(\\mathrm{SCl_2}\\) has only two bonds, but sulphur also has two lone pairs. It has 8 electrons, not 4.",
        },
        {
          title: "Unequal bonds in ozone",
          body: "The two bonds of ozone have the same length. A drawing with one single and one double bond is only one of two resonance structures.",
        },
        {
          title: "Period 2 cannot expand",
          body: "N, O and F have no d orbitals in their valence shell, so they never have more than 8 electrons.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keccb-sigma",
      name: "Counting sigma and pi bonds",
      intuition:
        "Between any two atoms the first bond is always sigma. Every extra bond is pi.",
      definition:
        "- Single bond: \\(1\\sigma\\). Double bond: \\(1\\sigma+1\\pi\\). Triple bond: \\(1\\sigma+2\\pi\\).\n" +
        "- For an open chain, the number of \\(\\sigma\\) bonds is (atoms \\(-1\\)). For one ring it equals the number of atoms.\n" +
        "- \\(\\mathrm{N_2}\\): \\(1\\sigma,2\\pi\\). \\(\\mathrm{CO_2}\\): \\(2\\sigma,2\\pi\\). \\(\\mathrm{C_2H_2}\\): \\(3\\sigma,2\\pi\\).\n" +
        "- \\(\\mathrm{HNO_3}\\): nitrogen makes three \\(\\sigma\\) bonds and one \\(\\pi\\) bond with the three oxygen atoms.\n" +
        "- \\(\\mathrm{HCN}\\): 2 \\(\\sigma\\) and 2 \\(\\pi\\).",
      formula: {
        label: "Sigma bonds in an open chain",
        latex: "\\sigma=\\text{number of atoms}-1",
      },
      authoredExample: {
        prompt: "Count the \\(\\sigma\\) and \\(\\pi\\) bonds in \\(\\mathrm{CH_3-CH=CH_2}\\).",
        steps: [
          "Formula \\(\\mathrm{C_3H_6}\\): 9 atoms, no ring, so 8 \\(\\sigma\\).",
          "One double bond gives 1 \\(\\pi\\).",
        ],
        answer: "\\(8\\sigma\\) and \\(1\\pi\\)",
      },
      selfCheckExample: {
        prompt: "Count the \\(\\sigma\\) and \\(\\pi\\) bonds in \\(\\mathrm{HCN}\\).",
        steps: [
          "3 atoms, so 2 \\(\\sigma\\). The triple bond adds 2 \\(\\pi\\).",
        ],
        answer: "\\(2\\sigma\\) and \\(2\\pi\\)",
      },
      practiceSet: [
        { prompt: "\\(\\pi\\) bonds in ethyne?", answer: "2" },
        { prompt: "\\(\\sigma\\) bonds in methane?", answer: "4" },
        { prompt: "\\(\\sigma\\) bonds in benzene?", answer: "12" },
        { prompt: "\\(\\pi\\) bonds in \\(\\mathrm{O_2}\\) by its Lewis structure?", answer: "1" },
      ],
      pyqExampleId: "4b3e7d28-0711-424e-9e57-2da2b23f6663",
      traps: [
        {
          title: "Missing the C-H bonds",
          body: "Each C-H bond is a \\(\\sigma\\) bond. In a condensed formula they are easy to skip.",
        },
        {
          title: "Double bond counted as two sigma",
          body: "Only one of the bonds is \\(\\sigma\\), whatever the multiplicity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keccb-length",
      name: "Bond order, bond length and bond enthalpy",
      intuition:
        "More shared pairs pull the atoms closer and make the bond harder to break.",
      definition:
        "- Higher bond order: shorter length and higher enthalpy.\n" +
        "- Lengths in pm: O-H 96, C-H 107, C=O 121, N=O 122, C=C 133, N-O 136, C-O 143, C-N 143, C-C 154.\n" +
        "- Enthalpies in kJ/mol: \\(\\mathrm{C\\equiv C}\\) 839, \\(\\mathrm{N\\equiv N}\\) 946, \\(\\mathrm{C\\equiv O}\\) about 1070.\n" +
        "- Isoelectronic species have equal bond order: \\(\\mathrm{N_2}\\), \\(\\mathrm{CO}\\) and \\(\\mathrm{NO^+}\\) have 3.\n" +
        "- Bonds with hydrogen are the shortest: H-H 74 pm, H-F 92 pm, H-Cl 127 pm.",
      formula: {
        label: "The link",
        latex: "\\text{bond order}\\uparrow\\;\\Rightarrow\\;\\text{length}\\downarrow,\\ \\text{enthalpy}\\uparrow",
      },
      authoredExample: {
        prompt: "Arrange C-C, C=C and \\(\\mathrm{C\\equiv C}\\) in increasing order of length.",
        steps: [
          "Bond orders are 1, 2 and 3. Higher order is shorter.",
        ],
        answer: "\\(\\mathrm{C\\equiv C}\\) < C=C < C-C",
      },
      selfCheckExample: {
        prompt: "Which has the longer bond: \\(\\mathrm{O_2}\\) (bond order 2) or \\(\\mathrm{O_2^-}\\) (bond order 1.5)?",
        steps: [
          "The lower order gives the longer bond.",
        ],
        answer: "\\(\\mathrm{O_2^-}\\)",
      },
      practiceSet: [
        { prompt: "Stronger: C=O or C-O?", answer: "C=O" },
        { prompt: "Bond order of \\(\\mathrm{CO}\\)?", answer: "3" },
        { prompt: "Shorter: C-H or C-C?", answer: "C-H" },
        { prompt: "Bond order rises: enthalpy?", answer: "rises" },
      ],
      pyqExampleId: "c3ca697a-4cfc-4096-a454-a8b59d61920c",
      traps: [
        {
          title: "Two statements about enthalpy",
          body: "One option says that enthalpy falls with bond order and another that it rises. Only one can be the wrong statement.",
        },
        {
          title: "N-O against C=C",
          body: "These are close, 136 and 133 pm. Double bonds come first, then N-O, then C-C.",
        },
        {
          title: "Strongest triple bond",
          body: "Not \\(\\mathrm{N\\equiv N}\\) but \\(\\mathrm{C\\equiv O}\\) in carbon monoxide has the highest value.",
        },
      ],
    },
  ],
};
