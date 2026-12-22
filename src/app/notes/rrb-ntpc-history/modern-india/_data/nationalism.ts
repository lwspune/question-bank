import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HMO_NATIONALISM_NOTE: SubtopicNote = {
  subtopicName: "Early Nationalism and Revolutionaries",
  title: "Early Nationalism and Revolutionaries",
  oneLineDefinition:
    "The national movement before Gandhi: the associations and early Congress of the Moderates, the Extremists and the Swadeshi movement, the Home Rule Leagues and the Lucknow Pact, and the revolutionaries at home and abroad.",
  whyItMatters:
    "This page holds 18 questions, more than any other here. Nine of them are about the Extremists and Swadeshi, and Tilak alone answers five: his slogan, his arrest in 1908 for Kesari articles, his place among the Extremists and his part in the Lucknow Pact. Three are written as which statement is INCORRECT, so check every option against the tables rather than stopping at the first one that looks right.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhmona-moderates",
      name: "The Moderates and the early Congress",
      intuition:
        "The first nationalists were lawyers, teachers and journalists who believed the British would listen to a reasoned case. They petitioned, wrote and met once a year, and they kept the Congress open to every community.",
      definition:
        "The facts:\n" +
        "- **Indian Association (1876)**, **Calcutta**: founded by **Surendranath Banerjee** and **Ananda Mohan Bose**. The **Poona Sarvajanik Sabha** (1870) was linked with **M. G. Ranade**.\n" +
        "- **Indian National Congress**: first session at **Bombay**, December **1885**, with **A. O. Hume** as its organiser.\n" +
        "- **Moderate methods (1885 to 1905)**: **constitutional** means, petitions, speeches and resolutions, asking for larger councils and more Indians in the services. Their programme was **secular**, with demands common to all Indians.\n" +
        "- **Gopal Krishna Gokhale**: founded the **Servants of India Society** at **Pune** in **1905** to train workers for public service. Its paper, the English daily **The Hitavada**, began at **Nagpur** in **1911**.",
      table: {
        columns: ["Congress session", "Year", "President", "Remembered as"],
        rows: [
          { cells: ["Bombay", "1885", "W. C. Bonnerjee", "First President"] },
          { cells: ["Calcutta", "1886", "Dadabhai Naoroji", "First Parsi President"] },
          { cells: ["Madras", "1887", "Badruddin Tyabji", "First Muslim President"], pyqExampleId: "34fbf9a3-9825-4baf-abac-3c5caac3547e" },
          { cells: ["Allahabad", "1888", "George Yule", "First non-Indian (English) President"] },
        ],
      },
      pyqExampleId: "03587cfd-41e8-4a13-82ec-01fa5ba8d0f1",
      selfCheckExample: {
        prompt: "Which society did Gokhale found in 1905, and which newspaper did it publish?",
        steps: ["Gokhale's society was the Servants of India Society, at Pune.", "Its English daily was The Hitavada, from Nagpur, begun in 1911."],
        answer: "The Servants of India Society; The Hitavada.",
      },
      practiceSet: [
        { prompt: "Who presided over the first session of the Indian National Congress in 1885?", answer: "W. C. Bonnerjee" },
        { prompt: "Who was the first Muslim President of the Indian National Congress?", answer: "Badruddin Tyabji (1887)" },
        { prompt: "With which body is M. G. Ranade linked in Pune?", answer: "The Poona Sarvajanik Sabha" },
        { prompt: "Were petitions and resolutions the method of the Moderates or of the Extremists?", answer: "The Moderates" },
      ],
      traps: [
        {
          title: "Boycott and Swadeshi were not Moderate methods",
          body: "The Moderates asked for **constitutional reforms** by petition. **Boycott**, **Swadeshi** and **national education** were the methods of the Extremists after 1905.",
        },
        {
          title: "The Hitavada was Gokhale's, not the Ghadar party's",
          body: "**The Hitavada** (Nagpur, 1911) was the paper of Gokhale's Servants of India Society. The Ghadar movement's paper was the weekly **Ghadar**, from San Francisco.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmona-extremists",
      name: "The Extremists, Swadeshi and Home Rule",
      intuition:
        "The partition of Bengal in 1905 turned anger into action. Lal, Bal and Pal asked for Swaraj as a right, and Bengal answered with boycott, Indian goods and its own schools. RRB asks which leader had which title, slogan and arrest.",
      definition:
        "The facts:\n" +
        "- **Lal Bal Pal**: **Lala Lajpat Rai** (Punjab, called **Punjab Kesari**, the **Lion of Punjab**), **Bal Gangadhar Tilak** (Maharashtra, called **Lokmanya**) and **Bipin Chandra Pal** (Bengal).\n" +
        "- **Tilak**: the slogan **Swaraj is my birthright and I shall have it**; the papers **Kesari** (Marathi) and **Mahratta** (English). In **1908** he was convicted of sedition for Kesari articles and sent to **Mandalay** jail till 1914.\n" +
        "- **Swadeshi movement (from 1905)**: boycott of British goods and national education. The **Bengal National College** (1906) had **Aurobindo Ghose** as principal. In **Barisal**, **Ashwini Kumar Dutt** ran the **Swadesh Bandhab Samiti**.\n" +
        "- **Home Rule Leagues (1916)**: one by **Tilak** (April) and one by **Annie Besant** (September).\n" +
        "- **Lucknow Pact (1916)**: the Congress and the Muslim League agreed on joint demands, brought about chiefly by **Tilak** and **Muhammad Ali Jinnah**.",
      table: {
        columns: ["Leader", "Title or slogan", "Linked with"],
        rows: [
          { cells: ["Bal Gangadhar Tilak", "Swaraj is my birthright", "Kesari, Home Rule League, Lucknow Pact"], pyqExampleId: "2bdebd4a-36fc-44c8-9e81-ae4a707f5aaf" },
          { cells: ["Lala Lajpat Rai", "Punjab Kesari, the Lion of Punjab", "Punjab"], pyqExampleId: "d92cd347-1eb3-4aa6-a55c-ab3e9f0a282f" },
          { cells: ["Bipin Chandra Pal", "The third of Lal Bal Pal", "Bengal"] },
          { cells: ["Ashwini Kumar Dutt", "Swadeshi leader of Barisal", "Swadesh Bandhab Samiti"], pyqExampleId: "72d4f662-5c6d-4048-bc9b-de083fd7f9a8" },
          { cells: ["Annie Besant", "Home Rule League, 1916", "Madras"] },
        ],
      },
      pyqExampleId: "eb8292d5-9dd5-4da2-94c0-34b9ad05497f",
      selfCheckExample: {
        prompt: "Name the two leaders who started Home Rule Leagues in 1916.",
        steps: ["Tilak began his league in Maharashtra in April 1916.", "Annie Besant began hers from Madras in September 1916."],
        answer: "Bal Gangadhar Tilak and Annie Besant.",
      },
      practiceSet: [
        { prompt: "Which jail was Tilak sent to after his conviction in 1908?", answer: "Mandalay, in Burma" },
        { prompt: "Who was the first principal of the Bengal National College?", answer: "Aurobindo Ghose" },
        { prompt: "Which Extremist leader was known as Lokmanya?", answer: "Bal Gangadhar Tilak" },
        { prompt: "In which language was Tilak's paper Kesari published?", answer: "Marathi" },
      ],
      traps: [
        {
          title: "Lion of Punjab is Lajpat Rai",
          body: "**Punjab Kesari** means the Lion of Punjab and is **Lala Lajpat Rai**. Tilak's own paper was called **Kesari**, so the two get crossed: the title is Lajpat Rai's, the paper is Tilak's.",
        },
        {
          title: "Home Rule was not Aurobindo's",
          body: "The Home Rule Leagues were **Tilak's** and **Annie Besant's**. Aurobindo is the Swadeshi principal and later a revolutionary, never a Home Rule founder.",
        },
        {
          title: "Gokhale was dead by the Lucknow Pact",
          body: "Gokhale died in **1915**. Any option naming him as a maker of the Lucknow Pact of **1916** can be struck out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmona-revolutionaries",
      name: "The revolutionaries at home and abroad",
      intuition:
        "Some nationalists gave up petitions and speeches for secret societies and arms. Savarkar wrote their history, Indians in America founded a party to send men home, and a train robbery near Lucknow ended in four hangings.",
      definition:
        "The facts:\n" +
        "- **V. D. Savarkar**: founded **Abhinav Bharat** (1904) and wrote **The Indian War of Independence 1857** (1909), which called the revolt a national war. The British banned it.\n" +
        "- **Anushilan Samiti** (Bengal, 1902): founded by **Pramathanath Mitra** and others; **Jugantar** grew out of it.\n" +
        "- **Ghadar Party (1913)**, **San Francisco**: led by **Lala Har Dayal** and **Sohan Singh Bhakna**, with the weekly paper **Ghadar**. Its plan for a rising in February 1915 failed.\n" +
        "- **Kakori train robbery (9 August 1925)**: by the Hindustan Republican Association. **Ram Prasad Bismil**, **Ashfaqulla Khan**, **Rajendra Lahiri** and **Roshan Singh** were **hanged**; **Sachindra Nath Bakshi** got **transportation for life**.",
      table: {
        columns: ["Person or group", "Year", "What to link"],
        rows: [
          { cells: ["V. D. Savarkar", "1909", "The Indian War of Independence 1857; Abhinav Bharat"], pyqExampleId: "67e143d9-8c83-4242-9d4c-c9e856481235" },
          { cells: ["Anushilan Samiti", "1902", "Pramathanath Mitra, Bengal"] },
          { cells: ["Ghadar Party", "1913", "San Francisco; Har Dayal, Sohan Singh Bhakna"], pyqExampleId: "adcad25b-5ae5-4c66-9ef8-1add5226b84e" },
          { cells: ["Kakori case", "1925", "Four hanged, Sachindra Nath Bakshi sent for life"], pyqExampleId: "b246c006-906a-4347-ac13-6334c7a1bebc" },
        ],
      },
      pyqExampleId: "b246c006-906a-4347-ac13-6334c7a1bebc",
      selfCheckExample: {
        prompt: "In which city was the Ghadar Party founded, and what was its paper called?",
        steps: ["The party was founded by Indians on the west coast of the United States, in San Francisco, in 1913.", "Its paper was the weekly Ghadar."],
        answer: "San Francisco; the Ghadar.",
      },
      practiceSet: [
        { prompt: "Which secret society did V. D. Savarkar found in 1904?", answer: "Abhinav Bharat" },
        { prompt: "Which organisation carried out the Kakori train robbery of 1925?", answer: "The Hindustan Republican Association" },
        { prompt: "Which revolutionary group grew out of the Anushilan Samiti?", answer: "Jugantar" },
      ],
      traps: [
        {
          title: "The 1857 book is Savarkar's",
          body: "**The Indian War of Independence 1857** was written by **V. D. Savarkar** in 1909. Do not confuse it with Nehru's or Gandhi's writings, which RRB puts beside it.",
        },
        {
          title: "Not everyone in the Kakori case was hanged",
          body: "Four men were hanged. **Sachindra Nath Bakshi** was sentenced to transportation for life, so a NOT-sentenced-to-death question has him as the answer.",
        },
      ],
    },
  ],
};
