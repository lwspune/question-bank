import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_HI_FRAMEWORKS_NOTE: SubtopicNote = {
  subtopicName: "Indian Historiography: Various Ideological Frameworks",
  title: "Indian Historiography: Colonial, Orientalist, Nationalistic, Marxist, Subaltern and Feminist",
  oneLineDefinition:
    "The ideological frameworks in which Indian history was written: colonial and Orientalist writing by Europeans, nationalistic writing by Indians, and the Marxist, subaltern and feminist schools after independence.",
  whyItMatters:
    "This page has 18 questions, ten of them from board papers. The board asked wrong pairs of writer and work (2020, 2024, 2025), who translated 'Hitopadesh' into German (2025), short notes on Orientalist (2024), subaltern (2022) and nationalistic historiography (2026), what Marxist history is (2025), the historian and book chart (2026) and why regional history gained momentum (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshhi-colonial-orientalist",
      name: "Colonial and Orientalist historiography",
      intuition:
        "Two groups of Europeans wrote about India. One group looked down on Indian culture and used history to justify British rule. The other admired India's ancient languages and texts and opened them up for research.",
      definition:
        "**Colonial historiography:** the early writers of Indian history were mainly **British officers and Christian missionaries**. Their prejudice shows in the way some of them **ridiculed Indian culture**, and their writings were used to **justify colonial British rule**. The five volumes of the **'Cambridge History of India'** (1922 to 1937 C.E.) are distinct examples.\n\n" +
        "**Orientalist historiography:** European scholars who were curious about the East, and some of whom admired and respected it, were called **'Orientalists'**.\n" +
        "- They studied the similarities between **Sanskrit and European languages**, focused on the **Vedic tradition and Sanskrit literature**, and formed the notion of an ancient language that could be the **mother of all Indo-European languages**.\n" +
        "- In **1784** **Sir William Jones** founded the **Asiatic society in Kolkata**, which opened the doors for research in ancient Indian literature and history.\n" +
        "- **Friedrich Max Muller** held Sanskrit to be the most ancient Indo-European language. He first translated the Sanskrit text **'Hitopadesh'** into **German**, edited **50 volumes** of **'The Sacred Books of the East'**, compiled the **'Rigveda'** (published in **six volumes**) and translated it into German.\n" +
        "- Lately **Edward Said** re-evaluated Orientalist writings and threw light on the **imperialistic interests** of the Orientalist scholars.\n\n" +
        "**Chart of historians and books:** James Mill wrote 'The History of British India', Grant Duff 'A History of the Mahrattas', Mountstuart Elphinstone 'The History of India', S. A. Dange 'Primitive Communism to Slavery' and Dr Babasaheb Ambedkar 'Who were the Shudras'.",
      table: {
        columns: ["Point", "Colonial", "Orientalist"],
        rows: [
          { cells: ["Who wrote", "British officers and Christian missionaries", "European scholars curious about the East"] },
          { cells: ["Attitude to India", "Prejudice; ridiculed Indian culture", "Admiration and respect for some"] },
          { cells: ["Purpose or focus", "Justify colonial British rule", "Sanskrit, the Vedic tradition, Sanskrit literature"] },
          { cells: ["Key example", "'Cambridge History of India', five volumes", "Asiatic society, Kolkata, 1784; Max Muller's work"], pyqExampleId: "e28e3cc7-dbab-404b-a2a8-8426c1cb3588" },
          { cells: ["A writer named in a wrong pair", "James Mill, 'The History of British India'", "Friedrich Max Muller"], pyqExampleId: "c6ac889a-960d-4486-be28-2bef72c04819", noteAmber: "Board 2024 made James Mill a 'Feminist Historian': that was the wrong pair." },
        ],
      },
      pyqExampleId: "398563f4-894d-46b4-9551-a65f070d5678",
      selfCheckExample: {
        prompt: "One European scholar admires Sanskrit and studies its likeness to European languages. A British officer writes Indian history to show that British rule is justified. To which school does each belong?",
        steps: [
          "Admiring the East and studying Sanskrit with European languages is the Orientalist approach.",
          "Writing history to justify colonial British rule is colonial historiography.",
        ],
        answer: "The first is Orientalist historiography; the second is colonial historiography.",
      },
      practiceSet: [
        { prompt: "When and where did Sir William Jones found the Asiatic society?", answer: "In 1784, in Kolkata" },
        { prompt: "How many volumes of 'The Sacred Books of the East' did Max Muller edit?", answer: "50 volumes" },
        { prompt: "Who re-evaluated the Orientalist writings, and what did he bring to light?", answer: "Edward Said; the imperialistic interests of the Orientalist scholars" },
        { prompt: "Name a distinct example of colonial historiography and its years of publication.", answer: "The five volumes of 'Cambridge History of India', 1922 to 1937 C.E." },
      ],
      traps: [
        {
          title: "Jones founded the society; Max Muller translated",
          body: "**Sir William Jones** founded the **Asiatic society** (Kolkata, 1784). **Max Muller** translated 'Hitopadesh' and the 'Rigveda' into **German** and edited 'The Sacred Books of the East'. Do not swap them.",
        },
        {
          title: "Fifty and six",
          body: "**'The Sacred Books of the East'** ran to **50 volumes**; the **'Rigveda'** Max Muller compiled was published in **six volumes**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhi-nationalistic",
      name: "Nationalistic historiography and V. K. Rajwade",
      intuition:
        "Indians educated in British-style schools read histories that mocked their past. They answered by writing histories that brought back pride in India's ancient glory, and that pride fed the freedom struggle and a new interest in each region's own history.",
      definition:
        "**Nationalistic historiography:** the writings of Indian historians **trained in the British educational system** that aimed to **restore the pride in the ancient glory of India** and the **self-esteem of Indian readers**.\n" +
        "- In Maharashtra it was inspired by **Vishnushastri Chiplunkar**, who criticised the prejudiced history of ancient India written by British officers.\n" +
        "- These historians tried to seek the **golden era** of Indian history, and are at times **blamed for ignoring the critical analysis** of historical truth.\n" +
        "- Names: Mahadev Govind Ranade, Ramkrishna Gopal Bhandarkar, Vinayak Damodar Savarkar, Rajendra Lal Mishra, Ramesh Chandra Majumdar, Kashi Prasad Jayswal, Radha Kumud Mukherjee, Bhagawan Lal Indraji, Vasudev Vishnu Mirashi and Anant Sadashiv Altekar.\n" +
        "- It helped **trigger the independence movement**; Savarkar's **'The Indian War of Independence, 1857'** is of great importance here.\n" +
        "- It gave **momentum to regional histories**, drawing attention to the geographic conditions and history of **south Indian regions**.\n" +
        "- **Justice Mahadev Govind Ranade**, in **'The Rise of Maratha Power'**, showed that the Maratha empire was not a suddenly erupted forest fire: its ground was prepared over a long period at the social, cultural and religious levels.\n\n" +
        "**Itihasacharya V. K. Rajwade:**\n" +
        "- Wrote in Marathi on history, linguistics, etymology and grammar, and held firmly that **we should write our own history**.\n" +
        "- Compiled and edited **22 volumes** of **'Marathyanchya Itihasachi Sadhane'**, with a scholarly preface to each.\n" +
        "- Said history is the **all-inclusive image of past societies**, not only stories of politics, conspiracies and wars for power; an event needs a balance of **Time, Space and Personalities**.\n" +
        "- Insisted on **authentic documentary sources**, and founded the **'Bharat Itihas Samshodhak Mandal'** in Pune on **7th July 1910**.\n\n" +
        "**Without a particular ideology:** Sir Jadunath Sarkar, Surendra Nath Sen, Riyasatkar G. S. Sardesai ('Marathi Riyasat') and Tryambak Shankar Shejawalkar; recently Yashawant Dinkar Phadke and Ramchandra Guha.",
      table: {
        columns: ["Name", "Work or role"],
        rows: [
          { cells: ["Vishnushastri Chiplunkar", "Inspired nationalistic writing in Maharashtra"] },
          { cells: ["V. K. Rajwade", "22 volumes of 'Marathyanchya Itihasachi Sadhane'; Bharat Itihas Samshodhak Mandal, 1910"], pyqExampleId: "124d1877-bd21-4c7d-b9b3-ba9f03f59583" },
          { cells: ["Vinayak Damodar Savarkar", "'The Indian War of Independence, 1857'"], pyqExampleId: "83fe76b2-79ea-4f45-8634-b4a249f6ca69" },
          { cells: ["Justice Mahadev Govind Ranade", "'The Rise of Maratha Power'"] },
          { cells: ["G. S. Sardesai", "'Marathi Riyasat'; wrote without a particular ideology"] },
        ],
      },
      pyqExampleId: "81b31c5e-63bc-49c7-95f6-4af936ddac54",
      selfCheckExample: {
        prompt: "A historian educated in the British system writes to bring back pride in India's ancient glory. Which school is this, who inspired it in Maharashtra, and what is it at times blamed for?",
        steps: [
          "Restoring pride in India's ancient glory is the aim of nationalistic historiography.",
          "In Maharashtra it was inspired by Vishnushastri Chiplunkar.",
          "Its historians are at times blamed for ignoring critical analysis of historical truth.",
        ],
        answer: "Nationalistic historiography; Vishnushastri Chiplunkar; ignoring the critical analysis of historical truth.",
      },
      practiceSet: [
        { prompt: "What did V. K. Rajwade found in Pune, and on which date?", answer: "The 'Bharat Itihas Samshodhak Mandal', on 7th July 1910" },
        { prompt: "How many volumes of 'Marathyanchya Itihasachi Sadhane' did Rajwade compile and edit?", answer: "22 volumes" },
        { prompt: "According to Rajwade, which three factors must be in balance for an event to qualify as one?", answer: "Time, Space and Personalities" },
        { prompt: "Why was G. S. Sardesai called 'Riyasatkar'?", answer: "Because his 'Marathi Riyasat' became so famous" },
      ],
      traps: [
        {
          title: "Jadunath Sarkar was not a nationalistic historian",
          body: "The book lists **Sir Jadunath Sarkar** among historians who wrote **without embracing a particular ideology**, with Surendra Nath Sen, G. S. Sardesai and T. S. Shejawalkar. Keep him out of a nationalistic list.",
        },
        {
          title: "Savarkar's book is nationalistic, not Marxist",
          body: "**'The Indian War of Independence, 1857'** belongs to **nationalistic** historiography: it helped trigger the independence movement. A wrong pair calling it Marxist is the wrong one.",
        },
        {
          title: "Regional history: name the cause",
          body: "Regional history gained momentum **because of nationalistic historiography**, and attention turned to the **south Indian regions**. Writing only about Maharashtra misses the book's point.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhi-marxist-subaltern",
      name: "Post-independence schools: Marxist and subaltern history",
      intuition:
        "After independence, historians stopped writing only about kings. Marxist historians asked who owned the means of production. Subaltern historians went further down and wrote history starting from the people at the very bottom of society.",
      definition:
        "After independence, cultural, social and economic histories were written along with dynastic ones. Three ideological schools mainly influenced this era: **Marxist, subaltern and feminist** history.\n\n" +
        "**Marxist history:**\n" +
        "- The **means of production, modes of production and industrial relations** are at the centre; analysing the impact of every significant social event is its basic theme.\n" +
        "- Marxist historians in India studied the **transitions within the caste system**.\n" +
        "- Notable historians: **Damodar Dharmanand Kosambi, Comrade Shripad Amrut Dange, Ram Sharan Sharma, Comrade Sharad Patil**.\n" +
        "- Comrade Dange, a founder member of the **Indian Communist Party**, wrote **'Primitive Communism to Slavery'**.\n\n" +
        "**Subaltern history:**\n" +
        "- Subaltern means the **'bottommost ranks'**; history is written starting from the bottommost ranks of society. Its **seeds are in Marxist historiography**.\n" +
        "- The Italian historian **Antonio Gramsci** was very important in developing the idea; **folklore** is a very important source.\n" +
        "- **Ranjit Guha** played a major role in making it an important academic school.\n" +
        "- Long before, **Mahatma Jyotirao Phule** unfolded the history of the **'shudratishudra'** communities in **'Gulamgiri'**, and **Dr Babasaheb Ambedkar** wrote **'Who Were the Shudras'** and **'The Untouchables'** on the unacknowledged role of the Dalit castes.",
      table: {
        columns: ["School", "Centre of study", "Names to remember"],
        rows: [
          { cells: ["Marxist history", "Means and modes of production, industrial relations; transitions in the caste system", "D. D. Kosambi, S. A. Dange, Ram Sharan Sharma, Sharad Patil"], pyqExampleId: "a4eab318-68da-429f-92a6-3101efe211fd" },
          { cells: ["Subaltern history", "The bottommost ranks of society; folklore as a source", "Antonio Gramsci, Ranjit Guha, Mahatma Phule, Dr Ambedkar"], pyqExampleId: "7f478120-5b66-4606-97e5-e10b6552822b" },
        ],
      },
      pyqExampleId: "d0060679-2dc4-44eb-ab39-a05ac6e2a249",
      selfCheckExample: {
        prompt: "A historian writes the story of landless labourers from their folk songs and tales instead of from court records. Which school is this, and which Indian historian made it an academic school?",
        steps: [
          "Writing from the bottommost ranks of society is subaltern history.",
          "Folklore is a very important source for subaltern history.",
          "Ranjit Guha established it as an important academic school.",
        ],
        answer: "Subaltern history; Ranjit Guha.",
      },
      practiceSet: [
        { prompt: "What does 'subaltern' mean?", answer: "The bottommost ranks" },
        { prompt: "Name the book by Comrade Dange that represents Marxist historiography.", answer: "'Primitive Communism to Slavery'" },
        { prompt: "In which book did Mahatma Phule unfold the history of the shudratishudra communities?", answer: "'Gulamgiri'" },
        { prompt: "What did Marxist historians in India study about the caste system?", answer: "The transitions within the caste system" },
      ],
      traps: [
        {
          title: "Subaltern grew out of Marxist",
          body: "The **seeds of subaltern history are in Marxist historiography**. Gramsci was Italian; **Ranjit Guha** was the Indian who built the academic school.",
        },
        {
          title: "'Who were the Shudras' is subaltern, by Ambedkar",
          body: "**'Who Were the Shudras'** and **'The Untouchables'** are Dr Babasaheb Ambedkar's examples of **subaltern** history, not feminist writing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhi-feminist",
      name: "Feminist history in India",
      intuition:
        "For a long time mostly men wrote Indian history, so women's role was left out. Feminist historians set out to bring that role back, collect what women themselves wrote, and rethink women's place in history.",
      definition:
        "Mainly **male scholars** wrote Indian history for a long time, so the role and achievements of women stayed **neglected**. Feminist historians had to **highlight this fact**, **study and compile the historical writings of women**, and **rethink women's position** in history.\n" +
        "- **Tarabai Shinde** was the foremost 19th century woman author writing about women. She attacked the male dominated social system and the caste system. Her **'Stripurush Tulana'** (**1882**) is acknowledged as the **first feminist book in India**.\n" +
        "- **Pandita Ramabai's** **'The High Caste Hindu Woman'** was published in **1888**.\n" +
        "- Post-independence feminist writing dealt with women's **employment**, their treatment at the **workplace** and their right to **political equality**.\n" +
        "- **Meera Kosambi's** **'Crossing Thresholds: Feminist Essays in Social History'** has essays on the lives of women like Pandita Ramabai and **Dr Rukhamabai**, the **first practicing lady doctor of India**.\n" +
        "- **Dr Sharmila Rege's** **'Writing Caste, Writing Gender: Reading Dalit Women's Testimonies'** has essays on the autobiographies of **Dalit women**.",
      table: {
        columns: ["Writer", "Work", "Year or note"],
        rows: [
          { cells: ["Tarabai Shinde", "Stripurush Tulana", "1882; the first feminist book in India"], pyqExampleId: "73cc945a-3f3f-4baa-856e-77369aa7c7b2", noteAmber: "Board 2020 paired this book wrongly with Pandita Ramabai." },
          { cells: ["Pandita Ramabai", "The High Caste Hindu Woman", "1888"] },
          { cells: ["Meera Kosambi", "Crossing Thresholds: Feminist Essays in Social History", "Life stories of Pandita Ramabai and Dr Rukhamabai"] },
          { cells: ["Dr Sharmila Rege", "Writing Caste, Writing Gender: Reading Dalit Women's Testimonies", "Essays on Dalit women's autobiographies"] },
        ],
      },
      pyqExampleId: "962c05a7-b7bb-4d28-a71d-2bfcb4dcf9f7",
      selfCheckExample: {
        prompt: "A researcher wants to study the autobiographies of Dalit women in Maharashtra. Whose book of essays should she read, and what three tasks does the book say feminist historians faced?",
        steps: [
          "Dr Sharmila Rege's 'Writing Caste, Writing Gender: Reading Dalit Women's Testimonies' has essays on the autobiographies of Dalit women.",
          "Feminist historians had to highlight that women's role was neglected, study and compile women's historical writings, and rethink women's position in history.",
        ],
        answer: "Dr Sharmila Rege's book; the tasks: highlight the neglect of women's role, compile women's writings, rethink women's position in history.",
      },
      practiceSet: [
        { prompt: "Why did the role and achievements of women remain neglected in Indian history?", answer: "Because mainly male scholars wrote Indian history for a long time" },
        { prompt: "Which issues did the feminist literature of the post-independence era deal with?", answer: "The employment of women, their treatment at the workplace and their right to political equality" },
        { prompt: "What did Tarabai Shinde attack in her writing?", answer: "The male dominated social system and the caste system" },
      ],
      traps: [
        {
          title: "Stripurush Tulana is Tarabai Shinde's",
          body: "**'Stripurush Tulana'** (1882) is by **Tarabai Shinde**. **Pandita Ramabai** wrote **'The High Caste Hindu Woman'** (1888). Wrong pair questions swap these two.",
        },
      ],
    },
  ],
};
