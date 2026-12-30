import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_NI_WAR_NOTE: SubtopicNote = {
  subtopicName: "The First World War, Khilafat and Non-Cooperation",
  title: "The First World War, Khilafat and Non-Cooperation",
  oneLineDefinition:
    "War brought taxes, high prices and forced recruitment; Gandhiji brought satyagraha, fought the Rowlatt Act and joined the Khilafat cause to Non-Cooperation.",
  whyItMatters:
    "This page has 49 questions, 44 of them from board papers of 2022 to 2026. Seventeen are map items on Congress sessions and other places. The rest ask about the war's effects, satyagraha, the Rowlatt Act, Jallianwala Bagh and why Non-Cooperation began.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxni-war-economy",
      name: "What the First World War did to India",
      intuition:
        "A war far away can still empty your pocket. India had to pay for it, send men to it and then face failed crops and disease. People expected relief when it ended, and none came.",
      definition:
        "- Modern nationalism in India is closely tied to the **anti-colonial movement**: people found unity while struggling against colonial rule. Each group felt its effects differently, and their ideas of freedom were not the same.\n" +
        "- **Money:** defence spending rose hugely, paid by **war loans** and higher taxes. Customs duties were raised and **income tax** was introduced.\n" +
        "- **Prices:** they **doubled between 1913 and 1918**.\n" +
        "- **Soldiers:** villages had to supply them; **forced recruitment** caused anger.\n" +
        "- **Famine and disease:** crops failed in 1918-19 and 1920-21 and an **influenza** epidemic followed. The 1921 census counted **12 to 13 million** deaths from famines and the epidemic.",
      formula: {
        label: "Effects of the war",
        latex: "\\text{economic (tax, prices, shortage)} + \\text{social (recruitment, disease)} \\rightarrow \\text{anger} \\rightarrow \\text{new phase of struggle}",
      },
      authoredExample: {
        prompt: "Why is the growth of nationalism in a colony tied to the struggle against colonial rule?",
        steps: [
          "People discovered their unity while struggling against colonialism.",
          "The sense of being oppressed gave many different groups a shared bond.",
          "Each class and group still felt colonial rule differently and had its own idea of freedom.",
          "The Congress under Gandhiji tried to bring these groups into one movement, though not without conflict.",
        ],
        answer: "A common oppressor and a common struggle gave different groups a shared bond, which a movement then tried to join together.",
      },
      selfCheckExample: {
        prompt: "What does forced recruitment mean?",
        steps: ["It is a process by which the colonial state forced people to join the army."],
        answer: "The state forcing people into the army",
      },
      practiceSet: [
        { prompt: "Which new tax was introduced to meet war costs?", answer: "Income tax" },
        { prompt: "How was the increase in defence spending financed?", answer: "By war loans and increasing taxes" },
        { prompt: "By how much did prices rise between 1913 and 1918?", answer: "They roughly doubled" },
      ],
      pyqExampleId: "737d64d0-16e8-403e-b2e0-6f7d69a5f7b9",
      traps: [
        {
          title: "Only economic effects written",
          body: "If the question asks for economic and political implications, add forced recruitment, discontent and the rise of a new phase of struggle.",
        },
        {
          title: "Income tax thought to have been removed",
          body: "Income tax was introduced during the war, along with higher customs duties.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxni-satyagraha",
      name: "Satyagraha and Gandhiji's early struggles",
      intuition:
        "Satyagraha joins two words: truth and firmness. If your cause is just, you need not hit anyone. You stand firm, take no revenge and try to reach the other person's conscience.",
      definition:
        "- Gandhiji came back to India in **January 1915** after fighting the racist regime in **South Africa**.\n" +
        "- **Idea:** the power of truth and the need to search for it; a just cause needs no physical force; win through **non-violence** by appealing to the oppressor's **conscience**.\n" +
        "- Truth is bound to triumph in the end; Gandhiji believed this dharma of non-violence could unite all Indians.\n" +
        "- **Not passive resistance:** Gandhiji said passive resistance is the weapon of the weak, while satyagraha needs strength and **intense activity**. It is **pure soul-force**, as truth is the substance of the soul.",
      table: {
        columns: ["Year", "Place", "Cause"],
        rows: [
          {
            cells: ["1917", "Champaran, Bihar", "Peasants against the oppressive plantation (indigo) system"],
            pyqExampleId: "ee62687e-16a0-401f-9cc2-e08961f422d7",
            noteAmber: "Board 2022, 2024 and 2025 asked the views on satyagraha and examples of it.",
          },
          { cells: ["1917", "Kheda, Gujarat", "Peasants hit by crop failure and plague could not pay revenue"] },
          { cells: ["1918", "Ahmedabad", "Cotton mill workers"] },
          { cells: ["1919", "All India", "Against the Rowlatt Act"] },
        ],
      },
      practiceSet: [
        { prompt: "Against whom had Gandhiji used satyagraha before returning to India?", answer: "The racist regime in South Africa" },
        { prompt: "Put in order: Ahmedabad mill workers, Champaran, Rowlatt satyagraha.", answer: "Champaran (1917), Ahmedabad (1918), Rowlatt (1919)" },
        { prompt: "What did a satyagrahi appeal to in the oppressor?", answer: "The conscience" },
      ],
      pyqExampleId: "ee62687e-16a0-401f-9cc2-e08961f422d7",
      traps: [
        {
          title: "Satyagraha called passive",
          body: "Gandhiji said it is not passive resistance. It calls for intense activity and strength.",
        },
        {
          title: "Kheda and Champaran swapped",
          body: "Champaran in Bihar concerned indigo plantations. Kheda in Gujarat concerned revenue after crop failure and plague.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxni-rowlatt",
      name: "The Rowlatt Act and Jallianwala Bagh",
      intuition:
        "Imagine a law that lets the police lock you up for two years with no trial. Indian members opposed it, yet it passed. Protest spread, the government struck hard, and one April day in Amritsar changed the mood of the country.",
      definition:
        "- The **Rowlatt Act (1919)** was hurried through the **Imperial Legislative Council** despite united opposition of Indian members. It gave huge powers to repress political activity and allowed **detention without trial for two years**.\n" +
        "- Gandhiji chose non-violent civil disobedience, beginning with a **hartal on 6 April**. There were rallies, railway workshop strikes and shop closures.\n" +
        "- Local leaders were picked up in Amritsar; Gandhiji was barred from Delhi; on **10 April** police fired on a peaceful procession in Amritsar; **martial law** was imposed under **General Dyer**.\n" +
        "- On **13 April** a crowd in the enclosed **Jallianwala Bagh** (some protesting, others at the Baisakhi fair, many unaware of martial law) was fired on after Dyer blocked the exits; hundreds died.\n" +
        "- Protests, strikes and attacks followed; the government answered with brutal repression (forcing people to crawl, rubbing noses on the ground, flogging, bombing villages). Seeing violence spread, Gandhiji called off the movement.",
      formula: {
        label: "Cause and effect",
        latex: "\\text{unjust law} \\rightarrow \\text{hartal} \\rightarrow \\text{repression} \\rightarrow \\text{Jallianwala Bagh} \\rightarrow \\text{violence} \\rightarrow \\text{called off}",
      },
      authoredExample: {
        prompt: "How did the government treat people after the Jallianwala Bagh firing?",
        steps: [
          "It used brutal repression to humiliate and terrorise people.",
          "Satyagrahis were forced to rub their noses on the ground.",
          "They had to crawl on the streets and salute all sahibs.",
          "People were flogged.",
          "Villages around Gujranwala, now in Pakistan, were bombed.",
        ],
        answer: "It answered with humiliation, flogging and bombing, to create terror.",
      },
      selfCheckExample: {
        prompt: "What did General Dyer say was his aim in opening fire?",
        steps: ["He wanted to produce a moral effect.", "He wished to create terror and awe in the minds of satyagrahis."],
        answer: "To produce a moral effect by creating terror",
      },
      practiceSet: [
        { prompt: "What was the Rowlatt satyagraha limited to, mostly?", answer: "Cities and towns" },
        { prompt: "Where did the police fire on a peaceful procession before the Bagh incident?", answer: "In Amritsar, on 10 April" },
      ],
      pyqExampleId: "37f84790-9810-40b8-8ae3-a5884cdb0720",
      traps: [
        {
          title: "Act said to be passed with Indian support",
          body: "Indian members of the Council opposed it together. It was still hurried through.",
        },
        {
          title: "Everyone in the Bagh taken as protesters",
          body: "Many had come for the Baisakhi fair and did not know about martial law.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxni-khilafat-noncoop",
      name: "Khilafat and why non-cooperation",
      intuition:
        "Gandhiji wanted a movement that both Hindus and Muslims would join. Muslims were upset about the fate of the Khalifa, so he took up their cause and tied it to the demand for swaraj.",
      definition:
        "- The Rowlatt satyagraha was limited mostly to towns; a broader movement needed Hindu-Muslim unity.\n" +
        "- The war had ended with **Ottoman Turkey** defeated, and a harsh treaty was feared for the Ottoman emperor, the **Khalifa**. A **Khilafat Committee** was formed in **Bombay in March 1919**; **Muhammad Ali and Shaukat Ali** talked with Gandhiji.\n" +
        "- In **Hind Swaraj (1909)** Gandhiji wrote that British rule survived only because Indians cooperated.\n" +
        "- **Stages:** surrender of titles, boycott of civil services, army, police, courts, councils, schools and foreign goods, then full civil disobedience if repression came.\n" +
        "- **Calcutta, September 1920:** leaders convinced to start the movement. Some Congressmen feared violence and did not want to boycott the council polls. **Nagpur, December 1920:** compromise, programme adopted. The movement began in **January 1921**.",
      formula: {
        label: "Path to Non-Cooperation",
        latex: "\\text{Khilafat issue} \\rightarrow \\text{Calcutta (Sep 1920)} \\rightarrow \\text{Nagpur (Dec 1920)} \\rightarrow \\text{January 1921}",
      },
      authoredExample: {
        prompt: "Why were some Congressmen unwilling to accept Gandhiji's non-cooperation plan at first?",
        steps: [
          "They were reluctant to boycott the council elections set for November 1920.",
          "They feared that the movement might lead to popular violence.",
          "There was an intense tussle from September to December.",
          "At Nagpur a compromise was worked out and the programme was adopted.",
        ],
        answer: "They did not want to give up the council elections and feared violence; a compromise at Nagpur settled the matter.",
      },
      selfCheckExample: {
        prompt: "What did Gandhiji say in Hind Swaraj about British rule?",
        steps: ["It was established with the cooperation of Indians.", "It survived only because of that cooperation."],
        answer: "It depended on Indians cooperating; without that it would collapse and swaraj would come.",
      },
      practiceSet: [
        { prompt: "In which city was the Khilafat Committee formed?", answer: "Bombay, in March 1919" },
        { prompt: "What was the first stage of non-cooperation?", answer: "Surrender of titles given by the government, followed by boycotts" },
        { prompt: "Who toured with Gandhiji in the summer of 1920 to build support?", answer: "Shaukat Ali" },
      ],
      pyqExampleId: "d781d69e-658a-4743-a48d-af7d4e0ee761",
      traps: [
        {
          title: "Calcutta and Nagpur swapped",
          body: "Calcutta (September 1920) agreed the need to start the movement; Nagpur (December 1920) adopted the programme.",
        },
        {
          title: "Khalifa described as an Indian ruler",
          body: "The Khalifa was the Ottoman emperor, the spiritual head of the Islamic world.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxni-map-congress",
      name: "Map places: Congress sessions, Champaran, Amritsar and more",
      intuition:
        "The map question gives a clue about an event and asks you to name the marked place. Learn each place with its event and its position, so you can tell which dot is which.",
      definition:
        "- The History map item asks you to **write the name** of marked places on an outline map of India.\n" +
        "- Read the clue with care: September and December 1920 are **two different sessions** (Calcutta and Nagpur).\n" +
        "- If the clue says only 1920, look at where the dot is: eastern coast side for Calcutta, central India for Nagpur.",
      table: {
        columns: ["Clue", "Place and position", "Board years"],
        rows: [
          {
            cells: ["Congress special session, September 1920", "Calcutta (Kolkata), West Bengal, east", "2022 to 2026"],
            pyqExampleId: "0bd52a72-cd85-4c86-8c4e-e85ba208a18b",
            noteAmber: "Board 2025 asked this session with Champaran.",
          },
          { cells: ["Congress session, December 1920", "Nagpur, Maharashtra, centre of India", "2023 to 2026"] },
          { cells: ["Indigo peasants' satyagraha", "Champaran, north-west Bihar near Nepal", "2023 to 2026"] },
          { cells: ["Jallianwala Bagh massacre", "Amritsar, Punjab, north-west", "2022 to 2026"] },
          { cells: ["Movement called off after violence", "Chauri Chaura, Gorakhpur district, eastern Uttar Pradesh", "2022"] },
          { cells: ["Start of the Dandi March", "Sabarmati, near Ahmedabad, Gujarat", "2025"] },
        ],
      },
      practiceSet: [
        { prompt: "Which district had Chauri Chaura, and in which state?", answer: "Gorakhpur district, Uttar Pradesh" },
        { prompt: "Which city is the Sabarmati ashram near?", answer: "Ahmedabad" },
        { prompt: "Which session of 1920 was held in the centre of India?", answer: "The December session, at Nagpur" },
      ],
      pyqExampleId: "0bd52a72-cd85-4c86-8c4e-e85ba208a18b",
      traps: [
        {
          title: "Dandi and Sabarmati mixed up",
          body: "The march started from Sabarmati near Ahmedabad and ended at Dandi on the coast of Gujarat.",
        },
        {
          title: "Map letters taken for granted",
          body: "The letter beside a dot may not follow the order of the clues. Match each clue with the position of the dot.",
        },
      ],
    },
  ],
};
