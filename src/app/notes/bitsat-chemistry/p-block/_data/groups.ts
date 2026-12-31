import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_PB_GROUPS_NOTE: SubtopicNote = {
  subtopicName: "Groups 13 to 18",
  title: "Groups 13 to 18",
  oneLineDefinition:
    "Structures of common compounds and the trends down a group.",
  whyItMatters:
    "6 questions, 6 of them EASY. All are direct recall with a little reasoning.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcpb-structure",
      name: "Structures of oxoacids and diborane",
      intuition:
        "Draw the central atoms, put the OH groups on them, and see how the atoms are joined to each other.",
      definition:
        "- **S-O-S** bridge: pyrosulphuric acid, \\(\\mathrm{H_2S_2O_7}\\).\n" +
        "- **S-S** bond: dithionic acid, \\(\\mathrm{H_2S_2O_6}\\).\n" +
        "- **O-O** (peroxy) link: peroxomonosulphuric acid, \\(\\mathrm{H_2SO_5}\\), and others whose name begins with peroxo.\n" +
        "- Phosphorus in its oxoacids has one \\(P{=}O\\). Only H on O is acidic.\n" +
        "- \\(\\mathrm{H_3PO_4}\\) has 3 P-OH, \\(\\mathrm{H_3PO_3}\\) has 2, \\(\\mathrm{H_3PO_2}\\) has 1.\n" +
        "- **Diborane**: 4 terminal B-H bonds (2c-2e) and 2 bridge B-H-B bonds (**3c-2e**).",
      visualizationSlug: "jee-diborane-borazine",
      formula: {
        label: "Pyrophosphoric acid formation",
        latex: "2H_3PO_4\\xrightarrow{\\Delta}H_4P_2O_7+H_2O",
      },
      authoredExample: {
        prompt: "How many P-H bonds are there in hypophosphorous acid, \\(\\mathrm{H_3PO_2}\\)?",
        steps: [
          "One OH and one \\(P{=}O\\) are on phosphorus.",
          "The other two H sit on P.",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "What is the oxidation state of S in \\(\\mathrm{H_2SO_5}\\)?",
        steps: [
          "There is one peroxide link, so two O count as \\(-1\\).",
          "\\(2+x-2(3)-2(1)=0\\).",
        ],
        answer: "\\(+6\\)",
      },
      practiceSet: [
        { prompt: "Basicity of \\(\\mathrm{H_3PO_3}\\)?", answer: "2" },
        { prompt: "S-O-S bonds in \\(\\mathrm{H_2S_2O_7}\\)?", answer: "1" },
        { prompt: "Terminal H atoms in \\(\\mathrm{B_2H_6}\\)?", answer: "4" },
        { prompt: "Bonds from each B in \\(\\mathrm{B_2H_6}\\)?", answer: "4" },
      ],
      pyqExampleId: "d6ae2db8-3247-4698-ac19-4bb83899f0e8",
      traps: [
        {
          title: "Name that sounds similar",
          body: "Pyro means two acid units joined with water removed, through one oxygen. It does not mean a peroxide link.",
        },
        {
          title: "Bonds counted as ordinary",
          body: "The bridge hydrogens do not form normal two electron bonds. Each bridge shares two electrons over three atoms.",
        },
        {
          title: "H on phosphorus",
          body: "A hydrogen joined straight to P is not part of an OH group.",
        },
        {
          title: "Peroxo and oxidation state",
          body: "Do not add all oxygens as \\(-2\\) when a peroxide link is present.",
        },
        {
          title: "Counting all H",
          body: "Count only the OH groups when the question asks for P-OH bonds.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcpb-oxides",
      name: "Acidic, basic and amphoteric oxides",
      intuition:
        "Metals give basic oxides and non metals give acidic ones. Elements near the border can do both jobs.",
      definition:
        "- **Acidic** oxide: reacts with a base. Oxides of non metals.\n" +
        "- **Basic** oxide: reacts with an acid. Oxides of metals.\n" +
        "- **Amphoteric** oxide: reacts with both, for example \\(\\mathrm{Al_2O_3}\\), \\(\\mathrm{ZnO}\\), \\(\\mathrm{PbO_2}\\) and others of the carbon family.\n" +
        "- Down a group, the oxides become **more basic** as the metallic character rises.\n" +
        "- \\(\\mathrm{CO}\\) and \\(\\mathrm{NO}\\) are **neutral**.",
      formula: {
        label: "An amphoteric oxide in two reactions",
        latex: "\\begin{aligned}Al_2O_3+6HCl&\\to 2AlCl_3+3H_2O\\\\Al_2O_3+2NaOH&\\to 2NaAlO_2+H_2O\\end{aligned}",
      },
      authoredExample: {
        prompt: "Arrange \\(\\mathrm{Na_2O}\\), \\(\\mathrm{Al_2O_3}\\) and \\(\\mathrm{SO_3}\\) from basic to acidic.",
        steps: [
          "Sodium is a metal, sulphur a non metal.",
          "Aluminium oxide is in between.",
        ],
        answer: "\\(\\mathrm{Na_2O}\\), \\(\\mathrm{Al_2O_3}\\), \\(\\mathrm{SO_3}\\)",
      },
      selfCheckExample: {
        prompt: "Which of \\(\\mathrm{CO}\\) and \\(\\mathrm{CO_2}\\) is neutral?",
        steps: [
          "\\(\\mathrm{CO_2}\\) reacts with bases.",
        ],
        answer: "\\(\\mathrm{CO}\\)",
      },
      practiceSet: [
        { prompt: "Nature of \\(\\mathrm{P_4O_{10}}\\)?", answer: "acidic" },
        { prompt: "Nature of \\(\\mathrm{MgO}\\)?", answer: "basic" },
        { prompt: "Is \\(\\mathrm{Al_2O_3}\\) amphoteric?", answer: "yes" },
        { prompt: "Nature of \\(\\mathrm{NO}\\)?", answer: "neutral" },
      ],
      pyqExampleId: "3ba09464-6016-4e4e-8be6-f03a98026c8b",
      traps: [
        {
          title: "Metalloid and non metal oxides",
          body: "Do not call every group 14 oxide amphoteric. The oxides of carbon and silicon are acidic.",
        },
        {
          title: "One reaction is not enough",
          body: "An amphoteric oxide reacts with both an acid and a base.",
        },
        {
          title: "Neutral is not amphoteric",
          body: "A neutral oxide reacts with neither, so it is the opposite of an amphoteric one.",
        },
        {
          title: "Acidic against basic",
          body: "Judge the element first. A metal oxide is usually not acidic.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcpb-trends",
      name: "Inert pair effect and multiple bonds",
      intuition:
        "Going down a group, atoms get bigger. That changes the preferred oxidation state and the kind of bonds formed.",
      definition:
        "- **Inert pair effect**: the outer \\(s\\) pair stays unused more often down the group, so the lower state grows stable.\n" +
        "- So \\(\\mathrm{Tl^+}\\) and \\(\\mathrm{Pb^{2+}}\\) are stable, and \\(\\mathrm{Pb^{4+}}\\) is an oxidant.\n" +
        "- **\\(p\\pi-p\\pi\\) bonds** are strong for small atoms (C, N, O) and weak for large ones (S, P).\n" +
        "- Large atoms prefer **single bonds** in rings and chains, such as \\(\\mathrm{P_4}\\).",
      formula: {
        label: "Stability of the two states in group 14",
        latex: "\\begin{aligned}+4:\\ &C>Si>Ge>Sn>Pb\\\\+2:\\ &C<Si<Ge<Sn<Pb\\end{aligned}",
      },
      authoredExample: {
        prompt: "Which is a stronger oxidising agent, \\(\\mathrm{Tl^{3+}}\\) or \\(\\mathrm{Al^{3+}}\\)?",
        steps: [
          "Thallium prefers \\(+1\\) because of the inert pair.",
        ],
        answer: "\\(\\mathrm{Tl^{3+}}\\)",
      },
      selfCheckExample: {
        prompt: "Why is \\(\\mathrm{N_2}\\) a gas with a triple bond while phosphorus exists as \\(\\mathrm{P_4}\\)?",
        steps: [
          "N is small and overlaps sideways well.",
          "P is large, so single bonds are preferred.",
        ],
        answer: "Strong \\(p\\pi-p\\pi\\) bonds only in nitrogen",
      },
      practiceSet: [
        { prompt: "Stable state of lead?", answer: "\\(+2\\)" },
        { prompt: "Stable state of thallium?", answer: "\\(+1\\)" },
        { prompt: "Which is stronger: \\(\\pi\\) bond of \\(O_2\\) or of \\(S_2\\)?", answer: "that of \\(O_2\\)" },
        { prompt: "Stable state of bismuth?", answer: "\\(+3\\)" },
      ],
      pyqExampleId: "a4984acf-17c3-4da5-99cf-159ee29c4ba4",
      traps: [
        {
          title: "Electropositivity instead",
          body: "Being more metallic is not the main reason for the lower state. Look for the inert pair effect.",
        },
        {
          title: "Catenation instead of bonding",
          body: "Forming chains is a result. The cause of no double bond is poor sideways overlap.",
        },
        {
          title: "Which way it moves",
          body: "The stability of the higher state falls down the group. Reversing the trend swaps oxidant and reductant.",
        },
      ],
    },
  ],
};
