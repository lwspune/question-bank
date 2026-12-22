import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_NI_WAR_NOTE: SubtopicNote = {
  subtopicName: "The First World War, Khilafat and Non-Cooperation",
  title: "The First World War, Khilafat and Non-Cooperation",
  oneLineDefinition:
    "The hardships of the First World War, Gandhiji's new method of satyagraha, the Rowlatt Act and Jallianwalla Bagh, and the Khilafat issue together led to the Non-Cooperation Movement of 1921.",
  whyItMatters:
    "11 questions, the biggest page of the chapter. Five are 4-mark answers in points: reasons for the rise of nationalism and Gandhiji's views on satyagraha (2023), how the war helped the national movement (2024), why Gandhiji withdrew Non-Cooperation (2025) and the reasons for Non-Cooperation (2026). Three are 2-mark answers on Hind Swaraj, boycott and Jallianwalla Bagh; three are one-mark facts such as the year the movement began.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxni-war-effects",
      name: "How the First World War helped the national movement",
      intuition:
        "A war far away in Europe reached every Indian village. Families paid more tax, food cost twice as much, sons were taken into the army, and then crops failed. People were angry and waiting for someone to lead them. That anger is where the mass movement of the 1920s began.",
      definition:
        "- **Why nationalism grew with the anti-colonial movement:** people discovered their unity while struggling against colonial rule. The feeling of being oppressed was a shared bond that tied different groups together.\n" +
        "- **Defence spending rose a lot.** It was paid for by war loans and higher taxes: **customs duties** were raised and **income tax** was introduced.\n" +
        "- **Prices doubled** between 1913 and 1918, so common people faced extreme hardship.\n" +
        "- **Forced recruitment:** villages had to supply soldiers, and the colonial state forced people to join the army. This caused widespread anger.\n" +
        "- **Crops failed** in 1918-19 and 1920-21, and food ran short. An **influenza epidemic** followed. The census of 1921 says 12 to 13 million people died of famine and the epidemic.\n" +
        "- People hoped the hardship would end after the war. It did not, and a new leader, Mahatma Gandhi, offered a new way to struggle.",
      formula: {
        label: "A 4-mark answer in points",
        latex: "\\text{taxes} + \\text{prices} + \\text{forced recruitment} + \\text{crop failure and epidemic} \\rightarrow \\text{anger} \\rightarrow \\text{mass movement}",
      },
      authoredExample: {
        prompt: "Why is the growth of modern nationalism in India closely linked to the anti-colonial movement? Write three points.",
        steps: [
          "People began discovering their unity in the process of their struggle against colonial rule.",
          "The sense of being oppressed under colonialism was a shared bond that tied many different groups together.",
          "The Congress under Mahatma Gandhi tried to bring these groups together in one movement, though each group felt colonialism differently.",
        ],
        answer: "Because Indians found their unity while fighting colonial rule: shared oppression bound different groups, and the Congress joined them in one movement",
      },
      selfCheckExample: {
        prompt: "According to the census of 1921, how many people died of famine and the epidemic, and what caused the food shortage?",
        steps: [
          "Crops failed in many parts of India in 1918-19 and again in 1920-21.",
          "An influenza epidemic came at the same time.",
          "The 1921 census put the deaths at 12 to 13 million.",
        ],
        answer: "12 to 13 million people; the shortage came from crop failures in 1918-19 and 1920-21",
      },
      practiceSet: [
        { prompt: "Between which two years did prices in India double during the war?", answer: "Between 1913 and 1918" },
        { prompt: "What is forced recruitment?", answer: "A process by which the colonial state forced people to join the army" },
        { prompt: "Name two ways the government raised money for the war.", answer: "It raised customs duties and introduced income tax (it also took war loans)" },
      ],
      pyqExampleId: "191cc751-02d7-4a48-9760-4179643e975f",
      traps: [
        {
          title: "One point stretched over four marks",
          body: "A 4-mark answer needs four separate points: taxes, prices, forced recruitment, and crop failure with the epidemic. Writing only about prices wins one mark.",
        },
        {
          title: "Prices tripled",
          body: "The book says prices doubled between 1913 and 1918. Do not write tripled or rose ten times.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxni-satyagraha",
      name: "The idea of satyagraha and Gandhiji's first satyagrahas",
      intuition:
        "Gandhiji's idea was simple and new: if your cause is true, you do not need to hit back. You stand firm, refuse to obey the unjust order, and make the other side see that it is wrong. He had tested it in South Africa and then tried it in India, one movement at a time.",
      definition:
        "- Mahatma Gandhi returned to India from **South Africa** in **January 1915**. There he had fought the racist regime with a new method of mass agitation he called **satyagraha**.\n" +
        "- Satyagraha stresses the **power of truth** and the need to search for truth.\n" +
        "- If the cause is true and the struggle is against injustice, **physical force is not needed** to fight the oppressor.\n" +
        "- Without seeking revenge or being aggressive, a satyagrahi wins through **non-violence**, by **appealing to the conscience** of the oppressor.\n" +
        "- People, even the oppressors, must be **persuaded** to see the truth, not forced. Truth is bound to win in the end.\n" +
        "- Gandhiji believed this **dharma of non-violence** could unite all Indians. He said satyagraha is not passive resistance: it calls for intense activity and can be used only by the strong.",
      table: {
        columns: ["Satyagraha", "Year", "Where", "For whom"],
        rows: [
          { cells: ["Champaran", "1917", "Bihar", "Peasants struggling against the oppressive plantation system"] },
          { cells: ["Kheda", "1917", "Gujarat", "Peasants hit by crop failure and plague who could not pay revenue"] },
          { cells: ["Ahmedabad", "1918", "Gujarat", "Cotton mill workers"] },
          { cells: ["Rowlatt satyagraha", "1919", "Nationwide, mostly cities and towns", "Everyone opposed to the Rowlatt Act"] },
        ],
      },
      practiceSet: [
        { prompt: "In which month and year did Gandhiji return to India from South Africa?", answer: "January 1915" },
        { prompt: "Why could the peasants of Kheda not pay their revenue in 1917?", answer: "Their crops had failed and a plague epidemic had struck" },
        { prompt: "Whom did Gandhiji organise in Ahmedabad in 1918?", answer: "The cotton mill workers" },
      ],
      pyqExampleId: "7ce76708-b85d-483f-8f4e-ade6a5e8f7a7",
      traps: [
        {
          title: "Satyagraha as weakness",
          body: "Gandhiji said satyagraha is not passive resistance or the weapon of the weak. It is active, it calls for intense activity, and only the strong can use it.",
        },
        {
          title: "Champaran in Gujarat",
          body: "Champaran is in Bihar. Kheda and Ahmedabad are the two in Gujarat.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxni-rowlatt",
      name: "The Rowlatt Act and the Jallianwalla Bagh massacre",
      intuition:
        "The Rowlatt Act let the government lock people up without a trial. When Indians protested peacefully, the British answered with bullets at Amritsar. That one afternoon turned anger into fury across north India.",
      definition:
        "- The **Rowlatt Act (1919)** was hurriedly passed through the Imperial Legislative Council **despite the united opposition of the Indian members**.\n" +
        "- It gave the government huge powers to repress political activity and allowed **detention of political prisoners without trial for two years**.\n" +
        "- Gandhiji called for non-violent civil disobedience against it, starting with a **hartal on 6 April**.\n" +
        "- After the massacre the government tried to humiliate people: satyagrahis were made to rub their noses on the ground and crawl on the streets, people were flogged, and villages around Gujranwala in Punjab were bombed.\n" +
        "- Seeing violence spread, Gandhiji **called off** the Rowlatt satyagraha.",
      table: {
        columns: ["Date (1919)", "Event"],
        rows: [
          { cells: ["6 April", "Hartal against the Rowlatt Act: rallies, strikes in railway workshops, shops closed"] },
          { cells: ["10 April", "Police in Amritsar fired on a peaceful procession; martial law was imposed and General Dyer took command"] },
          { cells: ["13 April", "Jallianwalla Bagh, Amritsar: a crowd gathered, some to protest and some for the Baisakhi fair; Dyer blocked the exits and fired, killing hundreds"] },
          { cells: ["After 13 April", "Strikes, clashes and attacks on government buildings in north Indian towns, met with brutal repression"] },
        ],
      },
      practiceSet: [
        { prompt: "For how long could the Rowlatt Act keep a political prisoner in jail without trial?", answer: "Two years" },
        { prompt: "What did General Dyer later say was the object of the firing?", answer: "To produce a moral effect: to create a feeling of terror and awe in the minds of satyagrahis" },
        { prompt: "Why were many villagers in the crowd unaware of martial law?", answer: "They had come from outside the city to attend the Baisakhi fair" },
      ],
      pyqExampleId: "8715bb73-5f46-47d1-acb3-0d9b1e53e7b9",
      traps: [
        {
          title: "Jallianwalla Bagh placed in Lahore or Delhi",
          body: "Jallianwalla Bagh is an enclosed ground in Amritsar, Punjab. The massacre was on 13 April 1919.",
        },
        {
          title: "Indians agreed to the Rowlatt Act",
          body: "The Act was rushed through the Imperial Legislative Council although every Indian member opposed it. That is why Indians were outraged.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxni-noncoop",
      name: "Khilafat and the Non-Cooperation Movement",
      intuition:
        "The Rowlatt satyagraha stayed mostly in towns. Gandhiji wanted a movement of the whole country, and he knew it could not happen unless Hindus and Muslims stood together. The Khilafat issue gave him that bridge, and Hind Swaraj gave him the plan: stop cooperating, and British rule falls.",
      definition:
        "- **Khilafat issue:** Ottoman Turkey lost the First World War, and a harsh treaty was feared for the **Ottoman emperor, the Khalifa**, spiritual head of the Islamic world. Leaders like the brothers **Muhammad Ali and Shaukat Ali** wanted united mass action. Gandhiji saw a chance to bring Muslims into one national movement.\n" +
        "- **Why non-cooperation:** in **Hind Swaraj (1909)** Gandhiji wrote that British rule was set up and survived only because Indians cooperated. If Indians refused to cooperate, British rule would collapse within a year and **swaraj** would come.\n" +
        "- **The plan in stages:** first surrender the titles the government gave; then **boycott** the civil services, army, police, courts, legislative councils, schools and foreign goods; if the government used repression, start full civil disobedience.\n" +
        "- **Boycott** means refusing to deal and associate with people, take part in activities, or buy and use things. It is a form of protest.\n" +
        "- **Withdrawal:** after the violence at **Chauri Chaura** (Gorakhpur) in **February 1922**, Gandhiji called the movement off. He felt it was turning violent in many places and that satyagrahis needed proper training before mass struggle.",
      table: {
        columns: ["When", "What happened"],
        rows: [
          { cells: ["1909", "Gandhiji wrote Hind Swaraj, the idea behind non-cooperation"], pyqExampleId: "ebc869c6-5d27-433f-a445-005b57ab1269", noteAmber: "Board 2024 asked what way to swaraj Hind Swaraj gave; 2025 asked for the book's name as an MCQ." },
          { cells: ["March 1919", "Khilafat Committee formed in Bombay to defend the Khalifa's temporal powers"] },
          { cells: ["September 1920", "Calcutta session: Gandhiji convinced the leaders to start non-cooperation for Khilafat and swaraj"] },
          { cells: ["December 1920", "Nagpur session: after a compromise, the Non-Cooperation programme was adopted"] },
          { cells: ["January 1921", "The Non-Cooperation-Khilafat Movement began"], pyqExampleId: "c6b64902-0f6d-45f2-83fa-d5182b29e767", noteAmber: "Board 2023 gave 1923 in a true or false item: the statement is false." },
          { cells: ["February 1922", "Chauri Chaura; Gandhiji withdrew the movement"], pyqExampleId: "852d11fd-73c4-4e3d-89e6-bf50397c2219", noteAmber: "Board 2025 asked, for 4 marks, why Gandhiji withdrew it." },
        ],
      },
      practiceSet: [
        { prompt: "Name the two brothers who led the young Muslim leaders on the Khilafat issue.", answer: "Muhammad Ali and Shaukat Ali" },
        { prompt: "Who was the Khalifa?", answer: "The Ottoman emperor of Turkey, the spiritual head of the Islamic world" },
        { prompt: "At which Congress session was the Non-Cooperation programme adopted?", answer: "The Nagpur session of December 1920" },
      ],
      pyqExampleId: "48b81c01-d80b-4871-a882-8f5269e2df92",
      traps: [
        {
          title: "Godan or Gitanjali as Gandhiji's book",
          body: "Gandhiji wrote Hind Swaraj in 1909. Godan is by Premchand and Gitanjali by Rabindranath Tagore.",
        },
        {
          title: "Calcutta and Nagpur mixed up",
          body: "At Calcutta in September 1920 Gandhiji convinced the leaders; at Nagpur in December 1920 the programme was adopted. The movement itself began in January 1921.",
        },
        {
          title: "Withdrawal because the British gave in",
          body: "Gandhiji withdrew it because of violence, at Chauri Chaura and elsewhere, and because satyagrahis needed training. The British had not agreed to any demand.",
        },
      ],
    },
  ],
};
