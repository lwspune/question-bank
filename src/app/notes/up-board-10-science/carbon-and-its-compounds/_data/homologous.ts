import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CC_HOMOLOGOUS_NOTE: SubtopicNote = {
  subtopicName: "Homologous Series and Nomenclature",
  title: "Functional Groups, Homologous Series and Naming",
  oneLineDefinition:
    "A functional group decides how a carbon compound reacts; compounds with the same group that differ by CH₂ form a homologous series; and the IUPAC name is built from the chain length plus the group's prefix or suffix.",
  whyItMatters:
    "30 questions, the biggest page in the chapter. Fourteen are MCQs, eight of them on spotting a functional group. The written questions ask IUPAC names of given compounds (both years), structural formulas of named compounds (both years), and the homologous series with examples (four times).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utscc-functional-groups",
      name: "Functional groups",
      intuition:
        "Most of a carbon compound is a dull chain of carbons and hydrogens. The functional group is the small active part stuck on it, and it decides how the whole molecule behaves, the way a key's teeth decide which lock it opens.",
      definition:
        "- A **functional group** is an atom or group of atoms that replaces hydrogen in a hydrocarbon and gives the compound its characteristic properties.\n" +
        "- **Aldehyde** and **ketone** both have C=O. In an aldehyde the C=O carbon also carries a hydrogen and sits at the END of the chain; in a ketone it is joined to two carbons, INSIDE the chain.\n" +
        "- A **carboxylic acid** has C=O and -OH on the same carbon: -COOH.",
      table: {
        columns: ["Class", "Group", "Name ending", "Example"],
        rows: [
          { cells: ["Halo", "-Cl, -Br", "prefix chloro-, bromo-", "Chloropropane, CH₃CH₂CH₂Cl"] },
          { cells: ["Alcohol", "-OH", "-ol", "Ethanol, C₂H₅OH"] },
          { cells: ["Aldehyde", "-CHO", "-al", "Methanal, HCHO"] },
          { cells: ["Ketone", ">C=O (between two carbons)", "-one", "Propanone, CH₃COCH₃"] },
          { cells: ["Carboxylic acid", "-COOH", "-oic acid", "Ethanoic acid, CH₃COOH"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the functional group in CH₃CH₂CHO.", answer: "Aldehyde, -CHO" },
        { prompt: "Which class of compound has the group >C=O between two carbon atoms?", answer: "Ketone" },
        { prompt: "What is the functional group in methanol?", answer: "Alcohol, -OH" },
      ],
      pyqExampleId: "3f8dcea3-07db-42b5-9575-6dbb5177eecb",
      traps: [
        {
          title: "Aldehyde and ketone swapped",
          body: "Both have C=O. If the carbon also holds an H (-CHO), it is an aldehyde; if it sits between two carbons, it is a ketone. Look at what is on both sides of the C=O.",
        },
        {
          title: "Acid mistaken for alcohol",
          body: "-COOH contains -OH, but it is a carboxylic acid group. An alcohol has -OH on a carbon with no C=O.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utscc-homologous",
      name: "Homologous series",
      intuition:
        "A homologous series is a family photo: every member has the same functional group (the family face), and each is one CH₂ bigger than the one before, so their sizes step up evenly while their behaviour stays the same.",
      definition:
        "- A **homologous series** is a series of carbon compounds with the same functional group, in which each member differs from the next by a -CH₂- unit.\n" +
        "- **Features:** (1) all members fit one general formula; (2) successive members differ by CH₂, that is by **14 u** in molecular mass; (3) chemical properties are similar, since the functional group decides them; (4) physical properties such as melting point, boiling point and solubility change gradually as the mass increases.\n" +
        "- Alkanes CH₄, C₂H₆, C₃H₈ (CₙH₂ₙ₊₂) form one series; alkenes C₂H₄, C₃H₆, C₄H₈ (CₙH₂ₙ) form another.\n" +
        "- Two compounds belong to the same series only if they have the same functional group AND differ by whole CH₂ units.",
      formula: {
        label: "Next member of a series",
        latex: "\\text{next member} = \\text{previous member} + \\text{CH}_2 \\quad (\\text{mass} + 14\\,\\text{u})",
      },
      authoredExample: {
        prompt: "The first member of the carboxylic acid series is HCOOH. Write the next two members and show the mass difference (C = 12, H = 1, O = 16).",
        steps: [
          "Add CH₂ each time: HCOOH, then CH₃COOH, then C₂H₅COOH.",
          "Masses: HCOOH = 1 + 12 + 32 + 1 = 46 u; CH₃COOH = 60 u; C₂H₅COOH = 74 u.",
          "Each step adds 14 u, the mass of CH₂, and all three keep the -COOH group.",
        ],
        answer: "CH₃COOH (ethanoic acid) and C₂H₅COOH (propanoic acid); each differs by 14 u",
      },
      practiceSet: [
        { prompt: "Do C₂H₆ and C₂H₅OH belong to the same homologous series?", answer: "No: they have different functional groups" },
        { prompt: "By how much do the molecular masses of successive members differ?", answer: "14 u (one CH₂ unit)" },
        { prompt: "Which of CH₄, C₂H₄, C₃H₈ is the odd one out?", answer: "C₂H₄: it is an alkene; the other two are alkanes" },
      ],
      pyqExampleId: "d51ea993-4ffd-456e-8c3c-1883f0ae5dea",
      traps: [
        {
          title: "Same carbon count taken as a series",
          body: "C₃H₄, C₃H₆ and C₃H₈ all have three carbons but are from three different families. Members of a series differ by CH₂, not by H₂.",
        },
        {
          title: "Features left out",
          body: "A note on homologous series earns more with the four features (general formula, 14 u difference, similar chemical properties, gradual change in physical properties) and one series written out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utscc-naming",
      name: "IUPAC names",
      intuition:
        "An IUPAC name is a code with three parts: how long the chain is, what is stuck on it, and where. Read the chain, find the group, number from the end nearer the group, and assemble.",
      definition:
        "- **Word root** from the number of carbons in the longest chain (count the carbon of -CHO or -COOH): meth (1), eth (2), prop (3), but (4), pent (5).\n" +
        "- **Suffix** replaces the final 'e' of the alkane: -ol (alcohol), -al (aldehyde), -one (ketone), -oic acid (acid), -ene (double bond), -yne (triple bond).\n" +
        "- A halogen is a **prefix**: chloro-, bromo-.\n" +
        "- **Numbering:** start from the end nearer the functional group, so it gets the lowest number. The aldehyde and acid carbons are always carbon 1.\n" +
        "- Common names are not IUPAC names: acetic acid is ethanoic acid, formaldehyde is methanal, acetone is propanone.",
      formula: {
        label: "Parts of a name",
        latex: "\\text{position-prefix} + \\text{word root} + \\text{position-suffix}",
      },
      authoredExample: {
        prompt: "Name CH₃-CH₂-CH(Br)-CH₃ and CH₃-CH₂-CH₂-COOH.",
        steps: [
          "First: four carbons, all single bonds, so the root is butane. Number from the end nearer bromine: it is on carbon 2. Name: 2-bromobutane.",
          "Second: four carbons counting the -COOH carbon, so the root is but-, and the acid suffix -oic acid replaces the final e.",
          "The acid carbon is carbon 1, so no number is needed. Name: butanoic acid.",
        ],
        answer: "2-Bromobutane; butanoic acid",
      },
      practiceSet: [
        { prompt: "Give the IUPAC name of CH₃CHO.", answer: "Ethanal" },
        { prompt: "Give the IUPAC name of CH₃CH₂COCH₃.", answer: "Butan-2-one (butanone)" },
        { prompt: "Write the molecular formula of propan-1-ol.", answer: "C₃H₈O (CH₃CH₂CH₂OH)" },
      ],
      pyqExampleId: "e32b1e26-b789-4bb0-9471-116947cb1199",
      traps: [
        {
          title: "Numbering from the wrong end",
          body: "Number from the end nearer the FUNCTIONAL group, not the end nearer a halogen or a branch. In CH₃CH₂CH₂COCH₃ the C=O is nearer the right-hand end: pentan-2-one, not pentan-4-one.",
        },
        {
          title: "Leaving out the carbon of the group",
          body: "The carbon in -CHO and -COOH is part of the chain. CH₃COOH has two carbons: ethanoic acid, not methanoic acid.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utscc-structures",
      name: "Writing structural formulas",
      intuition:
        "Turning a name into a structure is the naming code run backwards: draw the chain the root asks for, put the group where the number says, then fill every carbon up to four bonds with hydrogens.",
      definition:
        "- **Steps:** (1) the word root gives the number of carbons: draw them in a row; (2) put the functional group at the position given (an aldehyde or acid on carbon 1); (3) add hydrogens so each carbon has four bonds.\n" +
        "- Count the bonds of each carbon at the end: a carbon with a double bond to oxygen needs only two more bonds.\n" +
        "- **Neopentane** (2,2-dimethylpropane) is C₅H₁₂ with one central carbon joined to four CH₃ groups, C(CH₃)₄.",
      formula: {
        label: "Bonds each atom makes",
        latex: "\\text{C}: 4 \\qquad \\text{O}: 2 \\qquad \\text{H}: 1 \\qquad \\text{Cl}: 1",
      },
      authoredExample: {
        prompt: "Write the structural formula of propanone.",
        steps: [
          "Prop- means three carbons; -one means a ketone, which must be inside the chain, so on carbon 2.",
          "Put =O on the middle carbon. It now has two bonds to O and one to each neighbour: four.",
          "The end carbons each need three hydrogens: \\(\\text{CH}_3-\\overset{\\overset{\\text{O}}{\\|}}{\\text{C}}-\\text{CH}_3\\).",
        ],
        answer: "CH₃-CO-CH₃, with the C=O on the middle carbon",
      },
      practiceSet: [
        { prompt: "Write the condensed structure of butan-1-ol.", answer: "CH₃CH₂CH₂CH₂OH" },
        { prompt: "How many hydrogens are on the middle carbon of 2-chloropropane?", answer: "One: CH₃-CH(Cl)-CH₃" },
        { prompt: "Write the condensed structure of ethanal.", answer: "CH₃CHO" },
      ],
      pyqExampleId: "ec72bd98-2ffe-4553-a826-9766d05ede33",
      traps: [
        {
          title: "A carbon with five bonds",
          body: "After drawing, count every carbon's bonds. A C=O carbon with two hydrogens and a neighbour has five bonds, which is impossible.",
        },
        {
          title: "Propionic acid drawn with two carbons",
          body: "Propionic acid is propanoic acid: three carbons including the COOH carbon, CH₃CH₂COOH.",
        },
      ],
    },
  ],
};
