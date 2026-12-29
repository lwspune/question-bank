import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_HC_OPEN_NOTE: SubtopicNote = {
  subtopicName: "Alkanes and Alkenes",
  title: "Alkanes and Alkenes",
  oneLineDefinition:
    "Making and naming alkanes, the shapes of ethane, and addition to a double bond.",
  whyItMatters:
    "4 questions, 2 of them from 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcchc-alkanes",
      name: "Naming and making alkanes",
      intuition:
        "Two reactions of the same salt give different alkanes. One loses a carbon, the other joins two pieces.",
      definition:
        "- General formula \\(\\mathrm{C_nH_{2n+2}}\\). Names: 10 decane, 11 undecane, 12 dodecane, 15 pentadecane, 20 **eicosane**.\n" +
        "- **Soda lime** (NaOH + CaO): \\(\\mathrm{RCOONa}\\rightarrow \\mathrm{RH}\\). One carbon less than the acid.\n" +
        "- **Kolbe electrolysis**: \\(\\mathrm{2RCOONa}\\rightarrow \\mathrm{R-R}\\). Two alkyl groups join, at the anode.\n" +
        "- **Wurtz**: \\(\\mathrm{2RX}+\\mathrm{2Na}\\rightarrow \\mathrm{R-R}\\) in dry ether.\n" +
        "- **Hydrogenation** of alkenes and alkynes with Ni, Pt or Pd.",
      visualizationSlug: "cet-pentane-carbon-types",
      formula: {
        label: "From sodium ethanoate",
        latex: "\\mathrm{CH_4\\ \\xleftarrow{\\text{soda lime}}\\ CH_3COONa\\ \\xrightarrow{\\text{electrolysis}}\\ C_2H_6}",
      },
      authoredExample: {
        prompt: "Sodium propanoate is heated with soda lime, and another part is electrolysed. Name the two alkanes.",
        steps: [
          "Soda lime: \\(\\mathrm{C_2H_5COONa}\\) gives \\(\\mathrm{C_2H_6}\\).",
          "Kolbe: two \\(\\mathrm{C_2H_5}\\) groups join.",
        ],
        answer: "Ethane and butane",
      },
      selfCheckExample: {
        prompt: "An alkane has 12 carbon atoms. Give its formula and name.",
        steps: [
          "\\(2\\times12+2=26\\).",
        ],
        answer: "\\(\\mathrm{C_{12}H_{26}}\\), dodecane",
      },
      practiceSet: [
        { prompt: "Hydrogens in the alkane with 20 carbons?", answer: "42" },
        { prompt: "Kolbe product from sodium ethanoate?", answer: "ethane" },
        { prompt: "Can methane be made by the Wurtz reaction?", answer: "no" },
        { prompt: "Gas at the cathode in Kolbe electrolysis?", answer: "hydrogen" },
      ],
      pyqExampleId: "cd662925-80c4-48fd-ac8f-eb862dc97271",
      traps: [
        {
          title: "Order of X and Y",
          body: "Methane and ethane were given in both orders. X is the soda lime product, with fewer carbons.",
        },
        {
          title: "Close names",
          body: "Decane has 10 and dodecane 12 carbons. Eicosane, for 20, has a name of its own, so learn it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcchc-conformers",
      name: "Conformations of ethane",
      intuition:
        "The two ends of ethane can turn about the single bond. When the hydrogens face each other, their electron clouds repel.",
      definition:
        "- **Eclipsed**: C-H bonds face each other. Most torsional strain, least stable.\n" +
        "- **Staggered**: C-H bonds are farthest apart. Least strain, most stable.\n" +
        "- Energy difference: 12.5 kJ/mol. It is small, so the forms change into each other all the time.\n" +
        "- They cannot be separated, so they are not isomers in the usual sense.\n" +
        "- Dihedral angle: 0° eclipsed, 60° staggered.",
      visualizationSlug: "neet-ethane-conformations",
      formula: {
        label: "Stability",
        latex: "\\text{staggered}>\\text{skew}>\\text{eclipsed}",
      },
      authoredExample: {
        prompt: "How much energy does a mole of staggered ethane need to pass through the eclipsed form?",
        steps: [
          "It is the difference between the two.",
        ],
        answer: "12.5 kJ",
      },
      selfCheckExample: {
        prompt: "By what angle must one end turn to go from one staggered form to the next?",
        steps: [
          "Three hydrogens share a full turn of 360°.",
        ],
        answer: "120°",
      },
      practiceSet: [
        { prompt: "More stable: staggered or eclipsed?", answer: "staggered" },
        { prompt: "Dihedral angle in the eclipsed form?", answer: "0°" },
        { prompt: "Can the two be separated at room temperature?", answer: "no" },
        { prompt: "Is there free turning about a double bond?", answer: "no" },
      ],
      pyqExampleId: "d510e756-cf8c-49aa-90b3-6dbd8932d552",
      traps: [
        {
          title: "More stable means less strain",
          body: "Statement I and Statement II cannot both be true. A form with more strain is less stable.",
        },
        {
          title: "Bond angle is not dihedral angle",
          body: "The H-C-H angle stays near 109.5° in every conformation. Only the dihedral angle changes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcchc-addition",
      name: "Addition of HX to an alkene",
      intuition:
        "The proton adds first and leaves the more stable carbocation. With peroxide a bromine radical adds first, so the order turns round.",
      definition:
        "- **Markovnikov**: H goes to the carbon that already has **more** H.\n" +
        "- **Peroxide effect** (Kharasch): **HBr only**, with a peroxide. Br goes to the carbon with more H.\n" +
        "- HCl and HI never show the peroxide effect.\n" +
        "- Reactivity: HI > HBr > HCl.\n" +
        "- A symmetrical alkene gives one product either way.",
      formula: {
        label: "Propene",
        latex: "\\mathrm{CH_3CHBrCH_3\\ \\xleftarrow{HBr}\\ CH_3CH=CH_2\\ \\xrightarrow[\\text{peroxide}]{HBr}\\ CH_3CH_2CH_2Br}",
      },
      authoredExample: {
        prompt: "2-Methylpropene reacts with HBr, first without and then with peroxide. Name the products.",
        steps: [
          "Without: Br on C-2, the carbon with no H.",
          "With: Br on C-1.",
        ],
        answer: "2-bromo-2-methylpropane, then 1-bromo-2-methylpropane",
      },
      selfCheckExample: {
        prompt: "But-1-ene reacts with HCl in the presence of peroxide. Name the product.",
        steps: [
          "HCl has no peroxide effect, so use Markovnikov's rule.",
        ],
        answer: "2-chlorobutane",
      },
      practiceSet: [
        { prompt: "Propene with HCl?", answer: "2-chloropropane" },
        { prompt: "Propene with HBr and peroxide?", answer: "1-bromopropane" },
        { prompt: "But-2-ene with HBr: how many structural products?", answer: "1" },
        { prompt: "Intermediate in the peroxide reaction?", answer: "free radical" },
      ],
      pyqExampleId: "955698c8-d459-4a28-a2c7-8babbd86f876",
      traps: [
        {
          title: "HI after a peroxide reaction",
          body: "The second reaction has no peroxide and uses HI. The option with both halogens at the end treats the two in the same way.",
        },
        {
          title: "Which carbon is C-1",
          body: "In propene the end carbon has 2 H and the middle one 1 H. The new H joins the end carbon.",
        },
        {
          title: "Peroxide with everything",
          body: "Read the reagent first. Peroxide changes the product only with HBr.",
        },
      ],
    },
  ],
};
