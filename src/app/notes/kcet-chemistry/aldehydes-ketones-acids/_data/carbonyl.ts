import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_AD_CARBONYL_NOTE: SubtopicNote = {
  subtopicName: "Making Aldehydes and Addition Reactions",
  title: "Making Aldehydes and Addition Reactions",
  oneLineDefinition:
    "Reactions that stop at the aldehyde, and what adds to the carbonyl group.",
  whyItMatters:
    "8 questions: 5 EASY and 3 MODERATE. Named reactions decide three of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccad-named",
      name: "Named routes to benzaldehyde",
      intuition:
        "Benzaldehyde can be reached from many compounds. Each route has its own name and reagent.",
      definition:
        "- **Etard**: toluene + \\(\\mathrm{CrO_2Cl_2}\\) in \\(\\mathrm{CS_2}\\), then water.\n" +
        "- **Stephen**: nitrile + \\(\\mathrm{SnCl_2}\\) and HCl, then water.\n" +
        "- **Rosenmund**: acid chloride + \\(\\mathrm{H_2}\\) with Pd on \\(\\mathrm{BaSO_4}\\).\n" +
        "- **Gattermann-Koch**: benzene + CO + HCl with anhydrous \\(\\mathrm{AlCl_3}\\).\n" +
        "- **Not a route to aldehydes**: **Clemmensen** (Zn-Hg, HCl) and **Wolff-Kishner** (hydrazine, KOH) turn C=O into \\(\\mathrm{CH_2}\\).\n" +
        "- **Cannizzaro**: benzaldehyde + concentrated alkali gives benzyl alcohol and benzoate.",
      formula: {
        label: "Stephen, then Cannizzaro",
        latex: "\\mathrm{C_6H_5CN\\to C_6H_5CHO\\to C_6H_5CH_2OH+C_6H_5COOK}",
      },
      authoredExample: {
        prompt: "How can benzoic acid be turned into benzaldehyde in two steps?",
        steps: [
          "\\(\\mathrm{SOCl_2}\\) makes benzoyl chloride.",
          "Hydrogen with palladium on barium sulphate stops at the aldehyde.",
        ],
        answer: "Thionyl chloride, then Rosenmund reduction",
      },
      selfCheckExample: {
        prompt: "Which reagent turns acetophenone into ethylbenzene?",
        steps: [
          "C=O must become CH₂.",
        ],
        answer: "Zinc amalgam with concentrated HCl",
      },
      practiceSet: [
        { prompt: "Starting compound in the Etard reaction?", answer: "toluene" },
        { prompt: "Catalyst poison in the Rosenmund reduction?", answer: "barium sulphate" },
        { prompt: "Stephen reaction starts from?", answer: "a nitrile" },
        { prompt: "Gas used with HCl in the Gattermann-Koch reaction?", answer: "carbon monoxide" },
      ],
      pyqExampleId: "39dc953b-9ae4-4c85-b3b0-d8c224866344",
      traps: [
        {
          title: "A real reagent in the wrong place",
          body: "Zn-Hg and HCl is a real reduction, but it acts on aldehydes and ketones and gives \\(\\mathrm{CH_2}\\). It leaves an acid alone.",
        },
        {
          title: "Kolbe and Etard",
          body: "Both give a compound with a ring. Kolbe starts from phenoxide and gives an acid; Etard starts from toluene.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccad-stop",
      name: "Stopping at the aldehyde",
      intuition:
        "An aldehyde lies between an alcohol and an acid. Only a mild reagent leaves it there.",
      definition:
        "- **From above** (reduce): **DIBAL-H** turns an ester or a nitrile into an aldehyde, after water is added.\n" +
        "- **From below** (oxidise): **PCC** turns \\(\\mathrm{-CH_2OH}\\) into \\(\\mathrm{-CHO}\\) and leaves C=C alone.\n" +
        "- **Too strong**: \\(\\mathrm{KMnO_4}\\) takes benzyl alcohol, and also toluene, to benzoic acid. \\(\\mathrm{LiAlH_4}\\) takes an ester to the alcohol.\n" +
        "- Carbon changes from \\(sp^3\\) in \\(\\mathrm{-CH_2OH}\\) to **\\(sp^2\\)** in \\(\\mathrm{-CHO}\\).\n" +
        "- **Ozone**, then zinc and water: alkene to aldehydes or ketones.",
      formula: {
        label: "DIBAL-H with an ester",
        latex: "\\mathrm{RCOOR'\\ \\xrightarrow{(i)\\,DIBAL-H,\\ (ii)\\,H_2O}\\ RCHO+R'OH}",
      },
      authoredExample: {
        prompt: "Choose reagents for \\(\\mathrm{CH_3COOC_2H_5}\\) to (a) ethanal, (b) ethanol.",
        steps: [
          "One hydride step gives the aldehyde.",
          "Full reduction gives the alcohol.",
        ],
        answer: "(a) DIBAL-H, then water; (b) \\(\\mathrm{LiAlH_4}\\), then water",
      },
      selfCheckExample: {
        prompt: "But-2-enal is made from but-2-en-1-ol. How many carbon atoms change their hybridisation?",
        steps: [
          "Only the one with OH.",
        ],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Benzyl alcohol with potassium permanganate gives?", answer: "benzoic acid" },
        { prompt: "Benzyl alcohol with PCC gives?", answer: "benzaldehyde" },
        { prompt: "Hybridisation of the carbonyl carbon?", answer: "\\(sp^2\\)" },
        { prompt: "But-2-ene with ozone, then zinc and water?", answer: "ethanal" },
      ],
      pyqExampleId: "e9efa8ae-905e-482e-a233-26b230d2499e",
      traps: [
        {
          title: "The double bond changes nothing",
          body: "C-2 and C-3 are \\(sp^2\\) before and after. The question asks about C-1 only, which had the OH.",
        },
        {
          title: "Any oxidation gives an aldehyde",
          body: "Statement II looks fine, as benzyl alcohol can give benzaldehyde. Aqueous \\(\\mathrm{KMnO_4}\\) does not stop there.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccad-addition",
      name: "Addition to the carbonyl group",
      intuition:
        "The carbonyl carbon is slightly positive, so nucleophiles attack it. Small and electron-poor carbonyls are attacked fastest.",
      definition:
        "- **Speed**: HCHO > \\(\\mathrm{CH_3CHO}\\) > \\(\\mathrm{CH_3COCH_3}\\) > \\(\\mathrm{CH_3COC_2H_5}\\). More and larger alkyl groups slow it.\n" +
        "- HCN: **cyanohydrin**. ROH (dry HCl): **hemiacetal**, then **acetal**. \\(\\mathrm{NaHSO_3}\\): solid addition product.\n" +
        "- \\(\\mathrm{NH_2OH}\\): **oxime**. \\(\\mathrm{RNH_2}\\): **Schiff base**. \\(\\mathrm{NH_2NH_2}\\): **hydrazone**. Phenylhydrazine: phenylhydrazone. Semicarbazide: semicarbazone.\n" +
        "- Aromatic aldehydes are slower than aliphatic ones.\n" +
        "- Tollens' and Fehling's reagents oxidise aldehydes, not simple ketones.",
      visualizationSlug: "cet-carbonyl-addition",
      formula: {
        label: "Acetal",
        latex: "\\mathrm{RCHO+2R'OH\\ \\rightleftharpoons\\ RCH(OR')_2+H_2O}",
      },
      authoredExample: {
        prompt: "Name the product of acetone with hydroxylamine and give its formula.",
        steps: [
          "C=O becomes C=N-OH and water leaves.",
        ],
        answer: "Acetone oxime, \\(\\mathrm{(CH_3)_2C=NOH}\\)",
      },
      selfCheckExample: {
        prompt: "Which reacts faster with HCN: benzaldehyde or ethanal?",
        steps: [
          "The ring gives electrons to the carbonyl by resonance.",
        ],
        answer: "Ethanal",
      },
      practiceSet: [
        { prompt: "Product of an aldehyde with HCN?", answer: "cyanohydrin" },
        { prompt: "Most reactive aldehyde?", answer: "methanal" },
        { prompt: "Product with 2,4-DNP: colour?", answer: "yellow, orange or red" },
        { prompt: "Alcohol molecules needed for one acetal?", answer: "2" },
      ],
      pyqExampleId: "5a815927-5341-48ce-a3c9-d921ab9b04a9",
      traps: [
        {
          title: "Ester or acetal",
          body: "An ester comes from an **acid** and an alcohol. An aldehyde with an alcohol gives an acetal.",
        },
        {
          title: "Oxime and Schiff base",
          body: "Both have C=N. With OH on nitrogen it is an oxime, with R it is a Schiff base.",
        },
        {
          title: "Larger alkyl group first",
          body: "In the options the two ketones are exchanged. The ethyl group is larger and gives more electrons, so butanone is last.",
        },
      ],
    },
  ],
};
