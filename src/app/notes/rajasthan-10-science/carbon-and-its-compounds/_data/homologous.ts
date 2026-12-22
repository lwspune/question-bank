import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CC_HOMOLOGOUS_NOTE: SubtopicNote = {
  subtopicName: "Homologous Series and Nomenclature",
  title: "Functional Groups, Homologous Series and Naming",
  oneLineDefinition:
    "A functional group such as -OH, -CHO, -CO- or -COOH gives a carbon compound its chemical properties; compounds with the same group whose formulas differ by CH₂ form a homologous series, and the name is built from the carbon count plus a prefix or suffix for the group.",
  whyItMatters:
    "4 questions. Three are one-mark parts: an MCQ on the functional group of a ketone (2024), the name of a three-carbon alkyne (2024) and an MCQ on the functional group of a carboxylic acid (2026). A 2026 written answer asks how carbon could form a C⁴⁻ anion and the names of two compounds shown in a figure.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtscc-func-groups",
      name: "Functional groups",
      intuition:
        "Swap one hydrogen in a hydrocarbon for an -OH or a -COOH and the compound starts to behave in a new way. That swapped-in group decides the chemistry, whatever the length of the chain.",
      definition:
        "- An atom other than carbon and hydrogen in a carbon chain is a **heteroatom** (oxygen, a halogen such as chlorine, and others).\n" +
        "- A heteroatom, or a group containing it, that gives the compound its **chemical properties** is a **functional group**.\n" +
        "- The properties depend on the functional group and **not** on the length of the carbon chain.\n" +
        "- **Aldehyde** (-CHO): the carbonyl carbon carries a hydrogen, at the END of the chain.\n" +
        "- **Ketone** (-CO-): the carbonyl carbon sits between two carbon atoms, INSIDE the chain.\n" +
        "- **Carboxylic acid** (-COOH): a carbonyl carbon that also carries an -OH group.",
      table: {
        columns: ["Class", "Functional group", "Name ending or start", "Example"],
        rows: [
          { cells: ["Halo alkane", "-Cl, -Br", "chloro-, bromo- (prefix)", "Chloroethane, CH₃CH₂Cl"] },
          { cells: ["Alcohol", "-OH", "-ol", "Methanol, CH₃OH"] },
          { cells: ["Aldehyde", "-CHO", "-al", "Ethanal, CH₃CHO"] },
          { cells: ["Ketone", "-CO-", "-one", "Butanone, CH₃COCH₂CH₃"] },
          { cells: ["Carboxylic acid", "-COOH", "-oic acid", "Methanoic acid, HCOOH"] },
        ],
      },
      practiceSet: [
        { prompt: "Which functional group is present in butanone?", answer: "The ketone group, -CO-" },
        { prompt: "What is a heteroatom?", answer: "An atom other than carbon and hydrogen, such as oxygen or chlorine, in a carbon compound" },
        { prompt: "Which functional group does an aldehyde contain?", answer: "-CHO" },
      ],
      pyqExampleId: "61ac974b-39f4-4d5e-97cb-dc9ab14695f2",
      traps: [
        {
          title: "Ketone and aldehyde swapped",
          body: "Both have C=O. If the carbonyl carbon carries a H at the end of the chain (-CHO) it is an ALDEHYDE; if it sits between two carbons (-CO-) it is a KETONE.",
        },
        {
          title: "-OH taken for a carboxylic acid",
          body: "-OH alone is an ALCOHOL. A carboxylic acid needs the C=O and the -OH on the same carbon, written -COOH.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtscc-naming",
      name: "Homologous series and naming compounds",
      intuition:
        "Methanol, ethanol and propanol each add one more CH₂ to the chain. They behave alike, and their names follow one pattern: a stem for the number of carbons and an ending for the group.",
      definition:
        "- **Homologous series:** compounds with the same functional group, in which each member differs from the next by a **-CH₂- unit**, a mass difference of **14 u**.\n" +
        "- Members have **similar chemical properties**; physical properties such as melting and boiling points **rise** as the molecular mass grows.\n" +
        "- **Step 1:** count the carbon atoms and take the stem: 1 meth, 2 eth, 3 prop, 4 but, 5 pent.\n" +
        "- **Step 2:** add the group. A halogen goes in front (chloropropane). A suffix that starts with a vowel replaces the final \"e\" of the alkane (propane + one = propanone).\n" +
        "- **Step 3:** for an unsaturated chain change \"ane\" to **\"ene\"** (double bond) or **\"yne\"** (triple bond).",
      table: {
        columns: ["Carbon atoms", "Stem", "Alkane", "Alkene or alkyne"],
        rows: [
          { cells: ["1", "Meth-", "Methane, CH₄", "None"] },
          { cells: ["2", "Eth-", "Ethane, C₂H₆", "Ethene, ethyne"] },
          { cells: ["3", "Prop-", "Propane, C₃H₈", "Propene, propyne"] },
          { cells: ["4", "But-", "Butane, C₄H₁₀", "Butene, butyne"] },
          { cells: ["5", "Pent-", "Pentane, C₅H₁₂", "Pentene, pentyne"] },
        ],
      },
      practiceSet: [
        { prompt: "Name CH₃CH₂COOH.", answer: "Propanoic acid" },
        { prompt: "Name CH₃CH₂CH₂CH₂OH.", answer: "Butanol" },
        { prompt: "By what mass do two neighbouring members of a homologous series differ?", answer: "By 14 u, the mass of one -CH₂- unit" },
      ],
      pyqExampleId: "439a82e4-a93e-4d53-8478-e80f627463e4",
      traps: [
        {
          title: "Counting hydrogens to get the stem",
          body: "The stem comes from the number of CARBON atoms only. Count every carbon in the chain, including the one in a -COOH or -CHO group.",
        },
        {
          title: "Keeping the \"e\" before a vowel ending",
          body: "Propane + one is PROPANONE, not propaneone. Drop the final \"e\" when the ending begins with a vowel.",
        },
        {
          title: "\"ene\" for a triple bond",
          body: "A double bond gives \"ene\", a triple bond \"yne\". A triple-bonded chain named with \"ene\" scores nothing.",
        },
      ],
    },
  ],
};
