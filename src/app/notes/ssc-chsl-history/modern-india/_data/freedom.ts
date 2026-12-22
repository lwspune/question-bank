import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_HMO_FREEDOM_NOTE: SubtopicNote = {
  subtopicName: "Freedom Struggle and Independent India",
  title: "Freedom Struggle and Independent India",
  oneLineDefinition:
    "The Moderates and the Radicals, the revolutionary groups at home and abroad, Gandhi's movements and Subhas Bose's army up to Partition, and the Prime Ministers and events of India after 1947.",
  whyItMatters:
    "Nine questions in the bank: six from the 2024 shifts and three from the 2025 shifts. Two ask about the Radicals, two about a revolutionary party, three about Gandhi, Bose or Partition, and two about India after 1947. Keep the movements in order of year and you can rule out most wrong options at a glance.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslhmofr-radicals",
      name: "Moderates and Radicals in the Congress",
      intuition:
        "The early Congress asked the British politely for reforms. A younger group thought asking was useless and called for swaraj by the people's own effort.",
      definition:
        "- The **Indian National Congress** met first in **Bombay** in **December 1885**. **A.O. Hume** helped found it and **W.C. Bonnerjee** presided.\n" +
        "- The **Moderates** (Dadabhai Naoroji, Gopal Krishna Gokhale, Pherozeshah Mehta) worked by **petitions, prayers and speeches**. Naoroji's **drain of wealth** idea is in his book Poverty and Un-British Rule in India.\n" +
        "- The **Radicals** were led by **Lal, Bal and Pal**: **Lala Lajpat Rai**, **Bal Gangadhar Tilak** and **Bipin Chandra Pal**. They mocked the Moderates' **politics of prayer** and asked for **swaraj**, swadeshi and boycott.\n" +
        "- **Tilak** said **Swaraj is my birthright and I shall have it**. He ran the papers **Kesari** (Marathi) and **Mahratta** (English). The British writer **Valentine Chirol** called him the **Father of Indian Unrest**.\n" +
        "- **Curzon** partitioned Bengal in **1905**, which started the **Swadeshi** movement. The two groups split at **Surat** in **1907**.",
      table: {
        columns: ["Name or label", "Person or group", "Remember for"],
        rows: [
          { cells: ["Lal, Bal, Pal", "Lajpat Rai, Tilak, Bipin Chandra Pal", "The Radical leaders"] },
          { cells: ["Father of Indian Unrest", "Bal Gangadhar Tilak", "Valentine Chirol's label"], pyqExampleId: "a1a4ceb3-5ab3-4bd8-a9a9-23ee07730c8c" },
          { cells: ["Grand Old Man of India", "Dadabhai Naoroji", "The drain of wealth"] },
          { cells: ["Punjab Kesari", "Lala Lajpat Rai", "Died after a police lathi charge in 1928"] },
          { cells: ["Iron Man of India", "Sardar Vallabhbhai Patel", "Later leader, not a Radical of 1905"] },
        ],
      },
      pyqExampleId: "17b65fd9-0837-4afa-9a36-601c39844a29",
      selfCheckExample: {
        prompt: "Which two newspapers did Bal Gangadhar Tilak run, and in which languages?",
        steps: ["His Marathi paper was the Kesari.", "His English paper was the Mahratta."],
        answer: "Kesari (Marathi) and Mahratta (English)",
      },
      practiceSet: [
        { prompt: "In which city did the Indian National Congress hold its first session in 1885?", answer: "Bombay" },
        { prompt: "Who presided over the first session of the Indian National Congress?", answer: "W.C. Bonnerjee" },
        { prompt: "Which Viceroy partitioned Bengal in 1905?", answer: "Lord Curzon" },
        { prompt: "At which session did the Moderates and the Radicals split in 1907?", answer: "Surat" },
        { prompt: "Which Moderate leader wrote Poverty and Un-British Rule in India?", answer: "Dadabhai Naoroji" },
      ],
      traps: [
        {
          title: "Bipin Chandra Pal was a Radical, not a Moderate",
          body: "The P in **Lal, Bal, Pal** is **Bipin Chandra Pal**. All three of them were Radicals, so a statement grouping them together against the Moderates is true.",
        },
        {
          title: "Iron Man is Patel, not Tilak",
          body: "**Iron Man of India** is Sardar Patel. The label the British gave Tilak was **Father of Indian Unrest**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmofr-revolutionaries",
      name: "Revolutionary groups at home and abroad",
      intuition:
        "Some Indians gave up on speeches and formed secret groups, in Bengal, in Maharashtra, in London and among Punjabi workers in America. Learn each group with its year, its place and one founder.",
      definition:
        "- **Anushilan Samiti**, Calcutta, **1902**.\n" +
        "- **Abhinav Bharat**, Maharashtra, **1904**, founded by **V.D. Savarkar** and his brother.\n" +
        "- **Indian Home Rule Society** and **India House**, **London**, **1905**, founded by **Shyamji Krishna Varma**.\n" +
        "- **Ghadar Party**, **1913**, in the **United States** (headquarters San Francisco): **Sohan Singh Bhakna** was its president and **Lala Har Dayal** a leading figure.\n" +
        "- **Hindustan Republican Association**, Kanpur, **1924** (Sachindra Nath Sanyal, Ram Prasad Bismil). Its men carried out the **Kakori** train robbery in **1925**.\n" +
        "- In **1928**, at **Feroz Shah Kotla** in Delhi, **Chandra Shekhar Azad** and **Bhagat Singh** renamed it the **Hindustan Socialist Republican Association**.\n" +
        "- **Bhagat Singh** and **B.K. Dutt** threw bombs in the Central Legislative Assembly in **1929**. Bhagat Singh, Sukhdev and Rajguru were hanged on **23 March 1931**.",
      table: {
        columns: ["Group", "Year", "Place", "Founder or leader"],
        rows: [
          { cells: ["Anushilan Samiti", "1902", "Calcutta", "Bengal revolutionaries"] },
          { cells: ["Abhinav Bharat", "1904", "Maharashtra", "V.D. Savarkar"] },
          { cells: ["Indian Home Rule Society", "1905", "London", "Shyamji Krishna Varma"] },
          { cells: ["Ghadar Party", "1913", "United States", "Sohan Singh Bhakna, Lala Har Dayal"], pyqExampleId: "de0766bd-e848-454b-bef1-3377fc016983" },
          { cells: ["Naujawan Bharat Sabha", "1926", "Lahore", "Bhagat Singh"] },
          { cells: ["HSRA", "1928", "Feroz Shah Kotla, Delhi", "Chandra Shekhar Azad, Bhagat Singh"] },
        ],
      },
      pyqExampleId: "fa19de92-f960-4648-8ee8-cc21a143d055",
      selfCheckExample: {
        prompt: "Which revolutionary founded the Indian Home Rule Society in London?",
        steps: ["The society and India House were set up in London in 1905.", "Their founder was Shyamji Krishna Varma."],
        answer: "Shyamji Krishna Varma",
      },
      practiceSet: [
        { prompt: "Which revolutionary group did V.D. Savarkar found in 1904?", answer: "Abhinav Bharat" },
        { prompt: "In which year was the Kakori train robbery carried out?", answer: "1925" },
        { prompt: "On which date were Bhagat Singh, Sukhdev and Rajguru hanged?", answer: "23 March 1931" },
        { prompt: "Who threw bombs in the Central Legislative Assembly with Bhagat Singh in 1929?", answer: "B.K. Dutt" },
        { prompt: "In which city was the Naujawan Bharat Sabha founded in 1926?", answer: "Lahore" },
      ],
      traps: [
        {
          title: "Socialist was added in 1928",
          body: "The group of **1924** was the Hindustan **Republican** Association. The word **Socialist** came in at the **Feroz Shah Kotla** meeting of 1928.",
        },
        {
          title: "Ghadar was founded abroad, not in Punjab",
          body: "The Ghadar Party was formed in **1913** by Indians living in the **United States**. Its men later sailed home to fight, but the party was not born in India.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmofr-gandhi",
      name: "Gandhi, Bose and the road to 1947",
      intuition:
        "From 1917 to 1947 the national movement moved in a few big steps, most of them led by Gandhi. Learn the movements as a time line, then add Subhas Bose's army and the line that divided the country.",
      definition:
        "- **1917 to 1918**: Gandhi's first satyagrahas in India: **Champaran** (indigo farmers, Bihar), **Kheda** (peasants, Gujarat) and the **Ahmedabad** mill workers.\n" +
        "- **1919**: the **Rowlatt Act** let the government jail people without trial. Gandhi called it a **Black Act** and began the **Rowlatt Satyagraha**, his first all-India protest. On **13 April 1919** General Dyer fired on a crowd at **Jallianwala Bagh**, Amritsar.\n" +
        "- **1920 to 1922**: **Non-Cooperation**, called off after the violence at **Chauri Chaura** in 1922.\n" +
        "- **1930**: the **Salt March** from Sabarmati to **Dandi** began the Civil Disobedience movement. The **Gandhi-Irwin Pact** followed in **1931**.\n" +
        "- **8 August 1942**: **Quit India**, launched in Bombay with the call **Do or Die**.\n" +
        "- **Subhas Chandra Bose** took over the **Indian National Army** (Azad Hind Fauj) in **1943** in Southeast Asia and gave the call **Dilli Chalo**. Mohan Singh had first formed it in 1942.\n" +
        "- **1947**: the **Mountbatten Plan** (3 June) divided British India. The boundary, the **Radcliffe Line**, was drawn by commissions under **Sir Cyril Radcliffe** and announced on **17 August 1947**.",
      table: {
        columns: ["Year", "Event", "Remember for"],
        rows: [
          { cells: ["1917", "Champaran satyagraha", "Indigo farmers of Bihar"] },
          { cells: ["1919", "Rowlatt Act and Satyagraha", "Detention without trial; Gandhi's Black Act"], pyqExampleId: "06d54d18-df0a-401f-88ee-0f19714f7783" },
          { cells: ["1919", "Jallianwala Bagh", "General Dyer, Amritsar"] },
          { cells: ["1920 to 1922", "Non-Cooperation", "Ended after Chauri Chaura"] },
          { cells: ["1930", "Dandi March", "Civil Disobedience begins"] },
          { cells: ["1942", "Quit India", "Do or Die"] },
          { cells: ["1943", "Bose leads the INA", "Dilli Chalo"], pyqExampleId: "645b2168-ddd0-422b-896e-90d3d6804af0" },
          { cells: ["1947", "Radcliffe Line", "Boundary of India and Pakistan"] },
        ],
      },
      pyqExampleId: "04a4d025-82e8-4a35-9057-3e378857d204",
      selfCheckExample: {
        prompt: "Put these in order of time: Quit India, Non-Cooperation, the Dandi March.",
        steps: ["Non-Cooperation ran from 1920 to 1922.", "The Dandi March came in 1930.", "Quit India was launched in 1942."],
        answer: "Non-Cooperation, the Dandi March, Quit India",
      },
      practiceSet: [
        { prompt: "Which event made Gandhi call off the Non-Cooperation movement in 1922?", answer: "The violence at Chauri Chaura" },
        { prompt: "On which date was the Quit India movement launched?", answer: "8 August 1942" },
        { prompt: "Which British officer ordered the firing at Jallianwala Bagh in 1919?", answer: "General Dyer" },
        { prompt: "What was the call Subhas Chandra Bose gave to the Indian National Army?", answer: "Dilli Chalo" },
        { prompt: "Which farmers did Gandhi take up at Champaran in 1917?", answer: "The indigo farmers" },
      ],
      traps: [
        {
          title: "The Hilton Young Commission was about money",
          body: "The **Hilton Young Commission** (1926) reported on Indian currency. The boundary of 1947 was drawn by the **Radcliffe** commissions.",
        },
        {
          title: "Bose did not found the INA",
          body: "The INA was first formed by **Mohan Singh** in 1942. **Subhas Bose** took it over and revived it in **1943**.",
        },
        {
          title: "The Rowlatt Act is of 1919, not 1915",
          body: "The **Defence of India Act** was a wartime law of **1915**. The Act Gandhi fought in **1919** was the **Rowlatt Act**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmofr-after",
      name: "India after 1947",
      intuition:
        "Questions on India after 1947 ask either who was Prime Minister in a given span or the year of a big event. Learn the Prime Ministers in order and a short list of dates.",
      definition:
        "Prime Ministers in order (acting ones left out):\n" +
        "- **Jawaharlal Nehru** (1947 to 1964), then **Lal Bahadur Shastri** (1964 to 1966).\n" +
        "- **Indira Gandhi** (1966 to 1977), then **Morarji Desai** (1977 to 1979), the first Prime Minister from outside the Congress, then **Charan Singh** (1979 to 1980).\n" +
        "- **Indira Gandhi** again (1980 to 1984), then **Rajiv Gandhi** (1984 to 1989).\n" +
        "- **V.P. Singh** (1989 to 1990), **Chandra Shekhar** (1990 to 1991), **P.V. Narasimha Rao** (1991 to 1996), whose government began the **economic reforms of 1991**.\n" +
        "- **Atal Bihari Vajpayee** (briefly in 1996, then 1998 to 2004), **Manmohan Singh** (2004 to 2014). **Narendra Modi** took office in **2014**.\n" +
        "- **Gulzarilal Nanda** was acting Prime Minister twice, in **1964** and **1966**.\n\n" +
        "Events: the Constitution came into force on **26 January 1950**; the first general election was held in **1951 to 1952**; the **Emergency** ran from **1975 to 1977**; the first nuclear test at **Pokhran** was in **1974**; the **Bhopal gas tragedy**, a leak of methyl isocyanate from the Union Carbide plant, happened on the night of **2 to 3 December 1984**.",
      table: {
        columns: ["Prime Minister", "Years"],
        rows: [
          { cells: ["Jawaharlal Nehru", "1947 to 1964"] },
          { cells: ["Lal Bahadur Shastri", "1964 to 1966"] },
          { cells: ["Indira Gandhi", "1966 to 1977 and 1980 to 1984"] },
          { cells: ["Morarji Desai", "1977 to 1979"] },
          { cells: ["Charan Singh", "1979 to 1980"] },
          { cells: ["Rajiv Gandhi", "1984 to 1989"] },
          { cells: ["P.V. Narasimha Rao", "1991 to 1996"] },
          { cells: ["Manmohan Singh", "2004 to 2014"] },
        ],
      },
      pyqExampleId: "1432fac2-9c4d-4bb0-aa7e-11db9ad549cb",
      selfCheckExample: {
        prompt: "Who was the first Prime Minister of India from outside the Congress?",
        steps: ["Every Prime Minister up to 1977 came from the Congress.", "After the Emergency, the Janata Party won and Morarji Desai became Prime Minister."],
        answer: "Morarji Desai",
      },
      practiceSet: [
        { prompt: "In which year was the Emergency declared in India?", answer: "1975" },
        { prompt: "Who followed Jawaharlal Nehru as Prime Minister in 1964?", answer: "Lal Bahadur Shastri" },
        { prompt: "Which gas leaked from the Union Carbide plant at Bhopal?", answer: "Methyl isocyanate" },
        { prompt: "In which year did India carry out its first nuclear test at Pokhran?", answer: "1974" },
        { prompt: "Who was Prime Minister of India from 2004 to 2014?", answer: "Manmohan Singh" },
      ],
      traps: [
        {
          title: "Rao, not Rajiv, in the early 1990s",
          body: "**Rajiv Gandhi**'s term ended in **1989**. The Prime Minister from **1991 to 1996** was **P.V. Narasimha Rao**.",
        },
        {
          title: "Nanda only acted",
          body: "**Gulzarilal Nanda** filled in for a few weeks after Nehru (1964) and after Shastri (1966). He never served a full term.",
        },
        {
          title: "Bhopal is 1984, the year of two shocks",
          body: "The **Bhopal gas leak** was in December **1984**, a few weeks after Indira Gandhi's death in October of the same year. Tie the two together and the year stays fixed.",
        },
      ],
    },
  ],
};
