import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_AL_ALCOHOLS_NOTE: SubtopicNote = {
  subtopicName: "Alcohols",
  title: "Alcohols",
  oneLineDefinition:
    "Kinds of alcohol, how they are made, and what heat and oxidising agents do to them.",
  whyItMatters:
    "11 questions: 8 EASY, 1 MODERATE and 2 HARD. PCC is in four of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccal-names",
      name: "Classes and names",
      intuition:
        "The class of an alcohol depends on how many carbon atoms are joined to the carbon with the OH group.",
      definition:
        "- **Primary**: \\(\\mathrm{-CH_2OH}\\). **Secondary**: \\(>\\mathrm{CHOH}\\). **Tertiary**: \\(>\\mathrm{C(OH)-}\\) with three carbons on it.\n" +
        "- **Glycerol** \\(\\mathrm{HOCH_2-CH(OH)-CH_2OH}\\): two primary, one secondary. **Glycol**: two primary.\n" +
        "- Alcohol names: longest chain with the OH, lowest number for OH, ending **-ol**.\n" +
        "- **Ether names**: larger group is the parent alkane, the smaller R with oxygen is the **alkoxy** group.\n" +
        "- \\(\\mathrm{CH_3OC_2H_5}\\) is methoxyethane. \\(\\mathrm{C_6H_5OCH_3}\\) is anisole or methoxybenzene.\n" +
        "- \\(\\mathrm{C_4H_{10}O}\\) has 4 alcohols and 3 ethers.",
      formula: {
        label: "Naming an ether",
        latex: "\\mathrm{(CH_3)_3C-O-C_2H_5:\\ \\text{2-ethoxy-2-methylpropane}}",
      },
      authoredExample: {
        prompt: "Give the IUPAC name of \\(\\mathrm{CH_3-O-CH(CH_3)_2}\\).",
        steps: [
          "The larger group has 3 carbons: propane.",
          "The methoxy group is on C-2.",
        ],
        answer: "2-methoxypropane",
      },
      selfCheckExample: {
        prompt: "Is 2-methylpropan-1-ol primary, secondary or tertiary?",
        steps: [
          "The OH is on an end carbon.",
        ],
        answer: "Primary",
      },
      practiceSet: [
        { prompt: "Class of butan-2-ol?", answer: "secondary" },
        { prompt: "OH groups in glycerol?", answer: "3" },
        { prompt: "Common name of methoxybenzene?", answer: "anisole" },
        { prompt: "Class of 2-methylpropan-2-ol?", answer: "tertiary" },
      ],
      pyqExampleId: "0d3da38c-d135-4055-a452-fc502d383f7a",
      traps: [
        {
          title: "Common name against IUPAC",
          body: "\"Tertiary butoxy ethane\" describes the molecule, but the question asks for the IUPAC name. The larger group must be the parent.",
        },
        {
          title: "Ethane as the parent",
          body: "A name such as 1,1-dimethyl-1-ethoxyethane has methyl groups on C-1 of ethane. That only makes the chain longer, so the parent is propane.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccal-making",
      name: "Preparation of alcohols",
      intuition:
        "Two routes come in the long chains. Hydroboration puts OH on the less crowded carbon. A Grignard reagent adds a carbon group to a carbonyl.",
      definition:
        "- **Acid and water** on an alkene: Markovnikov. Propene gives propan-2-ol.\n" +
        "- **\\(\\mathrm{B_2H_6}\\), then \\(\\mathrm{H_2O_2}\\)/\\(\\mathrm{OH^-}\\)**: anti-Markovnikov. Propene gives **propan-1-ol**.\n" +
        "- **Grignard**, then water: HCHO gives primary, other aldehydes secondary, ketones tertiary alcohol.\n" +
        "- **Reduction**: aldehyde or acid to primary, ketone to secondary alcohol. \\(\\mathrm{LiAlH_4}\\) also reduces acids, \\(\\mathrm{NaBH_4}\\) does not.\n" +
        "- **Phenol** from cumene: air, then acid. The other product is acetone.",
      formula: {
        label: "Two ways to add water to propene",
        latex: "\\mathrm{\\begin{aligned}H_2O/H^+&\\to CH_3CH(OH)CH_3\\\\ B_2H_6,\\ H_2O_2/OH^-&\\to CH_3CH_2CH_2OH\\end{aligned}}",
      },
      authoredExample: {
        prompt: "Name the product when propanone reacts with ethylmagnesium bromide, followed by water.",
        steps: [
          "A ketone gives a tertiary alcohol.",
          "The carbonyl carbon now has two methyl groups, one ethyl group and OH.",
        ],
        answer: "2-Methylbutan-2-ol",
      },
      selfCheckExample: {
        prompt: "But-1-ene is treated with diborane, then alkaline hydrogen peroxide. Name the product.",
        steps: [
          "OH goes to the end carbon.",
        ],
        answer: "Butan-1-ol",
      },
      practiceSet: [
        { prompt: "Class of alcohol from ethanal and a Grignard reagent?", answer: "secondary" },
        { prompt: "Product of cumene besides phenol?", answer: "acetone" },
        { prompt: "Does sodium borohydride reduce an acid?", answer: "no" },
        { prompt: "Propene with dilute acid gives?", answer: "propan-2-ol" },
      ],
      pyqExampleId: "d2a4731a-e76c-4c74-bc34-6e513296a971",
      traps: [
        {
          title: "Markovnikov by habit",
          body: "Two of the four options in the 2026 question start from propan-2-ol. Diborane gives propan-1-ol.",
        },
        {
          title: "Aldehyde or acid at the second step",
          body: "\\(\\mathrm{CrO_3}\\) in an anhydrous medium stops at the aldehyde. With an acid as Q, the Grignard reagent would only take its proton.",
        },
        {
          title: "The same alcohol comes back",
          body: "In the 2023 chain propan-2-ol is dehydrated and water is added again. It does not come back: the OH is now on C-1, so P and R are position isomers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccal-dehydration",
      name: "Dehydration",
      intuition:
        "Acid pulls water out of an alcohol. At a lower temperature two molecules share the loss, at a higher one each molecule loses its own.",
      definition:
        "- Ethanol with concentrated \\(\\mathrm{H_2SO_4}\\): **413 K** gives diethyl ether, **443 K** gives ethene.\n" +
        "- Conditions: primary 443 K with concentrated acid, secondary 440 K with 85% \\(\\mathrm{H_3PO_4}\\), tertiary **358 K** with 20% \\(\\mathrm{H_3PO_4}\\).\n" +
        "- Ease: **tertiary > secondary > primary**, as a carbocation forms.\n" +
        "- Main alkene: the more substituted one (**Saytzeff**).\n" +
        "- Over hot copper (573 K): primary gives aldehyde, secondary ketone, tertiary **alkene**.",
      formula: {
        label: "Ethanol at two temperatures",
        latex: "\\mathrm{\\begin{aligned}413\\,K:\\ 2C_2H_5OH&\\to C_2H_5OC_2H_5+H_2O\\\\443\\,K:\\ C_2H_5OH&\\to CH_2=CH_2+H_2O\\end{aligned}}",
      },
      authoredExample: {
        prompt: "Name the main alkene from 2-methylbutan-2-ol.",
        steps: [
          "Water can be lost towards C-1 or C-3.",
          "The double bond between C-2 and C-3 has more groups on it.",
        ],
        answer: "2-Methylbut-2-ene",
      },
      selfCheckExample: {
        prompt: "Which loses water most easily: butan-1-ol, butan-2-ol or 2-methylpropan-2-ol?",
        steps: [
          "The tertiary carbocation is the most stable.",
        ],
        answer: "2-Methylpropan-2-ol",
      },
      practiceSet: [
        { prompt: "Ethanol at 443 K gives?", answer: "ethene" },
        { prompt: "Ethanol at 413 K gives?", answer: "diethyl ether" },
        { prompt: "Tertiary alcohol over hot copper gives?", answer: "alkene" },
        { prompt: "Main alkene from butan-2-ol?", answer: "but-2-ene" },
      ],
      pyqExampleId: "328ba96d-ffeb-4aa4-b19d-3ad62023280c",
      traps: [
        {
          title: "Same acid, other temperature",
          body: "Both 413 K and 443 K were asked with ether and ethene among the options. Read the number first.",
        },
        {
          title: "Butene with a straight chain",
          body: "A tertiary alcohol of four carbons has a branched chain. So but-1-ene and but-2-ene cannot form without moving a carbon.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccal-oxidation",
      name: "Oxidation and finding an alcohol",
      intuition:
        "A primary alcohol goes to an aldehyde and then to an acid. A mild agent stops at the first step.",
      definition:
        "- **PCC** = \\(\\mathrm{CrO_3}\\) + pyridine + HCl. Primary alcohol to **aldehyde**, secondary to ketone. C=C is left alone.\n" +
        "- **\\(\\mathrm{KMnO_4}\\), acidified \\(\\mathrm{K_2Cr_2O_7}\\)**: primary alcohol to acid.\n" +
        "- Tertiary alcohols resist oxidation.\n" +
        "- **RMgX + ROH**: 1 mol of alcohol gives 1 mol of alkane. This gives the molar mass.\n" +
        "- **Lucas test** (HCl + \\(\\mathrm{ZnCl_2}\\)): tertiary cloudy at once, secondary in 5 minutes, primary only on heating.\n" +
        "- An aldehyde gives a silver mirror; a ketone does not.",
      formula: {
        label: "Molar mass of an alcohol",
        latex: "M=\\dfrac{m}{n(\\text{alkane})},\\qquad n=\\dfrac{V}{22400\\,cm^3}",
      },
      authoredExample: {
        prompt: "3.0 g of an alcohol gives 1120 cm³ of methane at STP with methylmagnesium iodide. Find its molar mass and formula.",
        steps: [
          "\\(n=\\dfrac{1120}{22400}=0.05\\) mol.",
          "\\(M=\\dfrac{3.0}{0.05}=60\\).",
        ],
        answer: "60 g/mol, \\(\\mathrm{C_3H_7OH}\\)",
      },
      selfCheckExample: {
        prompt: "An alcohol of molar mass 60 gives a ketone with PCC. Name it.",
        steps: [
          "Secondary alcohol with 3 carbons.",
        ],
        answer: "Propan-2-ol",
      },
      practiceSet: [
        { prompt: "Product of ethanol with PCC?", answer: "ethanal" },
        { prompt: "Product of propan-2-ol with PCC?", answer: "acetone" },
        { prompt: "Lucas test: which alcohol is fastest?", answer: "tertiary" },
        { prompt: "Volume of 1 mol of gas at STP in this question?", answer: "22400 cm³" },
      ],
      pyqExampleId: "ebc6dcea-3355-4e72-a756-60cf0b5436e4",
      traps: [
        {
          title: "Mass right, class wrong",
          body: "Pentan-2-ol also has molar mass 88. But it gives a ketone, which has no silver mirror.",
        },
        {
          title: "Chromium trioxide alone",
          body: "\\(\\mathrm{CrO_3}\\) was an option beside PCC. PCC is the better answer, since \\(\\mathrm{CrO_3}\\) stops at the aldehyde only in an anhydrous medium.",
        },
        {
          title: "Reducing agents as options",
          body: "\\(\\mathrm{LiAlH_4}\\) and Na with ethanol reduce. They turn an aldehyde into the alcohol, the wrong way round.",
        },
      ],
    },
  ],
};
