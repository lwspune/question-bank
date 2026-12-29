import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_AM_PREPARE_NOTE: SubtopicNote = {
  subtopicName: "Names, Boiling Points and Preparation",
  title: "Names, Boiling Points and Preparation",
  oneLineDefinition:
    "IUPAC names, hydrogen bonding in amines, and amines from nitriles.",
  whyItMatters:
    "11 questions: 6 from KEAM Pharmacy and 5 from KEAM Engineering (2 from 2026). Count the carbon that cyanide brings.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecam-name",
      name: "Names, uses and boiling points",
      intuition:
        "The class of an amine is the number of carbon groups on nitrogen. Each group takes away one N-H and one chance of a hydrogen bond.",
      definition:
        "- Names: methanamine, ethanamine, benzenamine (aniline). Groups on N get the prefix N-.\n" +
        "- Allylamine is prop-2-en-1-amine. Benzylamine is phenylmethanamine.\n" +
        "- Trimethylamine is N,N-dimethylmethanamine, an insect attractant.\n" +
        "- Boiling point for the same formula: primary \\(>\\) secondary \\(>\\) tertiary.\n" +
        "- Amines boil below alcohols of similar mass.",
      formula: {
        label: "Isomeric amines",
        latex: "1^\\circ>2^\\circ>3^\\circ",
      },
      authoredExample: {
        prompt: "Arrange propan-1-amine, N-methylethanamine and trimethylamine in decreasing boiling point.",
        steps: [
          "All are \\(\\mathrm{C_3H_9N}\\). They have 2, 1 and 0 N-H bonds.",
        ],
        answer: "In the order given",
      },
      selfCheckExample: {
        prompt: "Name \\(\\mathrm{CH_3-NH-CH_2-CH_2-CH_3}\\).",
        steps: [
          "The longer chain gives the main name.",
        ],
        answer: "N-methylpropan-1-amine",
      },
      practiceSet: [
        { prompt: "Class of N-methylaniline?", answer: "secondary" },
        { prompt: "Class of tert-butylamine?", answer: "primary" },
        { prompt: "Higher boiling: ethanol or ethanamine?", answer: "ethanol" },
        { prompt: "IUPAC name of diethylamine?", answer: "N-ethylethanamine" },
      ],
      pyqExampleId: "b27ed7cd-238e-4da8-9feb-5944cc9f42ee",
      traps: [
        {
          title: "Class of alcohol and amine",
          body: "tert-Butyl alcohol is tertiary, but tert-butylamine is primary. For amines count the groups on nitrogen.",
        },
        {
          title: "Trimethylamine under another name",
          body: "N,N-dimethylmethanamine has three methyl groups on nitrogen. The common name does not appear in the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecam-nitrile",
      name: "Amines from nitriles and other methods",
      intuition:
        "Cyanide adds one carbon to the chain. Reduction then changes the triple bond to nitrogen into an amine.",
      definition:
        "- \\(\\mathrm{RX}\\) with NaCN gives \\(\\mathrm{RCN}\\); \\(\\mathrm{H_2/Ni}\\) or \\(\\mathrm{LiAlH_4}\\) gives \\(\\mathrm{RCH_2NH_2}\\): **one carbon more**.\n" +
        "- **Hofmann bromamide**: \\(\\mathrm{RCONH_2}+\\mathrm{Br_2}+\\mathrm{4NaOH}\\rightarrow \\mathrm{RNH_2}\\): **one carbon less**.\n" +
        "- **Gabriel phthalimide**: only primary aliphatic amines, not aniline.\n" +
        "- Nitrobenzene with Sn/HCl or Fe/HCl: aniline.\n" +
        "- Aryl halides do not react with NaCN in this way.\n" +
        "- Ammonolysis: \\(\\mathrm{RX}\\) with ammonia gives the primary amine. With more \\(\\mathrm{RX}\\) it goes on to the secondary and tertiary amine and then to the quaternary salt, one mole of \\(\\mathrm{RX}\\) for each step.\n" +
        "- So a primary amine needs 3 moles of \\(\\mathrm{RX}\\) to become a quaternary salt.",
      formula: {
        label: "Going up one carbon",
        latex: "R{-}X\\xrightarrow{NaCN}R{-}CN\\xrightarrow{H_2/Ni}R{-}CH_2NH_2",
      },
      authoredExample: {
        prompt: "Which amine forms from bromoethane by NaCN and then hydrogen with nickel?",
        steps: [
          "The nitrile is propanenitrile with three carbons.",
        ],
        answer: "Propan-1-amine",
      },
      selfCheckExample: {
        prompt: "Which amine forms from propanamide with bromine and NaOH?",
        steps: [
          "The carbonyl carbon is lost.",
        ],
        answer: "Ethanamine",
      },
      practiceSet: [
        { prompt: "Can Gabriel's method give aniline?", answer: "no" },
        { prompt: "Nitrobenzene with iron and HCl gives?", answer: "aniline" },
        { prompt: "Benzamide with bromine and NaOH gives?", answer: "aniline" },
        { prompt: "Ethanenitrile reduced gives?", answer: "ethanamine" },
      ],
      pyqExampleId: "624128bc-9d4b-4709-a141-da930ce2f7dd",
      traps: [
        {
          title: "The extra carbon",
          body: "Phenylmethanamine has the same carbons as the halide. The cyanide route adds one, so the chain between ring and nitrogen has two carbons.",
        },
        {
          title: "Chlorobenzene does not start",
          body: "Chlorine on the ring is not replaced by NaCN. A compound with eight carbons from this route starts from benzyl chloride.",
        },
      ],
    },
  ],
};
