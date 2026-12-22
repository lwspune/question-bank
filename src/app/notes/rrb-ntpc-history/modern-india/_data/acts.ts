import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HMO_ACTS_NOTE: SubtopicNote = {
  subtopicName: "British Acts and the Drain of Wealth",
  title: "British Acts and the Drain of Wealth",
  oneLineDefinition:
    "The Acts of the British Parliament that shaped Company and Crown rule, from the Regulating Act of 1773 to the Government of India Act of 1935, and Dadabhai Naoroji's case that British rule drained India's wealth.",
  whyItMatters:
    "This page holds 8 questions and seven of them are EASY. Each Act question names one provision (a Supreme Court, Indian members, separate electorates, dyarchy) and asks which Act brought it, so learn every Act as a year joined to its one headline change.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhmoac-company",
      name: "Acts of the Company years, 1773 to 1858",
      intuition:
        "Parliament did not let the Company rule alone for long. Each Act took a little more control to London, until the Act of 1858 took the whole government from the Company.",
      definition:
        "The headline change of each Act:\n" +
        "- **Regulating Act, 1773**: Parliament's first control over the Company. The Governor of Bengal became the **Governor-General of Bengal** (**Warren Hastings**), and a **Supreme Court** was set up at **Calcutta** in **1774** (first Chief Justice **Elijah Impey**).\n" +
        "- **Pitt's India Act, 1784**: set up the **Board of Control** in London to oversee the Company's political affairs.\n" +
        "- **Charter Act, 1813**: ended the Company's **trade monopoly** in India (it kept tea and the China trade) and set aside one lakh rupees a year for education.\n" +
        "- **Charter Act, 1833**: the Governor-General of Bengal became the **Governor-General of India** (**William Bentinck**); the Company stopped trading.\n" +
        "- **Charter Act, 1853**: separated the law-making and executive work of the council and opened the civil services to **open competition**.\n" +
        "- **Government of India Act, 1858**: passed after the revolt of 1857. It **ended Company rule** and moved the government to the **Crown**, with a **Secretary of State** in London and a **Viceroy** in India (**Canning** was the first).",
      table: {
        columns: ["Act", "Headline change"],
        rows: [
          { cells: ["Regulating Act, 1773", "Governor-General of Bengal; Supreme Court at Calcutta"], pyqExampleId: "8549412a-8b84-4182-8671-976ea03561f2" },
          { cells: ["Pitt's India Act, 1784", "Board of Control"] },
          { cells: ["Charter Act, 1813", "Company's trade monopoly ended"] },
          { cells: ["Charter Act, 1833", "Governor-General of India"] },
          { cells: ["Charter Act, 1853", "Open competition for the civil services"] },
          { cells: ["Government of India Act, 1858", "Rule moved from Company to Crown"], pyqExampleId: "254550f0-37af-497f-97d4-cee5c9216994" },
        ],
      },
      pyqExampleId: "8e928842-ba23-47cb-92f4-caac977c053b",
      selfCheckExample: {
        prompt: "Which Act made Lord William Bentinck the first Governor-General of India, and what title did the post carry before it?",
        steps: [
          "The title changed from Governor-General of Bengal to Governor-General of India.",
          "That change came with the Charter Act of 1833.",
        ],
        answer: "Charter Act, 1833; before it the post was Governor-General of Bengal.",
      },
      practiceSet: [
        { prompt: "Which Act set up the Board of Control?", answer: "Pitt's India Act, 1784" },
        { prompt: "Who was the first Chief Justice of the Supreme Court at Calcutta?", answer: "Sir Elijah Impey" },
        { prompt: "Which Act ended the East India Company's monopoly of trade in India?", answer: "The Charter Act of 1813" },
        { prompt: "Which Act first opened the civil services to open competition?", answer: "The Charter Act of 1853" },
        { prompt: "Who was the first Viceroy of India?", answer: "Lord Canning" },
      ],
      traps: [
        {
          title: "Queen's Proclamation announced the change, the Act made it",
          body: "The transfer of power to the Crown was made by the **Government of India Act, 1858**. Queen Victoria's Proclamation of the same year only announced it to the people of India.",
        },
        {
          title: "Bengal in 1773, India in 1833",
          body: "Warren Hastings was Governor-General **of Bengal** (1773). The first Governor-General **of India** was William Bentinck (1833). The first **Viceroy** was Canning (1858).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmoac-crown",
      name: "Acts of the Crown years, 1861 to 1935",
      intuition:
        "After 1858 the question changes from who controls the Company to how many Indians may sit in the councils. Each Act let in a few more, and each one is remembered by a single new device.",
      definition:
        "The headline change of each Act:\n" +
        "- **Indian Councils Act, 1861**: the Viceroy could **nominate some Indians** as non-official members of his legislative council. This was the first time Indians took part in making laws.\n" +
        "- **Indian Councils Act, 1892**: members could discuss the budget and ask questions; some were chosen by indirect election.\n" +
        "- **Indian Councils Act, 1909** (**Morley-Minto Reforms**): **separate electorates** for Muslims, so only Muslim voters chose Muslim members. Nationalists called it divide and rule.\n" +
        "- **Government of India Act, 1919** (**Montagu-Chelmsford Reforms**): **dyarchy** in the **provinces**, with subjects split into **Reserved** (kept by the governor) and **Transferred** (given to Indian ministers).\n" +
        "- **Government of India Act, 1935**: ended dyarchy in the provinces and gave them **provincial autonomy**; it proposed dyarchy at the **Centre** and an all-India federation, and set up a **Federal Court**.",
      table: {
        columns: ["Act", "Headline change"],
        rows: [
          { cells: ["Indian Councils Act, 1861", "Indians nominated to the legislative council"], pyqExampleId: "6d9a3805-1663-4558-bc07-bd4ae1b2e8b9" },
          { cells: ["Indian Councils Act, 1892", "Budget discussion, indirect election"] },
          { cells: ["Indian Councils Act, 1909 (Morley-Minto Reforms)", "Separate electorates for Muslims"], pyqExampleId: "84cbdc22-fd36-4e0f-a342-13f780025dda" },
          { cells: ["Government of India Act, 1919 (Montagu-Chelmsford Reforms)", "Dyarchy in the provinces"], pyqExampleId: "dad97f64-dbb4-463e-a280-b962d592b04b" },
          { cells: ["Government of India Act, 1935", "Provincial autonomy, Federal Court"] },
        ],
      },
      pyqExampleId: "dad97f64-dbb4-463e-a280-b962d592b04b",
      selfCheckExample: {
        prompt: "Which Act gave the provinces autonomy and ended the split of provincial subjects into Reserved and Transferred?",
        steps: [
          "The split into Reserved and Transferred was the dyarchy of 1919.",
          "The Act that ended it in the provinces was the next one, the Government of India Act of 1935.",
        ],
        answer: "Government of India Act, 1935.",
      },
      practiceSet: [
        { prompt: "By what popular name is the Indian Councils Act of 1909 known?", answer: "The Morley-Minto Reforms" },
        { prompt: "Which Act first allowed members of the legislative council to discuss the budget?", answer: "The Indian Councils Act of 1892" },
        { prompt: "Which Act set up the Federal Court of India?", answer: "The Government of India Act, 1935" },
        { prompt: "Under dyarchy, were the Transferred subjects run by the governor or by Indian ministers?", answer: "By Indian ministers responsible to the legislature" },
      ],
      traps: [
        {
          title: "Dyarchy moved, it did not vanish",
          body: "Dyarchy came to the **provinces** in **1919**. The 1935 Act removed it from the provinces and proposed it for the **Centre**. A question on Reserved and Transferred subjects in the provinces is always 1919.",
        },
        {
          title: "1909 is separate electorates, not Indians in the council",
          body: "Indians were first nominated to the legislative council in **1861**. The 1909 Act is remembered for **separate electorates**, which is why it is blamed for dividing the national movement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmoac-drain",
      name: "The drain of wealth",
      intuition:
        "The early nationalists argued with numbers taken from British reports. Their claim was that India paid Britain every year and got nothing back, and RRB asks who made the claim and in which book.",
      definition:
        "**Dadabhai Naoroji**, the Grand Old Man of India, set out the **Drain of Wealth** theory in **Poverty and Un-British Rule in India** (**1901**). The drain was the money sent to Britain every year as **home charges** (pensions, interest, the India Office), the salaries of British officers and the profits of British firms.\n\n" +
        "**R. C. Dutt** made the same case in **The Economic History of India**. Do not mix the drain with the policies of conquest: the **Subsidiary Alliance** was **Wellesley's** and the **Doctrine of Lapse** was **Dalhousie's**.",
      table: {
        columns: ["Person", "Linked with"],
        rows: [
          { cells: ["Dadabhai Naoroji", "Poverty and Un-British Rule in India (1901), the Drain of Wealth theory"], pyqExampleId: "4e9a1bdf-d52d-4d62-b400-042ec7186036" },
          { cells: ["R. C. Dutt", "The Economic History of India, a critique of British economic policy"] },
          { cells: ["Lord Wellesley", "The Subsidiary Alliance, a policy of conquest"] },
          { cells: ["Lord Dalhousie", "The Doctrine of Lapse, a policy of annexation"] },
        ],
      },
      pyqExampleId: "11d45465-b2e6-4955-9237-a703033dc604",
      selfCheckExample: {
        prompt: "Name two things that made up the drain of wealth from India to Britain.",
        steps: ["Home charges paid in London, such as pensions and interest.", "Salaries of British officers and profits of British firms sent home."],
        answer: "Home charges, and the salaries and profits sent to Britain.",
      },
      practiceSet: [
        { prompt: "Who wrote The Economic History of India?", answer: "R. C. Dutt" },
        { prompt: "Which Governor-General is linked with the Doctrine of Lapse?", answer: "Lord Dalhousie" },
        { prompt: "By what title is Dadabhai Naoroji known?", answer: "The Grand Old Man of India" },
      ],
      traps: [
        {
          title: "Naoroji wrote the book, Dutt wrote the history",
          body: "Both criticised British economic policy. **Poverty and Un-British Rule in India** is **Naoroji's**; **The Economic History of India** is **R. C. Dutt's**.",
        },
      ],
    },
  ],
};
