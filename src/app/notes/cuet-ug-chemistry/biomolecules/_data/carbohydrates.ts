import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_BM_CARBOHYDRATES_NOTE: SubtopicNote = {
  subtopicName: "Carbohydrates: Glucose, Fructose and Starch",
  title: "Carbohydrates: Glucose, Fructose and Starch",
  oneLineDefinition:
    "How glucose shows both an open chain and a six-membered ring, what its reactions prove, how fructose differs, and how starch, glycogen and cellulose store or build with glucose.",
  whyItMatters:
    "This page has 5 of the chapter's 16 questions, two of them MODERATE. Three are on glucose (a false statement about it, which OH closes the ring, and matching gluconic and saccharic acids to their structures), and two are on polysaccharides: starch as the plant store and how much of starch is amylose.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcbm-glucose",
      name: "Glucose and fructose",
      intuition:
        "Glucose is a six-carbon chain with an aldehyde at one end and five OH groups. Most of its reactions show that open chain, but a few aldehyde tests fail, because in water the chain curls round and the OH on carbon 5 joins the aldehyde carbon, closing a six-membered ring that hides the aldehyde. Fructose has the same formula with a ketone at carbon 2.",
      definition:
        "- **Glucose**, C₆H₁₂O₆, is an **aldohexose**: CHO at C1, CH₂OH at C6, OH on C2 to C5.\n" +
        "- Evidence for the open chain: with HI on long heating it gives n-hexane (six carbons in a straight chain); with hydroxylamine an oxime and with HCN a cyanohydrin (a C=O group); with acetic anhydride a pentaacetate (five OH groups).\n" +
        "- **Oxidation**: bromine water oxidises only the CHO, giving **gluconic acid**; nitric acid oxidises both the CHO and the CH₂OH end, giving **saccharic acid** (glucaric acid).\n" +
        "- **Ring form**: the C5-OH adds to the C1 aldehyde to give a six-membered cyclic hemiacetal, the **pyranose** ring (five carbons and one oxygen). The two forms at C1 are the α and β anomers.\n" +
        "- The ring explains why glucose does NOT give the 2,4-DNP test or Schiff's test and does not form the hydrogensulphite adduct, and why its pentaacetate does not react with hydroxylamine.\n" +
        "- **Fructose** is a **ketohexose** (C=O at C2, CH₂OH at C1 and C6); it forms a five-membered **furanose** ring.",
      table: {
        columns: ["Reagent on glucose", "Product, and what it shows"],
        rows: [
          { cells: ["HI, long heating", "n-Hexane: a straight six-carbon chain"] },
          { cells: ["NH₂OH", "Oxime: a carbonyl group"] },
          { cells: ["Acetic anhydride", "Pentaacetate: five OH groups"] },
          { cells: ["Bromine water", "Gluconic acid: the carbonyl is an aldehyde"] },
          { cells: ["Nitric acid", "Saccharic acid: a primary alcohol at C6"] },
          { cells: ["2,4-DNP", "No reaction: the ring hides the aldehyde"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which ring does fructose form, and which carbon's OH closes it?",
        steps: [
          "Fructose's carbonyl is at C2.",
          "The C5-OH reaches C2, giving a ring of four carbons and one oxygen.",
        ],
        answer: "A five-membered furanose ring, closed by the C5-OH",
      },
      practiceSet: [
        { prompt: "What does glucose give with HI on prolonged heating?", answer: "n-Hexane" },
        { prompt: "Is glucose an aldose or a ketose?", answer: "An aldose (aldohexose)" },
        { prompt: "Why does glucose not give the 2,4-DNP test?", answer: "Its aldehyde is tied up in the ring" },
      ],
      pyqExampleId: "9a929c51-913c-48c4-885f-c3837f485a81",
      traps: [
        {
          title: "Bromine water oxidises one end, nitric acid both",
          body: "Gluconic acid keeps the CH₂OH at C6; saccharic acid has COOH at both ends. Mild versus strong oxidant decides which.",
        },
        {
          title: "Pyranose is six, furanose is five",
          body: "The names come from pyran (a six-membered ring with one oxygen) and furan (five-membered). Glucose is a pyranose, fructose a furanose.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcbm-polysaccharides",
      name: "Sucrose, starch, glycogen and cellulose",
      intuition:
        "Long chains of glucose do two jobs. Plants and animals store energy in branched, easily broken chains (starch, glycogen). Plants build their cell walls from straight chains linked the other way round (cellulose), which humans cannot digest.",
      definition:
        "- **Sucrose** is α-glucose + β-fructose joined through both reducing ends (C1 of glucose, C2 of fructose), so it is a NON-reducing sugar. Its hydrolysis gives **invert sugar**: the sign of rotation changes from + to −.\n" +
        "- **Maltose** (two α-glucose, C1 to C4) and **lactose** (galactose + glucose) are reducing sugars.\n" +
        "- **Starch**, the main storage polysaccharide of plants, is a polymer of α-glucose with two parts: **amylose**, the smaller part, water-soluble, an unbranched chain of C1-C4 links; and **amylopectin**, the larger part, insoluble, branched (C1-C4 chains with C1-C6 branches).\n" +
        "- **Glycogen**, the animal store (liver, muscle, brain), is like amylopectin but more branched.\n" +
        "- **Cellulose**, the main structural material of plant cell walls, is an unbranched chain of β-glucose. Humans cannot digest it.",
      table: {
        columns: ["Carbohydrate", "Made of", "Role"],
        rows: [
          { cells: ["Starch", "α-Glucose (amylose + amylopectin)", "Plant energy store"] },
          { cells: ["Glycogen", "α-Glucose, highly branched", "Animal energy store"] },
          { cells: ["Cellulose", "β-Glucose, unbranched", "Plant cell walls"] },
          { cells: ["Sucrose", "Glucose + fructose", "Cane sugar, non-reducing"] },
          { cells: ["Lactose", "Galactose + glucose", "Milk sugar, reducing"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which polysaccharide do animals store in the liver?",
        steps: ["It is the animal counterpart of amylopectin, more highly branched."],
        answer: "Glycogen",
      },
      practiceSet: [
        { prompt: "Is sucrose a reducing sugar?", answer: "No" },
        { prompt: "Which part of starch is branched?", answer: "Amylopectin" },
        { prompt: "Is cellulose made of α- or β-glucose?", answer: "β-Glucose" },
      ],
      pyqExampleId: "bb9c8ddf-55e3-4351-8188-dc26758a982f",
      traps: [
        {
          title: "Glycogen is the ANIMAL store",
          body: "It is sometimes called animal starch. Plants store starch; glycogen in a plant-store option is wrong.",
        },
        {
          title: "Cellulose is glucose we cannot use",
          body: "Cellulose and starch are both glucose polymers, but cellulose's β-links resist human digestive enzymes. Only animals such as cows, with the right microbes, digest it.",
        },
      ],
    },
  ],
};
