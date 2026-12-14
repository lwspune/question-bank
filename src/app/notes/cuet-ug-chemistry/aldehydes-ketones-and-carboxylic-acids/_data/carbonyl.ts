import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_AK_CARBONYL_NOTE: SubtopicNote = {
  subtopicName: "Aldehydes and Ketones: Preparation, Boiling Points and Nucleophilic Addition",
  title: "Aldehydes and Ketones: Preparation, Boiling Points and Nucleophilic Addition",
  oneLineDefinition:
    "The named ways to make aromatic aldehydes, where aldehydes and ketones sit in the boiling-point order, and what makes one carbonyl compound take a nucleophile faster than another.",
  whyItMatters:
    "This page has 7 of the chapter's 25 questions, four of them from 2024. Two name a preparation (Etard, Gatterman-Koch), two rank boiling points across alkane, ether, aldehyde, alcohol and acid, and three are on nucleophilic addition: reactivity order and what happens to the carbonyl carbon.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcak-preparation",
      name: "Making aldehydes and ketones",
      intuition:
        "An aldehyde is easy to over-oxidise to an acid, so the methods that make one either stop the oxidation part-way or build the CHO group directly. For aromatic aldehydes, CUET asks about two named routes: oxidising a methyl group on the ring with a reagent that stops at the aldehyde, and putting a CHO group straight onto benzene.",
      definition:
        "- **Oxidation of alcohols**: a primary alcohol gives an aldehyde with PCC (pyridinium chlorochromate), which stops there; a secondary alcohol gives a ketone with acidified dichromate.\n" +
        "- **Dehydrogenation**: alcohol vapour over heated copper at 573 K.\n" +
        "- **Ozonolysis** of alkenes, then zinc and water, gives aldehydes and ketones.\n" +
        "- **Etard reaction**: toluene with chromyl chloride (CrO₂Cl₂) in CS₂ forms a chromium complex; hydrolysis gives benzaldehyde.\n" +
        "- **Gatterman-Koch reaction**: benzene with carbon monoxide and HCl, in the presence of anhydrous AlCl₃ or CuCl, gives benzaldehyde.\n" +
        "- **Rosenmund reduction**: an acyl chloride with H₂ over palladium on barium sulphate gives an aldehyde.\n" +
        "- **Stephen reaction**: a nitrile with SnCl₂ and HCl, then water, gives an aldehyde.\n" +
        "- **Friedel-Crafts acylation**: benzene with an acyl chloride and anhydrous AlCl₃ gives an aromatic ketone.",
      table: {
        columns: ["Named reaction", "Starting material", "Product"],
        rows: [
          { cells: ["Etard", "Toluene + CrO₂Cl₂", "Benzaldehyde"] },
          { cells: ["Gatterman-Koch", "Benzene + CO + HCl", "Benzaldehyde"] },
          { cells: ["Rosenmund", "Acyl chloride + H₂, Pd-BaSO₄", "Aldehyde"] },
          { cells: ["Stephen", "Nitrile + SnCl₂/HCl, then H₂O", "Aldehyde"] },
          { cells: ["Friedel-Crafts acylation", "Benzene + RCOCl, AlCl₃", "Aryl ketone"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which reagent turns benzoyl chloride into benzaldehyde?",
        steps: ["An acyl chloride is reduced to an aldehyde by hydrogen over a poisoned palladium catalyst."],
        answer: "H₂ over Pd on BaSO₄ (Rosenmund reduction)",
      },
      practiceSet: [
        { prompt: "Which reagent is used in the Etard reaction?", answer: "Chromyl chloride (CrO₂Cl₂)" },
        { prompt: "Which reagent oxidises a primary alcohol only as far as the aldehyde?", answer: "PCC" },
        { prompt: "What does Friedel-Crafts acylation of benzene give?", answer: "An aromatic ketone" },
      ],
      pyqExampleId: "1ef4e883-dffa-4652-abdc-1467bc5f093e",
      traps: [
        {
          title: "Rosenmund's catalyst is poisoned on purpose",
          body: "Barium sulphate makes the palladium less active, so the aldehyde is not reduced further to an alcohol.",
        },
        {
          title: "Strong oxidants overshoot",
          body: "Acidified permanganate or dichromate takes a primary alcohol past the aldehyde to the carboxylic acid; PCC stops at the aldehyde.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcak-boiling",
      name: "Boiling points of carbonyl compounds",
      intuition:
        "Compare molecules of about the same mass, and the boiling point follows the strength of the attraction between molecules. An alkane has only weak dispersion forces; an ether has a weak dipole; a C=O group has a strong one; an alcohol forms hydrogen bonds; a carboxylic acid forms hydrogen-bonded pairs (dimers) that hold even in the vapour.",
      definition:
        "- For similar molar masses: **alkane < ether < aldehyde ≈ ketone < alcohol < carboxylic acid**.\n" +
        "- Aldehydes and ketones have dipole-dipole attraction but cannot hydrogen-bond with each other (no O-H), so they boil below the alcohols.\n" +
        "- Carboxylic acids boil highest because two molecules join by two hydrogen bonds into a dimer.\n" +
        "- The lower aldehydes and ketones mix with water, because water can hydrogen-bond to their oxygen.",
      table: {
        columns: ["Compound (molar mass about 58-60)", "Boiling point"],
        rows: [
          { cells: ["2-Methylpropane, (CH₃)₃CH (58)", "261 K"] },
          { cells: ["Methoxyethane, CH₃OC₂H₅ (60)", "281 K"] },
          { cells: ["Propanal, CH₃CH₂CHO (58)", "322 K"] },
          { cells: ["Propan-1-ol, CH₃CH₂CH₂OH (60)", "370 K"] },
          { cells: ["Ethanoic acid, CH₃COOH (60)", "391 K"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange propanone, propan-2-ol and methoxyethane in increasing order of boiling point.",
        steps: [
          "The ether has the weakest dipole.",
          "The ketone has a strong C=O dipole but no hydrogen bonding.",
          "The alcohol hydrogen-bonds.",
        ],
        answer: "Methoxyethane < propanone < propan-2-ol",
      },
      practiceSet: [
        { prompt: "Why does a carboxylic acid boil above an alcohol of similar mass?", answer: "It forms hydrogen-bonded dimers" },
        { prompt: "Can two aldehyde molecules hydrogen-bond to each other?", answer: "No, they have no O-H" },
        { prompt: "Which boils higher: propanal or propan-1-ol?", answer: "Propan-1-ol" },
      ],
      pyqExampleId: "9c8e86eb-a4e1-47a1-8511-94594d24d741",
      traps: [
        {
          title: "Polar is not the same as hydrogen-bonded",
          body: "The C=O dipole puts aldehydes above ethers, but it does not lift them past alcohols. Only an O-H can hydrogen-bond to its neighbours.",
        },
        {
          title: "Compare like with like",
          body: "The order holds for similar molar masses. A much heavier alkane can boil above a light alcohol.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcak-addition",
      name: "Nucleophilic addition: who reacts fastest",
      intuition:
        "A nucleophile attacks the carbonyl carbon because it carries a partial positive charge. Anything that makes that carbon more positive, or easier to reach, speeds the attack; anything that feeds it electrons or crowds it slows the attack. Aldehydes have one small hydrogen on the carbonyl carbon, ketones have two carbon groups, so aldehydes react faster.",
      definition:
        "- **Electronic effect**: alkyl groups push electrons to the carbonyl carbon and make it less positive. Two alkyl groups (a ketone) push more than one (an aldehyde).\n" +
        "- **Steric effect**: bigger groups block the nucleophile's approach.\n" +
        "- So: methanal > other aldehydes > ketones, and within each class the smaller members react faster.\n" +
        "- On an aromatic ring, an electron-withdrawing para group (–NO₂) makes an aldehyde more reactive; an electron-releasing one (–CH₃, –OCH₃) makes it less. Aromatic aldehydes are less reactive than aliphatic ones, because the ring feeds the carbonyl by resonance.\n" +
        "- In the addition, the planar sp² carbonyl carbon becomes a tetrahedral sp³ carbon. Examples: HCN gives a cyanohydrin, NaHSO₃ a crystalline adduct, an alcohol a hemiacetal then an acetal.",
      table: {
        columns: ["Factor", "Effect on reactivity"],
        rows: [
          { cells: ["More alkyl groups on C=O", "Slower"] },
          { cells: ["Bigger groups on C=O", "Slower"] },
          { cells: ["Electron-withdrawing ring substituent", "Faster"] },
          { cells: ["Electron-releasing ring substituent", "Slower"] },
          { cells: ["Aromatic in place of aliphatic", "Slower"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange methanal, butanal and pentan-3-one in increasing reactivity towards HCN.",
        steps: [
          "The ketone has two ethyl groups: most crowded and most electron-rich.",
          "Methanal has two hydrogens and no alkyl group: the most reactive.",
        ],
        answer: "Pentan-3-one < butanal < methanal",
      },
      practiceSet: [
        { prompt: "Which is more reactive towards nucleophiles: benzaldehyde or ethanal?", answer: "Ethanal" },
        { prompt: "What does HCN give with an aldehyde?", answer: "A cyanohydrin" },
        { prompt: "Does a p-methoxy group raise or lower an aldehyde's reactivity?", answer: "Lowers it" },
      ],
      pyqExampleId: "4733a518-435b-4544-99bc-e3ae7257db8d",
      traps: [
        {
          title: "Ketones are slower, not faster",
          body: "Two carbon groups both crowd the carbonyl carbon and feed it electrons. A ketone is always below an aldehyde of similar size.",
        },
        {
          title: "Nitro speeds it up, methyl slows it down",
          body: "On a benzaldehyde ring, read the para substituent: electron-withdrawing groups raise reactivity, electron-releasing groups lower it.",
        },
      ],
    },
  ],
};
