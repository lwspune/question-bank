import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_AP_ALCOHOLS_NOTE: SubtopicNote = {
  subtopicName: "Alcohols: Classification, Preparation and Reactions",
  title: "Alcohols: Classification, Preparation and Reactions",
  oneLineDefinition:
    "How to tell a primary, secondary or tertiary alcohol apart, the main ways alcohols are made, and what each kind gives when heated with copper or acid.",
  whyItMatters:
    "This page has 6 of the chapter's 19 questions, three EASY and three MODERATE, spread over all four years. One asks which structures are secondary alcohols, three are on making alcohols (hydroboration, industrial methanol, hydration of alkenes), and two test how the three kinds of alcohol behave.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetcap-classification",
      name: "Primary, secondary and tertiary alcohols",
      intuition:
        "Look only at the carbon that carries the OH group, and count how many other carbon atoms are bonded to it. One carbon makes the alcohol primary, two make it secondary, three make it tertiary. The length of the chain and where it sits in the molecule do not matter.",
      definition:
        "- **Primary (1°)**: the C-OH carbon is bonded to one carbon (or none, in methanol). It is a –CH₂OH group.\n" +
        "- **Secondary (2°)**: the C-OH carbon is bonded to two carbons. It is a >CH-OH group.\n" +
        "- **Tertiary (3°)**: the C-OH carbon is bonded to three carbons, and carries no hydrogen.\n" +
        "- A ring carbon or a benzene ring joined to the C-OH carbon counts as one carbon, like any alkyl group.\n" +
        "- **Allylic** and **benzylic** alcohols have the OH on a carbon next to a C=C or a benzene ring; they can still be 1°, 2° or 3°.\n" +
        "- When the OH sits directly on a benzene ring carbon, the compound is a **phenol**, not an alcohol.",
      table: {
        columns: ["Example", "Carbons on the C-OH carbon", "Class"],
        rows: [
          { cells: ["CH₃CH₂CH₂OH (propan-1-ol)", "1", "Primary"] },
          { cells: ["CH₃CH(OH)CH₃ (propan-2-ol)", "2", "Secondary"] },
          { cells: ["(CH₃)₃C-OH (2-methylpropan-2-ol)", "3", "Tertiary"] },
          { cells: ["C₆H₅CH₂OH (benzyl alcohol)", "1", "Primary (benzylic)"] },
          { cells: ["C₆H₅OH", "OH on the ring", "Phenol"] },
        ],
      },
      selfCheckExample: {
        prompt: "Classify (CH₃)₂CH-CH₂-OH and CH₃CH₂C(OH)(CH₃)₂.",
        steps: [
          "In the first, the C-OH carbon is a CH₂ bonded only to the CH carbon: one carbon.",
          "In the second, the C-OH carbon is bonded to an ethyl and two methyl groups: three carbons.",
        ],
        answer: "The first is primary, the second tertiary",
      },
      practiceSet: [
        { prompt: "Is cyclohexanol primary, secondary or tertiary?", answer: "Secondary" },
        { prompt: "Is CH₂=CH-CH₂OH primary, secondary or tertiary?", answer: "Primary (an allylic alcohol)" },
        { prompt: "How many hydrogens are on the C-OH carbon of a tertiary alcohol?", answer: "None" },
      ],
      pyqExampleId: "e2c4749a-d9bc-4928-ba5d-816b12b92670",
      traps: [
        {
          title: "Count carbons on the C-OH carbon, not in the chain",
          body: "A long chain ending in –CH₂OH is still primary. Only the carbon carrying the OH group decides the class.",
        },
        {
          title: "OH on the ring makes a phenol",
          body: "C₆H₅OH is not a primary or secondary alcohol at all. Benzyl alcohol, with a CH₂ between the ring and the OH, is an alcohol.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcap-preparation",
      name: "Making alcohols",
      intuition:
        "Most ways of making an alcohol add water across a C=C, or add hydrogen to a C=O. The difference between them is where the OH ends up. Acid puts it on the carbon that gives the more stable carbocation (Markovnikov); hydroboration puts it on the less substituted carbon.",
      definition:
        "- **Acid-catalysed hydration** of an alkene (dilute H₂SO₄): Markovnikov addition through a carbocation. Propene gives propan-2-ol. A carbocation can rearrange (a hydride or methyl shift) to a more stable one first.\n" +
        "- **Hydroboration-oxidation**: diborane (B₂H₆) adds across the double bond, and the trialkylborane is then oxidised by hydrogen peroxide in aqueous sodium hydroxide. The result looks like anti-Markovnikov addition of water: propene gives propan-1-ol.\n" +
        "- **Reduction of carbonyl compounds**: an aldehyde gives a primary alcohol, a ketone a secondary alcohol (H₂ with Pd, or NaBH₄, or LiAlH₄). Acids and esters need LiAlH₄.\n" +
        "- **Grignard reagent** on a carbonyl, then hydrolysis: HCHO gives a primary alcohol, another aldehyde a secondary, a ketone a tertiary.\n" +
        "- **Methanol** is made industrially from carbon monoxide and hydrogen at high pressure over a catalyst; **ethanol** by fermenting sugars with yeast (invertase, then zymase).",
      table: {
        columns: ["Method", "Product from propene or the named compound"],
        rows: [
          { cells: ["Dilute H₂SO₄ (acid hydration)", "Propan-2-ol (Markovnikov)"] },
          { cells: ["B₂H₆, then H₂O₂ with NaOH", "Propan-1-ol"] },
          { cells: ["Aldehyde + H₂ or NaBH₄", "Primary alcohol"] },
          { cells: ["Ketone + H₂ or NaBH₄", "Secondary alcohol"] },
          { cells: ["Ketone + RMgX, then water", "Tertiary alcohol"] },
          { cells: ["CO + 2H₂, high pressure, catalyst", "Methanol"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which alcohol does but-1-ene give with dilute sulphuric acid, and which by hydroboration-oxidation?",
        steps: [
          "Acid: the proton adds to C-1, the more stable secondary carbocation forms at C-2, and water attacks there.",
          "Hydroboration: boron bonds to the end carbon C-1, and oxidation replaces it with OH.",
        ],
        answer: "Butan-2-ol with acid; butan-1-ol by hydroboration",
      },
      practiceSet: [
        { prompt: "Which reducing agent reduces a carboxylic acid to an alcohol?", answer: "LiAlH₄" },
        { prompt: "Which carbonyl compound gives a primary alcohol with a Grignard reagent?", answer: "Methanal (HCHO)" },
        { prompt: "Which enzyme turns glucose into ethanol?", answer: "Zymase" },
      ],
      pyqExampleId: "d86402bd-bf50-4e52-ab26-193ba916bb90",
      traps: [
        {
          title: "Hydroboration gives the opposite of Markovnikov",
          body: "Acid hydration of propene gives propan-2-ol; hydroboration-oxidation gives propan-1-ol. The two are a favourite pair of options.",
        },
        {
          title: "Watch for a carbocation shift",
          body: "In acid hydration the carbocation may rearrange to a more stable tertiary one before water attacks, so the OH can land on a carbon that was not part of the double bond.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetcap-alcohol-reactions",
      name: "How the three kinds of alcohol react",
      intuition:
        "The class of an alcohol decides what it gives. A primary alcohol still has two hydrogens on its C-OH carbon, so it can lose them to become an aldehyde. A secondary alcohol has one, so it becomes a ketone. A tertiary alcohol has none: it cannot be dehydrogenated, so it loses water instead and becomes an alkene.",
      definition:
        "- **Heated copper at 573 K** (dehydrogenation): primary alcohol → aldehyde, secondary → ketone, tertiary → alkene (dehydration).\n" +
        "- **Dehydration with acid**: the ease is tertiary > secondary > primary, because it runs through a carbocation. Ethanol needs concentrated H₂SO₄ at 443 K.\n" +
        "- **Lucas test** (concentrated HCl with ZnCl₂): tertiary alcohols turn cloudy at once, secondary within minutes, primary not at room temperature.\n" +
        "- **Oxidation**: acidified dichromate or permanganate takes a primary alcohol to an aldehyde and on to a carboxylic acid, a secondary to a ketone; a tertiary resists.\n" +
        "- **Reaction with sodium**: alcohols give an alkoxide and hydrogen gas; the order is primary > secondary > tertiary.",
      table: {
        columns: ["Class", "Cu at 573 K", "Lucas test"],
        rows: [
          { cells: ["Primary", "Aldehyde", "No cloudiness at room temperature"] },
          { cells: ["Secondary", "Ketone", "Cloudy within about 5 minutes"] },
          { cells: ["Tertiary", "Alkene", "Cloudy at once"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does propan-2-ol give when its vapour is passed over copper at 573 K?",
        steps: ["Propan-2-ol is secondary: it loses two hydrogens, one from O and one from the C-OH carbon."],
        answer: "Propanone (acetone)",
      },
      practiceSet: [
        { prompt: "What does 2-methylpropan-2-ol give over copper at 573 K?", answer: "2-Methylpropene" },
        { prompt: "Which alcohol class turns cloudy at once in the Lucas test?", answer: "Tertiary" },
        { prompt: "Which is dehydrated most easily: a primary, secondary or tertiary alcohol?", answer: "Tertiary" },
      ],
      pyqExampleId: "691d7e61-8599-450b-81fb-ad6d8d849558",
      traps: [
        {
          title: "A tertiary alcohol gives an alkene, not a ketone",
          body: "With no hydrogen on the C-OH carbon, a tertiary alcohol cannot form a C=O. Over hot copper it loses water instead.",
        },
        {
          title: "Reactivity orders run in opposite directions",
          body: "With sodium, primary reacts fastest (the O-H bond breaks). In dehydration and the Lucas test, tertiary is fastest (the C-O bond breaks to a carbocation).",
        },
      ],
    },
  ],
};
