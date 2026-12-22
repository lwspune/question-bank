import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BA_LIPIDS_NOTE: SubtopicNote = {
  subtopicName: "Lipids",
  title: "Lipids",
  oneLineDefinition:
    "Fats, oils and their relatives: saturated and unsaturated fatty acids, the triglyceride, the simple, compound and derived lipids, and the parts of a phospholipid and a cerebroside.",
  whyItMatters:
    "8 questions, all EASY: two from the 2025 shifts and six from the 2026 shifts. Fatty acids were asked twice (the one with no double bonds, and the unsaturated one in seed oils), and phospholipids twice (the parts of lecithin, and which parts are polar and non-polar). The rest asked what a triglyceride is made of, what a cerebroside contains, the hydrogen to oxygen ratio, and a match of lipid groups with wax, sterol, oleic and palmitic acid.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbali-fatty",
      name: "Fatty acids, triglycerides and the three lipid groups",
      intuition:
        "A fatty acid is a long tail of carbon and hydrogen with an acid group at one end. If every link in the tail is a single bond, the tail is straight and the fat packs solid; one or more double bonds put kinks in it and the fat stays liquid as an oil. Hang three such tails on one glycerol and you have the fat stored in your body.",
      definition:
        "- **Lipids** contain carbon, hydrogen and oxygen, but **very little oxygen**: the **hydrogen to oxygen ratio is greater than 2 : 1**. They do not dissolve in water but dissolve in organic solvents such as ether and chloroform.\n" +
        "- A **fatty acid** is a hydrocarbon chain ending in a carboxyl group (COOH).\n" +
        "- **Saturated fatty acids** have **only single bonds** between their carbon atoms: **palmitic** and **stearic** acid.\n" +
        "- **Unsaturated fatty acids** have **one or more double bonds**: **oleic**, **linoleic** and **linolenic** acid, common in seed oils.\n" +
        "- A **triglyceride** (a neutral fat) is **one glycerol** joined by ester bonds to **three fatty acids**. Fats rich in saturated acids are solid at room temperature; oils, rich in unsaturated acids, are liquid.\n\n" +
        "The three lipid groups:\n" +
        "- **Simple lipids:** esters of fatty acids with an alcohol. **Fats, oils and waxes.**\n" +
        "- **Compound lipids:** a simple lipid plus another group. **Phospholipids, glycolipids, lipoproteins.**\n" +
        "- **Derived lipids:** formed from the others. **Sterols** such as cholesterol, and steroids.",
      table: {
        columns: ["Lipid", "Group", "What sets it apart"],
        rows: [
          {
            cells: ["Triglyceride (fat or oil)", "Simple lipid", "One glycerol with three fatty acids"],
            pyqExampleId: "0cadc991-36d4-4611-a82c-d72d743dd470",
          },
          { cells: ["Wax", "Simple lipid", "Fatty acid with a long chain alcohol"] },
          { cells: ["Sterol (cholesterol)", "Derived lipid", "Ring structure, formed from other lipids"] },
          {
            cells: ["Palmitic acid, stearic acid", "Saturated fatty acid", "Only single bonds between carbons"],
            noteAmber: "23 April 2026 Shift II: the fatty acids with no double bond are the saturated ones; oleic and linoleic were the distractors.",
            pyqExampleId: "8c20b591-ce08-41a5-82ae-512289b7b9d1",
          },
          {
            cells: ["Oleic, linoleic, linolenic acid", "Unsaturated fatty acid", "One or more double bonds; found in seed oils"],
            pyqExampleId: "9e00d41a-9c41-48a5-ba23-7e2776d07821",
          },
        ],
      },
      pyqExampleId: "e80e61f6-c0b2-4782-93e7-a591cbc1f9fc",
      selfCheckExample: {
        prompt: "A fatty acid has 18 carbon atoms and two double bonds in its chain. Is it saturated or unsaturated, and is a fat rich in it more likely solid or liquid at room temperature?",
        steps: [
          "Any double bond between carbons makes a fatty acid unsaturated.",
          "Unsaturated fatty acids give oils, which are liquid at room temperature.",
        ],
        answer: "Unsaturated; the fat is more likely a liquid oil.",
      },
      practiceSet: [
        { prompt: "Are oils rich in saturated or in unsaturated fatty acids?", answer: "Unsaturated fatty acids" },
        { prompt: "How many fatty acids are joined to one glycerol in a triglyceride?", answer: "Three" },
        { prompt: "Which kind of bond joins each fatty acid to glycerol in a triglyceride?", answer: "An ester bond" },
        { prompt: "Is the hydrogen to oxygen ratio of a lipid more or less than 2 : 1?", answer: "More than 2 : 1 (lipids have very little oxygen)" },
      ],
      traps: [
        {
          title: "Hydrogen to oxygen, not oxygen to hydrogen",
          body: "It is the **hydrogen to oxygen** ratio that is greater than 2 : 1. \"Oxygen, hydrogen\" in the blanks reverses it, and that would mean lipids are oxygen rich, which they are not.",
        },
        {
          title: "Sterols are derived, waxes are simple",
          body: "A wax is an ester of a fatty acid with an alcohol, so it is a **simple** lipid. Cholesterol and other **sterols** are **derived** lipids. Swapping the two is the usual slip in a lipid match.",
        },
        {
          title: "Lecithin is not a fatty acid",
          body: "In an \"unsaturated fatty acid in seed oils\" question, **lecithin** is a phospholipid and **palmitic** and **stearic** acid are saturated. Only **linolenic** (or oleic, linoleic) fits.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbali-compound",
      name: "Phospholipids and glycolipids",
      intuition:
        "Take a fat, swap one fatty acid for a phosphate with a small nitrogen compound on it, and the molecule gets two faces: a head that loves water and two tails that avoid it. That double nature is why phospholipids line up into the two-layered membrane of every cell.",
      definition:
        "- A **phospholipid** is **glycerol + two fatty acids + a phosphate group + a nitrogen compound**.\n" +
        "- **Lecithin** is a phospholipid whose nitrogen compound is **choline**. So lecithin has all four parts: glycerol, fatty acids, phosphate and a nitrogen compound.\n" +
        "- A phospholipid has a **hydrophilic polar head** (the phosphate and nitrogen part) and **hydrophobic non-polar tails** (the fatty acid chains). There is no hydrophilic non-polar part and no hydrophobic polar part.\n" +
        "- Phospholipids form the **lipid bilayer** of cell membranes, heads facing the water on both sides.\n" +
        "- **Glycolipids** carry a sugar. **Cerebrosides**, found in the **white matter of the brain** and the **myelin sheath**, are described in the State Board book as **glycerol, fatty acids and galactose**. Unlike a phospholipid, they carry **no phosphate**.\n" +
        "- **Lipoproteins** join lipid with protein; they carry fats in the blood.",
      table: {
        columns: ["Compound lipid", "Parts", "Where found"],
        rows: [
          { cells: ["Lecithin (phospholipid)", "Glycerol, two fatty acids, phosphate, choline", "Cell membranes, egg yolk"] },
          { cells: ["Cephalin (phospholipid)", "Glycerol, two fatty acids, phosphate, ethanolamine", "Brain and nerve tissue"] },
          {
            cells: ["Cerebroside (glycolipid)", "Glycerol, fatty acids, galactose", "White matter of brain, myelin sheath"],
            noteAmber: "9 April 2025 Shift I: \"glycerol, fatty acids and galactose only\"; the option adding a nitrogen base was the trap.",
            pyqExampleId: "c4e076fc-0302-402d-bc4d-f30b00520c68",
          },
          { cells: ["Lipoprotein", "Lipid with protein", "Blood plasma"] },
        ],
      },
      pyqExampleId: "380691d9-c65d-423c-b448-c7f2f39ef024",
      selfCheckExample: {
        prompt: "In a cell membrane, which part of each phospholipid faces the watery fluid outside the cell, and why?",
        steps: [
          "The phosphate head is polar and hydrophilic, so it is attracted to water.",
          "The fatty acid tails are non-polar and hydrophobic, so they turn inward, away from water.",
        ],
        answer: "The polar phosphate head faces the water; the tails point into the middle of the bilayer.",
      },
      practiceSet: [
        { prompt: "Which nitrogen compound is present in cephalin?", answer: "Ethanolamine" },
        { prompt: "How many fatty acids does a phospholipid molecule carry?", answer: "Two" },
        { prompt: "Which sugar is present in a cerebroside?", answer: "Galactose" },
        { prompt: "Are the fatty acid tails of a phospholipid hydrophilic or hydrophobic?", answer: "Hydrophobic (and non-polar)" },
      ],
      traps: [
        {
          title: "Polar goes with hydrophilic",
          body: "Polar and hydrophilic belong together (the head); non-polar and hydrophobic belong together (the tails). Any option pairing **hydrophilic with non-polar** or **hydrophobic with polar** is false, so only the first two parts are right.",
        },
        {
          title: "Lecithin has all four parts",
          body: "Options that leave out the phosphate or the nitrogen compound describe a fat, not lecithin. Pick the option with **glycerol, fatty acids, phosphate and nitrogen compound** together.",
        },
        {
          title: "A cerebroside is a sugar lipid, not a phospholipid",
          body: "Galactose is what makes it a glycolipid. Do not carry lecithin's list over to it: for a cerebroside of the white matter, choose **glycerol, fatty acids and galactose only**, not the longer option that adds a nitrogenous base.",
        },
      ],
    },
  ],
};
