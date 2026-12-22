import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HMO_NATIONALISM_NOTE: SubtopicNote = {
  subtopicName: "Early Nationalism and Revolutionaries",
  title: "Early Nationalism and Revolutionaries",
  oneLineDefinition:
    "The Congress from 1885 and its Moderate leaders, the Extremists and the Swadeshi movement against the Partition of Bengal, and the revolutionaries at home and abroad up to 1930.",
  whyItMatters:
    "Twenty-three questions in the bank, the most of any page here: 13 from the June shifts and ten from the May shifts, with 15 EASY and eight MODERATE. RRB keeps asking the same contrast: Moderates used petitions, Extremists used boycott and swadeshi, revolutionaries used force. Sort an option into one of those three and you can usually reject it at once.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhmona-moderates",
      name: "The Congress and the Moderates (1885 to 1905)",
      intuition:
        "Before 1885, educated Indians had built local associations in Poona, Calcutta and London. The Congress brought them together. " +
        "Its early leaders trusted British fair play and asked for reform by argument, which is why they are called Moderates.",
      definition:
        "Before and after 1885:\n" +
        "- **East India Association**, London, **1866**: **Dadabhai Naoroji**.\n" +
        "- **Poona Sarvajanik Sabha**, **1870**: **M. G. Ranade** and others.\n" +
        "- **Indian Association**, Calcutta, **1876**: **Surendranath Banerjee** and Ananda Mohan Bose.\n" +
        "- **Indian National Congress**, **December 1885**, **Bombay**: founded with the help of **A. O. Hume**, a retired British civil servant; **72 delegates**; first president **W. C. Bonnerjee**. Second session Calcutta 1886 (**Dadabhai Naoroji**), third Madras 1887 (**Badruddin Tyabji**, the first Muslim president).\n" +
        "- **Moderates**: Naoroji, **Gokhale**, **Pherozeshah Mehta**, Surendranath Banerjee. Their method was constitutional: **prayers, petitions, memoranda and speeches**, for reform step by step.\n" +
        "- **Naoroji's Drain Theory**: **Poverty and Un-British Rule in India (1901)** argued that British rule drained India's wealth.\n" +
        "- **Gokhale** gave evidence before the **Welby Commission (1897)** on Indian expenditure and was **Gandhi's political guru**.",
      table: {
        columns: ["Fact", "Year", "Name"],
        rows: [
          { cells: ["Poona Sarvajanik Sabha", "1870", "M. G. Ranade"], pyqExampleId: "92b0ce7f-a44e-4147-ba6a-04e7a2c49ffa" },
          { cells: ["Indian Association, Calcutta", "1876", "Surendranath Banerjee"] },
          { cells: ["Third Congress session, Madras", "1887", "Badruddin Tyabji, first Muslim president"] },
          { cells: ["Gokhale before the Welby Commission", "1897", "Gopal Krishna Gokhale"], pyqExampleId: "d24c940d-8241-4f34-80bf-dcb77a2dfc87" },
          { cells: ["Poverty and Un-British Rule in India", "1901", "Dadabhai Naoroji"], pyqExampleId: "565d1ffb-acd4-46c9-9072-680a78251be8" },
        ],
      },
      pyqExampleId: "d0b9de1f-b77f-4324-9fca-19b5cd1ad80c",
      selfCheckExample: {
        prompt: "Who presided over the second and the third sessions of the Congress?",
        steps: [
          "The second session met at Calcutta in 1886 under Dadabhai Naoroji.",
          "The third met at Madras in 1887 under Badruddin Tyabji.",
        ],
        answer: "Dadabhai Naoroji (1886) and Badruddin Tyabji (1887).",
      },
      practiceSet: [
        { prompt: "Who founded the Indian Association in Calcutta in 1876?", answer: "Surendranath Banerjee, with Ananda Mohan Bose" },
        { prompt: "Which retired British civil servant helped found the Indian National Congress?", answer: "A. O. Hume" },
        { prompt: "Whom did Gandhi call his political guru?", answer: "Gopal Krishna Gokhale" },
        { prompt: "Which methods did the Moderates use to seek reform?", answer: "Constitutional ones: prayers, petitions, memoranda and speeches" },
        { prompt: "Which association did Dadabhai Naoroji found in London in 1866?", answer: "The East India Association" },
      ],
      traps: [
        {
          title: "Hume founded, others presided",
          body: "**A. O. Hume** helped found the Congress but never presided over its first session. Naoroji presided over the **second** (1886), not the first.",
        },
        {
          title: "Tilak was not a founder",
          body: "**Tilak** joined the Congress a few years after 1885 and led its Extremist wing. Founding-member options include Hume, Naoroji, Wacha and Bonnerjee, not Tilak.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmona-extremists",
      name: "Extremists, Partition and Swadeshi (1905 to 1919)",
      intuition:
        "By 1905 younger leaders had lost patience with petitions. When Curzon split Bengal, they answered with boycott and swadeshi, and they named swaraj as the goal. " +
        "The quarrel with the Moderates split the Congress for nine years.",
      definition:
        "The main events:\n" +
        "- **Extremist leaders**: **Lal, Bal, Pal** (**Lala Lajpat Rai**, **Bal Gangadhar Tilak**, **Bipin Chandra Pal**) and **Aurobindo Ghosh**. Tilak said swaraj is my birthright and ran **Kesari** (Marathi) and **Mahratta** (English); he made the **Ganapati (1893)** and **Shivaji (1895)** festivals public; he wrote **Gita Rahasya** in **Mandalay** jail. Aurobindo wrote on **passive resistance**.\n" +
        "- **Partition of Bengal**: announced by **Curzon** in **July 1905**, in force from **16 October 1905**. Officially for easier administration; nationalists saw it as **divide and rule** along religious lines.\n" +
        "- **Swadeshi and boycott** were proclaimed at the **Calcutta Town Hall** on **7 August 1905**; the **Benaras** session (December 1905) endorsed it.\n" +
        "- **Calcutta session, 1906** (Dadabhai Naoroji presiding) named **swaraj** as the goal. The **Muslim League** was founded at **Dhaka** the same year.\n" +
        "- **Surat split, 1907**: the Congress broke into Moderates and Extremists. The **partition was annulled in 1911**. The two wings reunited at **Lucknow in 1916**, the year of the **Lucknow Pact** and of the **Home Rule Leagues** of **Tilak** and **Annie Besant**.",
      table: {
        columns: ["Event", "Year", "Place or name"],
        rows: [
          { cells: ["Ganapati festival made public", "1893", "Tilak"], pyqExampleId: "18eec6b3-5706-44f8-a40b-23d6747bf008" },
          { cells: ["Swadeshi proclaimed", "7 August 1905", "Calcutta Town Hall"], pyqExampleId: "9046bbb0-d37e-4164-97d5-0f4d70fc3e6a" },
          { cells: ["Partition of Bengal in force", "16 October 1905", "Lord Curzon"], pyqExampleId: "70766f5a-b3c1-492c-ae4a-1b93e91dd780" },
          { cells: ["Swaraj named the goal", "1906", "Calcutta session, Naoroji presiding"] },
          { cells: ["Gita Rahasya written", "1908 to 1914", "Tilak, in Mandalay jail"], pyqExampleId: "e232523c-81a1-41a9-b0dd-bee42a17068b" },
          { cells: ["Partition annulled", "1911", "Delhi Durbar"] },
          { cells: ["Congress reunites, Home Rule Leagues", "1916", "Lucknow; Tilak and Annie Besant"] },
        ],
      },
      pyqExampleId: "8073e616-5c1e-4104-831c-9bbd2c86f1b1",
      selfCheckExample: {
        prompt: "Which two leaders started Home Rule Leagues in 1916?",
        steps: [
          "Tilak founded his league in April 1916, working in Maharashtra and Karnataka.",
          "Annie Besant founded hers in September 1916 for the rest of India.",
        ],
        answer: "Bal Gangadhar Tilak and Annie Besant.",
      },
      practiceSet: [
        { prompt: "In which year was the Partition of Bengal annulled?", answer: "1911" },
        { prompt: "Who presided over the Calcutta session of 1906 that named swaraj as the goal?", answer: "Dadabhai Naoroji" },
        { prompt: "Who were Lal, Bal and Pal?", answer: "Lala Lajpat Rai, Bal Gangadhar Tilak and Bipin Chandra Pal" },
        { prompt: "In which city was the Muslim League founded in 1906?", answer: "Dhaka" },
        { prompt: "Which two newspapers did Tilak run?", answer: "Kesari (Marathi) and Mahratta (English)" },
      ],
      traps: [
        {
          title: "Split at Surat, reunion at Lucknow",
          body: "The Congress split at **Surat (1907)** and came together again at **Lucknow (1916)**. Calcutta and Lahore are the decoys.",
        },
        {
          title: "Proclaimed at the Town Hall, endorsed at Benaras",
          body: "Swadeshi was **proclaimed** at the **Calcutta Town Hall** in August 1905. The **Benaras** session in December only endorsed it.",
        },
        {
          title: "Phases by year",
          body: "Moderate phase **1885 to 1905**, Extremist phase **1905 to 1919**, Gandhian phase **from 1920**. A question on the Extremist phase wants 1905 to 1919.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmona-revolution",
      name: "Revolutionaries at home and abroad",
      intuition:
        "A third stream gave up on both petitions and boycott and turned to bombs and guns. It worked through secret societies in Maharashtra, Bengal and the United Provinces, and through groups of Indians in London and America.",
      definition:
        "Groups and actions in time order:\n" +
        "- **Anushilan Samiti**, Bengal, **1902**.\n" +
        "- **Abhinav Bharat**, **1904**: **V. D. Savarkar** and his brother **Ganesh Savarkar**, growing out of the Mitra Mela.\n" +
        "- **India House**, London, **1905**: **Shyamji Krishna Varma**.\n" +
        "- **Muzaffarpur, 1908**: **Khudiram Bose** and **Prafulla Chaki** threw a bomb at a carriage they took to be Kingsford's.\n" +
        "- **Bomb at Lord Hardinge**, Delhi, **1912**: planned by **Rash Behari Bose** and **Sachindranath Sanyal**.\n" +
        "- **Ghadar Party**, **San Francisco**, **1913**: **Lala Har Dayal** and **Sohan Singh Bhakna**.\n" +
        "- **Hindustan Republican Association (HRA)**, Kanpur, **1924**: Sachindranath Sanyal, **Ram Prasad Bismil** and others. Its men carried out the **Kakori train action (1925)**, with **Ashfaqulla Khan** among them.\n" +
        "- In **1928**, at **Feroz Shah Kotla** in Delhi, the HRA became the **Hindustan Socialist Republican Association (HSRA)** under **Chandrashekhar Azad** and **Bhagat Singh**. Bhagat Singh and **Batukeshwar Dutt** threw bombs in the **Central Legislative Assembly** in **1929**.\n" +
        "- **Chittagong armoury raid**, **April 1930**: **Surya Sen** (Masterda).",
      table: {
        columns: ["Group or action", "Year", "Leaders"],
        rows: [
          { cells: ["Abhinav Bharat", "1904", "V. D. and Ganesh Savarkar"], pyqExampleId: "49004b2e-c1ca-463e-9a04-55657a11cb00" },
          { cells: ["India House, London", "1905", "Shyamji Krishna Varma"] },
          { cells: ["Muzaffarpur bomb", "1908", "Khudiram Bose, Prafulla Chaki"] },
          { cells: ["Bomb at Lord Hardinge, Delhi", "1912", "Rash Behari Bose, Sachindranath Sanyal"], pyqExampleId: "7e7a0fda-8a80-43f5-b153-28fd2213b1d2" },
          { cells: ["Ghadar Party, San Francisco", "1913", "Lala Har Dayal, Sohan Singh Bhakna"] },
          { cells: ["Hindustan Republican Association", "1924", "Sanyal, Ram Prasad Bismil"], pyqExampleId: "3f429699-153a-46e6-aeb2-6c8c4d66c317" },
          { cells: ["Kakori train action", "1925", "Bismil, Ashfaqulla Khan (HRA)"], pyqExampleId: "b9d60f5c-dcaf-4757-b63b-5f3c8fe87f22" },
          { cells: ["Bombs in the Central Legislative Assembly", "1929", "Bhagat Singh, Batukeshwar Dutt"] },
        ],
      },
      pyqExampleId: "8e76bf28-17f1-49fc-9213-d98a546982b9",
      selfCheckExample: {
        prompt: "What did the Hindustan Republican Association rename itself in 1928, and where was that decided?",
        steps: [
          "The young members under Azad and Bhagat Singh wanted socialism in the name.",
          "At a meeting at Feroz Shah Kotla in Delhi it became the Hindustan Socialist Republican Association.",
        ],
        answer: "The Hindustan Socialist Republican Association (HSRA), at Feroz Shah Kotla, Delhi.",
      },
      practiceSet: [
        { prompt: "Who founded India House in London in 1905?", answer: "Shyamji Krishna Varma" },
        { prompt: "In which city was the Ghadar Party founded in 1913?", answer: "San Francisco" },
        { prompt: "Who threw bombs in the Central Legislative Assembly in 1929?", answer: "Bhagat Singh and Batukeshwar Dutt" },
        { prompt: "Which two revolutionaries threw a bomb at Muzaffarpur in 1908?", answer: "Khudiram Bose and Prafulla Chaki" },
      ],
      traps: [
        {
          title: "HRA before HSRA",
          body: "The **Kakori** action of **1925** was the **HRA's**. The word Socialist was added only in **1928**, so an HSRA option for Kakori is wrong.",
        },
        {
          title: "Savarkar's society, Krishna Varma's house",
          body: "**Abhinav Bharat** was founded by **Savarkar**. **Shyamji Krishna Varma** founded **India House** in London, where Savarkar later lived.",
        },
      ],
    },
  ],
};
