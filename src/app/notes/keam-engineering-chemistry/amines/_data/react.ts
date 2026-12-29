import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_AM_REACT_NOTE: SubtopicNote = {
  subtopicName: "Reactions, Tests and Diazonium Salts",
  title: "Reactions, Tests and Diazonium Salts",
  oneLineDefinition:
    "Carbylamine and Hinsberg tests, bromination of aniline, and what a diazonium salt can become.",
  whyItMatters:
    "23 questions: 12 from KEAM Pharmacy and 11 from KEAM Engineering (8 of them EASY). Two tests answer six of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecam-carbylamine",
      name: "Carbylamine test",
      intuition:
        "The test needs two hydrogens on nitrogen. So only primary amines pass it.",
      definition:
        "- \\(\\mathrm{RNH_2}+\\mathrm{CHCl_3}+\\mathrm{3KOH}\\rightarrow \\mathrm{RNC}+\\mathrm{3KCl}+\\mathrm{3H_2O}\\), with heat.\n" +
        "- The product, an **isocyanide**, has a very bad smell.\n" +
        "- Positive: all primary amines, alkyl or aryl. Negative: secondary and tertiary.",
      visualizationSlug: "cet-amine-nh-tests",
      formula: {
        label: "Carbylamine reaction",
        latex: "RNH_2+CHCl_3+3KOH\\rightarrow RNC+3KCl+3H_2O",
      },
      authoredExample: {
        prompt: "Which of cyclohexanamine, N-methylbutan-1-amine and triethylamine passes the test?",
        steps: [
          "Only the first has an \\(\\mathrm{-NH_2}\\) group.",
        ],
        answer: "Cyclohexanamine",
      },
      selfCheckExample: {
        prompt: "Name the product from ethanamine.",
        steps: [
          "\\(\\mathrm{C_2H_5NC}\\).",
        ],
        answer: "Ethyl isocyanide",
      },
      practiceSet: [
        { prompt: "Reagents of the test?", answer: "chloroform and alcoholic KOH" },
        { prompt: "Dimethylamine: positive?", answer: "no" },
        { prompt: "tert-Butylamine: positive?", answer: "yes" },
        { prompt: "Moles of KOH for one mole of amine?", answer: "3" },
      ],
      pyqExampleId: "2b0b0b65-3dc3-4b7f-930e-7e22318ae5f5",
      traps: [
        {
          title: "Names with N-",
          body: "An N- in the name means a group on nitrogen, so the amine is secondary or tertiary. This alone answers the question.",
        },
        {
          title: "Branched but primary",
          body: "Propan-2-amine has its nitrogen on a middle carbon but still has \\(\\mathrm{-NH_2}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecam-hinsberg",
      name: "Hinsberg test",
      intuition:
        "Benzenesulphonyl chloride reacts with N-H. What happens in alkali afterwards tells the class.",
      definition:
        "- Reagent: benzenesulphonyl chloride, \\(\\mathrm{C_6H_5SO_2Cl}\\).\n" +
        "- Primary: sulphonamide that **dissolves** in alkali (one acidic N-H left).\n" +
        "- Secondary: sulphonamide that does **not** dissolve.\n" +
        "- Tertiary: no reaction.\n" +
        "- Names to match: Hofmann bromamide (amide to amine), carbylamine (primary amine to isocyanide).",
      visualizationSlug: "jee-hinsberg-test",
      formula: {
        label: "Primary amine",
        latex: "RNH_2+C_6H_5SO_2Cl\\rightarrow C_6H_5SO_2NHR+HCl",
      },
      authoredExample: {
        prompt: "An amine gives a solid with Hinsberg's reagent that does not dissolve in KOH. What is its class?",
        steps: [
          "It reacted, but the product has no N-H.",
        ],
        answer: "Secondary",
      },
      selfCheckExample: {
        prompt: "Which of the three classes does not react at all?",
        steps: [
          "There is no hydrogen on nitrogen.",
        ],
        answer: "Tertiary",
      },
      practiceSet: [
        { prompt: "Aniline: product dissolves in alkali?", answer: "yes" },
        { prompt: "Diethylamine: product dissolves in alkali?", answer: "no" },
        { prompt: "Lucas reagent is used for?", answer: "alcohols" },
        { prompt: "Better reagent used today?", answer: "p-toluenesulphonyl chloride" },
      ],
      pyqExampleId: "40c8e68e-8c96-4cd3-92cc-965b3834ec35",
      traps: [
        {
          title: "Reagents of other tests",
          body: "\\(\\mathrm{HCl/ZnCl_2}\\) is Lucas, ammoniacal silver nitrate is Tollens, and 2,4-DNP is for carbonyl compounds.",
        },
        {
          title: "Reacts or dissolves",
          body: "Primary and secondary amines both react. The difference is only in alkali.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecam-ring",
      name: "Acetylation and substitution in aniline",
      intuition:
        "The free \\(\\mathrm{-NH_2}\\) group makes the ring so active that three bromines enter. If the group is covered first, only one does.",
      definition:
        "- Aniline with bromine water: white 2,4,6-tribromoaniline.\n" +
        "- Acetic anhydride in pyridine: **acetanilide**. Then \\(\\mathrm{Br_2}\\) in acetic acid: **p-bromoacetanilide**. Acid or base removes the acetyl group: p-bromoaniline.\n" +
        "- Direct nitration gives much **meta** product (about 47%), because acid turns aniline into the anilinium ion.\n" +
        "- Conc. \\(\\mathrm{H_2SO_4}\\) and heat: sulphanilic acid, a zwitterion.\n" +
        "- No Friel-Crafts reaction, since \\(\\mathrm{AlCl_3}\\) binds to nitrogen.\n" +
        "- Direct nitration also gives tarry oxidation products.",
      formula: {
        label: "Protecting the amine",
        latex: "C_6H_5NH_2\\xrightarrow{(CH_3CO)_2O}C_6H_5NHCOCH_3",
      },
      authoredExample: {
        prompt: "How can p-nitroaniline be made as the main product from aniline?",
        steps: [
          "Cover the group, nitrate, then remove the cover.",
        ],
        answer: "Acetylation, nitration, hydrolysis",
      },
      selfCheckExample: {
        prompt: "How many moles of \\(\\mathrm{Br_2}\\) react with one mole of aniline in water?",
        steps: [
          "Two ortho and one para place.",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Direction of the acetamido group?", answer: "ortho and para" },
        { prompt: "Aniline in Friel-Crafts reactions?", answer: "no reaction" },
        { prompt: "Direction of the anilinium ion?", answer: "meta" },
        { prompt: "Product of aniline with hot conc. sulphuric acid?", answer: "sulphanilic acid" },
      ],
      pyqExampleId: "54d1ca3f-c3cd-4266-9824-70d346e62469",
      traps: [
        {
          title: "Main product is para",
          body: "The covered group is large, so the ortho places are crowded.",
        },
        {
          title: "Bromine goes to the ring",
          body: "The methyl of the acetyl group is not attacked, and no methyl group sits on the ring of acetanilide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecam-diazo",
      name: "Diazonium salts",
      intuition:
        "Nitrogen gas is a perfect leaving group. So a diazonium salt can be changed into many compounds that are hard to make otherwise.",
      definition:
        "- Made from aniline with \\(\\mathrm{NaNO_2}\\) and HCl at 273 to 278 K.\n" +
        "- **Sandmeyer**: \\(\\mathrm{Cu_2Cl_2/HCl}\\), \\(\\mathrm{Cu_2Br_2/HBr}\\), \\(\\mathrm{CuCN/KCN}\\). **Gattermann**: Cu powder with HCl or HBr.\n" +
        "- KI: iodobenzene. \\(\\mathrm{HBF_4}\\), then heat: fluorobenzene (Balz-Schiemann).\n" +
        "- Fluoroborate with \\(\\mathrm{NaNO_2}\\) and copper: **nitrobenzene**.\n" +
        "- Warm water: phenol. \\(\\mathrm{H_3PO_2}\\) or **ethanol**: benzene.\n" +
        "- Phenol or aniline: azo dye, orange and yellow.",
      formula: {
        label: "Gattermann reaction",
        latex: "ArN_2^+Cl^-\\xrightarrow{Cu/HCl}ArCl+N_2",
      },
      authoredExample: {
        prompt: "How can aniline be changed into benzonitrile?",
        steps: [
          "Diazotise at low temperature, then treat with CuCN and KCN.",
        ],
        answer: "Diazotisation, then the Sandmeyer reaction",
      },
      selfCheckExample: {
        prompt: "What does ethanol become when it reduces a diazonium salt?",
        steps: [
          "It is oxidised.",
        ],
        answer: "Ethanal",
      },
      practiceSet: [
        { prompt: "Temperature for making the salt?", answer: "273 to 278 K" },
        { prompt: "Reagent for iodobenzene?", answer: "KI" },
        { prompt: "Diazonium chloride with warm water?", answer: "phenol" },
        { prompt: "Gas set free in all these replacements?", answer: "nitrogen" },
      ],
      pyqExampleId: "9d08217c-3565-49cc-9b3a-521c19eb2f27",
      traps: [
        {
          title: "Copper or copper(I) chloride",
          body: "Copper powder is Gattermann, copper(I) salts are Sandmeyer. The product can be the same.",
        },
        {
          title: "Fluoroborate has two paths",
          body: "Heat alone gives fluorobenzene. With sodium nitrite and copper it gives nitrobenzene.",
        },
        {
          title: "Two acids of phosphorus",
          body: "Hypophosphorous acid \\(\\mathrm{H_3PO_2}\\) reduces the salt, and so does ethanol. In a KEAM list with phosphorous acid the answer was ethanol.",
        },
      ],
    },
  ],
};
