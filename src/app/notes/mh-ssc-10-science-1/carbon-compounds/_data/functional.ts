import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_CC_FUNCTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Functional Groups and Homologous Series",
  title: "Functional Groups, Homologous Series and Benzene",
  oneLineDefinition:
    "A functional group is a hetero atom or a group containing one that gives a carbon compound its chemical properties; a homologous series is a family with the same functional group on chains that grow by one -CH₂- unit at a time.",
  whyItMatters:
    "14 questions, ten of them from board papers. The board asked the first four alcohols (2019), to define a homologous series (2022), a flow chart of the kinds of hydrocarbons (2023), the functional group of a carboxylic acid as an MCQ (2024 and 2026), true or false on benzene being aromatic (2024), a table of ten alkanes (2025), and in 2026 the formulae of benzene, why vegetable oil is hydrogenated and the name of ethane from its structure.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-cc-groups",
      name: "Hetero atoms and functional groups",
      intuition:
        "Put an -OH on any carbon chain and it behaves like an alcohol, long chain or short. The special atom, not the chain, decides how the compound reacts.",
      definition:
        "- Carbon also bonds with **halogens, oxygen, nitrogen and sulphur**. Their atoms take the place of one or more hydrogen atoms in a hydrocarbon chain, and the tetravalency of carbon stays satisfied.\n" +
        "- **Hetero atom:** the atom of an element that substitutes for hydrogen in the chain. Sometimes hetero atoms come as a group of atoms.\n" +
        "- **Functional group:** the hetero atom, or the group of atoms containing it, that gives the compound its specific chemical properties, whatever the length and nature of the chain.\n" +
        "- The free valency of a functional group is shown by a short line; the group joins the chain in place of a hydrogen with that valency.\n" +
        "- **Carbon-carbon double and triple bonds** are also functional groups, because they too give their compounds special chemical properties.\n" +
        "- Examples: chloroethane \\(\\text{CH}_3-\\text{CH}_2-\\text{Cl}\\), ethanol \\(\\text{CH}_3-\\text{CH}_2-\\text{OH}\\), ethanal \\(\\text{CH}_3-\\text{CHO}\\), propanone \\(\\text{CH}_3-\\text{CO}-\\text{CH}_3\\), ethanoic acid \\(\\text{CH}_3-\\text{COOH}\\), methanamine \\(\\text{CH}_3-\\text{NH}_2\\).",
      table: {
        columns: ["Hetero atom", "Functional group", "Condensed formula"],
        rows: [
          { cells: ["Halogen (chlorine, bromine, iodine)", "Halo (chloro, bromo, iodo)", "-X (-Cl, -Br, -I)"] },
          { cells: ["Oxygen", "Alcohol", "-OH"] },
          { cells: ["Oxygen", "Aldehyde", "-CHO"] },
          { cells: ["Oxygen", "Ketone", "-CO-"] },
          {
            cells: ["Oxygen", "Carboxylic acid", "-COOH"],
            pyqExampleId: "d4c34ebf-7575-44b3-a2a5-a007c99931e8",
            noteAmber: "Board 2024 and 2026 both asked the functional group of a carboxylic acid as an MCQ.",
          },
          { cells: ["Oxygen", "Ether", "-O-"] },
          { cells: ["Oxygen", "Ester", "-COO-"] },
          { cells: ["Nitrogen", "Amine", "-NH₂"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the functional group and its hetero atom in CH₃-CH₂-CHO.",
        steps: [
          "The group at the end of the chain is -CHO.",
          "-CHO is the aldehyde group, and its hetero atom is oxygen.",
        ],
        answer: "Aldehyde group (-CHO); hetero atom oxygen",
      },
      practiceSet: [
        { prompt: "What is the hetero atom in an amine?", answer: "Nitrogen" },
        { prompt: "Which functional group has the condensed formula -CO-?", answer: "Ketone" },
        { prompt: "Why is a carbon-carbon double bond counted as a functional group?", answer: "Because compounds containing it get specific chemical properties due to it" },
      ],
      pyqExampleId: "d4c34ebf-7575-44b3-a2a5-a007c99931e8",
      traps: [
        {
          title: "Mixing up -CHO and -CO-",
          body: "-CHO (with a hydrogen) is the aldehyde group at the end of a chain. -CO- (no hydrogen, carbon in the middle) is the ketone group.",
        },
        {
          title: "Calling the hetero atom 'any atom other than carbon'",
          body: "It is the atom that substitutes for hydrogen in the chain: a halogen, oxygen, nitrogen or sulphur atom.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-cc-homologous",
      name: "Homologous series and general formulae",
      intuition:
        "A homologous series is like a staircase: each step adds one -CH₂- unit. The chemistry stays the same on every step, while properties like boiling point climb steadily.",
      definition:
        "- **Homologous series:** the series of compounds formed by joining the same functional group in place of a particular hydrogen atom on chains of sequentially increasing length. Its members are **homologues** of each other.\n" +
        "- From one member to the next: one **methylene unit (-CH₂-)** is added, the **molecular mass rises by 14 u**, and the number of carbon atoms rises by one.\n" +
        "- **Chemical properties** of the members are similar (same functional group).\n" +
        "- **Physical properties** such as boiling point show a **gradation**, changing in one direction along the series.\n" +
        "- All members share one **general molecular formula**.\n" +
        "- Alcohols: methanol \\(\\text{CH}_3-\\text{OH}\\), ethanol, propanol, butanol \\(\\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{CH}_2-\\text{OH}\\); boiling points rise 63, 78, 97, 118 °C.\n" +
        "- Alkenes start at \\(n = 2\\) (ethene) and alkynes at \\(n = 2\\) (ethyne), because a double or triple bond needs two carbons.",
      formula: {
        label: "General formulae",
        latex: "\\text{alkane: } \\text{C}_n\\text{H}_{2n+2} \\qquad \\text{alkene: } \\text{C}_n\\text{H}_{2n} \\qquad \\text{alkyne: } \\text{C}_n\\text{H}_{2n-2}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of carbon atoms in the member" },
        ],
      },
      authoredExample: {
        prompt: "Write the molecular formulae of the first, second and third members of the alkyne series, using \\(n = 2, 3, 4\\).",
        steps: [
          "General formula: \\(\\text{C}_n\\text{H}_{2n-2}\\).",
          "\\(n = 2\\): \\(2 \\times 2 - 2 = 2\\), giving \\(\\text{C}_2\\text{H}_2\\).",
          "\\(n = 3\\): \\(2 \\times 3 - 2 = 4\\), giving \\(\\text{C}_3\\text{H}_4\\).",
          "\\(n = 4\\): \\(2 \\times 4 - 2 = 6\\), giving \\(\\text{C}_4\\text{H}_6\\).",
        ],
        answer: "C₂H₂, C₃H₄, C₄H₆",
      },
      selfCheckExample: {
        prompt: "Methanol, CH₄O, has a molecular mass of 32 u. Without adding up atoms, find the molecular mass of propanol, the third member of the alcohol series.",
        steps: [
          "Propanol is two members after methanol, so two -CH₂- units are added.",
          "Each unit adds 14 u: \\(32 + 2 \\times 14 = 60\\) u.",
          "Check: \\(\\text{C}_3\\text{H}_8\\text{O} = 36 + 8 + 16 = 60\\) u.",
        ],
        answer: "60 u",
      },
      practiceSet: [
        { prompt: "Write the molecular formula of the fourth member of the alkene series.", answer: "C₅H₁₀ (1-pentene)" },
        { prompt: "Which changes steadily along a homologous series: chemical properties or boiling point?", answer: "Boiling point; the chemical properties stay similar" },
        { prompt: "Write the molecular formula of the 12th member of the alkane series.", answer: "C₁₂H₂₆" },
      ],
      pyqExampleId: "22628e3a-f959-443b-a6b8-07322ea6d661",
      traps: [
        {
          title: "Similar physical properties",
          body: "Members have similar CHEMICAL properties. Their physical properties change gradually; a definition that says 'similar properties' alone is incomplete.",
        },
        {
          title: "Starting the alkene series at one carbon",
          body: "A double bond needs two carbons, so the first alkene is ethene, C₂H₄ (n = 2), and the first alkyne is ethyne, C₂H₂.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-cc-benzene",
      name: "Reading structures: single bonds, double bonds and benzene",
      intuition:
        "Count the bonds between the carbons. All single means saturated. A double or triple bond means unsaturated, and a six-carbon ring of alternate double bonds is benzene.",
      definition:
        "- From a structural formula, count the carbons, check the bond between them, then name the compound.\n" +
        "- **Benzene:** molecular formula \\(\\text{C}_6\\text{H}_6\\). Six carbon atoms form a ring with **three alternate double bonds**, and one hydrogen atom is attached to each carbon.\n" +
        "- Compounds having this characteristic ring in their structure are **aromatic compounds**.\n" +
        "- **Vegetable oils** have long, unsaturated carbon chains (with C=C bonds). With hydrogen and a **nickel catalyst** the double bonds become single bonds and the chains become saturated: this gives **Vanaspati ghee**.\n" +
        "- \\(-\\text{C}=\\text{C}- + \\text{H}_2 \\xrightarrow{\\text{Pt/Ni}} -\\text{CH}-\\text{CH}-\\)\n" +
        "- Unsaturated fats containing double bonds are healthy, while saturated fats are harmful to health.",
      table: {
        columns: ["Compound", "Molecular formula", "Structure in words", "Saturated or unsaturated"],
        rows: [
          {
            cells: ["Ethane", "C₂H₆", "Two carbons joined by a single bond, three hydrogens on each", "Saturated"],
            pyqExampleId: "635e2f56-86d8-4aa5-ae17-f98b02367a73",
            noteAmber: "Board 2026 asked to identify this hydrocarbon from its structural formula.",
          },
          { cells: ["Ethene", "C₂H₄", "Two carbons joined by a double bond, two hydrogens on each", "Unsaturated"] },
          {
            cells: ["Benzene", "C₆H₆", "Six-carbon ring with three alternate double bonds, one hydrogen on each carbon", "Unsaturated (aromatic)"],
            pyqExampleId: "1962c7ba-db58-403a-9c34-d3e4d67b3a3f",
            noteAmber: "Board 2026 asked its molecular and structural formulae; Board 2024 asked true or false: benzene is aromatic.",
          },
          {
            cells: ["Vanaspati ghee", "Long carbon chains", "Chains of vegetable oil after the double bonds take up hydrogen", "Saturated"],
            pyqExampleId: "32e9d38e-212f-46e1-8017-d7004037f35d",
            noteAmber: "Board 2026 asked why hydrogenation of vegetable oil with a nickel catalyst forms Vanaspati ghee.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Cyclohexane, C₆H₁₂, and benzene, C₆H₆, both have a ring of six carbon atoms. Which one is aromatic, and why?",
        steps: [
          "Cyclohexane has only single bonds in its ring; it is saturated.",
          "Benzene has three alternate double bonds in its six-membered ring, the unit that makes a compound aromatic.",
        ],
        answer: "Benzene, because its ring has three alternate double bonds",
      },
      practiceSet: [
        { prompt: "Name the catalyst used to convert vegetable oil into Vanaspati ghee.", answer: "Nickel" },
        { prompt: "True or false: Vanaspati ghee contains carbon-carbon double bonds.", answer: "False; hydrogenation has made its chains saturated" },
        { prompt: "Which kind of fat does the book call healthy?", answer: "Unsaturated fats, which contain double bonds" },
      ],
      pyqExampleId: "1962c7ba-db58-403a-9c34-d3e4d67b3a3f",
      traps: [
        {
          title: "Benzene without its double bonds",
          body: "A plain hexagon of six carbons with single bonds needs two hydrogens on each carbon. Benzene has one hydrogen per carbon, so draw the three alternate double bonds.",
        },
        {
          title: "A reason that stops at 'hydrogen is added'",
          body: "Say why it matters: the oil's double bonds take up hydrogen in an addition reaction (nickel catalyst), the chains become saturated, and the saturated product is Vanaspati ghee.",
        },
      ],
    },
  ],
};
