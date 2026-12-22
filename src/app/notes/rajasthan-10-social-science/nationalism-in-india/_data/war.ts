import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_NI_WAR_NOTE: SubtopicNote = {
  subtopicName: "The First World War, Khilafat and Non-Cooperation",
  title: "The First World War, Khilafat and Non-Cooperation",
  oneLineDefinition:
    "War-time hardship, Gandhiji's satyagraha, the Rowlatt Act, the Jallianwalla Bagh massacre and the Khilafat issue together led to the Non-Cooperation Movement of 1921.",
  whyItMatters:
    "4 questions. A 2023 MCQ asked the date of the Jallianwalla Bagh massacre, a 2025 written question asked for the events before the Non-Cooperation Movement, and the 2026 paper asked how a satyagrahi can win by non-violence alone, with an OR on the major movements Gandhiji led.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxni-truth-force",
      name: "Satyagraha: winning by truth and non-violence",
      intuition:
        "A bully expects you to hit back. Satyagraha refuses to. If your cause is just, you keep standing, without anger and without force, until even the bully's own conscience sees that he is wrong.",
      definition:
        "- Gandhiji came back to India in **January 1915** after using a new method of mass agitation against the racist regime in **South Africa**. He called it **satyagraha**.\n" +
        "- Satyagraha stressed the **power of truth** and the need to search for it. If the cause was true and the fight was against injustice, **physical force was not needed** to fight the oppressor.\n" +
        "- Without **revenge or aggression**, a satyagrahi could win through **non-violence**, by **appealing to the conscience** of the oppressor. People, oppressors included, had to be **persuaded** to see the truth, not forced by violence. Truth was bound to triumph in the end.\n" +
        "- Gandhiji believed this **dharma of non-violence** could unite all Indians.\n" +
        "**His first satyagrahas in India:**\n" +
        "- **Champaran, Bihar (1917):** peasants against the oppressive plantation system.\n" +
        "- **Kheda, Gujarat (1917):** peasants hit by crop failure and a plague epidemic, who could not pay revenue and wanted its collection relaxed.\n" +
        "- **Ahmedabad (1918):** cotton mill workers.",
      formula: {
        label: "How a satyagrahi wins",
        latex: "\\text{True cause} + \\text{Non-violence} \\rightarrow \\text{Appeal to conscience} \\rightarrow \\text{Truth triumphs}",
      },
      authoredExample: {
        prompt: "Why did Gandhiji say satyagraha is not the weapon of the weak?",
        steps: [
          "People called passive resistance a weapon of the weak, but Gandhiji said satyagraha is not passive: it calls for intense activity.",
          "A satyagrahi does not hurt or seek to destroy the opponent and bears no ill-will. That needs great inner strength.",
          "So he called satyagraha pure soul-force, a power that only the strong can use.",
        ],
        answer: "Because it is an active soul-force that needs courage to bear injustice without striking back, so only the strong can use it.",
      },
      selfCheckExample: {
        prompt: "Why did the peasants of Kheda need Gandhiji's help?",
        steps: [
          "Crop failure and a plague epidemic hit the Kheda district of Gujarat.",
          "The peasants could not pay the revenue and wanted its collection relaxed.",
        ],
        answer: "They could not pay revenue after crop failure and plague, and wanted the collection relaxed.",
      },
      practiceSet: [
        { prompt: "In which country did Gandhiji first use satyagraha?", answer: "South Africa" },
        { prompt: "Where did Gandhiji lead his satyagraha for cotton mill workers?", answer: "Ahmedabad" },
        {
          prompt: "Against what did Gandhiji inspire the peasants of Champaran to struggle?",
          answer: "The oppressive plantation system.",
        },
      ],
      pyqExampleId: "4980d6ff-3cdb-4900-a0b2-6c64aa1b30bf",
      traps: [
        {
          title: "Non-violence means doing nothing",
          body: "Gandhiji said satyagraha is not passive resistance; it calls for intense activity. Write that the satyagrahi acts, firmly and without violence.",
        },
        {
          title: "Champaran and Kheda swapped",
          body: "Champaran is in Bihar (plantation system); Kheda is in Gujarat (revenue after crop failure). Both were in 1917, so the place and the cause are what tell them apart.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxni-road-to-noncoop",
      name: "Events that led to Non-Cooperation",
      intuition:
        "Non-Cooperation did not start in a day. Think of five sparks, one after another: a war that made life hard, a law that let people be jailed without trial, a massacre, the Khilafat issue, and two Congress sessions that said yes.",
      definition:
        "- **The war:** defence spending was met by war loans and higher taxes (customs duties raised, income tax introduced). Prices **doubled between 1913 and 1918**. Forced recruitment of soldiers angered villages. Crops failed in **1918-19 and 1920-21**, and an influenza epidemic followed; the **1921 census** put the dead from famine and epidemic at **12 to 13 million**.\n" +
        "- **Rowlatt Act (1919):** passed despite the united opposition of the Indian members, it allowed **detention of political prisoners without trial for two years**. Gandhiji planned a non-violent civil disobedience against it, starting with a **hartal on 6 April**.\n" +
        "- **Jallianwalla Bagh (13 April):** a crowd, some protesting and some at the **Baisakhi** fair, gathered in the enclosed ground at **Amritsar**. **General Dyer** blocked the exits and fired, killing hundreds, to 'produce a moral effect'. As violence spread, Gandhiji called off the Rowlatt satyagraha.\n" +
        "- **Khilafat:** Ottoman Turkey lost the war, and a harsh treaty was feared for the **Khalifa**. A **Khilafat Committee** was formed in **Bombay in March 1919**; **Muhammad Ali and Shaukat Ali** talked with Gandhiji, who saw a chance to bring Hindus and Muslims together.\n" +
        "- **Congress:** at **Calcutta (September 1920)** Gandhiji convinced leaders to start non-cooperation; at **Nagpur (December 1920)** the programme was adopted. The movement began in **January 1921**.",
      table: {
        columns: ["Event", "Year", "What it did"],
        rows: [
          { cells: ["Prices doubled", "1913 to 1918", "Extreme hardship for common people"] },
          { cells: ["Rowlatt Act", "1919", "Detention without trial for two years; nationwide satyagraha"] },
          {
            cells: ["Jallianwalla Bagh massacre", "13 April 1919", "Dyer fired on a crowd in Amritsar; anger spread across north India"],
            noteAmber: "Board 2023 asked the date of the massacre.",
            pyqExampleId: "e2d9d36e-a99e-4c1c-ac9d-7b6421afece3",
          },
          { cells: ["Khilafat Committee", "March 1919", "Formed in Bombay to defend the Khalifa's powers"] },
          {
            cells: ["Nagpur session", "December 1920", "Non-Cooperation programme adopted"],
            noteAmber: "Board 2025 asked for the events before the movement.",
            pyqExampleId: "b9367082-de8d-4b16-bbfe-105a759a7d0b",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why did Gandhiji take up the Khilafat issue?",
        steps: [
          "He wanted a broad-based movement, and he felt none could be built without bringing Hindus and Muslims closer.",
          "The Khilafat issue, defending the Khalifa after Ottoman Turkey's defeat, gave a chance to bring Muslims into a unified national movement.",
        ],
        answer: "To bring Hindus and Muslims together in one broad national movement.",
      },
      practiceSet: [
        { prompt: "Name the two brothers who led the Khilafat issue with Gandhiji.", answer: "Muhammad Ali and Shaukat Ali" },
        {
          prompt: "What did General Dyer say was his object in firing at Jallianwalla Bagh?",
          answer: "To produce a moral effect: to create terror and awe in the minds of satyagrahis.",
        },
        {
          prompt: "Why were many villagers at Jallianwalla Bagh unaware of martial law?",
          answer: "They had come from outside the city, many for the annual Baisakhi fair.",
        },
      ],
      pyqExampleId: "b9367082-de8d-4b16-bbfe-105a759a7d0b",
      traps: [
        {
          title: "Two firings in Amritsar mixed up",
          body: "First the police fired on a peaceful procession in Amritsar, and only then came martial law and General Dyer. The massacre in the Bagh came three days after that first firing, when many villagers had come for the Baisakhi fair.",
        },
        {
          title: "Non-Cooperation began in 1920",
          body: "It was adopted at Nagpur in December 1920, but the Non-Cooperation-Khilafat Movement began in January 1921.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxni-gandhi-campaigns",
      name: "The major movements Gandhiji led",
      intuition:
        "Lay Gandhiji's campaigns on a line from 1917 to 1942. Each step was bigger than the last: one district, then a nationwide hartal, then refusal to cooperate, then breaking laws, then a call to the British to quit.",
      definition:
        "- Each movement grew from the one before. The **Rowlatt satyagraha** was wide but **limited mostly to cities and towns**, so Gandhiji wanted a broader movement.\n" +
        "- **Non-Cooperation** was to unfold **in stages**: surrender of titles, then a boycott of civil services, army, police, courts, legislative councils, schools and foreign goods, then full civil disobedience if the government used repression.\n" +
        "- **Civil Disobedience** asked people not only to refuse cooperation, as in 1921-22, but also to **break colonial laws**.\n" +
        "- In **February 1922**, after violence such as **Chauri Chaura**, Gandhiji withdrew Non-Cooperation, feeling satyagrahis needed training before mass struggle.",
      table: {
        columns: ["Movement", "Year", "Its main aim or method"],
        rows: [
          { cells: ["Champaran, Kheda, Ahmedabad", "1917 and 1918", "Local satyagrahas for peasants and mill workers"] },
          { cells: ["Rowlatt satyagraha", "1919", "Nationwide protest against detention without trial"] },
          {
            cells: ["Non-Cooperation-Khilafat", "1921 to 1922", "Boycott of titles, schools, courts, councils and foreign goods"],
            noteAmber: "Board 2026 (OR) asked you to discuss the major movements Gandhiji led.",
            pyqExampleId: "cd19ff69-756c-4053-9b82-8a8f977a1b77",
          },
          { cells: ["Civil Disobedience", "From 1930", "Salt march to Dandi; breaking colonial laws"] },
          { cells: ["Quit India", "1942", "Complete withdrawal of the British; the call 'Do or Die'"] },
        ],
      },
      selfCheckExample: {
        prompt: "In his book Hind Swaraj, why did Gandhiji say British rule would collapse within a year?",
        steps: [
          "He said British rule was set up and survived only because Indians cooperated with it.",
          "Take that cooperation away, he argued, and within a year the British would fall and swaraj would follow.",
        ],
        answer: "Because British rule survived only on Indian cooperation; without it, it would fall.",
      },
      practiceSet: [
        { prompt: "In which year did Gandhiji write Hind Swaraj?", answer: "1909" },
        {
          prompt: "How was the Civil Disobedience Movement different from Non-Cooperation?",
          answer: "People were asked not only to refuse cooperation with the British but also to break colonial laws.",
        },
        {
          prompt: "Why did Gandhiji withdraw the Non-Cooperation Movement in February 1922?",
          answer: "Violence had broken out in many places, and he judged that satyagrahis must first be trained for mass struggle.",
        },
      ],
      pyqExampleId: "cd19ff69-756c-4053-9b82-8a8f977a1b77",
      traps: [
        {
          title: "A list of names with no years",
          body: "For 'discuss the major movements', give each movement its year and one line on what people did. Five names alone earn little.",
        },
        {
          title: "Leaving out the local satyagrahas",
          body: "Champaran, Kheda and Ahmedabad came first and won Gandhiji his following. Start the list there, not with Non-Cooperation.",
        },
      ],
    },
  ],
};
