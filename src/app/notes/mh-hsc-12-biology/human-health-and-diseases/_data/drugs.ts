import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_HH_DRUGS_NOTE: SubtopicNote = {
  subtopicName: "Drug Abuse",
  title: "Drug Abuse: Opioids, Cannabinoids, Cocaine, Hallucinogens and Alcohol",
  oneLineDefinition:
    "The four classes of abused drugs with their plant sources and effects, and the ill effects of alcohol on health.",
  whyItMatters:
    "Six questions, two of them from the 2026 board paper: define addiction with the effects of cocaine and cannabinoids, and the plant charas and ganja come from. The exercise adds heroin, caffeine, the source of cocaine and the ill effects of alcohol.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbhh-drug-classes",
      name: "Drug classes and their sources",
      intuition:
        "Most abused drugs come from a handful of plants. Learn each drug with its plant and what it does to the brain, and nearly every question in this section answers itself.",
      definition:
        "**Opioids** bind to **opioid receptors** in the central nervous system and the gastrointestinal tract.\n" +
        "- **Heroin** (smack) is **diacetyl morphine**, made by chemically modifying **morphine**, which is extracted from the latex of the poppy *Papaver somniferum*. It is a **depressant** and slows body functions.\n\n" +
        "**Cannabinoids** come from the inflorescences and other parts of *Cannabis sativa*.\n" +
        "- Its products are **marijuana, hashish, charas and ganja**.\n" +
        "- They act on cannabinoid receptors in the brain; inhaled or eaten, they affect the **cardiovascular system**.\n\n" +
        "**Cocaine** is an alkaloid from the **coca plant**, *Erythroxylum coca*.\n" +
        "- It raises the level of the neurotransmitter **dopamine**.\n" +
        "- Excess causes euphoria (extreme happiness), irritability and **paranoia**.\n\n" +
        "**Hallucinogens** change perception: **LSD**, cannabis, *Atropa belladonna* and *Datura*.\n\n" +
        "**Caffeine** in tea and coffee is a mild stimulant of the nervous system.",
      table: {
        columns: ["Drug", "Source", "Effect"],
        rows: [
          { cells: ["Heroin (smack)", "Morphine from latex of *Papaver somniferum*", "Depressant; opioid receptors"], pyqExampleId: "e7b07a62-c7ab-45a4-9d3d-75bd59a5c0be" },
          { cells: ["Marijuana, hashish, charas, ganja", "*Cannabis sativa* inflorescence", "Cardiovascular system"], pyqExampleId: "9f2a307a-7866-423e-a644-dabbe1c58d81" },
          { cells: ["Cocaine", "Coca plant, *Erythroxylum coca*", "Raises dopamine; euphoria, paranoia"], pyqExampleId: "726e9428-d07c-4975-8ebc-4910ce33a719" },
          { cells: ["LSD, *Datura*, *Atropa belladonna*", "Various", "Hallucinations"] },
          { cells: ["Caffeine", "Tea and coffee", "Mild stimulant"], pyqExampleId: "5d3e2b53-5dc8-4431-90c9-add1344daaf6" },
        ],
      },
      pyqExampleId: "8d1ec7a6-29c1-4a73-8867-d80e7973d4d6",
      selfCheckExample: {
        prompt: "A drug comes from a plant's inflorescence and affects the heart and blood vessels. Name the plant and two products made from it.",
        steps: [
          "Drugs from the inflorescence that act on the cardiovascular system are cannabinoids.",
          "Cannabinoids come from *Cannabis sativa*.",
          "Its products are marijuana, hashish, charas and ganja.",
        ],
        answer: "*Cannabis sativa*; any two of marijuana, hashish, charas and ganja.",
      },
      practiceSet: [
        { prompt: "Heroin is chemically called what?", answer: "Diacetyl morphine" },
        { prompt: "What is the source of cocaine?", answer: "The coca plant, *Erythroxylum coca*" },
        { prompt: "Name the stimulant present in tea.", answer: "Caffeine" },
        { prompt: "Name two plants that give hallucinogens.", answer: "Any two: *Cannabis sativa*, *Atropa belladonna*, *Datura*" },
      ],
      traps: [
        {
          title: "Heroin is a derivative; codeine is not",
          body: "Heroin is **made chemically** from morphine, so it is the **opium derivative**. Codeine and morphine occur naturally in the latex, and caffeine has nothing to do with opium.",
        },
        {
          title: "Charas and ganja are not from the poppy",
          body: "Charas and ganja come from *Cannabis sativa*. *Papaver somniferum* gives opium, morphine and heroin; *Erythroxylum coca* gives cocaine.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbhh-alcohol",
      name: "Ill effects of alcohol",
      intuition:
        "Alcohol reaches every organ the blood reaches, so its damage spreads: the liver first, then the nerves, the pancreas, and even an unborn child.",
      definition:
        "**Ill effects of chronic alcohol use:**\n" +
        "- **Liver:** damage leading to **cirrhosis**.\n" +
        "- **Nervous system:** damage; in adolescents, loss of balance.\n" +
        "- **Pancreas:** pancreatitis.\n" +
        "- **Cancer** of the oesophagus, stomach, intestine and liver.\n" +
        "- **Tolerance and dependence**, with a withdrawal syndrome when stopped.\n" +
        "- **Pregnancy:** harm to the **foetus**.\n" +
        "- **With drugs:** overdose, coma and death from respiratory or heart failure or cerebral haemorrhage.\n" +
        "- **Behaviour:** reckless behaviour and violence, crime for money, and distress to the family.",
      table: {
        columns: ["Organ or area", "Effect of alcohol"],
        rows: [
          { cells: ["Liver", "Cirrhosis"] },
          { cells: ["Pancreas", "Pancreatitis"] },
          { cells: ["Nervous system", "Damage; loss of balance"] },
          { cells: ["Foetus", "Harmed if the mother drinks"] },
        ],
      },
      pyqExampleId: "dda22490-1818-40b2-bd6d-9e79198ee3f2",
      selfCheckExample: {
        prompt: "Which organ disease is the best known effect of chronic alcoholism?",
        steps: ["Chronic alcohol use damages the liver.", "The damaged liver tissue scars."],
        answer: "Liver cirrhosis.",
      },
      practiceSet: [
        { prompt: "Name the disease of the pancreas caused by alcohol.", answer: "Pancreatitis" },
        { prompt: "Why should a pregnant woman avoid alcohol?", answer: "It adversely affects the foetus" },
        { prompt: "Alcohol taken with drugs can cause what?", answer: "Overdose, which may lead to coma and death" },
      ],
      traps: [
        {
          title: "List effects by organ",
          body: "For \"describe the ill effects of alcoholism\", write one point per organ (liver, nerves, pancreas, foetus) and add dependence and social effects. A heading per point scores better than one long paragraph.",
        },
      ],
    },
  ],
};
