import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BR_REVOLT_NOTE: SubtopicNote = {
  subtopicName: "The Revolt of 1857",
  title: "The Revolt of 1857",
  oneLineDefinition:
    "The causes of the revolt of 1857, its centres and Indian leaders, the British officers who put it down and what they said, and what changed after it.",
  whyItMatters:
    "Eleven questions in the bank. Three ask who said what about the revolt, and two ask what changed after it. Learn each centre with its leader, each British officer with his place, and the three famous remarks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbrre-causes",
      name: "Causes and the spark",
      intuition:
        "Many groups had a grievance, and the greased cartridge gave the soldiers one they shared. MPSC sorts the causes into kinds: political, economic, social and military.",
      definition:
        "- **Political**: Dalhousie's annexations, the **doctrine of lapse** and the **subsidiary alliance** angered rulers and their people; Awadh's annexation (1856) hit the sepoys' own homes.\n" +
        "- **Economic**: heavy land revenue and the ruin of handicrafts.\n" +
        "- **Military**: the new **Enfield rifle**, whose cartridges were said to be greased with cow and pig fat. Sepoys were trained to use it at three musketry depots: **Dum Dum**, **Ambala** and **Sialkot**.\n" +
        "- The revolt (1857 चा उठाव) broke out at **Meerut** on **10 May 1857**, after **Mangal Pandey's** attack at Barrackpore in March.",
      table: {
        columns: ["Kind of cause", "Example"],
        rows: [
          { cells: ["Political", "Doctrine of lapse; subsidiary alliance; annexation of Awadh"], pyqExampleId: "12a322e9-962d-49ae-a924-ed7950dcc99d" },
          { cells: ["Economic", "Heavy land revenue; ruin of handicrafts"] },
          { cells: ["Military", "Enfield rifle cartridges; training at Dum Dum, Ambala, Sialkot"], pyqExampleId: "0f14fc8a-7a4f-47ec-928b-9872e96a0609" },
        ],
      },
      pyqExampleId: "12a322e9-962d-49ae-a924-ed7950dcc99d",
      selfCheckExample: {
        prompt: "At which three places were sepoys trained to use the Enfield rifle in early 1857?",
        steps: [
          "The Company opened musketry depots to teach the new rifle.",
          "They were at Dum Dum (near Calcutta), Ambala and Sialkot.",
        ],
        answer: "Dum Dum, Ambala and Sialkot.",
      },
      practiceSet: [
        { prompt: "Where did the revolt of 1857 break out on 10 May?", answer: "Meerut" },
        { prompt: "What kind of cause of the revolt was the doctrine of lapse?", answer: "A political cause" },
        { prompt: "Which rifle's cartridges were the immediate cause of the revolt?", answer: "The Enfield rifle" },
      ],
      traps: [
        {
          title: "Dum Dum, not Calcutta city",
          body: "The training depot was at **Dum Dum**, a cantonment near Calcutta. **Calcutta** itself, as an option, is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbrre-leaders",
      name: "Centres, leaders and British officers",
      intuition:
        "Each centre had one Indian leader and a British officer who retook it. MPSC also asks remarks: what Canning, Hugh Rose and others said about the revolt.",
      definition:
        "Indian leaders:\n" +
        "- **Delhi**: Bahadur Shah Zafar, with General Bakht Khan.\n" +
        "- **Kanpur**: Nana Saheb, with Tatya Tope.\n" +
        "- **Lucknow**: **Begum Hazrat Mahal**, the **Begum of Awadh**, who crowned her son Birjis Qadr.\n" +
        "- **Jhansi**: **Rani Lakshmibai**.\n" +
        "- **Jagdishpur (Bihar)**: Kunwar Singh.\n" +
        "- The **Holkars** stayed neutral, but their soldiers rose at **Mhow** and **Indore**.\n" +
        "- The Rani's circle: **Motibai** ran her spies, **Lalitabai** was an important officer, **Kashi** was the maid who looked like her, and **Mundar** stayed beside her like a shadow after she left Jhansi.\n\n" +
        "British officers: **Neill** and **Havelock**, **Outram** and the **Lawrence brothers**, **Colin Campbell**, and **Sir Hugh Rose**, who fought Rani Lakshmibai.\n\n" +
        "Remarks MPSC asks:\n" +
        "- **Lord Canning**: if **Scindia (Shinde)** and the **Nizam** had joined, the revolt would have succeeded.\n" +
        "- **Sir Hugh Rose**: the Rani of Jhansi was **the only man among all the rebels**.",
      table: {
        columns: ["Centre", "Indian leader", "British officer"],
        rows: [
          { cells: ["Delhi", "Bahadur Shah Zafar", "John Nicholson"] },
          { cells: ["Kanpur", "Nana Saheb", "Neill, Havelock, Colin Campbell"], pyqExampleId: "e4858288-38b0-4ef5-aef4-d677558b15c9" },
          { cells: ["Lucknow", "Begum Hazrat Mahal", "Outram, Havelock, Colin Campbell"], pyqExampleId: "2c2bb3b1-dc23-4aac-ac2a-bd74dd0dda77" },
          { cells: ["Jhansi", "Rani Lakshmibai", "Sir Hugh Rose"], pyqExampleId: "c31b6835-7fa1-46d9-9a31-2cfa8bfb7349" },
          { cells: ["Jagdishpur (Bihar)", "Kunwar Singh", "Vincent Eyre"] },
        ],
      },
      pyqExampleId: "7e43c6c5-0d66-4511-b883-2dc61e7831fc",
      selfCheckExample: {
        prompt: "Who led the revolt at Lucknow in 1857, and whom did she put on the throne?",
        steps: [
          "At Lucknow the revolt was led by Begum Hazrat Mahal, the Begum of Awadh.",
          "She crowned her young son, Birjis Qadr.",
        ],
        answer: "Begum Hazrat Mahal; her son Birjis Qadr.",
      },
      practiceSet: [
        { prompt: "Which British officer said the Rani of Jhansi was the only man among the rebels?", answer: "Sir Hugh Rose" },
        { prompt: "Who led the revolt at Kanpur?", answer: "Nana Saheb" },
        { prompt: "At which two places did the Holkars' soldiers rise in 1857?", answer: "Mhow and Indore" },
        { prompt: "Who led the revolt at Jagdishpur in Bihar?", answer: "Kunwar Singh" },
      ],
      traps: [
        {
          title: "Canning, not Dalhousie, was there in 1857",
          body: "**Dalhousie** left India in **1856**. The Governor-General through the revolt, and the man of the Scindia-and-Nizam remark, was **Lord Canning**.",
        },
        {
          title: "Kashi looked like the Rani, Mundar was her shadow",
          body: "In the match on the Rani's circle, **Kashi** is the maid who **looked like her** and **Mundar** is the one who stayed **like her shadow**. Motibai ran the **spies**; Lalitabai was an **officer**.",
        },
        {
          title: "Hugh Rose praised the Rani",
          body: "The remark about the Rani being **the only man among the rebels** is **Sir Hugh Rose's**, the officer who fought her. Colin Campbell and Lawrence are the wrong options.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbrre-results",
      name: "Results of the revolt",
      intuition:
        "The revolt failed, but it changed how Britain ruled: the Company went, the army was rebuilt to prevent another rising, and the rulers who stayed loyal were rewarded.",
      definition:
        "- **Company rule ended** with the **Government of India Act, 1858**, and the Crown took over.\n" +
        "- The **Queen's Proclamation (1858)** promised Indians government posts without regard to race or religion, and gave up the doctrine of lapse.\n" +
        "- The **army was reorganised**: more European soldiers, fixed at **one European to two Indian** soldiers in the Bengal army, with artillery kept in European hands and regiments mixed by caste and region.\n" +
        "- The revolt became an **inspiration** for the later freedom struggle.",
      table: {
        columns: ["Result", "Detail"],
        rows: [
          { cells: ["End of Company rule", "Government of India Act, 1858"], pyqExampleId: "7edf8f33-ef95-44ab-8b7c-7cba05111a66" },
          { cells: ["Army reorganised", "One European to two Indian soldiers"], pyqExampleId: "8285e93c-15c6-4ce5-8260-9c038ace5959" },
          { cells: ["Queen's Proclamation", "Posts open to Indians; doctrine of lapse given up"] },
        ],
      },
      pyqExampleId: "7edf8f33-ef95-44ab-8b7c-7cba05111a66",
      selfCheckExample: {
        prompt: "After 1857, what ratio of European to Indian soldiers was fixed for the Bengal army?",
        steps: [
          "The British wanted enough European troops to put down any future rising.",
          "The Bengal army was fixed at one European soldier to every two Indian soldiers.",
        ],
        answer: "One European to two Indian soldiers (1 : 2).",
      },
      practiceSet: [
        { prompt: "Which document of 1858 promised Indians posts without regard to race or religion?", answer: "The Queen's Proclamation" },
        { prompt: "Which Act ended Company rule after the revolt?", answer: "The Government of India Act, 1858" },
        { prompt: "Which policy of Dalhousie did the Queen's Proclamation give up?", answer: "The doctrine of lapse" },
      ],
      traps: [
        {
          title: "Indians were not barred from posts after 1857",
          body: "The **Queen's Proclamation** promised posts **without regard to race or religion**. A statement that Indians were shut out of administration is the false one.",
        },
      ],
    },
  ],
};
