import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_AD_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Reactions of Aldehydes, Ketones and Acids",
  title: "Reactions of Aldehydes, Ketones and Acids",
  oneLineDefinition:
    "Named reactions that build, oxidise and reduce carbonyl compounds.",
  whyItMatters:
    "7 questions, 4 of them EASY. Most ask you to spot the right structure or product.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcad-aldol",
      name: "Aldol condensation",
      intuition:
        "A base takes a hydrogen from the carbon next to C=O. The ion formed attacks another carbonyl carbon.",
      definition:
        "- Needs an **α hydrogen** on an \\(sp^3\\) carbon.\n" +
        "- Cold dilute alkali gives a **β hydroxy** carbonyl compound.\n" +
        "- **Heat** removes water and gives an α,β unsaturated (conjugated) compound.\n" +
        "- One molecule with two C=O groups reacts with itself in a ring. **5 and 6** membered rings are preferred.\n" +
        "- No α hydrogen: benzaldehyde, formaldehyde. They take the Cannizzaro reaction instead.\n" +
        "- A hydrogen on a \\(C=C\\) or triple bond carbon is not removed this way.",
      formula: {
        label: "Aldol then dehydration",
        latex: "\\begin{aligned}2RCH_2CHO&\\xrightarrow{OH^-}\\beta\\text{-hydroxyaldehyde}\\\\&\\xrightarrow{\\Delta}\\text{enal}+H_2O\\end{aligned}",
      },
      authoredExample: {
        prompt: "Heating 2,5-hexanedione with dilute \\(\\mathrm{NaOH}\\) gives a ring compound. Which one?",
        steps: [
          "A terminal methyl carbon attacks the far C=O, closing a ring of 5.",
          "Water is lost to give the conjugated ketone.",
        ],
        answer: "3-methylcyclopent-2-enone",
      },
      selfCheckExample: {
        prompt: "What does hexanedial give with dilute alkali on heating?",
        steps: [
          "C-2 attacks C-6 and closes a ring of 5.",
        ],
        answer: "Cyclopent-1-ene-1-carbaldehyde",
      },
      practiceSet: [
        { prompt: "Does \\(\\mathrm{HCHO}\\) undergo aldol condensation?", answer: "no" },
        { prompt: "Does acetone undergo aldol condensation?", answer: "yes" },
        { prompt: "Product type before heating?", answer: "β hydroxy carbonyl compound" },
        { prompt: "Does benzaldehyde have an α hydrogen?", answer: "no" },
      ],
      pyqExampleId: "aa0c7bd2-eb4b-4881-9a6f-3281d64f8873",
      traps: [
        {
          title: "Ring size",
          body: "Count the atoms in the new ring, including both carbons that join. Choose the five or six membered ring over a smaller or larger one.",
        },
        {
          title: "Wrong carbon holds the hydrogen",
          body: "An unsaturated carbon next to CHO does not count. The carbon must be \\(sp^3\\).",
        },
        {
          title: "Stopping before water leaves",
          body: "With heat the product is the unsaturated compound, not the hydroxy compound.",
        },
        {
          title: "Aromatic aldehydes",
          body: "An aldehyde group on a benzene ring leaves no α hydrogen. Such a compound cannot form the enolate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcad-prepare",
      name: "Making aldehydes and acids, and ring substitution",
      intuition:
        "Oxidation and reduction move a carbon group up and down. A group already on the ring decides where the next one goes.",
      definition:
        "- Hot alkaline \\(\\mathrm{KMnO_4}\\) turns an alkyl side chain with a benzylic hydrogen into \\(\\mathrm{COOH}\\) (after acid).\n" +
        "- \\(\\mathrm{SOCl_2}\\) turns \\(\\mathrm{RCOOH}\\) into \\(\\mathrm{RCOCl}\\).\n" +
        "- **Rosenmund**: \\(H_2\\) on \\(Pd/BaSO_4\\) stops an acid chloride at the **aldehyde**.\n" +
        "- \\(Cl_2\\) with heat or light chlorinates the **side chain**; the \\(CCl_3\\) group hydrolyses to \\(COOH\\).\n" +
        "- \\(\\mathrm{COOH}\\) is **meta directing**, so nitration and bromination happen at C-3.",
      formula: {
        label: "Rosenmund reduction",
        latex: "RCOCl+H_2\\xrightarrow{Pd/BaSO_4}RCHO+HCl",
      },
      authoredExample: {
        prompt: "Convert propanoic acid to propanal in two steps.",
        steps: [
          "\\(\\mathrm{SOCl_2}\\) gives propanoyl chloride.",
          "Then \\(H_2\\) with \\(Pd/BaSO_4\\).",
        ],
        answer: "Propanal",
      },
      selfCheckExample: {
        prompt: "Which product forms when acetophenone is nitrated?",
        steps: [
          "The \\(\\mathrm{COCH_3}\\) group withdraws electrons.",
        ],
        answer: "m-nitroacetophenone",
      },
      practiceSet: [
        { prompt: "Position of attack on benzoic acid?", answer: "meta" },
        { prompt: "Product of ethylbenzene with hot alkaline \\(\\mathrm{KMnO_4}\\), then acid?", answer: "benzoic acid" },
        { prompt: "Role of \\(BaSO_4\\) in Rosenmund?", answer: "poisons the catalyst" },
        { prompt: "Product of hydrolysing a \\(CCl_3\\) group?", answer: "\\(COOH\\)" },
      ],
      pyqExampleId: "e16ffb95-bed3-413f-ab10-3eb2f4c40ecf",
      traps: [
        {
          title: "Reducing all the way",
          body: "Poisoned palladium stops at the aldehyde. Without the poison, or with \\(LiAlH_4\\), an alcohol forms.",
        },
        {
          title: "Ring or side chain",
          body: "Heat or light puts chlorine on the side chain. A Lewis acid catalyst puts it on the ring.",
        },
        {
          title: "Ortho and para by habit",
          body: "Electron withdrawing groups such as COOH send the new group to the meta position, not ortho or para.",
        },
        {
          title: "Free radical against electrophilic",
          body: "Boiling with chlorine and no catalyst changes the methyl group. Do not start from plain benzene if the product has a three chlorine side group.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcad-iodoform",
      name: "Iodoform reaction",
      intuition:
        "A methyl group next to C=O loses all three hydrogens to iodine and then breaks off as iodoform.",
      definition:
        "- Positive for \\(CH_3CO-R\\) and for \\(CH_3CH(OH)-R\\).\n" +
        "- The alcohol is first oxidised by iodine to the carbonyl compound.\n" +
        "- Product: yellow \\(CHI_3\\) and the salt of an acid with **one carbon less**.\n" +
        "- Reagent: \\(I_2\\) with \\(\\mathrm{NaOH}\\) or \\(\\mathrm{Na_2CO_3}\\).\n" +
        "- \\(\\mathrm{HBr}\\) adds to an alkene, and aqueous \\(\\mathrm{KOH}\\) replaces Br by OH.",
      visualizationSlug: "jee-haloform",
      formula: {
        label: "Haloform reaction",
        latex: "RCOCH_3+3I_2+4NaOH\\to CHI_3+RCOONa+\\dots",
      },
      authoredExample: {
        prompt: "Which gives iodoform: propan-1-ol or propan-2-ol?",
        steps: [
          "Only propan-2-ol has \\(CH_3CH(OH)\\).",
        ],
        answer: "propan-2-ol",
      },
      selfCheckExample: {
        prompt: "What are the products when acetophenone reacts with \\(I_2\\) and \\(\\mathrm{NaOH}\\)?",
        steps: [
          "The methyl group leaves as iodoform.",
        ],
        answer: "\\(CHI_3\\) and sodium benzoate",
      },
      practiceSet: [
        { prompt: "Colour of iodoform?", answer: "yellow" },
        { prompt: "Does pentan-3-one give iodoform?", answer: "no" },
        { prompt: "Does butan-2-ol give iodoform?", answer: "yes" },
        { prompt: "Does \\(HCHO\\) give it?", answer: "no" },
      ],
      pyqExampleId: "de1374c5-3130-4473-b7f6-b60000eedd33",
      traps: [
        {
          title: "Stopping at the alcohol",
          body: "A sequence that ends with excess iodine and a base does not stop at the alcohol. The reaction goes on.",
        },
        {
          title: "Alkyl iodide",
          body: "Iodine in base does not simply swap OH for I. It gives a triiodo product.",
        },
        {
          title: "Carbon count",
          body: "The acid salt left behind has one carbon less than the starting compound. A two carbon alcohol leaves a one carbon salt.",
        },
        {
          title: "Methyl group needed",
          body: "Without a methyl group next to the C=O or the CHOH carbon the test stays negative.",
        },
      ],
    },
  ],
};
