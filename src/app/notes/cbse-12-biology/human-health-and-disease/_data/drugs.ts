import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_HH_DRUGS_NOTE: SubtopicNote = {
  subtopicName: "Drugs and Alcohol Abuse",
  title: "Drugs and Alcohol Abuse",
  oneLineDefinition:
    "Opioids, cannabinoids and coca alkaloids come mostly from flowering plants and act on receptors in the nervous system; repeated use leads to addiction and dependence, and tobacco's nicotine raises blood pressure and heart rate.",
  whyItMatters:
    "39 questions, 35 of them from board papers: four in 2022, two in 2023, five in 2024, fifteen in 2025 and nine in 2026. The board gives a drug's structure or a table and asks for the source plant, the part used, how it is taken and what it does; 2025 added case studies on adolescents, warning signs and prevention.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbhh-opioids",
      name: "Opioids, cannabinoids and coca alkaloids",
      intuition:
        "Three groups, three plants. For each, learn the plant and its part, how the drug is taken and what it does to the body.",
      definition:
        "- The drugs most commonly abused are **opioids, cannabinoids and coca alkaloids**, mostly from **flowering plants**; some come from fungi.\n" +
        "- **Opioids** bind to specific **opioid receptors** in the **central nervous system and gastrointestinal tract**.\n" +
        "- **Heroin**, called **smack**, is chemically **diacetylmorphine**, a white, odourless, bitter crystalline compound. It is made by **acetylation of morphine**, which is extracted from the **latex of the poppy plant Papaver somniferum**. It is taken by **snorting and injection**, and is a **depressant** that **slows down body functions**.\n" +
        "- **Morphine** is a very effective **sedative and painkiller**, useful for patients who have undergone **surgery**.\n" +
        "- **Cannabinoids** interact with **cannabinoid receptors** mainly in the **brain**. Natural cannabinoids come from the **inflorescences of Cannabis sativa**; its flower tops, leaves and resin make **marijuana, hashish, charas and ganja**. They are taken by **inhalation and oral ingestion** and are known for their effects on the **cardiovascular system**. Some **sportspersons** abuse them.\n" +
        "- **Cocaine** (coke, crack), a **coca alkaloid**, comes from the coca plant **Erythroxylum coca**, native to **South America**. It **interferes with the transport of dopamine**, has a potent **stimulating action on the central nervous system** and produces **euphoria** and increased energy. Excessive doses cause **hallucinations**. **Atropa belladona** and **Datura** also have hallucinogenic properties.\n" +
        "- **Barbiturates, amphetamines and benzodiazepines**, used as medicines for depression and insomnia, are often abused.\n" +
        "- Taking such a substance for a purpose other than medicine, or in amounts that impair body or mind, is **drug abuse**.",
      table: {
        columns: ["Group", "Source plant", "Part used"],
        rows: [
          {
            cells: ["Opioids (heroin, from morphine)", "Papaver somniferum (poppy)", "Latex"],
            pyqExampleId: "3fa99a38-972c-4d58-948f-7124bf7fe75c",
            noteAmber: "Board 2024: the source of smack.",
          },
          {
            cells: ["Cannabinoids", "Cannabis sativa", "Inflorescences; flower tops, leaves, resin"],
            pyqExampleId: "c390ba60-e239-4b04-8687-237c3653a063",
            noteAmber: "Board 2022: the plant and its parts for cannabinoids.",
          },
          { cells: ["Coca alkaloid (cocaine)", "Erythroxylum coca", "Coca plant of South America"] },
          { cells: ["Hallucinogens", "Atropa belladona, Datura", "Plants with hallucinogenic properties"] },
        ],
      },
      selfCheckExample: {
        prompt: "A test finds marijuana in a sportsperson's blood. Name the source plant, the part it comes from, and the body system it is known to affect.",
        steps: [
          "Marijuana is a cannabinoid, from Cannabis sativa.",
          "Natural cannabinoids come from the inflorescences, and they are known for their effects on the cardiovascular system.",
        ],
        answer: "Cannabis sativa; its inflorescences; the cardiovascular system",
      },
      practiceSet: [
        { prompt: "What is the chemical name of smack?", answer: "Diacetylmorphine" },
        { prompt: "Where are opioid receptors found?", answer: "In the central nervous system and the gastrointestinal tract" },
        { prompt: "Why is morphine given after surgery?", answer: "It is a very effective sedative and painkiller" },
        { prompt: "How is heroin usually taken?", answer: "By snorting and injection" },
      ],
      pyqExampleId: "5ea15372-4969-4c21-a932-b8a6608c9b73",
      traps: [
        {
          title: "Heroin slows, cocaine stimulates",
          body: "Heroin is a depressant that slows body functions. Cocaine is a stimulant of the central nervous system.",
        },
        {
          title: "Latex for opioids, inflorescences for cannabinoids",
          body: "Morphine is extracted from the latex of Papaver somniferum; natural cannabinoids come from the inflorescences of Cannabis sativa. Do not swap the parts.",
        },
        {
          title: "Heroin is made from morphine",
          body: "Heroin is obtained by acetylation of morphine. Morphine itself is a painkiller used in medicine.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbhh-tobacco",
      name: "Tobacco and nicotine",
      intuition:
        "Nicotine works through the adrenal gland, so a smoke raises the pulse and blood pressure. The smoke's carbon monoxide steals oxygen from the blood.",
      definition:
        "- **Tobacco** has been used for **more than 400 years**. It is smoked, chewed or used as snuff. Smoking also paves the way to hard drugs.\n" +
        "- Tobacco contains many chemicals, including **nicotine**, an **alkaloid**.\n" +
        "- Nicotine stimulates the **adrenal gland** to release **adrenaline and nor-adrenaline** into the blood; both **raise blood pressure** and **increase heart rate**.\n" +
        "- **Smoking** is linked to cancers of the **lung, urinary bladder and throat**, **bronchitis, emphysema, coronary heart disease** and **gastric ulcer**.\n" +
        "- **Tobacco chewing** raises the risk of **cancer of the oral cavity**.\n" +
        "- Smoking raises the **carbon monoxide** in the blood and lowers the **haem-bound oxygen**, causing oxygen deficiency in the body.\n" +
        "- Cigarette packets carry a **statutory warning** that smoking is injurious to health.",
      table: {
        columns: ["Habit", "Linked to"],
        rows: [
          {
            cells: ["Smoking", "Cancer of lung, bladder and throat; bronchitis, emphysema, heart disease, gastric ulcer"],
            pyqExampleId: "6276d81c-f5b3-4fb7-9bbb-a92d3c71b3ee",
            noteAmber: "Board 2022: why smoking remains common despite the statutory warning.",
          },
          { cells: ["Chewing tobacco", "Cancer of the oral cavity"] },
          { cells: ["Carbon monoxide in smoke", "Less haem-bound oxygen; oxygen deficiency"] },
          { cells: ["Nicotine", "An alkaloid; higher blood pressure and heart rate"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does a heavy smoker tire quickly when climbing stairs, even without lung cancer?",
        steps: [
          "Smoking raises the carbon monoxide content of the blood.",
          "Carbon monoxide lowers the haem-bound oxygen, so the body is short of oxygen.",
        ],
        answer: "Carbon monoxide from smoke lowers the haem-bound oxygen, causing oxygen deficiency",
      },
      practiceSet: [
        { prompt: "To which class of compounds does nicotine belong?", answer: "Alkaloids" },
        { prompt: "Which cancer does chewing tobacco raise the risk of?", answer: "Cancer of the oral cavity" },
      ],
      pyqExampleId: "c117c086-25d6-4782-80ef-b9ba769eba59",
      traps: [
        {
          title: "Adrenaline and nor-adrenaline",
          body: "Nicotine makes the adrenal gland release adrenaline and nor-adrenaline. Cortisol and aldosterone are not the hormones NCERT names here.",
        },
        {
          title: "Carbon monoxide, not nicotine, cuts the oxygen",
          body: "The fall in haem-bound oxygen is due to carbon monoxide in the smoke; nicotine acts through the adrenal gland.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbhh-addiction",
      name: "Adolescence, addiction and prevention",
      intuition:
        "Curiosity or pressure starts the habit; rising receptor tolerance makes it hard to stop; stopping suddenly brings withdrawal. Prevention works on the start.",
      definition:
        "- **Adolescence** is the period between **12 and 18 years** of age, both a period and a process of becoming mature.\n" +
        "- Common causes of drug and alcohol use: **curiosity, need for adventure and excitement, experimentation**; **stress** from pressure to excel; the perception that it is **'cool'**, promoted by television, movies, newspapers and the internet; **unstable or unsupportive families** and **peer pressure**.\n" +
        "- **Addiction** is a **psychological attachment** to effects such as euphoria. With repeated use the **tolerance level of the receptors increases**, so they respond only to higher doses, leading to greater intake.\n" +
        "- **Dependence** is the body's tendency to show an unpleasant **withdrawal syndrome** (anxiety, shakiness, nausea, sweating) if the regular dose is abruptly stopped.\n" +
        "- Effects: reckless behaviour, vandalism, violence; excessive doses may cause **coma and death** by respiratory failure, heart failure or cerebral haemorrhage. Intravenous users are more likely to get **AIDS and hepatitis B**. Chronic use damages the **nervous system and liver (cirrhosis)**; use in pregnancy harms the **foetus**. It also brings mental and financial distress to the whole family.\n" +
        "- **Warning signs**: drop in academic performance, unexplained absence from school, lack of interest in personal hygiene, withdrawal, isolation, depression, fatigue, aggressive behaviour, changes in sleeping and eating habits, fluctuations in weight and appetite.\n" +
        "- **Sportspersons** misuse **narcotic analgesics, anabolic steroids, diuretics and certain hormones** to increase muscle strength and bulk and to promote aggressiveness. Anabolic steroids cause masculinisation and abnormal menstrual cycles in females, reduced testes and sperm production in males, and stunted growth in adolescents.\n" +
        "- **Prevention**: avoid undue peer pressure, education and counselling, seeking help from parents and peers, looking for danger signs, seeking professional and medical help.",
      table: {
        columns: ["Term", "What it means"],
        rows: [
          { cells: ["Adolescence", "12 to 18 years; the most vulnerable age"] },
          {
            cells: ["Warning signs", "Falling marks, absence, isolation, aggression, changed sleep and appetite"],
            pyqExampleId: "1cb7403c-4dbe-466b-bb7c-32f96cd72b62",
            noteAmber: "Board 2022: four warning signs among the youth.",
          },
          {
            cells: ["Misuse in sports", "Narcotic analgesics, anabolic steroids, diuretics, hormones"],
            pyqExampleId: "adfc898f-193b-47dc-b48a-fbb351c62303",
            noteAmber: "Board 2025: why sportspersons are tested before an event.",
          },
          { cells: ["Prevention", "No undue peer pressure; counselling; help from parents, peers and professionals"] },
        ],
      },
      selfCheckExample: {
        prompt: "A person stops taking a drug suddenly and becomes anxious, shaky and nauseous. Name the condition and the term for the body's tendency behind it.",
        steps: [
          "Anxiety, shakiness, nausea and sweating on sudden stopping make up the withdrawal syndrome.",
          "The body's tendency to show withdrawal symptoms when the regular dose stops is dependence.",
        ],
        answer: "Withdrawal syndrome; dependence",
      },
      practiceSet: [
        { prompt: "Why do addicts need ever larger doses?", answer: "The tolerance level of the receptors rises, so they respond only to higher doses" },
        { prompt: "Name two infections intravenous drug users are more likely to get.", answer: "AIDS and hepatitis B" },
        { prompt: "Give one side effect of anabolic steroids in adolescents.", answer: "Severe acne, or stunted growth from early closure of the growth centres of long bones" },
      ],
      pyqExampleId: "d7e1634f-a7dc-499b-8527-eb6af262ed1c",
      traps: [
        {
          title: "Addiction and dependence differ",
          body: "Addiction is a psychological attachment to the drug's effects. Dependence is the body's withdrawal syndrome when the drug stops.",
        },
        {
          title: "Steroids raise aggressiveness",
          body: "Anabolic steroids increase aggressiveness, in both sexes. A statement that they decrease it is false.",
        },
      ],
    },
  ],
};
