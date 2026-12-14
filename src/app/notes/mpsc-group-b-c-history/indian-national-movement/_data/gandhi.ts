import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_INM_GANDHI_NOTE: SubtopicNote = {
  subtopicName: "Gandhi and the Mass Movements",
  title: "Gandhi and the Mass Movements",
  oneLineDefinition:
    "Gandhi's first struggles in India, the Non-Cooperation Movement and Chauri Chaura, Civil Disobedience and the forest satyagraha in Maharashtra, Quit India and the parallel government of Satara.",
  whyItMatters:
    "Twelve questions in the bank. Three are about the Non-Cooperation Movement: when it began, what it included and why it ended. Learn its start and end first, then the features of Civil Disobedience.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscginmga-early",
      name: "Champaran to Non-Cooperation",
      intuition:
        "Gandhi won three local struggles in 1917 and 1918, then led the first all-India mass movement, the Non-Cooperation Movement (असहकार चळवळ).",
      definition:
        "- After returning in **1915**, Gandhi settled the **Champaran indigo** dispute (1917), the **Kheda land revenue** dispute (1918) and the **Ahmedabad mill** dispute (1918).\n" +
        "- The **Non-Cooperation Movement** was launched in Bombay on **1 August 1920**, the day **Tilak died**.\n" +
        "- Its programme included **swadeshi**, **Hindu-Muslim unity**, **prohibition of liquor** and the **removal of untouchability**.\n" +
        "- Gandhi called it off after the violence at **Chauri Chaura** (February 1922). The Marathi poet **Kunjvihari** wrote **Bheten Nau Mahinyani** for a Chauri Chaura prisoner who was to be hanged.",
      table: {
        columns: ["Event", "Year"],
        rows: [
          { cells: ["Champaran, Kheda, Ahmedabad", "1917 to 1918"], pyqExampleId: "06b414eb-6bf0-4354-a29e-cc8f14fcaf66" },
          { cells: ["Non-Cooperation launched, the day Tilak died", "1 August 1920"], pyqExampleId: "e0bf5ee7-8ba9-4c3b-81d8-71ccc7806f36" },
          { cells: ["Non-Cooperation programme", "Swadeshi, unity, prohibition, untouchability"], pyqExampleId: "97b4d442-96dc-4231-bfb9-bfbaa8246695" },
          { cells: ["Chauri Chaura: movement withdrawn", "1922"], pyqExampleId: "0526737f-9c7a-485d-8fba-677d35621d78" },
        ],
      },
      pyqExampleId: "e0bf5ee7-8ba9-4c3b-81d8-71ccc7806f36",
      selfCheckExample: {
        prompt: "Which three disputes did Gandhi settle in India in 1917 and 1918?",
        steps: [
          "In Bihar he took up the indigo farmers of Champaran.",
          "In Gujarat he took up the Kheda farmers' revenue and the Ahmedabad mill workers.",
        ],
        answer: "Champaran (indigo), Kheda (land revenue) and Ahmedabad (mill workers).",
      },
      practiceSet: [
        { prompt: "Which incident ended the Non-Cooperation Movement?", answer: "Chauri Chaura" },
        { prompt: "Which Marathi poet wrote Bheten Nau Mahinyani?", answer: "Kunjvihari" },
        { prompt: "Name the four parts of the Non-Cooperation programme.", answer: "Swadeshi, Hindu-Muslim unity, prohibition of liquor, removal of untouchability" },
      ],
      traps: [
        {
          title: "Separate electorates were not Gandhi's settlement",
          body: "Gandhi's early successes were **Champaran, Kheda and Ahmedabad**. **Separate electorates** for Muslims came from the **1909** reforms, and Gandhi opposed them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmga-civil",
      name: "Civil Disobedience and Quit India",
      intuition:
        "The Salt March of 1930 began Civil Disobedience (सविनय कायदेभंग चळवळ); in Maharashtra people broke the forest laws instead. In 1942 Quit India went underground, and Satara set up its own government.",
      definition:
        "- Features of **Civil Disobedience**: the **Pathans** joined under **Khan Abdul Ghaffar Khan**; **Sarojini Naidu** led the **Dharasana** salt satyagraha; **women** took part in very large numbers.\n" +
        "- After Gandhi's arrest, a **forest satyagraha** was held at **Bilashi** in **Satara** district.\n" +
        "- In **Quit India** (1942), **Nana Patil** set up a **parallel government** (समांतर सरकार) in **Satara**.\n" +
        "- Gandhi founded the **Harijan Sevak Sangh** (Akhil Bharatiya Harijan Sangh) in **1932** and was the first to bring **women** into the freedom movement in large numbers.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Civil Disobedience features", "Pathans; Sarojini Naidu at Dharasana; women"], pyqExampleId: "c8e63f7e-f16e-4418-8a39-12463197bc64" },
          { cells: ["Forest satyagraha", "Bilashi, Satara"], pyqExampleId: "2cb8914c-dc54-47a8-9c65-a0b84abf8311" },
          { cells: ["Parallel government, 1942", "Nana Patil, Satara"], pyqExampleId: "590a7872-a3d3-4d28-a458-90f078af6484" },
          { cells: ["Harijan Sevak Sangh", "Gandhi, 1932"], pyqExampleId: "7a8d4568-0515-436f-b520-5c20b89d5286" },
        ],
      },
      pyqExampleId: "c8e63f7e-f16e-4418-8a39-12463197bc64",
      selfCheckExample: {
        prompt: "Who set up the parallel government in Satara during the Quit India Movement?",
        steps: [
          "In 1942 the underground movement in Satara set up its own government.",
          "It was led by Nana Patil.",
        ],
        answer: "Nana Patil.",
      },
      practiceSet: [
        { prompt: "Who led the Dharasana salt satyagraha?", answer: "Sarojini Naidu" },
        { prompt: "Where in Satara district was a forest satyagraha held?", answer: "Bilashi" },
        { prompt: "Who founded the Akhil Bharatiya Harijan Sangh?", answer: "Mahatma Gandhi" },
      ],
      traps: [
        {
          title: "Kaisar-i-Hind was returned in 1920",
          body: "Gandhi gave back his **Kaisar-i-Hind** medal during **Non-Cooperation**, not Civil Disobedience. That statement is the false one.",
        },
        {
          title: "Bilashi, not Mulshi",
          body: "**Mulshi** (Pune) was Senapati Bapat's satyagraha of the 1920s. The **forest satyagraha** after the Salt March was at **Bilashi** in Satara.",
        },
      ],
    },
  ],
};
