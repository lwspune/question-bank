import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_HH_DRUGS_NOTE: SubtopicNote = {
  subtopicName: "Drugs and Alcohol Abuse",
  title: "Drugs and Alcohol Abuse",
  oneLineDefinition:
    "Opioids, cannabinoids and coca alkaloids, the drugs abused most often, are mainly plant products that work through receptors in the body; using them again and again builds tolerance, addiction and dependence.",
  whyItMatters:
    "1 question, an MCQ of the 2026 Rajasthan Board paper asking which part of Cannabis sativa gives natural cannabinoids. Learn each drug with its plant and the part used, what it does to the body, and the meaning of addiction and dependence.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbhh-drugs",
      name: "Opioids, cannabinoids, cocaine and tobacco",
      intuition:
        "For every drug learn three things: the plant and the part it comes from, how it is taken, and what it does. Then learn why a user needs more and more: the receptors grow tolerant.",
      definition:
        "- The drugs most commonly abused are **opioids, cannabinoids and coca alkaloids**. Most come from **flowering plants**; some come from **fungi**.\n" +
        "- **Opioids** bind to **opioid receptors** in the **central nervous system and the gastro-intestinal tract**. **Heroin (smack)** is **diacetylmorphine**, a white, odourless, bitter crystalline compound made by **acetylation of morphine**, which is extracted from the **latex of the poppy, Papaver somniferum**. It is taken by snorting and injection and is a **depressant** that slows body functions. **Morphine** is a strong **sedative and painkiller**, useful after **surgery**.\n" +
        "- **Cannabinoids** are a group of chemicals that work on **cannabinoid receptors**, found chiefly in the **brain**. The natural ones are taken from the **inflorescences** of the plant **Cannabis sativa**. Mixing its resin, leaves and flower tops in different ways gives **marijuana, hashish, charas and ganja**. They are taken by **inhalation and oral ingestion** and affect the **cardiovascular system**.\n" +
        "- **Cocaine** (coke, crack) is a **coca alkaloid** from **Erythroxylum coca**, native to **South America**. It **interferes with the transport of dopamine**, strongly **stimulates** the central nervous system and gives a sense of **euphoria** and more energy; too much causes **hallucinations**. **Atropa belladona** and **Datura** are also hallucinogenic plants.\n" +
        "- **Tobacco** contains **nicotine**, an **alkaloid**, which makes the **adrenal gland** release **adrenaline and nor-adrenaline**, raising **blood pressure** and **heart rate**. A smoker's blood carries more **carbon monoxide** and less **haem-bound oxygen**, so the body runs short of oxygen. Smokers suffer more often from throat, lung and urinary bladder cancer, from bronchitis and emphysema, from gastric ulcer and from coronary heart disease. Chewing tobacco raises the risk of cancer of the **oral cavity**.\n" +
        "- **Adolescence** is the age of **12 to 18 years**. Curiosity, adventure, stress, peer pressure and the idea that drugs are 'cool' start the habit.\n" +
        "- **Addiction** is a **psychological attachment** to effects such as euphoria. With repeated use the **tolerance of the receptors rises**, so only bigger doses work.\n" +
        "- **Dependence** is the body's tendency to show a **withdrawal syndrome** (anxiety, shakiness, nausea, sweating) when the regular dose is stopped suddenly.\n" +
        "- **Prevention**: avoid undue peer pressure, education and counselling, help from parents and peers, watching for danger signs, and professional and medical help.",
      table: {
        columns: ["Drug", "Source and part used", "Effect"],
        rows: [
          { cells: ["Heroin (smack)", "Acetylated morphine, from the latex of Papaver somniferum", "Depressant; slows body functions"] },
          { cells: ["Cannabinoids (marijuana, hashish, charas, ganja)", "Inflorescences of Cannabis sativa", "Act on the brain; affect the cardiovascular system"] },
          { cells: ["Cocaine (coke, crack)", "Coca plant, Erythroxylum coca", "Stimulant; blocks dopamine transport; euphoria"] },
          { cells: ["Nicotine", "Tobacco, which is smoked, chewed or used as snuff", "Adrenaline and nor-adrenaline released; blood pressure and heart rate rise"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A college student takes a drug that makes him feel full of energy and very happy; at a large dose he starts seeing things that are not there. Name the drug, its source plant and the brain chemical whose transport it disturbs.",
        steps: [
          "Strong stimulation, euphoria and more energy, with hallucinations at a high dose, describe cocaine.",
          "Cocaine is a coca alkaloid from Erythroxylum coca, and it interferes with the transport of dopamine.",
        ],
        answer: "Cocaine, from Erythroxylum coca; it disturbs the transport of dopamine",
      },
      practiceSet: [
        { prompt: "What is the chemical name of heroin?", answer: "Diacetylmorphine" },
        { prompt: "From which part of the poppy plant is morphine extracted?", answer: "From its latex" },
        { prompt: "Why does a person on drugs need larger and larger doses?", answer: "The tolerance of the receptors rises, so they respond only to higher doses" },
        { prompt: "Name two signs of the withdrawal syndrome.", answer: "Any two of anxiety, shakiness, nausea and sweating" },
      ],
      pyqExampleId: "638529fc-71d9-4348-b9a5-712b486cdc92",
      traps: [
        {
          title: "Inflorescence for cannabinoids, latex for morphine",
          body: "Natural cannabinoids come from the inflorescences of Cannabis sativa, not its root or leaf alone; morphine comes from the latex of the poppy. 'Thalamus' in an option is a flower's base, not the answer.",
        },
        {
          title: "Heroin slows, cocaine excites",
          body: "Heroin is a depressant that slows body functions. Cocaine stimulates the central nervous system.",
        },
        {
          title: "Addiction and dependence are not the same",
          body: "Addiction is the mind's attachment to a drug's effects. Dependence is the body's withdrawal syndrome when the dose stops.",
        },
      ],
    },
  ],
};
