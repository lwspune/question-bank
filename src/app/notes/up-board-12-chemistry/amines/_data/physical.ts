import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AM_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Properties of Amines",
  title: "Physical Properties of Amines: Solubility and Boiling Points",
  oneLineDefinition:
    "Why lower amines dissolve in water and aniline hardly does, and how hydrogen bonding sets the boiling points of primary, secondary and tertiary amines and of amines against alcohols.",
  whyItMatters:
    "6 questions, all \"give the reason\" or \"write in order\" parts. Why ethylamine dissolves in water and aniline does not was asked in 2023 and again in 2026; the solubility order of aniline, diethylamine and ethylamine in 2025; why primary amines boil higher than tertiary amines in 2024; and in 2025 both the boiling point order of ethanol, dimethylamine and ethylamine and why amines boil lower than comparable alcohols and carboxylic acids. Every one is answered with hydrogen bonding, said for both compounds.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcam-solubility",
      name: "Solubility of amines in water",
      intuition:
        "An -NH₂ group can hydrogen bond to water, so it pulls an amine into water. The carbon part cannot, and it pushes the amine out. Small amines are mostly -NH₂ and dissolve. As the carbon part grows, the push wins, and a big hydrocarbon part such as a benzene ring makes the amine nearly insoluble.",
      definition:
        "- The lower aliphatic amines are **gases with a fishy odour**; primary amines with three or more carbons are liquids, and higher ones solids.\n" +
        "- **Lower aliphatic amines are soluble in water** because they form **hydrogen bonds with water** molecules.\n" +
        "- **Solubility falls as the molar mass rises**, because the **hydrophobic alkyl part** grows. Higher amines are essentially insoluble.\n" +
        "- **Aniline** has a large hydrophobic **phenyl group**, so it is only sparingly soluble.\n" +
        "- Oxygen (electronegativity 3.5) is more electronegative than nitrogen (3.0), so an **alcohol is more soluble than the amine** of the same chain.\n" +
        "- Amines dissolve in organic solvents such as alcohol, ether and benzene.\n" +
        "- Aniline and other arylamines are usually colourless but turn coloured on storage by **atmospheric oxidation**.",
      authoredExample: {
        prompt: "Methanamine is very soluble in water, but pentan-1-amine is only slightly soluble. Give the reason.",
        steps: [
          "Both have an -NH₂ group that forms hydrogen bonds with water: CH₃-NH₂ ··· H-O-H.",
          "In methanamine the hydrocarbon part is one CH₃ group, so hydrogen bonding with water decides the matter and it dissolves.",
          "In pentan-1-amine the hydrophobic chain has five carbons. It cannot hydrogen bond, and it cuts down the hydrogen bonding of the molecule with water.",
          "So solubility falls as the alkyl part grows.",
        ],
        answer: "Both hydrogen bond with water, but the large hydrophobic alkyl part of pentan-1-amine lowers its solubility",
      },
      selfCheckExample: {
        prompt: "Which is more soluble in water, propan-1-ol or propan-1-amine? Explain with the electronegativities of O (3.5) and N (3.0).",
        steps: [
          "Both form hydrogen bonds with water through O-H or N-H.",
          "Oxygen is more electronegative than nitrogen, so the O-H bond is more polar and its hydrogen bonds with water are stronger.",
        ],
        answer: "Propan-1-ol, because its O-H forms stronger hydrogen bonds with water than the N-H of the amine",
      },
      practiceSet: [
        { prompt: "Are higher aliphatic amines soluble in water?", answer: "No, they are essentially insoluble: the large hydrophobic alkyl part outweighs the hydrogen bonding of -NH₂" },
        { prompt: "Why does a freshly distilled sample of aniline turn coloured on standing?", answer: "It is oxidised by the air (atmospheric oxidation)" },
        { prompt: "What is the physical state and smell of the lower aliphatic amines?", answer: "Gases with a fishy odour" },
      ],
      pyqExampleId: "0ca98b4f-501b-4ced-9e8e-8e881836009f",
      traps: [
        {
          title: "Saying aniline cannot hydrogen bond",
          body: "Aniline has an -NH₂ group and does form hydrogen bonds. Its poor solubility comes from the large phenyl group, which lowers the extent of hydrogen bonding. Give both halves.",
        },
        {
          title: "Leaving the order without a direction",
          body: "When a paper says \"write the solubility order\" without saying increasing or decreasing, write which one you mean (\"increasing order:\") before the list.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcam-boiling",
      name: "Boiling points and hydrogen bonding",
      intuition:
        "To boil a liquid you must pull its molecules apart. Amines that have hydrogen on nitrogen stick to each other through N-H···N hydrogen bonds. Two hydrogens on nitrogen means more sticking than one, and none means none. Alcohols stick harder still, because O-H is more polar than N-H.",
      definition:
        "- Primary and secondary amines **associate through intermolecular hydrogen bonds** between the nitrogen of one molecule and the hydrogen of another.\n" +
        "- Association is **greater in primary amines** (two N-H hydrogens) than in secondary amines (one).\n" +
        "- **Tertiary amines have no N-H**, so they do not associate in this way.\n" +
        "- So for **isomeric amines** the boiling points run **primary > secondary > tertiary**.\n" +
        "- **Alcohols are more polar than amines** and form stronger intermolecular hydrogen bonds, so an alcohol boils higher than an amine of about the same molar mass. Alkanes, with no hydrogen bonding, boil lowest.\n" +
        "- NCERT's values (molar mass 72 to 74): n-C₄H₉NH₂ 350.8 K, (C₂H₅)₂NH 329.3 K, C₂H₅N(CH₃)₂ 310.5 K, C₂H₅CH(CH₃)₂ 300.8 K, n-C₄H₉OH 390.3 K.",
      formula: {
        label: "Order of boiling points at similar molar mass",
        latex: "\\text{alcohol} > 1^\\circ\\ \\text{amine} > 2^\\circ\\ \\text{amine} > 3^\\circ\\ \\text{amine} > \\text{alkane}",
      },
      authoredExample: {
        prompt: "Arrange butan-1-amine, N-ethylethanamine and N,N-dimethylethanamine (all C₄H₁₁N) in decreasing order of boiling point. Give the reason.",
        steps: [
          "Butan-1-amine is primary: two hydrogens on nitrogen, the most intermolecular hydrogen bonding (b.p. 350.8 K).",
          "N-Ethylethanamine is secondary: one hydrogen on nitrogen, less association (b.p. 329.3 K).",
          "N,N-Dimethylethanamine is tertiary: no hydrogen on nitrogen, no association (b.p. 310.5 K).",
          "The more hydrogen bonding, the more energy is needed to separate the molecules.",
        ],
        answer: "Butan-1-amine > N-ethylethanamine > N,N-dimethylethanamine",
      },
      selfCheckExample: {
        prompt: "Butan-1-ol boils at 390.3 K and butan-1-amine at 350.8 K, though their molar masses are almost equal. Explain.",
        steps: [
          "Both liquids are held together by intermolecular hydrogen bonds.",
          "Oxygen is more electronegative than nitrogen, so O-H is more polar than N-H and the alcohol's hydrogen bonds are stronger.",
        ],
        answer: "The stronger O-H···O hydrogen bonds of butan-1-ol need more energy to break, so it boils higher",
      },
      practiceSet: [
        { prompt: "Which of these cannot form intermolecular hydrogen bonds with its own molecules: (CH₃)₃N or CH₃CH₂CH₂NH₂?", answer: "(CH₃)₃N: it has no hydrogen on nitrogen" },
        { prompt: "Write the order of boiling points of isomeric primary, secondary and tertiary amines.", answer: "Primary > secondary > tertiary" },
        { prompt: "Which boils higher, N,N-dimethylethanamine or 2-methylbutane, of nearly the same molar mass?", answer: "N,N-Dimethylethanamine (310.5 K against 300.8 K): it is polar, while the alkane is not" },
      ],
      pyqExampleId: "4712f076-6cb5-4bad-af05-1341fe33fd8f",
      traps: [
        {
          title: "Using the amine order for compounds that are not isomers",
          body: "Primary > secondary > tertiary holds when the molar masses match. A large tertiary amine can boil higher than a small primary one, so check the formulas before you apply the rule.",
        },
        {
          title: "Explaining a tertiary amine's low boiling point with one side only",
          body: "Say both: the primary amine has N-H hydrogens and hydrogen bonds; the tertiary amine has no N-H and cannot. One side alone loses marks.",
        },
      ],
    },
  ],
};
