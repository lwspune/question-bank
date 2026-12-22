import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_FS_GANDHIAN_NOTE: SubtopicNote = {
  subtopicName: "The Gandhian Era",
  title: "The Gandhian Era and Jallianwala Bagh",
  oneLineDefinition:
    "From 1919 Gandhiji led the freedom struggle with satyagraha, non-violent mass movements of ordinary people. The Rowlatt Act and the Jallianwala Bagh massacre of 13 April 1919 turned the whole country against British rule.",
  whyItMatters:
    "2 questions, both a 4-mark answer on the same event: the 2023 paper (as an OR choice) and the 2024 paper both asked you to explain the Jallianwala Bagh massacre. Learn it as a story in order: the cause, the day, the firing and the result.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxfs-jallianwala",
      name: "The Rowlatt Act and Jallianwala Bagh",
      intuition:
        "A law let the police lock up anyone without trial. People protested, their leaders were taken away, and a crowd gathered in a walled garden in Amritsar. A general closed the way out and fired. That one afternoon did more to unite India than years of speeches.",
      definition:
        "- **The Rowlatt Act (1919)** was passed in a hurry by the Imperial Legislative Council, even though every Indian member opposed it. It allowed **detention of political prisoners without trial for two years**.\n" +
        "- **Gandhiji** called a nationwide satyagraha against it, starting with a **hartal on 6 April 1919**.\n" +
        "- **In Amritsar**, the popular leaders **Dr. Saifuddin Kitchlew and Dr. Satyapal** were arrested. On 10 April the police fired on a peaceful procession, and **martial law** was imposed under **General Dyer**.\n" +
        "- **13 April 1919, Baisakhi:** a large crowd gathered in the enclosed ground of **Jallianwala Bagh**. Some came to protest; many villagers had come for the Baisakhi fair and did not know about martial law.\n" +
        "- **The firing:** Dyer blocked the exits and fired on the unarmed crowd without warning. **Hundreds** of men, women and children were killed. He said he wanted to produce a **moral effect**, that is, terror.\n" +
        "- **The result:** **Rabindranath Tagore gave up his knighthood**, and protests spread across north India. People lost faith in British justice, and Gandhiji moved to the much larger **Non-Cooperation Movement**.",
      authoredExample: {
        prompt: "Why did Indians oppose the Rowlatt Act of 1919? Answer in three points.",
        steps: [
          "It was passed in a hurry, even though every Indian member of the council opposed it.",
          "It gave the government huge powers to crush political activity.",
          "It allowed political prisoners to be kept in jail without trial for two years.",
        ],
        answer: "It was forced through against Indian opposition and let the government jail people without trial for two years",
      },
      selfCheckExample: {
        prompt: "Many villagers in Jallianwala Bagh on 13 April 1919 did not know they were breaking a ban. Why not?",
        steps: [
          "They had come from outside the city for the Baisakhi fair.",
          "Martial law had just been imposed, and the news had not reached them.",
        ],
        answer: "They came from outside Amritsar for the Baisakhi fair and were unaware of the martial law",
      },
      practiceSet: [
        { prompt: "Which British officer ordered the firing at Jallianwala Bagh?", answer: "General Dyer" },
        { prompt: "Which honour did Rabindranath Tagore give up after the massacre?", answer: "His knighthood" },
        { prompt: "Name the two Amritsar leaders whose arrest led to the protests.", answer: "Dr. Saifuddin Kitchlew and Dr. Satyapal" },
      ],
      pyqExampleId: "32ed1308-1593-419c-8249-208a9660fbbe",
      traps: [
        {
          title: "Starting the answer at the firing",
          body: "A 4-mark answer needs the cause too: the Rowlatt Act and the arrest of the two leaders. Then the day, the firing and the result, one point a line.",
        },
        {
          title: "The wrong date or city",
          body: "The massacre was in Amritsar, Punjab, on 13 April 1919, the day of Baisakhi. It was not in Lahore and not in 1920.",
        },
        {
          title: "Forgetting the result",
          body: "The last mark goes to what it led to: Tagore gave up his knighthood, anger spread across India and the struggle became a mass movement.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxfs-mass-movements",
      name: "Gandhiji's mass movements in order",
      intuition:
        "Gandhiji's idea was simple: if millions of people refuse to obey an unjust government, peacefully, it cannot rule. He tested it in small local struggles first, then in three great national movements.",
      definition:
        "- **Return and early struggles:** Gandhiji came back from South Africa in **January 1915**. He led satyagrahas for indigo peasants at **Champaran** (Bihar, 1917), for peasants who could not pay revenue at **Kheda** (Gujarat, 1917) and for cotton mill workers at **Ahmedabad** (1918).\n" +
        "- **Satyagraha** means the force of truth: resist injustice firmly but without violence.\n" +
        "- **Non-Cooperation Movement (launched January 1921):** boycott of foreign cloth, government schools, courts and titles. Gandhiji called it off after the violence at **Chauri Chaura** in February 1922.\n" +
        "- **Purna Swaraj:** the **Lahore Congress of December 1929**, under Jawaharlal Nehru, demanded full independence.\n" +
        "- **Civil Disobedience Movement (1930):** Gandhiji walked from Sabarmati to **Dandi** with 78 volunteers and broke the salt law on **6 April 1930**. He paused it with the **Gandhi-Irwin Pact of 5 March 1931**.\n" +
        "- **Quit India Movement (8 August 1942):** the call was **\"Do or die\"**.",
      authoredExample: {
        prompt: "Put these in the order they happened: Dandi March, Champaran satyagraha, Quit India Movement, Non-Cooperation Movement.",
        steps: [
          "Champaran satyagraha: 1917.",
          "Non-Cooperation Movement: launched in 1921.",
          "Dandi March: 1930.",
          "Quit India Movement: 1942.",
        ],
        answer: "Champaran (1917), Non-Cooperation (1921), Dandi March (1930), Quit India (1942)",
      },
      selfCheckExample: {
        prompt: "Why did Gandhiji call off the Non-Cooperation Movement in 1922?",
        steps: [
          "At Chauri Chaura a peaceful demonstration turned into a violent clash with the police.",
          "Gandhiji wanted the movement to stay non-violent, so he stopped it.",
        ],
        answer: "Because of the violence at Chauri Chaura in February 1922",
      },
      practiceSet: [
        { prompt: "Which Congress session demanded Purna Swaraj, and when?", answer: "The Lahore Congress of December 1929, under Jawaharlal Nehru" },
        { prompt: "Which law did Gandhiji break at Dandi?", answer: "The salt law: he made salt from sea water" },
        { prompt: "What was the call of the Quit India Movement of 1942?", answer: "\"Do or die\"" },
      ],
      traps: [
        {
          title: "Champaran placed in Gujarat",
          body: "Champaran is in Bihar (indigo peasants). Kheda is the Gujarat peasant satyagraha, and Ahmedabad the mill workers' one.",
        },
        {
          title: "Dandi March in the wrong movement",
          body: "The Dandi March began the Civil Disobedience Movement of 1930, not the Non-Cooperation Movement.",
        },
      ],
    },
  ],
};
