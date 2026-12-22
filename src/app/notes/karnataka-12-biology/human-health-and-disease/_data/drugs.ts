import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_HH_DRUGS_NOTE: SubtopicNote = {
  subtopicName: "Drugs and Alcohol Abuse",
  title: "Drugs and Alcohol Abuse",
  oneLineDefinition:
    "The drugs most abused are opioids, cannabinoids and coca alkaloids, mostly from flowering plants; repeated use builds tolerance, addiction and dependence, and prevention starts at home and school.",
  whyItMatters:
    "3 questions: in 2025 a 2-mark question on the drug that is very useful after surgery and why, and in 2026 two MCQs, on the plants with hallucinogenic properties and on the opioid that is a depressant and slows down body functions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabhh-poppy",
      name: "Opioids: morphine and heroin, and how addiction builds",
      intuition:
        "Both morphine and heroin come from the latex of the poppy. Morphine is a medicine when a doctor gives it; heroin is made from it and slows the body down. Used again and again, both pull the user into needing more.",
      definition:
        "- **Opioids** bind to specific **opioid receptors** in the **central nervous system** and **gastrointestinal tract**.\n" +
        "- **Morphine** is extracted from the **latex of the poppy plant, Papaver somniferum**. It is a **very effective sedative and painkiller**, so it is very useful in **patients who have undergone surgery**.\n" +
        "- **Heroin**, commonly called **smack**, is chemically **diacetylmorphine**, a white, odourless, bitter crystalline compound got by **acetylation of morphine**. Usually snorted or injected, it is a **depressant** and **slows down body functions**.\n" +
        "- Drugs such as **barbiturates, amphetamines and benzodiazepines**, used as medicines for depression and insomnia, are also often abused. Taking a drug for a purpose other than medical use, or in amounts that impair physical, physiological or psychological functions, is **drug abuse**.\n" +
        "- **Addiction** is a psychological attachment to effects such as euphoria and a temporary feeling of well-being. With repeated use the **tolerance level of the receptors rises**, so they respond only to higher doses. Even **one use** can lead to addiction.\n" +
        "- **Dependence** is the body's tendency to show an unpleasant **withdrawal syndrome** (anxiety, shakiness, nausea, sweating) when the regular dose is stopped suddenly.\n" +
        "- Effects: reckless behaviour, vandalism and violence; overdose may cause **coma and death** from respiratory failure, heart failure or cerebral haemorrhage. Sharing needles for intravenous drugs spreads **AIDS and hepatitis B**. Chronic use damages the **nervous system and liver (cirrhosis)**.",
      table: {
        columns: ["Opioid", "Source", "Action"],
        rows: [
          {
            cells: ["Morphine", "Latex of the poppy, Papaver somniferum", "Very effective sedative and painkiller; useful after surgery"],
            pyqExampleId: "1fb5a547-1b87-4e41-ae11-07b669ea019b",
            noteAmber: "Board 2025 asked which drug is useful after surgery, and why.",
          },
          { cells: ["Heroin (smack)", "Acetylation of morphine (diacetylmorphine)", "Depressant; slows down body functions"] },
        ],
      },
      selfCheckExample: {
        prompt: "A young man who has taken heroin every day for months stops suddenly and starts shaking, sweating and feeling sick and anxious. Name the condition, and say why he had been needing larger doses.",
        steps: [
          "Shaking, sweating, nausea and anxiety when a regular dose is stopped make up the withdrawal syndrome, the mark of dependence.",
          "With repeated use the tolerance level of the receptors rises, so they respond only to higher doses.",
        ],
        answer: "Dependence (withdrawal syndrome); rising receptor tolerance made him need higher doses",
      },
      practiceSet: [
        { prompt: "Where in the body are opioid receptors found?", answer: "In the central nervous system and the gastrointestinal tract" },
        { prompt: "How is heroin made from morphine?", answer: "By acetylation of morphine" },
        { prompt: "Name two diseases that spread by sharing needles among drug users.", answer: "AIDS and hepatitis B" },
        { prompt: "Which organ disease is caused by chronic use of alcohol?", answer: "Cirrhosis of the liver" },
      ],
      pyqExampleId: "1fb5a547-1b87-4e41-ae11-07b669ea019b",
      traps: [
        {
          title: "Smack is heroin, crack is cocaine",
          body: "The two slang names sound alike. Smack is heroin, a depressant; crack (coke) is cocaine, a stimulant.",
        },
        {
          title: "Give the reason too",
          body: "'Which drug and why' carries two marks. Write morphine and that it is a very effective sedative and painkiller.",
        },
        {
          title: "Addiction is not dependence",
          body: "Addiction is a psychological attachment to a drug's effects. Dependence is the withdrawal syndrome the body shows when the drug is stopped.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabhh-cannabis",
      name: "Cannabinoids, cocaine, hallucinogenic plants and tobacco",
      intuition:
        "Sort each drug by its plant and by the body system it hits: cannabis acts on the heart and blood vessels, coca speeds up the brain, Datura and Atropa make people see things, and tobacco raises blood pressure.",
      definition:
        "- **Cannabinoids** interact with **cannabinoid receptors**, mainly in the brain. Natural cannabinoids come from the **inflorescences of Cannabis sativa**; its flower tops, leaves and resin give **marijuana, hashish, charas and ganja**. Taken by inhalation or mouth, they affect the **cardiovascular system**. Some sportspersons also abuse them.\n" +
        "- **Coca alkaloid (cocaine)** comes from the coca plant **Erythroxylum coca**, native to South America. It interferes with the transport of the neurotransmitter **dopamine**. Called **coke or crack**, usually snorted, it is a strong **stimulant** of the central nervous system, giving euphoria and more energy. **Excessive doses cause hallucinations**.\n" +
        "- Other well-known plants with **hallucinogenic properties** are **Atropa belladona** and **Datura**.\n" +
        "- **Tobacco** is smoked, chewed or used as snuff. Its alkaloid **nicotine** stimulates the **adrenal gland** to release **adrenaline and nor-adrenaline**, which raise blood pressure and heart rate. Smoking raises **carbon monoxide** in the blood and lowers haem-bound oxygen. It is linked with cancers of the lung, urinary bladder and throat, bronchitis, emphysema, coronary heart disease and gastric ulcer; chewing tobacco with cancer of the oral cavity. Smoking also paves the way to hard drugs.\n" +
        "- **Adolescence** (about 12 to 18 years) is the most vulnerable time: curiosity, adventure, experimentation, exam stress and the idea that drugs are 'cool' lead young people to start.\n" +
        "- **Prevention and control**: avoid undue peer pressure; education and counselling; seek help from parents and peers; look for danger signs (falling marks, absence from school, loss of interest in hygiene and hobbies, withdrawal); seek professional and medical help, such as de-addiction and rehabilitation programmes.",
      table: {
        columns: ["Drug", "Plant", "Main effect"],
        rows: [
          { cells: ["Cannabinoids (marijuana, hashish, charas, ganja)", "Cannabis sativa", "Act on the cardiovascular system"] },
          { cells: ["Cocaine (coke, crack)", "Erythroxylum coca", "Stimulant; blocks dopamine transport; hallucinations at high doses"] },
          {
            cells: ["Hallucinogens", "Datura and Atropa belladona", "Hallucinogenic properties"],
            pyqExampleId: "b03f0bc4-e51a-4c9e-93d4-e6a60f57d3c3",
            noteAmber: "Board 2026 asked which pair of plants is hallucinogenic.",
          },
          { cells: ["Nicotine", "Tobacco", "Adrenaline release; higher blood pressure and heart rate"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student hears that charas and ganja are 'just herbal'. Name the plant they come from, the receptors they bind, and the body system they affect.",
        steps: [
          "Charas and ganja are made from the flower tops, leaves and resin of Cannabis sativa.",
          "Cannabinoids bind cannabinoid receptors, mainly in the brain, and are known for their effects on the cardiovascular system.",
        ],
        answer: "Cannabis sativa; cannabinoid receptors in the brain; the cardiovascular system",
      },
      practiceSet: [
        { prompt: "Which neurotransmitter's transport does cocaine interfere with?", answer: "Dopamine" },
        { prompt: "Which gland does nicotine stimulate, and what does it release?", answer: "The adrenal gland; adrenaline and nor-adrenaline" },
        { prompt: "Why does smoking cause oxygen deficiency in the body?", answer: "It raises carbon monoxide in the blood and lowers the haem-bound oxygen" },
        { prompt: "Give two danger signs of drug abuse in a teenager.", answer: "Any two: drop in academic performance, unexplained absence from school, lack of interest in personal hygiene or hobbies, withdrawal and isolation, aggressive behaviour" },
      ],
      pyqExampleId: "b03f0bc4-e51a-4c9e-93d4-e6a60f57d3c3",
      traps: [
        {
          title: "Cannabis is not the hallucinogen pair",
          body: "NCERT names Datura and Atropa belladona as the plants with hallucinogenic properties. Cannabis is known for its effect on the cardiovascular system, and Papaver gives opioids.",
        },
        {
          title: "Cocaine is a stimulant",
          body: "Cocaine stimulates the central nervous system. The depressant in this chapter is heroin.",
        },
        {
          title: "Nicotine works through the adrenal gland",
          body: "Nicotine raises blood pressure and heart rate because it makes the adrenal gland release adrenaline and nor-adrenaline into the blood. Name the gland and both hormones.",
        },
      ],
    },
  ],
};
