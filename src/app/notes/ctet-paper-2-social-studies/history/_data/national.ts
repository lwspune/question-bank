import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_NATIONAL_NOTE: SubtopicNote = {
  subtopicName: "The Nationalist Movement",
  title: "The Nationalist Movement",
  oneLineDefinition:
    "From the political associations of the 1870s and the Congress of 1885, through the Moderates and Radicals, to Gandhiji's mass movements and the revolutionaries, Indians slowly built a movement that claimed the people were sovereign.",
  whyItMatters:
    "15 questions: three from the 14 December 2024 paper; two each from August 2023, January 2024, July 2024, 15 December 2024 and 8 February 2026; and one each from 7 February 2026 and 1 March 2026. The papers ask about the Acts of 1878 and the Ilbert Bill, the early associations, the Moderate Congress's demands, Naoroji and Tilak, the 1909 Act, the Rowlatt Satyagraha and Khilafat, the HSRA, people of the Civil Disobedience years, and the unity of the movement. Many are statement sets and Assertion-Reason items.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhina-rise",
      name: "The rise of nationalism: associations, Acts and the Ilbert Bill",
      intuition:
        "India did not wake up free one morning in 1947. People first had to see British control as a problem, form associations, and feel that they belonged to one people.",
      definition:
        "- By the last decades of the nineteenth century, political associations, formed mostly after **1850** and many in the **1870s and 1880s**, spoke of the British control over India's people and resources. Led mostly by English-educated professionals, they included the **Poona Sarvajanik Sabha**, the Indian Association, the **Madras Mahajan Sabha**, the Bombay Presidency Association and the **Indian National Congress**.\n" +
        "- They worked with the idea that the **people should be sovereign**: free to decide their own affairs. Although many worked in particular parts of the country, their goals were stated as the goals of **all the people of India**, not of one region, community or class. The movement sought to overcome differences of class, colour and language.\n" +
        "- **Dissatisfaction intensified** in the 1870s and 1880s. The **Arms Act, 1878**, disallowed Indians from possessing arms. The **Vernacular Press Act**, the **same year (1878)**, sought to **silence** those critical of the government: it could confiscate a newspaper's assets, including its press.\n" +
        "- In **1883** the **Ilbert Bill** provided for the **trial of British or European persons by Indians** and sought **equality between British and Indian judges**. White opposition forced the government to withdraw it, which showed Indians the racial attitudes of the British and **deepened the desire for an all-India organisation** of educated Indians.\n" +
        "- The **Indian National Congress** was formed when 72 delegates met at **Bombay in December 1885**.",
      table: {
        columns: ["Year", "Event", "What it did"],
        rows: [
          { cells: ["1878", "Arms Act", "Disallowed Indians from possessing arms"] },
          { cells: ["1878", "Vernacular Press Act", "Silenced newspapers critical of the government"] },
          {
            cells: ["1883", "Ilbert Bill", "Indian judges could try Europeans; withdrawn after white opposition"],
            pyqExampleId: "faf3125e-8675-4502-8bdf-1b66a97ec7af",
            noteAmber: "Paper II, August 2023: the British opposed it because it sought equality between British and Indian judges.",
          },
          { cells: ["1870s and 1880s", "Associations such as the Poona Sarvajanik Sabha", "Goals stated for all the people of India"] },
          { cells: ["December 1885", "Indian National Congress", "72 delegates met at Bombay"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A history card reads: 'The Madras Mahajan Sabha spoke only for the merchants of Madras.' Why would a historian of the national movement reject this?",
        steps: [
          "Many associations worked in one region, like Madras.",
          "But their goals were stated as the goals of all the people of India, not of one region, community or class.",
        ],
        answer: "Its goals were stated for all Indians, even though it worked in one region",
      },
      practiceSet: [
        { prompt: "What does the word sarvajanik mean?", answer: "Of or for all the people" },
        { prompt: "Name two associations formed in the 1870s and 1880s besides the Congress.", answer: "Any two of: the Poona Sarvajanik Sabha, the Indian Association, the Madras Mahajan Sabha, the Bombay Presidency Association." },
        { prompt: "Where and when did the Congress first meet?", answer: "At Bombay, in December 1885" },
        { prompt: "Who forced the withdrawal of the Ilbert Bill?", answer: "The white (British) community in India, by its opposition" },
      ],
      pyqExampleId: "17f4c49f-83a3-4cfa-95f8-853cef9ae352",
      traps: [
        {
          title: "Both Acts are of 1878",
          body: "The Arms Act and the Vernacular Press Act were both passed in 1878, and the Press Act was meant to silence critics, not to support the government.",
        },
        {
          title: "The Ilbert Bill was not against Indians",
          body: "It sought equality for Indian judges. Options calling it racist towards Indians, or saying Indians opposed it, are wrong.",
        },
        {
          title: "People above government",
          body: "The movement asserted that the people are sovereign. An option treating the government as equal to God is the opposite of its spirit.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhina-congress",
      name: "The early Congress: Moderates, Radicals and the 1909 Act",
      intuition:
        "The first Congress leaders asked politely, with petitions and speeches. A younger group said this was 'politics of prayers' and wanted self-reliance and swaraj.",
      definition:
        "- Early leaders included **Dadabhai Naoroji**, Pherozeshah Mehta, Badruddin Tyabji, W. C. Bonnerji, Surendranath Banerji and Romesh Chandra Dutt. **Naoroji**, a businessman and publicist **settled in London** and for a time a **member of the British Parliament**, guided the younger nationalists and was **Congress President** three times.\n" +
        "- The **first twenty years** of the Congress were **'moderate'** in objectives and methods. It demanded a **greater voice for Indians** in government and administration; **more representative** Legislative Councils with more power; **civil service examinations to be held in India as well, not just in London**; **Indianisation** of the administration; **separation of the judiciary from the executive**; repeal of the Arms Act; and freedom of speech and expression.\n" +
        "- On the economy it declared that **British rule had led to poverty and famines**, and demanded **reduction of revenue**, a **cut in military expenditure** and **more funds for irrigation**. It passed resolutions on the **salt tax**, the treatment of Indian labourers abroad and the sufferings of forest dwellers.\n" +
        "- By the 1890s **radicals** such as **Bipin Chandra Pal, Bal Gangadhar Tilak and Lala Lajpat Rai** wanted self-reliance and **swaraj**. Tilak edited the Marathi newspaper **Kesari** from Pune, one of the strongest critics of British rule. His words: 'Freedom is my birthright and I shall have it!'\n" +
        "- **1905**: Curzon partitioned Bengal; the **Swadeshi movement** followed. **1906**: the **Muslim League** was formed at Dacca. **1907**: the Congress split. The **Government of India Act, 1909** (Morley-Minto) allowed some **elected representation** and reserved some seats for Muslims elected by Muslim voters; it did **not** give every adult the vote. **Purna Swaraj** was demanded only in **1929**, at Lahore.",
      table: {
        columns: ["Demand or fact", "Moderate or later", "Remember"],
        rows: [
          { cells: ["Indianisation; judiciary separate from executive", "Moderate", "A greater voice for Indians"] },
          {
            cells: ["Civil service exams in India", "Moderate", "In India AS WELL, not only London"],
            pyqExampleId: "8c4b9055-efe6-4c0e-8060-5d26de4df2e5",
            noteAmber: "Paper II, 15 December 2024: Purna Swaraj was not an early Congress demand.",
          },
          {
            cells: ["Less revenue, less military spending, more irrigation", "Moderate", "Plus the salt tax, not an 'entertainment tax'"],
            pyqExampleId: "466060db-9d5d-4bcc-9be7-e3f5d6c5858a",
            noteAmber: "Paper II, July 2024: points (i) to (iii) are right; there was no 'entertainment tax' demand.",
          },
          { cells: ["Kesari", "Radical", "Tilak's Marathi paper from Pune"] },
          {
            cells: ["Government of India Act, 1909", "Reform by the British", "Some elected seats; no adult franchise"],
            pyqExampleId: "8e02beb8-25ee-42b3-84d0-5e5676f8be19",
            noteAmber: "Paper II, 14 December 2024: only the statement on elected representation is true.",
          },
          { cells: ["Purna Swaraj", "1929, Lahore", "Not a Moderate demand"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Sort these into early Congress (Moderate) demands and later ones: (P) separation of the judiciary from the executive, (Q) complete independence, (R) more funds for irrigation.",
        steps: [
          "The Moderates asked for administrative and economic reforms: P and R.",
          "Complete independence (Purna Swaraj) came only at the Lahore session of 1929.",
        ],
        answer: "P and R are Moderate demands; Q came in 1929",
      },
      practiceSet: [
        { prompt: "Who edited the newspaper Kesari?", answer: "Bal Gangadhar Tilak" },
        { prompt: "Where was the Muslim League formed in 1906?", answer: "At Dacca" },
        { prompt: "Which Viceroy partitioned Bengal in 1905?", answer: "Curzon" },
        { prompt: "Was Dadabhai Naoroji ever Congress President?", answer: "Yes, three times." },
      ],
      pyqExampleId: "32b995da-ad55-403f-b1d4-c0295fe92344",
      traps: [
        {
          title: "As well as London, not only London",
          body: "The Congress wanted civil service exams held in India too. An option saying it wanted them only in London reverses the demand.",
        },
        {
          title: "Naoroji was President",
          body: "An assertion that Naoroji never became Congress President is false, even when the reason (he lived in London and sat in the British Parliament) is true.",
        },
        {
          title: "Some elected seats, not the vote for all",
          body: "The 1909 Act brought limited elected representation. Universal adult franchise came only with the Constitution.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhina-gandhi",
      name: "Gandhiji, mass movements and revolutionaries",
      intuition:
        "After 1919 the struggle spread from lawyers and editors to peasants, workers, women and tribals. Some chose non-violence; some young revolutionaries chose the gun.",
      definition:
        "- Gandhiji returned from South Africa in **1915**. In **1919** he called for a satyagraha against the **Rowlatt Act**, and **6 April 1919** was observed as a day of **non-violent opposition**, with fasting and hartal. Participants tried to ensure that **Hindus and Muslims were united**. On **13 April 1919** General Dyer's troops fired on a gathering at **Jallianwala Bagh**, Amritsar.\n" +
        "- In **1920** the British imposed a **harsh treaty on the Turkish Sultan (Khalifa)**. Indian Muslims wanted the Khalifa to be **allowed to retain control** over Muslim sacred places in the former Ottoman empire. This became the **Khilafat** agitation, joined with **Non-Cooperation** (1920 to 1922), which Gandhiji called off after **Chauri Chaura** (February 1922).\n" +
        "- In **1928** Bhagat Singh, Chandrashekhar Azad, Sukhdev and others founded the **Hindustan Socialist Republican Association (HSRA)** at **Ferozeshah Kotla in Delhi**. Its members **assassinated Saunders**, a police officer, in December 1928, and in **1929** Bhagat Singh and B. K. Dutt threw a bomb in the Central Legislative Assembly.\n" +
        "- **1929**: Purna Swaraj at the Lahore Congress; **26 January 1930** celebrated as Independence Day. **1930**: Gandhiji's **Dandi** march against the salt law. **C. Rajagopalachari** led the salt satyagraha in the south; **Ambabai** of Karnataka picketed shops and organised **prabhat pheris**; **Veer Lakhan Nayak**, was a legendary **tribal leader** of Orissa who defied the British; **Subhas Chandra Bose** was a **radical nationalist**.\n" +
        "- After the **1937** provincial elections the Congress formed governments in seven of the eleven provinces. In the **United Provinces** it **rejected the League's wish for a joint Congress-League government**, which alienated the League. From the **late 1930s** the League began viewing Muslims as a **separate 'nation'**, and in **1940** asked for 'Independent States' for Muslims.",
      table: {
        columns: ["Date", "Event"],
        rows: [
          {
            cells: ["6 April 1919", "Day of non-violent opposition to the Rowlatt Act"],
            pyqExampleId: "659ac67c-9782-4d35-86ea-de1d4de0cb50",
            noteAmber: "Paper II, 14 December 2024: the date asked was 6 April 1919, not 13 April.",
          },
          { cells: ["13 April 1919", "Jallianwala Bagh massacre, Amritsar"] },
          {
            cells: ["1920", "Harsh treaty on the Khalifa; Khilafat and Non-Cooperation"],
            pyqExampleId: "58c1ed55-83ab-44c1-9bbb-1803718a5d0b",
            noteAmber: "Paper II, August 2023: Indian Muslims wanted the Khalifa to KEEP control of the sacred places.",
          },
          { cells: ["1928", "HSRA founded at Ferozeshah Kotla, Delhi"] },
          {
            cells: ["1930", "Salt satyagraha: Rajagopalachari in the south, Ambabai's prabhat pheris"],
            pyqExampleId: "ab741660-e25f-43ae-bf84-cb900a64abbe",
            noteAmber: "Paper II, 15 December 2024: Rajagopalachari, Ambabai, Veer Lakhan Nayak, Bose in that order.",
          },
          { cells: ["1937", "Congress refuses a joint government with the League in the United Provinces"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student mixes up two April 1919 dates in her notes: the Jallianwala Bagh firing and the day of non-violent opposition to the Rowlatt Act. Which came first, and on which date was each?",
        steps: [
          "Gandhiji's call made 6 April 1919 the day of non-violent opposition.",
          "The firing at Jallianwala Bagh in Amritsar followed on 13 April 1919.",
        ],
        answer: "The day of opposition came first, on 6 April; Jallianwala Bagh was on 13 April 1919",
      },
      practiceSet: [
        { prompt: "In which year did Gandhiji return from South Africa?", answer: "1915" },
        { prompt: "After which incident did Gandhiji call off Non-Cooperation?", answer: "Chauri Chaura, February 1922" },
        { prompt: "Who threw a bomb in the Central Legislative Assembly in 1929 with B. K. Dutt?", answer: "Bhagat Singh" },
        { prompt: "Who organised prabhat pheris in Karnataka during the movement?", answer: "Ambabai" },
      ],
      pyqExampleId: "51311726-5c2d-4570-91db-269e1844db58",
      traps: [
        {
          title: "Delhi, not Amritsar",
          body: "The HSRA was founded in 1928 at Ferozeshah Kotla in Delhi. A statement placing it at Amritsar is the untrue one.",
        },
        {
          title: "Allowed to keep control",
          body: "The Khilafat demand was that the Khalifa SHOULD keep control of the sacred places. A statement saying Muslims wanted him not to is false.",
        },
        {
          title: "6 April is not 13 April",
          body: "6 April 1919 was the day of non-violent opposition; 13 April 1919 was Jallianwala Bagh. Options put the two side by side.",
        },
      ],
    },
  ],
};
