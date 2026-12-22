import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_NI_EARLY_NOTE: SubtopicNote = {
  subtopicName: "Early Nationalism and the Partition of Bengal",
  title: "Early Nationalism and the Partition of Bengal",
  oneLineDefinition:
    "Before Gandhiji, the Congress (founded 1885) asked for reforms through petitions; the partition of Bengal in 1905 sparked the Swadeshi movement, and the Muslim League, separate electorates and the Ghadar Party followed.",
  whyItMatters:
    "10 questions, the joint biggest page of the chapter: two in 2024, four in 2025 and four in 2026. Eight are MCQs on a year, a founder or a place: the Muslim League, the Ilbert Bill, the Ghadar Party, the Morley-Minto Reforms and the end of the partition. Two are written answers: why the Congress was set up (2025) and how people reacted to the partition of Bengal (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxni-congress-birth",
      name: "Why the Indian National Congress was set up",
      intuition:
        "Educated Indians of the 1870s and 1880s felt cheated three ways: their country's wealth was drained, they were treated as lesser than Europeans, and harsh laws gagged their newspapers. Small local associations already existed. What was missing was one body that spoke for the whole country. The Congress filled that gap.",
      definition:
        "- **Economic anger:** British rule drained India's wealth and ruined its crafts.\n" +
        "- **Racial insult:** the **Ilbert Bill (1883)**, brought under **Lord Ripon**, would have let Indian judges try Europeans. Europeans protested so hard that it was watered down, and Indians saw how unequal they were.\n" +
        "- **Harsh laws under Lord Lytton:** the **Vernacular Press Act (1878)** gagged Indian-language newspapers and the **Arms Act (1878)** stopped Indians from keeping arms.\n" +
        "- **New awareness:** Western education, newspapers and earlier associations had spread political ideas.\n" +
        "- **The result:** the **Indian National Congress** met first in **Bombay in December 1885**, with the help of **A. O. Hume**; **W. C. Bonnerjee** was its first president and 72 delegates came.\n" +
        "- **Moderates (about 1885 to 1905):** Dadabhai Naoroji, Pherozeshah Mehta, Gopal Krishna Gokhale and Surendranath Banerjee. They trusted British fair play and used petitions, speeches and resolutions.\n" +
        "- **Extremists:** Bal Gangadhar Tilak, Lala Lajpat Rai and Bipin Chandra Pal (Lal, Bal, Pal). They wanted bolder action; Tilak said 'Swaraj is my birthright and I shall have it'.",
      formula: {
        label: "A written answer on the circumstances",
        latex: "\\text{economic drain} + \\text{racial insult} + \\text{harsh laws} + \\text{new awareness} \\rightarrow \\text{Congress, 1885}",
      },
      authoredExample: {
        prompt: "Name two moderate and two extremist leaders of the early Congress, and say how the two groups differed in their methods.",
        steps: [
          "Moderates: Dadabhai Naoroji and Gopal Krishna Gokhale (also Pherozeshah Mehta, Surendranath Banerjee).",
          "Extremists: Bal Gangadhar Tilak and Lala Lajpat Rai (also Bipin Chandra Pal).",
          "Moderates believed in British fair play and asked for reforms through petitions, speeches and resolutions.",
          "Extremists wanted self-rule and bolder action: boycott, swadeshi and mass protest.",
        ],
        answer: "Moderates (Naoroji, Gokhale) used petitions and trusted British justice; extremists (Tilak, Lajpat Rai) demanded swaraj through boycott and mass action",
      },
      selfCheckExample: {
        prompt: "What was the Vernacular Press Act, and under which viceroy was it passed?",
        steps: [
          "It was passed in 1878, when Lord Lytton was viceroy.",
          "It controlled newspapers printed in Indian languages, so they could not criticise the government freely.",
        ],
        answer: "A law of 1878 under Lord Lytton that gagged Indian-language newspapers",
      },
      practiceSet: [
        { prompt: "Who was the first president of the Indian National Congress?", answer: "W. C. Bonnerjee" },
        { prompt: "Which Englishman helped to found the Congress in 1885?", answer: "A. O. Hume" },
        { prompt: "Which bill of 1883 would have allowed Indian judges to try Europeans?", answer: "The Ilbert Bill, brought under Lord Ripon" },
      ],
      pyqExampleId: "1489040b-c27a-4e42-973c-66261299a35e",
      traps: [
        {
          title: "Ilbert Bill placed under Lord Curzon or Lytton",
          body: "The Ilbert Bill came in 1883 under Lord Ripon. Lord Lytton is the viceroy of the Vernacular Press Act (1878); Lord Curzon partitioned Bengal.",
        },
        {
          title: "Lala Lajpat Rai called a moderate",
          body: "Lajpat Rai, Tilak and Bipin Chandra Pal were extremists. Pherozeshah Mehta, Gokhale and Naoroji were moderates.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxni-bengal-swadeshi",
      name: "The partition of Bengal and the Swadeshi movement",
      intuition:
        "Lord Curzon said Bengal was too big to govern. Indians saw a trick: cut the province so that Hindus and Muslims would sit on two sides of a line and the national movement would weaken. Instead of weakening, the movement grew louder than ever.",
      definition:
        "- **Lord Curzon** partitioned Bengal in **1905**; it came into force on **16 October 1905**.\n" +
        "- Indians saw it as **divide and rule**: a way to split Hindus and Muslims and to break the strongest centre of nationalism.\n" +
        "- **Reaction:** the **Swadeshi and Boycott movement**. British cloth and goods were boycotted and burnt; Indian goods, national schools and Indian industries were promoted; huge meetings and processions were held, and 16 October was kept as a day of mourning.\n" +
        "- The protest spread beyond Bengal and was led mostly by the extremists.\n" +
        "- **The partition was cancelled in 1911**, announced at the **Delhi Durbar** of King George V; the same year the capital was moved from Calcutta to Delhi.",
      table: {
        columns: ["Year", "Event"],
        rows: [
          { cells: ["1905", "Lord Curzon partitions Bengal; the Swadeshi and Boycott movement begins"], pyqExampleId: "2676238e-b834-40e2-bba3-8dbb81a90e56", noteAmber: "Board 2026 asked what the reaction to the partition was: give boycott, swadeshi, national schools and mass meetings, one a line." },
          { cells: ["1907", "The Congress splits into moderates and extremists at Surat"] },
          { cells: ["1911", "The partition is cancelled at the Delhi Durbar; the capital moves to Delhi"], pyqExampleId: "e5419e9c-23e2-4054-8bf5-90b289df0cdf", noteAmber: "Board 2025 asked the year the partition was annulled." },
        ],
      },
      selfCheckExample: {
        prompt: "Give two things the people did in the Swadeshi movement.",
        steps: [
          "They boycotted and burnt British cloth and goods.",
          "They bought Indian goods and set up national schools.",
        ],
        answer: "Boycott of British goods, and support for Indian goods and national schools",
      },
      practiceSet: [
        { prompt: "Which viceroy partitioned Bengal?", answer: "Lord Curzon" },
        { prompt: "At which event was the cancellation of the partition announced?", answer: "The Delhi Durbar of 1911" },
        { prompt: "Why did Indians oppose the partition of Bengal?", answer: "They saw it as divide and rule, a plan to split Hindus and Muslims and weaken the national movement" },
      ],
      pyqExampleId: "2676238e-b834-40e2-bba3-8dbb81a90e56",
      traps: [
        {
          title: "Partition and its end mixed up",
          body: "Bengal was divided in 1905 and joined again in 1911. An MCQ offering 1905 for the annulment is the trap.",
        },
        {
          title: "Swadeshi means only buying Indian goods",
          body: "Swadeshi went with boycott: people refused British goods AND built Indian ones, with national schools too. Write both halves in a written answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxni-league-ghadar",
      name: "The Muslim League, separate electorates and the Ghadar Party",
      intuition:
        "The British answered the Swadeshi storm in two ways: they gave Muslims their own voting lists, which kept the communities apart, and they jailed the bold. Some Indians abroad decided that only an armed revolt could end British rule.",
      definition:
        "- **All India Muslim League:** founded at **Dhaka in 1906**, under the leadership of **Nawab Salimullah Khan** of Dhaka. Muhammad Ali Jinnah joined it later, in 1913.\n" +
        "- **Morley-Minto Reforms (Indian Councils Act, 1909):** named after the Secretary of State Morley and the Viceroy Minto. They gave Muslims **separate electorates**: Muslim voters chose Muslim members.\n" +
        "- **Lucknow Pact (1916):** the Congress and the Muslim League agreed to work together.\n" +
        "- **Home Rule Leagues (1916):** started by Tilak and by Annie Besant to demand self-rule.\n" +
        "- **Ghadar Party (1913):** founded at **San Francisco in America** by Indians living there, led by **Lala Har Dayal**, with Sohan Singh Bhakna as its president. Its aim was to overthrow British rule by armed revolt.",
      table: {
        columns: ["Body or reform", "Year", "Where or who", "What it did"],
        rows: [
          { cells: ["All India Muslim League", "1906", "Dhaka; Nawab Salimullah Khan", "Spoke for Muslim political interests"], pyqExampleId: "d991c182-882c-4a6d-aa73-cfef2cfa4bd0", noteAmber: "Board 2024 asked the year it was founded; 2025 asked who founded it." },
          { cells: ["Morley-Minto Reforms", "1909", "Secretary Morley, Viceroy Minto", "Separate electorates for Muslims"], pyqExampleId: "389f5dad-5c8c-4c5a-ab36-c21c9dfb11dd" },
          { cells: ["Ghadar Party", "1913", "San Francisco, America; Lala Har Dayal", "Planned an armed revolt against British rule"], pyqExampleId: "7b50e0a4-74fe-43a8-aee0-74aa1bdcda0b", noteAmber: "Board 2025 asked who founded it; 2026 asked in which country." },
          { cells: ["Lucknow Pact", "1916", "Congress and Muslim League", "The two agreed to work together"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is a separate electorate?",
        steps: [
          "Seats are kept for one community.",
          "Only voters of that community vote for those seats.",
        ],
        answer: "A system in which the members of one community elect their own representatives in separate seats",
      },
      practiceSet: [
        { prompt: "In which city was the All India Muslim League founded?", answer: "Dhaka" },
        { prompt: "Who led the Indians in America who formed the Ghadar Party?", answer: "Lala Har Dayal" },
        { prompt: "Which agreement of 1916 brought the Congress and the Muslim League together?", answer: "The Lucknow Pact" },
      ],
      pyqExampleId: "389f5dad-5c8c-4c5a-ab36-c21c9dfb11dd",
      traps: [
        {
          title: "Jinnah as the founder of the League",
          body: "Jinnah joined the League in 1913. It was founded in 1906 at Dhaka under Nawab Salimullah Khan.",
        },
        {
          title: "Montagu-Chelmsford for separate electorates",
          body: "Separate electorates for Muslims began with the Morley-Minto Reforms of 1909. Montagu-Chelmsford came ten years later and brought dyarchy.",
        },
        {
          title: "Ghadar Party founded in Canada or India",
          body: "Many of its members were Punjabis in Canada and America, but the party was founded at San Francisco in the United States.",
        },
      ],
    },
  ],
};
