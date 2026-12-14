import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BR_ACTS_NOTE: SubtopicNote = {
  subtopicName: "Acts, Administration and Education",
  title: "Acts, Administration and Education",
  oneLineDefinition:
    "The Acts from the Regulating Act of 1773 to the Government of India Act of 1935, the offices the Crown created after 1858, and the early landmarks of modern education and scholarship.",
  whyItMatters:
    "Thirteen questions in the bank, the largest page in this chapter. Four of them are about the Act of 1858 alone: what it ended, which office it created, what title it gave the Governor-General. A recent paper matched four Acts with four provisions, so learn each Act with its one main change.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbrac-acts",
      name: "The Acts, 1773 to 1935",
      intuition:
        "Each Act took one step: Parliament first controlled the Company, then replaced it, then let Indians in, a little at a time. Learn one change per Act, and the Act of 1858 in full.",
      definition:
        "- **Regulating Act, 1773**: a **Governor-General of Bengal** and a **Supreme Court at Calcutta**.\n" +
        "- **Pitt's India Act, 1784**: a **Board of Control** in London.\n" +
        "- **Government of India Act, 1858** (An Act for the Better Government of India): **Company rule ended** and the **Crown** took over. It created the post of **Secretary of State for India**, with a Council of India, and the Governor-General also became the **Viceroy**. The **Queen's Proclamation** of the same year promised Indians posts without regard to race or religion.\n" +
        "- **Indian Councils Act, 1861**: the portfolio system, the start of a cabinet-style executive.\n" +
        "- **Indian Councils Act, 1909** (Morley-Minto): **separate electorates for Muslims**.\n" +
        "- **Government of India Act, 1919** (Montagu-Chelmsford): **dyarchy in the provinces**, and a **High Commissioner for India** in London; **Sir William Meyer** was the first, in 1920.\n" +
        "- **Government of India Act, 1935**: **dyarchy at the Centre** and **provincial autonomy**.\n\n" +
        "The law codes: the **Indian Penal Code** was enacted in **1860**; the Civil Procedure Code in 1859 and the Criminal Procedure Code in 1861.",
      table: {
        columns: ["Act", "Year", "Main change"],
        rows: [
          { cells: ["Regulating Act", "1773", "Supreme Court at Calcutta"], pyqExampleId: "6fb18d53-19b2-4c64-b68e-ab9b9ba14aec" },
          { cells: ["Government of India Act", "1858", "Crown rule; Secretary of State; Viceroy"], pyqExampleId: "921f1cf3-f47e-4a75-8638-ef5ee40a95b4" },
          { cells: ["Indian Councils Act (Morley-Minto)", "1909", "Separate electorates for Muslims"] },
          { cells: ["Government of India Act", "1919", "Dyarchy in the provinces; High Commissioner in London"], pyqExampleId: "454ca784-8b80-4fb0-8d50-7717a096b772" },
          { cells: ["Government of India Act", "1935", "Dyarchy at the Centre; provincial autonomy"], pyqExampleId: "6606f165-6f71-4cad-865d-5925cbc555a3" },
        ],
      },
      pyqExampleId: "f70b314a-fa05-4380-9bed-010163357104",
      selfCheckExample: {
        prompt: "Name the office the Act of 1858 created in London to run Indian affairs, and the new title it gave the Governor-General.",
        steps: [
          "The Act of 1858 ended the Company's rule and put India under the Crown.",
          "A Secretary of State for India took charge in London, and the Governor-General became the Viceroy, the Crown's representative.",
        ],
        answer: "The Secretary of State for India; the title of Viceroy.",
      },
      practiceSet: [
        { prompt: "Which Act set up the Supreme Court at Calcutta?", answer: "The Regulating Act, 1773" },
        { prompt: "Which Act brought dyarchy to the provinces?", answer: "The Government of India Act, 1919" },
        { prompt: "Who was appointed the first High Commissioner for India in 1920?", answer: "Sir William Meyer" },
        { prompt: "In which year was the Indian Penal Code enacted?", answer: "1860" },
      ],
      traps: [
        {
          title: "1858 ended the Company, not 1857",
          body: "**1857** is the revolt; the **Act of 1858** ended Company rule. Neither the Councils Act of 1861 nor 1909 did it.",
        },
        {
          title: "Dyarchy moved from the provinces to the Centre",
          body: "**1919**: dyarchy in the **provinces**. **1935**: dyarchy at the **Centre**, with the provinces made autonomous. Matching questions swap the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbrac-education",
      name: "Education and scholarship",
      intuition:
        "Alongside the Acts, missionaries, British scholars and Indian scientists built new institutions. MPSC asks who started which, and which historian first split India's past by religion.",
      definition:
        "- **Calcutta Female Juvenile Society**: opened a school for Bengali girls in Calcutta in **1820**.\n" +
        "- **Asiatic Society of Bengal (1784)**: founded by **Sir William Jones**. **Max Muller** translated the **Rigveda**; **A. O. Hume** ran the paper **People's Friend**; **William Wedderburn** chaired the British Committee of the Indian National Congress.\n" +
        "- **James Mill**, in his History of British India (1817), called ancient India the **Hindu period** and medieval India the **Muslim period**, a division that fed communal thinking.\n" +
        "- **Indian Association for the Cultivation of Science**: founded in **Calcutta** in **1876** by **Mahendralal Sircar**.",
      table: {
        columns: ["Institution or work", "Year", "Person"],
        rows: [
          { cells: ["Asiatic Society of Bengal", "1784", "Sir William Jones"] },
          { cells: ["History of British India (Hindu and Muslim periods)", "1817", "James Mill"], pyqExampleId: "564389be-8558-4f4d-b510-6e93280481fa" },
          { cells: ["School for Bengali girls", "1820", "Calcutta Female Juvenile Society"], pyqExampleId: "ed2e1cc2-0ab3-4e58-8738-b7e8cf3cf4bd" },
          { cells: ["Indian Association for the Cultivation of Science, Calcutta", "1876", "Mahendralal Sircar"], pyqExampleId: "71e5c12f-cb2b-4737-a50e-97a8cd0345bd" },
        ],
      },
      pyqExampleId: "ed2e1cc2-0ab3-4e58-8738-b7e8cf3cf4bd",
      selfCheckExample: {
        prompt: "Which British historian divided Indian history into Hindu, Muslim and British periods?",
        steps: [
          "The division appears in the History of British India, published in 1817.",
          "Its author was James Mill.",
        ],
        answer: "James Mill.",
      },
      practiceSet: [
        { prompt: "Who founded the Asiatic Society of Bengal in 1784?", answer: "Sir William Jones" },
        { prompt: "In which city was the Indian Association for the Cultivation of Science founded in 1876?", answer: "Calcutta" },
        { prompt: "Who translated the Rigveda into English?", answer: "Max Muller" },
      ],
      traps: [
        {
          title: "Jones founded the Asiatic Society, not Colebrooke",
          body: "**Sir William Jones** founded the Asiatic Society (1784). **Colebrooke** was a later Sanskrit scholar and member, not its founder.",
        },
        {
          title: "James Mill, not V. A. Smith",
          body: "The **Hindu and Muslim periods** come from **James Mill (1817)**. V. A. Smith wrote a century later.",
        },
      ],
    },
  ],
};
