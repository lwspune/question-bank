import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_HH_DRUGS_NOTE: SubtopicNote = {
  subtopicName: "Drugs and Alcohol Abuse",
  title: "Drugs and Alcohol Abuse",
  oneLineDefinition:
    "Opioids, cannabinoids and coca alkaloids, mostly from flowering plants, are the commonly abused drugs; adolescence is the risky age, abuse leads to addiction and dependence, and parents, teachers and counsellors can prevent it.",
  whyItMatters:
    "5 questions, all from MP Board papers: two in 2023, two in 2025 and one in 2026. The one-mark parts asked where natural cannabinoids come from (2023) and the age of adolescence (2025). The written ones asked the measures that prevent drug and alcohol use in adolescence (2023), the drug from each of three plants with one effect (2025), and short notes on withdrawal syndrome, the effects of abuse and its prevention (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbhh-plants",
      name: "Opioids, cannabinoids and cocaine: the plant and the effect",
      intuition:
        "Learn each drug as a triple: the plant, the drug and what it does. Poppy gives the slowing drugs, cannabis acts on the heart and blood vessels, and coca speeds the brain up until it sees things that are not there.",
      definition:
        "- The commonly abused drugs are **opioids**, **cannabinoids** and **coca alkaloids**; most come from **flowering plants**, some from **fungi**.\n" +
        "- **Opioids** bind to **opioid receptors** in the **central nervous system and the gastrointestinal tract**. **Morphine** is extracted from the **latex of the poppy, Papaver somniferum**; acetylation of morphine gives **heroin (smack)**, chemically **diacetylmorphine**, a white, odourless, bitter crystalline compound. Taken by snorting and injection, heroin is a **depressant** and **slows down body functions**.\n" +
        "- **Cannabinoids** act on **cannabinoid receptors**, mainly in the brain. Natural cannabinoids come from the **inflorescences of Cannabis sativa**; its flower tops, leaves and resin give **marijuana, hashish, charas and ganja**. Taken by inhalation or by mouth, they affect the **cardiovascular system**. Some sportspersons now abuse them.\n" +
        "- **Cocaine (coke, crack)** comes from the coca plant **Erythroxylum coca**, native to South America. It **interferes with the transport of dopamine**, strongly **stimulates the central nervous system** (euphoria, more energy), and in excess causes **hallucinations**. Usually snorted.\n" +
        "- **Atropa belladona** and **Datura** are other plants with hallucinogenic properties.\n" +
        "- **Barbiturates, amphetamines and benzodiazepines**, medicines for depression and insomnia, are often abused. **Morphine** is a valuable sedative and painkiller after surgery: use for a purpose other than medical, or in amounts that harm the body or mind, is **drug abuse**.",
      table: {
        columns: ["Plant", "Drug", "Effect on the body"],
        rows: [
          { cells: ["Papaver somniferum (poppy)", "Morphine; heroin made from it", "Depressant; slows body functions"] },
          {
            cells: ["Cannabis sativa", "Cannabinoids: marijuana, hashish, charas, ganja", "Affects the cardiovascular system"],
            pyqExampleId: "9521c592-efa6-493f-8155-80af5e12790d",
            noteAmber: "Board 2023 asked the word cannabinoids as a fill in the blank.",
          },
          { cells: ["Erythroxylum coca", "Cocaine", "Blocks dopamine transport; hallucinations in excess"] },
          { cells: ["Atropa belladona, Datura", "Hallucinogens", "Hallucinations"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A doctor gives morphine to a patient after an operation, yet heroin, which is made from morphine, is a banned drug. Explain how heroin is made from morphine and what heroin does to the body.",
        steps: [
          "Morphine is extracted from the latex of the poppy and is a very effective sedative and painkiller, so its medical use is proper.",
          "Heroin is made by acetylation of morphine; chemically it is diacetylmorphine.",
          "Heroin is a depressant that slows down body functions, and its use for a non-medical purpose is drug abuse.",
        ],
        answer: "Heroin is made by acetylating morphine (diacetylmorphine); it is a depressant that slows down body functions",
      },
      practiceSet: [
        { prompt: "Where in the body are opioid receptors found?", answer: "In the central nervous system and the gastrointestinal tract" },
        { prompt: "What is the chemical name of heroin?", answer: "Diacetylmorphine" },
        { prompt: "Name two plants, other than coca, with hallucinogenic properties.", answer: "Atropa belladona and Datura" },
        { prompt: "Name two groups of medicines that are often abused.", answer: "Any two: barbiturates, amphetamines, benzodiazepines" },
        { prompt: "Which neurotransmitter's transport does cocaine disturb?", answer: "Dopamine" },
      ],
      pyqExampleId: "dc3a53a8-4bd4-4854-8756-ebbf892c233f",
      traps: [
        {
          title: "Heroin slows, cocaine speeds",
          body: "Heroin is a depressant that slows body functions; cocaine stimulates the central nervous system. Writing the effect of one under the other loses the mark.",
        },
        {
          title: "Cannabinoids from the inflorescence",
          body: "Natural cannabinoids come from the inflorescences of Cannabis sativa, while morphine comes from the latex of the poppy. Keep the plant part with the plant.",
        },
        {
          title: "Write the plant name in full",
          body: "Give the scientific name with its genus first: Papaver somniferum, Cannabis sativa, Erythroxylum coca. Then name the drug and one effect, because each plant carries a mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbhh-adolescence",
      name: "Adolescence, addiction, effects and prevention",
      intuition:
        "A teenager is curious and under pressure, and a first try can feel like an escape. The body then starts demanding the drug, and stopping hurts. That is why prevention, at home and in school, works far better than cure.",
      definition:
        "- **Adolescence** is both a period and a process in which a child matures in attitudes and beliefs; it is roughly **12 to 18 years** of age, a bridge from childhood to adulthood and a **vulnerable** phase.\n" +
        "- **Why youngsters start**: curiosity, adventure, excitement and experimenting; later, escape from problems; **stress** from studies and exams; the idea that smoking or drinking is **cool**, spread by television, films and the internet; an unstable family and **peer pressure**.\n" +
        "- **Addiction** is a psychological attachment to effects such as euphoria and a passing feeling of well-being. **Dependence** is the body's tendency to show a **withdrawal syndrome** when a regular dose is stopped suddenly: **anxiety, shakiness, nausea and sweating**, relieved if use is resumed; it can be severe enough to need medical care.\n" +
        "- **Effects**: reckless behaviour, vandalism and violence; overdose can bring **coma and death** from respiratory failure, heart failure or cerebral haemorrhage. Long use damages the **nervous system** and **liver (cirrhosis)**; use in pregnancy harms the **foetus**; shared needles spread **AIDS and hepatitis B**. Athletes who misuse **anabolic steroids** face effects such as acne, mood swings and depression.\n" +
        "- **Danger signs**: falling marks, unexplained absence, poor hygiene, isolation, depression, aggression, broken friendships, changes in sleep, eating and weight.\n" +
        "**Prevention and control (write each with a line):**\n" +
        "- **Avoid undue peer pressure**: do not push a child beyond his or her limits.\n" +
        "- **Education and counselling**: to face stress and failure, and to turn energy to sport, reading, music and yoga.\n" +
        "- **Seek help from parents and peers** at once.\n" +
        "- **Look for danger signs**, and tell a parent or teacher.\n" +
        "- **Seek professional and medical help**: psychologists, psychiatrists, de-addiction and rehabilitation programmes.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          {
            cells: ["Adolescence", "The period of about 12 to 18 years, from childhood to adulthood"],
            pyqExampleId: "948d825d-ecf3-4181-b8a0-1611c3e4e4d2",
            noteAmber: "Board 2025 asked the age span of adolescence (MCQ).",
          },
          { cells: ["Addiction", "Psychological attachment to the effects of a drug"] },
          { cells: ["Dependence", "Body shows withdrawal syndrome when the regular dose stops"] },
          {
            cells: ["Prevention", "Avoid peer pressure, counsel, seek help, watch danger signs, get medical help"],
            pyqExampleId: "324bc233-d6e9-4a8f-a68e-4aac8325c6a5",
            noteAmber: "Board 2023 asked these measures for adolescents.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A class teacher notices that a Class 11 boy has stopped coming regularly, his marks have dropped, he sits alone, and he no longer cares about his hobbies or looks. Name the problem the teacher should suspect and two steps that should follow.",
        steps: [
          "Falling marks, unexplained absence, isolation and loss of interest in hobbies and hygiene are danger signs of drug or alcohol abuse.",
          "The teacher should tell the parents so that help from parents and peers is sought at once.",
          "Then professional and medical help, such as a counsellor or a de-addiction programme, should be arranged.",
        ],
        answer: "Possible drug or alcohol abuse; inform the parents and seek professional and medical help",
      },
      practiceSet: [
        { prompt: "Define addiction.", answer: "A psychological attachment to effects such as euphoria and a temporary feeling of well-being from drugs or alcohol" },
        { prompt: "Name the liver disease caused by chronic use of alcohol.", answer: "Cirrhosis" },
        { prompt: "Name two infections spread by sharing needles among drug users.", answer: "AIDS and hepatitis B" },
        { prompt: "Write two reasons that push adolescents towards drugs or alcohol.", answer: "Any two: curiosity, stress of exams, peer pressure, the idea that it is cool, an unsupportive family" },
      ],
      pyqExampleId: "3d6f452d-fb91-4e18-b847-578d9bc461f6",
      traps: [
        {
          title: "Addiction is not dependence",
          body: "Addiction is a psychological attachment to a drug's effects. Dependence is the body showing a withdrawal syndrome when the drug is stopped. A short note must keep the two apart.",
        },
        {
          title: "Withdrawal follows a sudden stop",
          body: "Withdrawal symptoms appear when a regular dose is stopped abruptly, and they ease if use resumes. Writing that they come from taking too much describes an overdose instead.",
        },
        {
          title: "Name each measure, then explain it",
          body: "For a prevention answer, write the five measures as headings, each with one line. Writing only \"education\" earns one point out of several.",
        },
      ],
    },
  ],
};
