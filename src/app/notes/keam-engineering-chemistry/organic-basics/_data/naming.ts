import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_OG_NAMING_NOTE: SubtopicNote = {
  subtopicName: "Naming, Structure and Isomerism",
  title: "Naming, Structure and Isomerism",
  oneLineDefinition:
    "IUPAC names with two groups, counting bonds, and finding isomers.",
  whyItMatters:
    "10 questions: 3 from KEAM Pharmacy and 7 from KEAM Engineering (3 from 2026). Draw the full structure before you count.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecog-iupac",
      name: "IUPAC names and classes of compounds",
      intuition:
        "A name must lead to one structure only. So the main group gets the ending and the lowest number, and everything else becomes a prefix.",
      definition:
        "- Priority: \\(\\mathrm{-COOH}\\) \\(>\\) ester \\(>\\) amide \\(>\\) \\(\\mathrm{-CN}\\) \\(>\\) \\(\\mathrm{-CHO}\\) \\(>\\) ketone \\(>\\) alcohol \\(>\\) amine \\(>\\) double and triple bonds.\n" +
        "- As a prefix: \\(\\mathrm{-OH}\\) is hydroxy, ketone is oxo, \\(\\mathrm{-CN}\\) is cyano.\n" +
        "- \\(\\mathrm{(CH_2)_3}\\) means three \\(\\mathrm{CH_2}\\) groups in a row.\n" +
        "- **Benzenoid**: has a benzene ring. **Non-benzenoid aromatic**: aromatic without one, such as tropone and azulene.\n" +
        "- **Heterocyclic**: a ring with N, O or S, such as pyridine and furan.",
      visualizationSlug: "carb-functional-groups",
      formula: {
        label: "Priority of the common groups",
        latex: "-COOH>-CHO>\\;C{=}O>-OH>-NH_2",
      },
      authoredExample: {
        prompt: "Name \\(\\mathrm{OHC-CH_2-CH_2-CH(OH)-CH_3}\\).",
        steps: [
          "The aldehyde is the main group, so its carbon is C1.",
          "Five carbons, with OH on C4.",
        ],
        answer: "4-hydroxypentanal",
      },
      selfCheckExample: {
        prompt: "Name \\(\\mathrm{HOOC-CH_2-CH_2-CH_2-Cl}\\).",
        steps: [
          "Acid carbon is C1; chlorine is on C4.",
        ],
        answer: "4-chlorobutanoic acid",
      },
      practiceSet: [
        { prompt: "Prefix for a ketone group?", answer: "oxo" },
        { prompt: "Suffix for an aldehyde?", answer: "-al" },
        { prompt: "Class of furan?", answer: "heterocyclic aromatic" },
        { prompt: "Higher priority: alcohol or ketone?", answer: "ketone" },
      ],
      pyqExampleId: "fb96fbf7-abf5-417c-8d49-0899f93253a3",
      traps: [
        {
          title: "Numbering from the OH end",
          body: "Number from the end that gives the main group the lower number. The hydroxy group then takes what remains.",
        },
        {
          title: "Two endings",
          body: "\"2-oxo-heptan-7-ol\" treats the alcohol as the main group. The ketone outranks it.",
        },
        {
          title: "Carbons in the bracket",
          body: "Count the end carbons, the bracket and the carbonyl carbon. Losing one gives a hexane name.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecog-count",
      name: "Counting bonds in a structure",
      intuition:
        "A name hides the hydrogens. The formula brings them back, and then the bonds can be counted without a drawing.",
      definition:
        "- Acyclic compound: \\(\\sigma\\) bonds \\(=\\) atoms \\(-1\\).\n" +
        "- \\(\\pi\\) bonds: one for each double bond, two for each triple bond.\n" +
        "- C-H bonds \\(=\\) number of H atoms (when all H are on C).\n" +
        "- C-C links in an open chain \\(=\\) carbons \\(-1\\), single and multiple together.\n" +
        "- Buta-1,3-diene \\(\\mathrm{C_4H_6}\\): 1 C-C, 2 C=C and 6 C-H.\n" +
        "- Hybridisation of carbon: only single bonds \\(sp^3\\), one double bond \\(sp^2\\), a triple bond \\(sp\\).",
      formula: {
        label: "Alkene with one double bond",
        latex: "C_nH_{2n}:\\ \\sigma=3n-1,\\ \\pi=1",
      },
      authoredExample: {
        prompt: "Count the \\(\\sigma\\) and \\(\\pi\\) bonds in but-1-yne.",
        steps: [
          "\\(\\mathrm{C_4H_6}\\): 10 atoms, so 9 \\(\\sigma\\).",
          "A triple bond gives 2 \\(\\pi\\).",
        ],
        answer: "\\(9\\sigma\\) and \\(2\\pi\\)",
      },
      selfCheckExample: {
        prompt: "Count the C-H and C-C bonds in 2-methylpropane.",
        steps: [
          "\\(\\mathrm{C_4H_{10}}\\): 10 H and 4 C in an open chain.",
        ],
        answer: "10 C-H and 3 C-C",
      },
      practiceSet: [
        { prompt: "\\(\\sigma\\) bonds in propane?", answer: "10" },
        { prompt: "\\(\\pi\\) bonds in buta-1,3-diene?", answer: "2" },
        { prompt: "Formula of 2-methylbut-2-ene?", answer: "\\(\\mathrm{C_5H_{10}}\\)" },
        { prompt: "\\(\\sigma\\) bonds in cyclopropane?", answer: "9" },
      ],
      pyqExampleId: "9298187c-c372-4015-8b15-7f8e976edfe0",
      traps: [
        {
          title: "Order of the pair",
          body: "The option with the two numbers exchanged is printed. Read whether sigma or pi is asked first.",
        },
        {
          title: "The branch",
          body: "\"3-methyl\" adds a carbon with three hydrogens. The chain name alone gives one carbon too few.",
        },
        {
          title: "An impossible name",
          body: "One KEAM stem names \"but-2-en-1-yne\", in which one carbon would need five bonds. The answer fits buta-1,3-diene, if its three C-C links are counted together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecog-isomer",
      name: "Structural and optical isomers",
      intuition:
        "Structural isomers differ in what is joined to what. Optical isomers have the same joints but are mirror images.",
      definition:
        "- For two halogens on a chain: first put both on one carbon, then on different carbons, and drop the repeats.\n" +
        "- **Chiral carbon**: four different groups on one \\(sp^3\\) carbon.\n" +
        "- A carbon of a double bond cannot be chiral.\n" +
        "- Alkanes: \\(\\mathrm{C_4H_{10}}\\) has 2 isomers, \\(\\mathrm{C_5H_{12}}\\) 3, \\(\\mathrm{C_6H_{14}}\\) 5.",
      visualizationSlug: "imat-chirality-mirror",
      formula: {
        label: "Chiral carbon",
        latex: "C(a,b,c,d),\\quad a\\ne b\\ne c\\ne d",
      },
      authoredExample: {
        prompt: "How many structural isomers has \\(\\mathrm{C_2H_4Br_2}\\)?",
        steps: [
          "Both Br on one carbon: 1,1. On different carbons: 1,2.",
        ],
        answer: "2",
      },
      selfCheckExample: {
        prompt: "Is 2-bromobutane optically active?",
        steps: [
          "C2 carries H, Br, methyl and ethyl: four different groups.",
        ],
        answer: "Yes, C2 is chiral",
      },
      practiceSet: [
        { prompt: "Isomers of \\(\\mathrm{C_3H_7Cl}\\)?", answer: "2" },
        { prompt: "Isomers of \\(\\mathrm{C_5H_{12}}\\)?", answer: "3" },
        { prompt: "Is propan-2-ol chiral?", answer: "no" },
        { prompt: "Smallest chiral alkane has how many carbons?", answer: "7" },
      ],
      pyqExampleId: "88da1a33-c499-4638-9571-f4a8b92cdc0b",
      traps: [
        {
          title: "Both halogens on the middle carbon",
          body: "2,2-dichloropropane is easy to miss. Without it the count is one short, and that number is printed.",
        },
        {
          title: "Counting one isomer twice",
          body: "1,2 and 2,3 on a three-carbon chain are the same compound numbered from the other end.",
        },
        {
          title: "Two equal groups",
          body: "4-methylpent-1-ene has two methyl groups on C4, so that carbon is not chiral. Moving the methyl to C3 makes four different groups.",
        },
      ],
    },
  ],
};
