import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_HH_DRUGS_NOTE: SubtopicNote = {
  subtopicName: "Drugs: Sources, Effects and Abuse",
  title: "Drugs: Sources, Effects and Abuse",
  oneLineDefinition:
    "The three groups of commonly abused drugs, the plant each comes from, what each does to the body, and the drugs that are medicines when used properly.",
  whyItMatters:
    "This page has 8 of the chapter's 21 questions, five of them on one 2026 passage. Five ask where a drug comes from or what it is chemically (heroin twice, the Cannabis drugs, hallucinogenic plants), and three what a drug does: the painkiller after surgery, drugs used for mental illness, and a false statement about drug abuse.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbhh-drug-sources",
      name: "Opioids, cannabinoids and coca alkaloids: where they come from",
      intuition:
        "Most abused drugs come from flowering plants, and each group is named after what it binds to or the plant it comes from. Learn the plant, the part used, and the drug made from it, because the questions turn on matching a drug to its source.",
      definition:
        "- **Opioids** bind to opioid receptors in the central nervous system and gastrointestinal tract. **Heroin** (smack) is **diacetylmorphine**, a white, odourless, bitter crystalline compound made by acetylating **morphine**, which is extracted from the latex of the poppy, *Papaver somniferum*. Heroin is a depressant and slows down body functions.\n" +
        "- **Cannabinoids** bind to cannabinoid receptors, mainly in the brain. The flower tops, leaves and resin of the hemp plant *Cannabis sativa* give **marijuana, hashish, charas and ganja**. They are taken by inhalation or orally.\n" +
        "- **Coca alkaloid**: **cocaine**, from the coca plant *Erythroxylum coca* (native to South America). It interferes with the transport of the neurotransmitter dopamine and gives a sense of euphoria and energy; excessive dosage causes hallucinations.\n" +
        "- Other plants with hallucinogenic properties: *Atropa belladonna* and *Datura*.\n" +
        "- Some abused drugs come from fungi.",
      table: {
        columns: ["Drug", "Group", "Source"],
        rows: [
          { cells: ["Morphine", "Opioid", "Latex of the poppy, Papaver somniferum"] },
          { cells: ["Heroin (smack)", "Opioid", "Acetylated morphine"] },
          { cells: ["Marijuana, hashish, charas, ganja", "Cannabinoid", "Cannabis sativa"] },
          { cells: ["Cocaine (coke, crack)", "Coca alkaloid", "Erythroxylum coca"] },
        ],
      },
      selfCheckExample: {
        prompt: "From which part of the poppy plant is morphine obtained?",
        steps: ["The drug is extracted from the milky fluid of the plant."],
        answer: "The latex of Papaver somniferum",
      },
      practiceSet: [
        { prompt: "Which receptors do cannabinoids bind to?", answer: "Cannabinoid receptors, mainly in the brain" },
        { prompt: "Which neurotransmitter's transport does cocaine interfere with?", answer: "Dopamine" },
        { prompt: "Is heroin a stimulant or a depressant?", answer: "A depressant" },
      ],
      pyqExampleId: "873ed716-3906-4f8f-a6f9-f1f8c7736bba",
      traps: [
        {
          title: "Smack is heroin, not a cannabinoid",
          body: "Smack is street slang for heroin, an opioid made from morphine. Charas, ganja, hashish and marijuana are the Cannabis drugs.",
        },
        {
          title: "Heroin is made, morphine is extracted",
          body: "Morphine is taken straight from poppy latex; heroin is morphine chemically acetylated, which is why it is called diacetylmorphine.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbhh-drug-effects",
      name: "What drugs do, and when they are medicines",
      intuition:
        "Many of these drugs are useful medicines in the right hands. What turns use into abuse is taking them for a non-medical purpose, or in amounts that impair the body or mind. So the questions ask two things: what a drug does, and which ones doctors use.",
      definition:
        "- **Morphine** is a very effective sedative and painkiller, very useful in patients who have undergone surgery.\n" +
        "- **Barbiturates, amphetamines, benzodiazepines** and similar drugs are normally used as medicines to help patients cope with mental illnesses such as depression and insomnia.\n" +
        "- **Cannabinoids** affect the cardiovascular system of the body.\n" +
        "- **Tobacco**: its **nicotine** stimulates the adrenal gland to release adrenaline and noradrenaline, which raise blood pressure and heart rate. Smoking is linked to cancers of the lung, urinary bladder and throat, bronchitis, emphysema, heart disease and gastric ulcer; it raises carbon monoxide in the blood and lowers haem-bound oxygen.\n" +
        "- **Alcohol and drug abuse** in the long term damage the nervous system and liver (cirrhosis); in pregnancy they harm the foetus. Sharing needles spreads AIDS and hepatitis B.\n" +
        "- Misuse by sports-persons: narcotic analgesics, anabolic steroids, diuretics and certain hormones.",
      table: {
        columns: ["Drug", "Main effect or use"],
        rows: [
          { cells: ["Morphine", "Sedative and painkiller after surgery"] },
          { cells: ["Barbiturates, benzodiazepines", "Medicines for depression, insomnia"] },
          { cells: ["Cannabinoids", "Act on the heart and blood vessels"] },
          { cells: ["Nicotine", "Releases adrenaline: higher blood pressure and heart rate"] },
          { cells: ["Anabolic steroids", "Misused in sport to build muscle"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does smoking lower the oxygen carried by the blood?",
        steps: ["Smoke raises carbon monoxide, which binds haemoglobin more strongly than oxygen."],
        answer: "Carbon monoxide takes up haem, leaving less haem-bound oxygen",
      },
      practiceSet: [
        { prompt: "Which drug is the painkiller of choice after surgery?", answer: "Morphine" },
        { prompt: "Which organ does long-term alcohol abuse damage, causing cirrhosis?", answer: "The liver" },
        { prompt: "Name a group of drugs misused by sports-persons.", answer: "Anabolic steroids" },
      ],
      pyqExampleId: "c855af7f-5c37-4cc2-ae01-1da6fb6aeab5",
      traps: [
        {
          title: "Antibiotics are not mental-health drugs",
          body: "Antibiotics such as chloramphenicol and kanamycin fight bacteria. The drugs used for depression and insomnia are barbiturates, amphetamines and benzodiazepines.",
        },
        {
          title: "Medicine and abuse are the same drugs",
          body: "Morphine, barbiturates and benzodiazepines are prescribed medicines; they become drugs of abuse when taken without a medical need or in harmful amounts.",
        },
      ],
    },
  ],
};
