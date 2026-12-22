import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_HH_DRUGS_NOTE: SubtopicNote = {
  subtopicName: "Drug Abuse",
  title: "Drug abuse: opioids, cannabinoids, cocaine, hallucinogens and anabolic steroids",
  oneLineDefinition:
    "Each abused drug with the plant it comes from and what it does to the body, and the side effects of anabolic steroids in females and in males.",
  whyItMatters:
    "11 questions, one from the 2025 papers and ten from 2026. Six pair a drug with its plant or group: heroin and smack with the opium poppy, hashish, charas and ganja with Cannabis sativa, cocaine with Erythroxylum, hallucinogens with Atropa and Datura. Three more ask what heroin does, what an overdose of cocaine does and which pair causes hallucinations, and two pairs of statements test the effects of cocaine with the source of heroin, and the side effects of anabolic steroids with the sexes swapped.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbhhdr-opioids-cocaine",
      name: "Opioids (heroin, morphine) and cocaine",
      intuition:
        "Two drugs pull the body in opposite directions. Heroin, from the opium poppy, is a depressant: it slows everything down. Cocaine, from the coca shrub, is a stimulant: it floods the brain with dopamine and speeds everything up. Learn each with its plant and its direction.",
      definition:
        "- **Opioids** bind **opioid receptors** in the central nervous system and the gut.\n" +
        "- **Morphine** comes from the **latex** of the opium poppy, ***Papaver somniferum***.\n" +
        "- **Heroin**, also called **smack**, is chemically **diacetyl morphine**, made from morphine. It is a **depressant** and **slows down the activity of the body**.\n" +
        "- **Cocaine** is an **alkaloid** of the coca plant, ***Erythroxylum coca***. It raises the level of the neurotransmitter **dopamine**, so it is a **stimulant**. An **excessive dose causes extreme happiness (euphoria), irritability and paranoia**.\n" +
        "- An overdose of any of these can bring coma and death by respiratory failure, heart failure or bleeding in the brain. Taking drugs with alcohol makes an overdose more likely.",
      table: {
        columns: ["Drug", "Source plant", "Action"],
        rows: [
          {
            cells: ["Morphine", "Latex of Papaver somniferum", "Opioid"],
            pyqExampleId: "07c53db6-cf62-4a63-b9cd-897d42d8eb50",
          },
          {
            cells: ["Heroin (smack)", "Papaver somniferum, via morphine", "Depressant; slows the body"],
            pyqExampleId: "22c39786-395e-4aff-bc30-24eeff4f78b0",
          },
          {
            cells: ["Cocaine", "Erythroxylum coca", "Stimulant; raises dopamine"],
            pyqExampleId: "402231d1-d1ec-4849-8d0e-4d624b029237",
            noteAmber: "23 April 2026, Shift I: the cocaine statement was true, but the heroin statement named Cannabis sativa as its source, which made it false.",
          },
        ],
      },
      pyqExampleId: "2b2596f4-de78-48bb-b66a-b899c750b8d5",
      selfCheckExample: {
        prompt: "A drug is made by adding two acetyl groups to a compound taken from the dried latex of a poppy. What is the drug, and does it speed up or slow down the body?",
        steps: [
          "The compound from poppy latex is morphine.",
          "Diacetyl morphine is heroin, also called smack.",
          "Heroin is a depressant, so it slows the body down.",
        ],
        answer: "Heroin (smack); it slows the body down.",
      },
      practiceSet: [
        { prompt: "Name the plant whose latex gives morphine.", answer: "Papaver somniferum, the opium poppy" },
        { prompt: "Which neurotransmitter does cocaine raise?", answer: "Dopamine" },
        { prompt: "What is the chemical name of heroin?", answer: "Diacetyl morphine" },
        { prompt: "Where in the body are opioid receptors found?", answer: "In the central nervous system and the gut" },
      ],
      traps: [
        {
          title: "Heroin comes from the poppy, never from Cannabis",
          body: "Heroin, smack and morphine all come from ***Papaver somniferum***. A statement giving Cannabis sativa as the source of heroin is false, even if the rest of it sounds right.",
        },
        {
          title: "Heroin is a depressant, cocaine a stimulant",
          body: "Do not call heroin a stimulant from coca leaves. **Heroin slows** the body; **cocaine excites** it. Options swap the two plants and the two actions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhhdr-cannabis-hallucinogens",
      name: "Cannabinoids and hallucinogens",
      intuition:
        "One plant, Cannabis sativa, gives a whole family of drugs with different street names. Hallucinogens are the drugs that make a person see and hear things that are not there; besides LSD and cannabis, two wild plants, Atropa and Datura, do it too. Coca is the odd one out: it stimulates rather than causes visions.",
      definition:
        "- **Cannabinoids** act on **cannabinoid receptors** in the brain. They come from the **flowering tops (inflorescences)** and other parts of ***Cannabis sativa***. Forms: **marijuana, hashish, charas and ganja**. Smoked or eaten, they affect the heart and blood vessels.\n" +
        "- **Hallucinogens** (mind expanding drugs) are alkaloids that cause day dreaming and **hallucinations**, unreal perceptions caused by a disturbed nervous system.\n" +
        "- **Lysergic acid (LSD)** and **cannabis** are hallucinogenic.\n" +
        "- The plants ***Atropa belladonna*** and ***Datura*** also have hallucinogenic properties.\n" +
        "- ***Erythroxylum coca*** gives **cocaine**, a stimulant. It is not counted among the hallucinogen plants here.",
      table: {
        columns: ["Group", "Drugs", "Plant"],
        rows: [
          {
            cells: ["Cannabinoids", "Marijuana, hashish, charas, ganja", "Cannabis sativa"],
            pyqExampleId: "412eb63a-1144-4793-893d-c24f8ed1121b",
          },
          {
            cells: ["Not a cannabinoid", "Heroin", "Papaver somniferum"],
            pyqExampleId: "8498e42c-6a1d-4b86-b981-7778d0c15463",
          },
          {
            cells: ["Hallucinogens", "LSD and cannabis", "Cannabis; LSD from lysergic acid"],
            pyqExampleId: "e7162339-dfbd-4562-9af2-8d645b6e9547",
          },
          {
            cells: ["Hallucinogenic plants", "Their alkaloids", "Atropa belladonna, Datura"],
            pyqExampleId: "0e3e1f98-4163-4c55-b82f-e943f394aecd",
          },
        ],
      },
      pyqExampleId: "ea551d95-95cc-482d-ad42-464a9f5a67ac",
      selfCheckExample: {
        prompt: "A child chews the seeds of a roadside weed with large trumpet shaped white flowers and soon begins to see and hear things that are not there. To which group of drugs does the plant's alkaloid belong, and which plant is it likely to be?",
        steps: [
          "Seeing and hearing things that are not there is a hallucination.",
          "Alkaloids that cause hallucinations are hallucinogens.",
          "The roadside weed with trumpet shaped flowers and hallucinogenic seeds is Datura.",
        ],
        answer: "A hallucinogen; the plant is likely Datura.",
      },
      practiceSet: [
        { prompt: "Which part of Cannabis sativa mainly gives cannabinoids?", answer: "The flowering tops (inflorescences)" },
        { prompt: "Which hallucinogenic drug is made from lysergic acid?", answer: "LSD (lysergic acid diethylamide)" },
        { prompt: "On which body system do inhaled or eaten cannabinoids act most?", answer: "The cardiovascular system (heart and blood vessels)" },
        { prompt: "What is a hallucination?", answer: "An unreal perception of an object, caused by a disorder of the nervous system" },
      ],
      traps: [
        {
          title: "Marijuana, hashish, charas, ganja: one plant",
          body: "All four are from ***Cannabis sativa***. An option that slips heroin, morphine or LSD into the group is wrong; heroin and morphine are opioids from the poppy.",
        },
        {
          title: "Erythroxylum is the odd one out",
          body: "In \"hallucinogens can be obtained from all EXCEPT\", **Cannabis, Atropa and Datura** are hallucinogen plants, and ***Erythroxylum*** (cocaine) is the exception.",
        },
        {
          title: "A hallucinating pair needs two hallucinogens",
          body: "**LSD with cannabis** is the pair that causes hallucinations. Pairs such as heroin with charas mix an opioid into it, and ganja with marijuana are simply two forms of the same plant.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhhdr-steroids",
      name: "Anabolic steroids and the signs of drug abuse",
      intuition:
        "Anabolic steroids act like the male hormone. In a woman they push the body towards male features; in a man the excess makes the body cut its own hormone, so the testes shrink and odd female features appear. The question only asks you to keep the two lists on the right side.",
      definition:
        "- Some sportspersons **misuse narcotic analgesics, anabolic steroids, diuretics and certain hormones** to build muscle strength and bulk and to raise aggressiveness.\n" +
        "- **In females:** **masculinisation**, more aggressiveness, mood swings, depression, abnormal menstrual cycles, **excessive hair on the face and body**, enlargement of the clitoris, **deepening of the voice**.\n" +
        "- **In males:** **acne**, more aggressiveness, mood swings, depression, **smaller testes**, lower sperm production, **kidney and liver dysfunction**, **breast enlargement**, premature baldness, enlargement of the prostate gland. Long use can make these permanent.\n" +
        "- **Warning signs of drug or alcohol abuse:** a drop in marks, unexplained absence from school, poor personal hygiene, withdrawal and isolation, depression, tiredness, aggressive behaviour, changed sleeping and eating habits, and swings in weight and appetite.",
      table: {
        columns: ["Effect of anabolic steroids", "Seen in"],
        rows: [
          { cells: ["Masculinisation, deep voice, excess face and body hair", "Females"] },
          { cells: ["Abnormal menstrual cycles, enlarged clitoris", "Females"] },
          { cells: ["Acne, breast enlargement, kidney and liver dysfunction", "Males"] },
          { cells: ["Smaller testes, less sperm, premature baldness", "Males"] },
          { cells: ["Aggressiveness, mood swings, depression", "Both"] },
        ],
      },
      pyqExampleId: "c690532e-a558-4464-91a7-ac22a25fa94f",
      selfCheckExample: {
        prompt: "A woman athlete who has used anabolic steroids for a year notices that her periods have become irregular. Name two other changes she is likely to see.",
        steps: [
          "Anabolic steroids act like male hormones.",
          "In females they bring male features: a deeper voice and more hair on the face and body.",
        ],
        answer: "Any two of: a deeper voice, excess hair on the face and body, enlargement of the clitoris, mood swings, aggressiveness.",
      },
      practiceSet: [
        { prompt: "Which reproductive gland of males enlarges with long steroid use?", answer: "The prostate gland" },
        { prompt: "Name three kinds of drugs some sportspersons misuse.", answer: "Narcotic analgesics, anabolic steroids and diuretics (also certain hormones)" },
        { prompt: "What happens to sperm production in a man using anabolic steroids?", answer: "It decreases" },
        { prompt: "Name two warning signs of drug abuse in a student.", answer: "Any two of: falling marks, unexplained absence, poor hygiene, isolation, aggressive behaviour, changed sleep or eating" },
      ],
      traps: [
        {
          title: "Check which sex each list belongs to",
          body: "Masculinisation, body hair and a deep voice are effects **in females**. Acne, breast enlargement and kidney and liver problems are effects **in males**. A pair of statements that swaps the two lists makes **both** statements false, not one.",
        },
      ],
    },
  ],
};
