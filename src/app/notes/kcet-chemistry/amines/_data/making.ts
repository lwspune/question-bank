import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_AM_MAKING_NOTE: SubtopicNote = {
  subtopicName: "Classes, Preparation and Tests",
  title: "Classes, Preparation and Tests",
  oneLineDefinition:
    "Kinds of amine, how to make them, and how to tell them apart.",
  whyItMatters:
    "7 questions: 6 EASY and 1 MODERATE. Tests for a primary amine came twice.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccam-classes",
      name: "Classes of amines",
      intuition:
        "Amines are ammonia with one, two or three hydrogen atoms replaced. The class counts the groups on nitrogen.",
      definition:
        "- **Primary** \\(\\mathrm{RNH_2}\\), **secondary** \\(\\mathrm{R_2NH}\\), **tertiary** \\(\\mathrm{R_3N}\\). Quaternary salt: \\(\\mathrm{R_4N^+X^-}\\).\n" +
        "- For an alcohol count groups on **carbon**; for an amine count groups on **nitrogen**. So \\(\\mathrm{(CH_3)_3C-NH_2}\\) is a **primary** amine.\n" +
        "- **Adrenaline and ephedrine**: \\(\\mathrm{-NHCH_3}\\), secondary. They raise blood pressure.\n" +
        "- Boiling point: primary > secondary > tertiary, by hydrogen bonds.\n" +
        "- Nitrogen is \\(sp^3\\) and pyramidal.",
      formula: {
        label: "Count on nitrogen",
        latex: "\\mathrm{RNH_2\\ (1^\\circ)\\quad R_2NH\\ (2^\\circ)\\quad R_3N\\ (3^\\circ)}",
      },
      authoredExample: {
        prompt: "Classify propan-2-amine and N-methylethanamine.",
        steps: [
          "\\(\\mathrm{(CH_3)_2CHNH_2}\\) has one group on N.",
          "\\(\\mathrm{C_2H_5NHCH_3}\\) has two.",
        ],
        answer: "Primary and secondary",
      },
      selfCheckExample: {
        prompt: "How many isomeric amines have the formula \\(\\mathrm{C_3H_9N}\\)?",
        steps: [
          "Two primary, one secondary, one tertiary.",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Class of aniline?", answer: "primary" },
        { prompt: "Class of N-methylaniline?", answer: "secondary" },
        { prompt: "Hydrogen atoms on N in a tertiary amine?", answer: "0" },
        { prompt: "Class of \\(\\mathrm{(CH_3)_3N}\\)?", answer: "tertiary" },
      ],
      pyqExampleId: "4d6fb790-50a7-4940-bd3c-3a543cd75490",
      traps: [
        {
          title: "NH₂ on carbon number 2",
          body: "This describes propan-2-amine, a primary amine. \"Secondary\" is about the nitrogen, not about the place on the chain.",
        },
        {
          title: "Two NH₂ groups",
          body: "Two amino groups make a diamine. Each one can still be primary.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccam-preparation",
      name: "Preparation of amines",
      intuition:
        "Some routes add a carbon atom and one takes a carbon away. Counting the carbon atoms solves most of the chains.",
      definition:
        "- **RX + \\(\\mathrm{NH_3}\\)**: mixture of all classes.\n" +
        "- **Nitrile + \\(\\mathrm{LiAlH_4}\\)**, or \\(\\mathrm{H_2}\\)/Ni, or Na(Hg)/ethanol: \\(\\mathrm{RCH_2NH_2}\\). With KCN before it, **one carbon more**.\n" +
        "- **Amide + \\(\\mathrm{LiAlH_4}\\)**: amine with the same number of carbons.\n" +
        "- **Amide + \\(\\mathrm{Br_2}\\) + NaOH** (**Hoffmann**): amine with **one carbon less**.\n" +
        "- **Gabriel**: phthalimide, only primary aliphatic amines, not aniline.\n" +
        "- **Nitro compound + Fe/HCl or Sn/HCl**: aniline from nitrobenzene.\n" +
        "- Nitrile + water and acid gives an **acid**, not an amine.",
      formula: {
        label: "Hoffmann bromamide reaction",
        latex: "\\mathrm{RCONH_2+Br_2+4NaOH\\to RNH_2+Na_2CO_3+2NaBr+2H_2O}",
      },
      authoredExample: {
        prompt: "Turn ethanoic acid into methanamine.",
        steps: [
          "Ammonia and heat: ethanamide.",
          "Bromine and NaOH remove one carbon.",
        ],
        answer: "Ammonia with heat, then the Hoffmann reaction",
      },
      selfCheckExample: {
        prompt: "Which amide gives aniline with bromine and NaOH?",
        steps: [
          "Aniline has 6 carbons, the amide must have 7.",
        ],
        answer: "Benzamide",
      },
      practiceSet: [
        { prompt: "Primary aliphatic amine with nitrous acid gives?", answer: "alcohol" },
        { prompt: "Carbon atoms gained with KCN?", answer: "1" },
        { prompt: "Can Gabriel's method make aniline?", answer: "no" },
        { prompt: "Reagent for nitrobenzene to aniline?", answer: "Fe and HCl" },
      ],
      pyqExampleId: "a307d54a-58e2-44d9-a400-8fc389149d56",
      traps: [
        {
          title: "Losing the extra carbon",
          body: "Ethyl bromide with KCN gives a chain of three. An option with \\(\\mathrm{CH_3CH_2NH_2}\\) as B has lost one carbon.",
        },
        {
          title: "Hydrolysis or reduction",
          body: "Water and acid turn CN into COOH. Hydrogen turns it into \\(\\mathrm{CH_2NH_2}\\).",
        },
        {
          title: "Nitrous acid with an aliphatic amine",
          body: "\\(\\mathrm{C_2H_5N_2Cl}\\) is not stable. An aliphatic diazonium salt breaks down to the alcohol at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccam-basicity",
      name: "Basic strength",
      intuition:
        "A base must hold a proton well. Alkyl groups push electrons to nitrogen, but they also leave less room for water.",
      definition:
        "- **In the gas phase**: tertiary > secondary > primary > \\(\\mathrm{NH_3}\\).\n" +
        "- **In water** three effects act: **+I effect, solvation, steric hindrance**.\n" +
        "- Methyl: \\(\\mathrm{(CH_3)_2NH}\\) > \\(\\mathrm{CH_3NH_2}\\) > \\(\\mathrm{(CH_3)_3N}\\) > \\(\\mathrm{NH_3}\\).\n" +
        "- Ethyl: \\(\\mathrm{(C_2H_5)_2NH}\\) > \\(\\mathrm{(C_2H_5)_3N}\\) > \\(\\mathrm{C_2H_5NH_2}\\) > \\(\\mathrm{NH_3}\\).\n" +
        "- **Aniline** is weaker than ammonia: its lone pair is shared with the ring.\n" +
        "- Small \\(pK_b\\) means strong base.",
      visualizationSlug: "neet-amine-basicity",
      formula: {
        label: "Orders in water",
        latex: "\\mathrm{\\begin{aligned}CH_3:&\\ 2^\\circ>1^\\circ>3^\\circ>NH_3\\\\C_2H_5:&\\ 2^\\circ>3^\\circ>1^\\circ>NH_3\\end{aligned}}",
      },
      authoredExample: {
        prompt: "Arrange aniline, ammonia and methanamine by basic strength, strongest first.",
        steps: [
          "Methyl pushes electrons to N.",
          "The ring takes the lone pair of N in aniline.",
        ],
        answer: "Methanamine, ammonia, aniline",
      },
      selfCheckExample: {
        prompt: "Which is the stronger base, benzylamine or aniline?",
        steps: [
          "In benzylamine N is on a \\(\\mathrm{CH_2}\\) group, away from the ring.",
        ],
        answer: "Benzylamine",
      },
      practiceSet: [
        { prompt: "Strongest methylamine in water?", answer: "dimethylamine" },
        { prompt: "Strongest methylamine in the gas phase?", answer: "trimethylamine" },
        { prompt: "Stronger: ammonia or aniline?", answer: "ammonia" },
        { prompt: "Large \\(pK_b\\): strong or weak base?", answer: "weak" },
      ],
      pyqExampleId: "ccff981e-32fc-4580-908e-abe03f87dcb2",
      traps: [
        {
          title: "Three real effects and one extra",
          body: "Hyperconjugation is a real effect in organic chemistry, which makes it hard to notice. It explains carbocations and alkenes, not this order.",
        },
        {
          title: "One order for all",
          body: "The methyl and ethyl orders are not alike. The secondary amine is first in both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccam-tests",
      name: "Carbylamine and Hinsberg tests",
      intuition:
        "Each test needs hydrogen atoms on nitrogen. The number of these atoms tells the class.",
      definition:
        "- **Carbylamine test**: \\(\\mathrm{CHCl_3}\\) + alcoholic KOH. Only **primary** amines, alkyl or aryl. Product **RNC**, an isocyanide with a foul smell.\n" +
        "- **Hinsberg** (\\(\\mathrm{C_6H_5SO_2Cl}\\)): primary gives a product that dissolves in alkali, secondary one that does not, tertiary no reaction.\n" +
        "- **Bromine water**: white solid with aniline.\n" +
        "- **Azo dye test**: \\(\\mathrm{NaNO_2}\\) + HCl at 273 to 278 K, then 2-naphthol: orange-red dye with aniline.\n" +
        "- **Lucas reagent** tests alcohols, not amines.",
      visualizationSlug: "cet-amine-nh-tests",
      formula: {
        label: "Carbylamine reaction",
        latex: "\\mathrm{RNH_2+CHCl_3+3KOH\\to RNC+3KCl+3H_2O}",
      },
      authoredExample: {
        prompt: "An amine \\(\\mathrm{C_2H_7N}\\) gives no smell with chloroform and KOH. Name it.",
        steps: [
          "It is not primary.",
          "The other isomer is a secondary amine.",
        ],
        answer: "N-Methylmethanamine (dimethylamine)",
      },
      selfCheckExample: {
        prompt: "Which test separates aniline from benzylamine?",
        steps: [
          "Both are primary, so the carbylamine test fails.",
          "Only the aryl amine gives a stable diazonium salt.",
        ],
        answer: "The azo dye test",
      },
      practiceSet: [
        { prompt: "Smell of an isocyanide?", answer: "foul" },
        { prompt: "Hinsberg reagent?", answer: "benzenesulphonyl chloride" },
        { prompt: "Does trimethylamine react with it?", answer: "no" },
        { prompt: "Isocyanide from aniline?", answer: "\\(\\mathrm{C_6H_5NC}\\)" },
      ],
      pyqExampleId: "3118c64a-312c-4cd6-ad38-b23d318aa07b",
      traps: [
        {
          title: "Cyanide or isocyanide",
          body: "\\(\\mathrm{CH_3CN}\\) and \\(\\mathrm{CH_3NC}\\) have the same atoms. In the test nitrogen stays joined to the R group, so it is NC.",
        },
        {
          title: "Bromine water for both",
          body: "Aniline and N-methylaniline both have a rich ring and react with bromine water. It does not tell them apart.",
        },
      ],
    },
  ],
};
