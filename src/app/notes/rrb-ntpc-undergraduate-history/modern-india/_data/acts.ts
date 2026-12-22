import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HMO_ACTS_NOTE: SubtopicNote = {
  subtopicName: "British Administration, Acts and Legislation",
  title: "British Administration, Acts and Legislation",
  oneLineDefinition:
    "The Acts that shaped British rule, from the Regulating Act to the Government of India Act of 1935, and the measures of Lytton, Ripon and Curzon that Indians remembered.",
  whyItMatters:
    "Ten questions in the bank, eight of them EASY: nine from the June shifts and one from the May shifts. Half of them are about one Act, the Morley-Minto Reforms of 1909, and its separate electorates. The rest pair a measure with its Viceroy. Fix each Act to its year and the options sort themselves.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhmoac-measures",
      name: "Charter Acts and the Viceroys' measures",
      intuition:
        "Parliament controlled the Company through Acts renewed every twenty years, the Charter Acts, and each one cut the Company's trade a little more. " +
        "Later, individual Viceroys passed measures that Indians remembered them for: Lytton for gagging the press, Ripon for freeing it, Curzon for tightening his grip on universities and splitting Bengal.",
      definition:
        "In time order:\n" +
        "- **Regulating Act, 1773**: the Governor of Bengal became **Governor-General of Bengal** (**Warren Hastings** first), and a **Supreme Court** was set up at **Calcutta** (1774).\n" +
        "- **Charter Act, 1813**: ended the Company's **monopoly of trade with India**, keeping only its monopoly of **tea** and **trade with China**; set aside one lakh rupees a year for education.\n" +
        "- **Charter Act, 1833**: the Governor-General of Bengal became **Governor-General of India** (**William Bentinck** first); the Company's trade ended altogether.\n" +
        "- **Charter Act, 1853**: civil service posts opened to **open competition**.\n" +
        "- **Lord Lytton** (1876 to 1880): the **Delhi Durbar of 1877**, the **Vernacular Press Act, 1878** (aimed at Indian-language papers; English papers were left out, and it was called the Gagging Act) and the **Arms Act, 1878** (Indians needed a licence to carry arms).\n" +
        "- **Lord Ripon** (1880 to 1884): **repealed the Press Act in 1882**, began **local self-government (1882)**, and backed the **Ilbert Bill (1883)**.\n" +
        "- **Lord Curzon** (1899 to 1905): the **Indian Universities Act, 1904** (more official control of universities) and the **Partition of Bengal, 1905**.",
      table: {
        columns: ["Measure", "Year", "Name to remember", "What it did"],
        rows: [
          { cells: ["Regulating Act", "1773", "Warren Hastings, first Governor-General", "Supreme Court at Calcutta"] },
          { cells: ["Charter Act", "1813", "Parliament", "Trade monopoly ended, except tea and China"], pyqExampleId: "b5a8d4e4-aa08-4876-af3b-59af390adce7" },
          { cells: ["Charter Act", "1833", "William Bentinck, first Governor-General of India", "Company's trade ended"] },
          { cells: ["Vernacular Press Act", "1878", "Lord Lytton", "Curbed Indian-language papers"], pyqExampleId: "ccf031f2-c04b-46fa-97ee-63c4f813d07d" },
          { cells: ["Arms Act", "1878", "Lord Lytton", "Licence needed to carry arms"], pyqExampleId: "633dae3b-7c0f-4024-90ee-92ea26d99747" },
          { cells: ["Press Act repealed, local self-government", "1882", "Lord Ripon", "Elected local boards"] },
          { cells: ["Indian Universities Act", "1904", "Lord Curzon", "Official control of universities"], pyqExampleId: "339f9662-195a-4a58-bdff-be4aa8865bfa" },
        ],
      },
      pyqExampleId: "0f540690-631e-4d8d-83c3-fc7a8ae5d188",
      selfCheckExample: {
        prompt: "Which Charter Act turned the Governor-General of Bengal into the Governor-General of India, and who first held the new title?",
        steps: [
          "The 1813 Act dealt with trade; the 1853 Act with the civil services.",
          "The 1833 Act made the change, and William Bentinck was the first Governor-General of India.",
        ],
        answer: "The Charter Act of 1833; William Bentinck.",
      },
      practiceSet: [
        { prompt: "Which Viceroy began local self-government in 1882?", answer: "Lord Ripon" },
        { prompt: "Which Act set up a Supreme Court at Calcutta?", answer: "The Regulating Act of 1773" },
        { prompt: "Which Charter Act opened the civil services to open competition?", answer: "The Charter Act of 1853" },
        { prompt: "Which Viceroy carried out the Partition of Bengal in 1905?", answer: "Lord Curzon" },
        { prompt: "Which Viceroy held the Delhi Durbar of 1877?", answer: "Lord Lytton" },
      ],
      traps: [
        {
          title: "1813 is not 1833",
          body: "The **1813** Act ended the trade monopoly but kept **tea and China**. The **1833** Act ended the Company's trade completely. An option of 1833 for the first monopoly to go is wrong.",
        },
        {
          title: "Lytton gagged, Ripon freed",
          body: "**Lytton** passed the Vernacular Press Act and the Arms Act; **Ripon** repealed the Press Act in **1882**. Curzon came twenty years later.",
        },
        {
          title: "English papers were not covered",
          body: "The Vernacular Press Act hit only **Indian-language** newspapers. An option saying it targeted English papers, or all papers, is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmoac-councils",
      name: "Councils Acts and constitutional reforms",
      intuition:
        "After 1857 the British let Indians into the law-making councils a step at a time. Each Act opened the door a little wider, and each is named for its year or for the two men behind it.",
      definition:
        "The steps:\n" +
        "- **Indian Councils Act, 1861** (**Lord Canning**): Indians were **nominated** to the councils as non-official members. There was **no election**.\n" +
        "- **Indian Councils Act, 1892** (**Lord Lansdowne**): **indirect election** of some members; the councils could **discuss the budget**.\n" +
        "- **Morley-Minto Reforms, Indian Councils Act 1909** (**John Morley**, Secretary of State; **Lord Minto**, Viceroy): councils enlarged, members could discuss the budget and ask supplementary questions, **separate electorates for Muslims** (asked for by the **Simla Deputation of 1906**, led by the **Aga Khan**), and **Satyendra Prasanna Sinha** became the first Indian on the Viceroy's Executive Council.\n" +
        "- **Montagu-Chelmsford Reforms, 1919** (**Lord Chelmsford**): **dyarchy** in the provinces and a two-house central legislature.\n" +
        "- **Government of India Act, 1935** (**Lord Willingdon**): **provincial autonomy**, a Federal Court, and a planned all-India federation that never came about.",
      table: {
        columns: ["Act", "Year", "Viceroy", "Main change"],
        rows: [
          { cells: ["Indian Councils Act", "1861", "Lord Canning", "Indians nominated, no election"] },
          { cells: ["Indian Councils Act", "1892", "Lord Lansdowne", "Indirect election, budget discussed"] },
          { cells: ["Morley-Minto Reforms", "1909", "Lord Minto", "Separate electorates for Muslims"], pyqExampleId: "863d3d89-f177-4e1b-bdf5-4c461b8d1cc1" },
          { cells: ["Montagu-Chelmsford Reforms", "1919", "Lord Chelmsford", "Dyarchy in the provinces"] },
          { cells: ["Government of India Act", "1935", "Lord Willingdon", "Provincial autonomy"] },
        ],
      },
      pyqExampleId: "c6923803-109d-44c4-a6b1-bd9b02062a21",
      selfCheckExample: {
        prompt: "Which Act brought dyarchy to the provinces, and which later Act replaced it with provincial autonomy?",
        steps: [
          "Dyarchy, the split of provincial subjects between ministers and officials, came with the Montagu-Chelmsford Reforms.",
          "Provincial autonomy came with the Government of India Act of 1935.",
        ],
        answer: "The Act of 1919 brought dyarchy; the Act of 1935 replaced it.",
      },
      practiceSet: [
        { prompt: "Which Act of 1892 let the councils discuss the budget?", answer: "The Indian Councils Act, 1892" },
        { prompt: "Who was Secretary of State for India in the Morley-Minto Reforms?", answer: "John Morley" },
        { prompt: "Which deputation of 1906 asked Lord Minto for separate electorates for Muslims?", answer: "The Simla Deputation, led by the Aga Khan" },
        { prompt: "Under which Viceroy was the Indian Councils Act of 1861 passed?", answer: "Lord Canning" },
      ],
      traps: [
        {
          title: "1909 is not 1919",
          body: "**Separate electorates** came in **1909** (Morley-Minto). **Dyarchy** came in **1919** (Montagu-Chelmsford). RRB offers each year as a decoy for the other.",
        },
        {
          title: "The 1861 Act had no election",
          body: "In **1861** Indians were only **nominated**. Indirect election began in **1892**, and separate electorates in **1909**.",
        },
        {
          title: "Provincial autonomy is 1935",
          body: "Any option crediting **provincial autonomy** to the 1909 or 1919 reforms is wrong: it came with the **Government of India Act, 1935**.",
        },
      ],
    },
  ],
};
