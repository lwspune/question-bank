import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HME_SULTANATE_NOTE: SubtopicNote = {
  subtopicName: "Delhi Sultanate and the Mughals",
  title: "Delhi Sultanate and the Mughals",
  oneLineDefinition:
    "The Delhi Sultans from Aibak to the Tughlaqs with the one deed each is known for, Alauddin Khalji's market control, and the ranks and ministers of Mughal government.",
  whyItMatters:
    "This page holds 10 questions, six EASY and four MODERATE. RRB pairs a Sultan with a building, a body of nobles or a reform, and fills the wrong options with the Sultans just before and after him, so learn the rulers in order with one deed each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhmesu-sultans",
      name: "The Sultans in order, each with his deed",
      intuition:
        "Five families ruled from Delhi between 1206 and 1526. Each Sultan an exam asks about is known for one thing: a building, a group of nobles, a coin or a style of rule. Learn them in order and a wrong option, which is usually his neighbour in the list, stands out.",
      definition:
        "Rulers in time order:\n" +
        "- **Qutbuddin Aibak** (1206 to 1210): began the **Qutub Minar** and the **Quwwat-ul-Islam** mosque in Delhi.\n" +
        "- **Iltutmish** (1211 to 1236): finished the Qutub Minar, formed the **Turkan-i-Chahalgani** (the Group of Forty nobles), issued the silver **tanka** and copper **jital**, and organised the **iqta** system.\n" +
        "- **Razia Sultan** (1236 to 1240): Iltutmish's daughter, opposed by nobles because she was a woman; the chronicler **Minhaj-i-Siraj** wrote that a queen upset the natural order.\n" +
        "- **Balban** (1266 to 1287): broke the power of the Forty, set up the **Diwan-i-Arz** (army department) and ruled sternly.\n" +
        "- **Jalaluddin Khalji** (1290 to 1296): a mild ruler who forgave rebels and held that the state should rest on the willing support of its people.\n" +
        "- **Ghiyasuddin Tughlaq** (1320 to 1325): built **Tughlaqabad** from 1321. His son **Muhammad bin Tughlaq** moved the capital to **Daulatabad** and issued token coins; **Firoz Shah Tughlaq** dug canals.\n" +
        "- Two words: an **iqta** was land whose revenue a governor (the **muqti**) collected to pay his troops; the **circle of justice** was the idea that the king needs soldiers, soldiers need pay from peasants' revenue, and peasants need the king's justice.",
      table: {
        columns: ["Sultan", "Dynasty", "Known for"],
        rows: [
          { cells: ["Qutbuddin Aibak", "Mamluk (Slave)", "Began the Qutub Minar"], pyqExampleId: "a7eea0b3-2498-4cdc-8859-8b7cbb3254af" },
          { cells: ["Iltutmish", "Mamluk (Slave)", "Group of Forty, tanka and jital, iqta"], pyqExampleId: "d4f0c59b-c84a-4344-ba86-e60eb5eb315b" },
          { cells: ["Razia Sultan", "Mamluk (Slave)", "First woman to rule from Delhi"], pyqExampleId: "007fb920-4d19-4b93-8ea6-a2db362619a9" },
          { cells: ["Balban", "Mamluk (Slave)", "Diwan-i-Arz, broke the Forty"] },
          { cells: ["Jalaluddin Khalji", "Khalji", "Mild rule, pardoned rebels"], pyqExampleId: "c1c8262c-fd2b-4a74-b4c7-dbea4337f4ec" },
          { cells: ["Ghiyasuddin Tughlaq", "Tughlaq", "Tughlaqabad fort, 1321"], pyqExampleId: "5e3351a9-0c4e-4e10-b976-9819e53f5661" },
          { cells: ["Muhammad bin Tughlaq", "Tughlaq", "Capital to Daulatabad, token coins"] },
        ],
      },
      pyqExampleId: "d4f0c59b-c84a-4344-ba86-e60eb5eb315b",
      selfCheckExample: {
        prompt: "Put these Sultans in the order they ruled: Ghiyasuddin Tughlaq, Balban, Iltutmish, Jalaluddin Khalji.",
        steps: ["Iltutmish ruled from 1211.", "Balban from 1266.", "Jalaluddin Khalji from 1290.", "Ghiyasuddin Tughlaq from 1320."],
        answer: "Iltutmish, Balban, Jalaluddin Khalji, Ghiyasuddin Tughlaq.",
      },
      practiceSet: [
        { prompt: "Which Sultan set up the Diwan-i-Arz, the army department?", answer: "Balban" },
        { prompt: "Which Sultan moved the capital from Delhi to Daulatabad?", answer: "Muhammad bin Tughlaq" },
        { prompt: "Whose daughter was Razia Sultan?", answer: "Iltutmish's" },
        { prompt: "What was the holder of an iqta called?", answer: "The muqti" },
        { prompt: "Which Sultan issued the silver tanka?", answer: "Iltutmish" },
      ],
      traps: [
        {
          title: "Iltutmish made the Forty; Balban broke them",
          body: "Both names come with the **Turkan-i-Chahalgani**. It was **formed by Iltutmish** and **crushed by Balban**, so read whether the question says formed or suppressed.",
        },
        {
          title: "Tughlaqabad is the father's city, not the son's",
          body: "**Ghiyasuddin Tughlaq** built Tughlaqabad. His son **Muhammad bin Tughlaq** is the one known for Daulatabad and token currency, and Alauddin Khalji's city was **Siri**.",
        },
        {
          title: "Jalaluddin Khalji was the gentle one",
          body: "A statement that he wanted harsh rule, or a state that did not need the people's goodwill, is the false one. **Jalaluddin** pardoned rebels; the harsh rulers were Balban and Alauddin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmesu-alauddin",
      name: "Alauddin Khalji's market control",
      intuition:
        "Alauddin kept a very large army to face the Mongols. Rather than raise pay, he made everything cheap: he fixed prices in Delhi's markets, stored grain, and put officers in the markets to punish anyone who cheated.",
      definition:
        "Alauddin Khalji (1296 to 1316):\n" +
        "- **Fixed prices** for grain, cloth, horses and other goods in Delhi, with **rationing** of grain when it was scarce.\n" +
        "- **Diwan-i-Riyasat**: the department that ran the markets and enforced the fixed prices.\n" +
        "- **Shahna-i-Mandi**: the officer in charge of a market.\n" +
        "- For the army he began **dagh** (branding horses) and **chehra** (a written description of each soldier), so that no one could cheat at muster.\n" +
        "- He built the city of **Siri** in Delhi.",
      table: {
        columns: ["Name", "What it was"],
        rows: [
          { cells: ["Price control and rationing", "Fixed market rates, grain stored and rationed"], pyqExampleId: "551d733d-9bd5-4e26-a041-e37f53ee8961" },
          { cells: ["Diwan-i-Riyasat", "Department that ran the markets"], pyqExampleId: "bfeb6f00-a92f-46a5-81f3-4cf0f702e8ee" },
          { cells: ["Shahna-i-Mandi", "Superintendent of a market"] },
          { cells: ["Dagh and chehra", "Branding of horses and a descriptive roll of soldiers"] },
          { cells: ["Siri", "The fortified city he built in Delhi"] },
        ],
      },
      pyqExampleId: "551d733d-9bd5-4e26-a041-e37f53ee8961",
      selfCheckExample: {
        prompt: "Why did Alauddin Khalji want low, fixed prices in Delhi?",
        steps: ["He needed a very large standing army against the Mongols.", "Cheap goods let him pay soldiers a modest salary that they could still live on."],
        answer: "To maintain a large army on fixed, modest pay.",
      },
      practiceSet: [
        { prompt: "What was the Shahna-i-Mandi under Alauddin Khalji?", answer: "The officer in charge of a market" },
        { prompt: "What was dagh in Alauddin Khalji's army?", answer: "The branding of horses" },
        { prompt: "Which city in Delhi did Alauddin Khalji build?", answer: "Siri" },
      ],
      traps: [
        {
          title: "Riyasat is markets, Arz is the army, Insha is letters",
          body: "Three Diwans sound alike. **Diwan-i-Riyasat** (Alauddin) ran the **markets**; **Diwan-i-Arz** (Balban) ran the **army**; **Diwan-i-Insha** handled **royal correspondence**. Muhammad bin Tughlaq's **Diwan-i-Amir-Kohi** was for **agriculture**.",
        },
        {
          title: "The iqta and the mansab are not Alauddin's",
          body: "When an option list offers Alauddin a reform, rule out the ones that belong to others: the **iqta** was organised by **Iltutmish** and the **mansabdari** system was **Akbar's**. Market control is his.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmesu-mughal",
      name: "Mughal ranks, ministers and Akbar's capital",
      intuition:
        "Akbar ran his empire through officers who each held a numbered rank. A small set of ministers sat at the top, each with one department, and RRB likes to ask which minister did what.",
      definition:
        "Mughal government:\n" +
        "- **Mansab**: a **rank**. Every officer (mansabdar) held one, in two numbers: **zat** fixed his personal rank and pay, **sawar** the number of horsemen he had to keep.\n" +
        "- **Mir Bakhshi**: head of the **military** department; he recruited, kept the mansabdars' records and paid the army.\n" +
        "- **Diwan (Wazir)**: head of **finance** and revenue.\n" +
        "- **Sadr-us-Sudur**: in charge of **religious grants** and charity.\n" +
        "- **Mir Saman**: in charge of the **royal household** and workshops (karkhanas).\n" +
        "- **Fatehpur Sikri**: the planned capital **Akbar** built near Agra from **1571**; its Buland Darwaza marks his victory in Gujarat. Akbar's own tomb is at **Sikandra**, completed by **Jahangir**.",
      table: {
        columns: ["Post or place", "What it was"],
        rows: [
          { cells: ["Mansab", "Numbered rank of an officer (zat and sawar)"], pyqExampleId: "06ad037f-6ed1-463f-920e-997ff2f1a0bd" },
          { cells: ["Mir Bakhshi", "Head of the army and its pay"], pyqExampleId: "6259de9f-8859-42b8-8086-878751790084" },
          { cells: ["Diwan", "Head of finance and revenue"] },
          { cells: ["Sadr-us-Sudur", "Religious grants and charity"] },
          { cells: ["Mir Saman", "Royal household and workshops"] },
          { cells: ["Fatehpur Sikri", "Akbar's planned capital near Agra, from 1571"], pyqExampleId: "f9c8e16c-eec6-4811-9ee5-8790aef37836" },
        ],
      },
      pyqExampleId: "6259de9f-8859-42b8-8086-878751790084",
      selfCheckExample: {
        prompt: "A mansabdar holds the rank 3,000 zat and 2,000 sawar. What does each number tell you?",
        steps: ["Zat is his personal rank, which fixes his status and salary.", "Sawar is the number of cavalrymen he must maintain."],
        answer: "3,000 is his personal rank and pay grade; 2,000 is the horsemen he must keep.",
      },
      practiceSet: [
        { prompt: "Which Mughal minister looked after religious grants and charity?", answer: "The Sadr-us-Sudur" },
        { prompt: "Which Mughal minister was in charge of the royal household and workshops?", answer: "The Mir Saman" },
        { prompt: "In the mansabdari system, what did the sawar rank fix?", answer: "The number of horsemen the officer had to keep" },
        { prompt: "Where is Akbar's tomb?", answer: "At Sikandra, near Agra" },
      ],
      traps: [
        {
          title: "The Mir Bakhshi ran the army, the Diwan ran the money",
          body: "Students give the military to the Wazir because he was the senior minister. The **Wazir or Diwan** was the **finance** head; the **army** was the **Mir Bakhshi's** department.",
        },
        {
          title: "Fatehpur Sikri is Akbar's; the Taj and Sikandra are not his work",
          body: "Akbar **built Fatehpur Sikri**. His tomb at **Sikandra** was finished by **Jahangir**, and the **Taj Mahal** is **Shah Jahan's**.",
        },
      ],
    },
  ],
};
