import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_HH_DRUGS_NOTE: SubtopicNote = {
  subtopicName: "Drugs and Alcohol Abuse",
  title: "Drugs and Alcohol Abuse",
  oneLineDefinition:
    "The commonly abused drugs are opioids such as heroin, cannabinoids such as ganja and hashish, and coca alkaloids such as cocaine; each comes from a plant, acts on its own receptors or messengers, and builds dependence.",
  whyItMatters:
    "3 questions on this page, one from 2024 and two from 2026. Bihar Board asked the chemical name of heroin, which drug interferes with the transport of dopamine, and, for 2 marks, what cannabinoids are; tobacco, addiction and prevention complete the section.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbhh-heroin",
      name: "Opioids: morphine and heroin (smack)",
      intuition:
        "The opium poppy gives morphine, a useful painkiller. Add two acetyl groups and you get heroin, a depressant that slows the whole body down.",
      definition:
        "- **Opioids** bind to **opioid receptors** in the **central nervous system** and the **gastrointestinal tract**.\n" +
        "- **Heroin**, commonly called **smack**, is chemically **diacetylmorphine**: a white, odourless, bitter, crystalline compound.\n" +
        "- It is made by **acetylation of morphine**, which is extracted from the **latex** of the poppy plant **Papaver somniferum**.\n" +
        "- Heroin is usually taken by **snorting and injection**. It is a **depressant** and slows down body functions.\n" +
        "- **Morphine** is a very effective **sedative and painkiller**, very useful for patients after **surgery**.\n" +
        "- Medicines such as **barbiturates, amphetamines and benzodiazepines**, given for depression and insomnia, are also often abused.",
      table: {
        columns: ["Drug", "Source", "Effect"],
        rows: [
          { cells: ["Morphine", "Latex of the poppy, Papaver somniferum", "Sedative and painkiller; used after surgery"] },
          {
            cells: ["Heroin (smack)", "Acetylation of morphine: diacetylmorphine", "Depressant; slows body functions"],
            pyqExampleId: "6c7fe2db-f744-4fbc-b330-65fec4d97574",
            noteAmber: "Board 2024 asked what diacetylmorphine is.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "After an operation a patient is given a drug from the poppy to kill pain. Name the drug and the plant, and say what is made from it by acetylation.",
        steps: [
          "The painkiller and sedative obtained from the poppy is morphine, from the latex of Papaver somniferum.",
          "Acetylation of morphine gives diacetylmorphine, which is heroin.",
        ],
        answer: "Morphine, from Papaver somniferum; acetylation of morphine gives heroin",
      },
      practiceSet: [
        { prompt: "Where in the body are opioid receptors found?", answer: "In the central nervous system and the gastrointestinal tract" },
        { prompt: "What is the common name of heroin?", answer: "Smack" },
        { prompt: "Is heroin a stimulant or a depressant?", answer: "A depressant; it slows down body functions" },
      ],
      pyqExampleId: "6c7fe2db-f744-4fbc-b330-65fec4d97574",
      traps: [
        {
          title: "Heroin is not morphine itself",
          body: "Morphine is the alkaloid from poppy latex; heroin is made from it by acetylation. Codeine, the option beside it, is not diacetylmorphine.",
        },
        {
          title: "Opioids slow, cocaine excites",
          body: "Heroin is a depressant. Calling it a stimulant mixes it up with cocaine.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhh-ganja",
      name: "Cannabinoids: marijuana, hashish, charas and ganja",
      intuition:
        "All four street names come from one plant, Cannabis sativa. Their chemicals, the cannabinoids, fit receptors mostly in the brain and also act on the heart and blood vessels.",
      definition:
        "- **Cannabinoids** are a group of chemicals that interact with **cannabinoid receptors**, present mainly in the **brain**.\n" +
        "- Natural cannabinoids come from the **inflorescences** of **Cannabis sativa**.\n" +
        "- Its **flower tops, leaves and resin**, in various mixtures, give **marijuana, hashish, charas and ganja**.\n" +
        "- They are taken by **inhalation** or by mouth, and are known for their effects on the **cardiovascular system**.\n" +
        "- Cannabinoids are also being abused by some sportspersons these days.\n" +
        "- **Atropa belladona** and **Datura** are other plants with **hallucinogenic** properties.",
      table: {
        columns: ["Point", "Cannabinoids"],
        rows: [
          { cells: ["Plant", "Cannabis sativa (its inflorescences)"] },
          {
            cells: ["Products", "Marijuana, hashish, charas and ganja"],
            pyqExampleId: "e63038c1-c936-4763-adb6-ceb769cacd32",
            noteAmber: "Board 2026 asked what cannabinoids are, for 2 marks.",
          },
          { cells: ["Receptors", "Cannabinoid receptors, mainly in the brain"] },
          { cells: ["How taken", "Inhaled or swallowed"] },
          { cells: ["Main effect", "On the cardiovascular system"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name two hallucinogenic plants other than Cannabis that NCERT mentions.",
        steps: [
          "Besides Cannabis and the coca plant, NCERT names two flowering plants with hallucinogenic properties.",
          "These are Atropa belladona and Datura.",
        ],
        answer: "Atropa belladona and Datura",
      },
      practiceSet: [
        { prompt: "Which parts of Cannabis sativa are used to make marijuana and hashish?", answer: "The flower tops, leaves and resin" },
        { prompt: "Which body system do cannabinoids mainly affect?", answer: "The cardiovascular system" },
        { prompt: "In which organ are cannabinoid receptors mostly found?", answer: "The brain" },
      ],
      pyqExampleId: "e63038c1-c936-4763-adb6-ceb769cacd32",
      traps: [
        {
          title: "Hashish is a cannabinoid",
          body: "Hashish, charas, ganja and marijuana all come from Cannabis sativa. Do not place hashish with the opioids or with cocaine.",
        },
        {
          title: "Two marks need the plant and the effect",
          body: "Define cannabinoids by their receptors, then name the plant, the products and the effect on the heart and blood vessels. The meaning alone earns one mark at most.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbhh-cocaine",
      name: "Cocaine, tobacco, and why adolescents begin",
      intuition:
        "Cocaine floods the brain with excitement by disturbing dopamine; nicotine pushes up the heart rate through adrenaline. Both hook the user, and the hook usually sets in during adolescence.",
      definition:
        "- **Cocaine**, the coca alkaloid, is obtained from **Erythroxylum coca**, a South American plant. Its key action: it **interferes with the transport of dopamine**, a neurotransmitter.\n" +
        "- Commonly called **coke or crack**, it is usually **snorted**. It is a strong **stimulant** of the central nervous system, giving euphoria and more energy; too much causes **hallucinations**.\n" +
        "- **Tobacco** (smoked, chewed or taken as snuff) contains **nicotine**, an alkaloid. Nicotine makes the **adrenal gland** release **adrenaline and nor-adrenaline**, which raise **blood pressure** and **heart rate**.\n" +
        "- A smoker runs a higher risk of cancer of the **lung, throat and urinary bladder**, and of bronchitis, emphysema, gastric ulcer and coronary heart disease. A tobacco chewer risks cancer of the **oral cavity**. Smoke adds **carbon monoxide** to the blood, so less oxygen stays bound to haem.\n" +
        "- **Adolescence** (about **12 to 18 years**) is a vulnerable phase. Curiosity, adventure, experimentation, exam stress, the idea that it is 'cool', peer pressure and an unsupportive family push the young towards drugs and alcohol.\n" +
        "- **Addiction** is a psychological attachment to effects such as euphoria; **dependence** shows as **withdrawal symptoms** when the drug is stopped.\n" +
        "- Prevention: avoid undue peer pressure, education and counselling, help from parents and peers, watch for danger signs, and seek professional and medical help.",
      table: {
        columns: ["Drug", "Plant or source", "How it acts"],
        rows: [
          {
            cells: ["Cocaine (coke, crack)", "Erythroxylum coca", "Interferes with the transport of dopamine; stimulant"],
            pyqExampleId: "4b72401d-c398-495c-b128-35e746412ea3",
            noteAmber: "Board 2026 asked which drug interferes with dopamine transport.",
          },
          { cells: ["Nicotine", "Tobacco", "Adrenal gland releases adrenaline and nor-adrenaline"] },
          { cells: ["Morphine", "Papaver somniferum", "Binds opioid receptors; sedative"] },
          { cells: ["Hashish", "Cannabis sativa", "Binds cannabinoid receptors; affects the heart and vessels"] },
        ],
      },
      selfCheckExample: {
        prompt: "A heavy smoker's blood pressure and pulse rise after each cigarette, and he gets breathless climbing stairs. Explain both with what tobacco smoke does.",
        steps: [
          "Nicotine makes the adrenal gland release adrenaline and nor-adrenaline, which raise blood pressure and heart rate.",
          "Smoking raises carbon monoxide in the blood and lowers the oxygen bound to haem, so the body runs short of oxygen.",
        ],
        answer: "Nicotine releases adrenaline and nor-adrenaline (higher pressure and pulse); carbon monoxide cuts the oxygen carried by haemoglobin",
      },
      practiceSet: [
        { prompt: "What is the age range NCERT gives for adolescence?", answer: "About 12 to 18 years" },
        { prompt: "What does too much cocaine cause?", answer: "Hallucinations" },
        { prompt: "Which cancer is linked with chewing tobacco?", answer: "Cancer of the oral cavity" },
        { prompt: "Give two causes that lead adolescents to try drugs or alcohol.", answer: "Any two of curiosity, experimentation, exam stress, peer pressure, the idea that it is cool, an unsupportive family" },
      ],
      pyqExampleId: "4b72401d-c398-495c-b128-35e746412ea3",
      traps: [
        {
          title: "Dopamine means cocaine",
          body: "Nicotine works through adrenaline, morphine through opioid receptors, hashish through cannabinoid receptors. Only cocaine is the dopamine drug.",
        },
        {
          title: "Name the plant in full",
          body: "The coca plant is Erythroxylum coca; the poppy is Papaver somniferum. Writing just 'coca' or 'poppy' in a written answer loses the mark for the source.",
        },
      ],
    },
  ],
};
