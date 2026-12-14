import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_PI_SOCIETY_NOTE: SubtopicNote = {
  subtopicName: "People's Movements, Science and Culture",
  title: "People's Movements, Science and Culture",
  oneLineDefinition:
    "The Telangana peasant struggle, the women's organisations and the anti-price rise movement of the 1970s, and the people and events of India's science, cinema and television after 1947.",
  whyItMatters:
    "Six questions in the bank. Three of them are about movements, and two of those come from Maharashtra: MPSC asks which city a women's group worked in and which state's women led the protest against rising prices. The other three are about Homi Bhabha, Prithviraj Kapoor and the Ramayan serial.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgpiso-movements",
      name: "Peasant and women's movements",
      intuition:
        "After 1947 the protests changed shape: peasants fought landlords, and in the 1970s women organised in the cities. MPSC asks each movement's place and the group behind it, and sets older movements as wrong options.",
      definition:
        "Peasants:\n" +
        "- **Telangana movement (1946 to 1951)**: peasants of the Nizam's Hyderabad, led by the Communists and the Andhra Mahasabha, rose against landlords and the Nizam's forces. It was the **biggest peasant guerrilla war** (गनिमी युद्ध) of modern Indian history.\n" +
        "- **Tebhaga movement (1946 to 1947)**: sharecroppers in **Bengal** demanded two-thirds of the crop.\n\n" +
        "Women:\n" +
        "- **Anti-price rise movement (1973 to 1975)**: communist and socialist women in the cities of **Maharashtra**, led by **Mrinal Gore** and **Ahilya Rangnekar**, protested against rising prices (भाववाढ).\n" +
        "- Women's organisations of the 1970s: the **Progressive Organisation of Women** in **Hyderabad**, the **Purogami Stri Sangathana** in **Pune**, the **Stri Mukti Sangathana** (स्त्री मुक्ती संघटना) in **Mumbai**, and the **Mahila Dakshata Samiti** in **Delhi** (1977).",
      table: {
        columns: ["Movement or group", "Place", "When"],
        rows: [
          { cells: ["Telangana peasant struggle", "Hyderabad State", "1946 to 1951"] },
          { cells: ["Tebhaga movement", "Bengal", "1946 to 1947"] },
          { cells: ["Anti-price rise movement", "Cities of Maharashtra", "1973 to 1975"], pyqExampleId: "b3238695-e547-4749-b74e-9a4bcc07a1f2" },
          { cells: ["Progressive Organisation of Women", "Hyderabad", "1970s"] },
          { cells: ["Stri Mukti Sangathana", "Mumbai", "1970s"] },
          { cells: ["Mahila Dakshata Samiti", "Delhi", "1977"], pyqExampleId: "82a443d6-0778-41af-951e-b49c9beb5594" },
        ],
      },
      pyqExampleId: "7f6b5eed-f8a0-48bb-84a0-605903284d58",
      selfCheckExample: {
        prompt: "Which women leaders led the anti-price rise movement of 1973 to 1975, and in which state?",
        steps: [
          "The movement was organised by communist and socialist women in the cities of Maharashtra.",
          "Its best-known leaders were Mrinal Gore and Ahilya Rangnekar.",
        ],
        answer: "Mrinal Gore and Ahilya Rangnekar, in Maharashtra.",
      },
      practiceSet: [
        { prompt: "In which city did the Mahila Dakshata Samiti begin?", answer: "Delhi (1977)" },
        { prompt: "In which region did sharecroppers run the Tebhaga movement of 1946 to 1947?", answer: "Bengal" },
        { prompt: "In which city did the Stri Mukti Sangathana work?", answer: "Mumbai" },
        { prompt: "Which movement of 1946 to 1951 was the biggest peasant guerrilla war of modern Indian history?", answer: "The Telangana movement" },
      ],
      traps: [
        {
          title: "Moplah and the Deccan Riots came much earlier",
          body: "The **Moplah revolt** was in Malabar in **1921**, and the **Deccan Riots** against moneylenders in **1875**. The guerrilla war of peasants after 1946 was **Telangana**.",
        },
        {
          title: "Mahila Dakshata Samiti is Delhi, not Kolkata",
          body: "The **Mahila Dakshata Samiti** started in **Delhi** in 1977. The Pune, Mumbai and Hyderabad pairs are the ones MPSC sets as correct.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgpiso-culture",
      name: "Science, cinema and television",
      intuition:
        "A few names stand for whole fields: Bhabha for atomic energy, Sarabhai for space. In culture MPSC asks dates of famous serials and the actors who sat in Parliament. Learn one line for each.",
      definition:
        "Science:\n" +
        "- **Dr Homi Jehangir Bhabha**: founder of India's **atomic energy programme** (अणुऊर्जा कार्यक्रम). He set up the **Tata Institute of Fundamental Research (1945)** and chaired the **Atomic Energy Commission (1948)**. The Trombay centre was renamed the **Bhabha Atomic Research Centre** in 1967, after his death.\n" +
        "- **Dr Vikram Sarabhai**: founder of the **space programme** (ISRO, 1969).\n" +
        "- **Dr A. P. J. Abdul Kalam**: the missile programme; President 2002 to 2007.\n\n" +
        "Cinema and television:\n" +
        "- **Prithviraj Kapoor**, actor and founder of **Prithvi Theatres (1944)**, was a nominated member of the **Rajya Sabha** from **1952**. In a 1954 debate he defended cinema against the charge that it spoiled the young.\n" +
        "- **Doordarshan** began in Delhi in **1959**. **Ramanand Sagar's Ramayan**, 78 episodes, was first telecast in **1987 to 1988**; B. R. Chopra's **Mahabharat** followed in **1988 to 1990**.",
      table: {
        columns: ["Person or event", "Known for", "Year"],
        rows: [
          { cells: ["Homi Jehangir Bhabha", "Atomic energy programme", "1948 (Atomic Energy Commission)"], pyqExampleId: "415ccabb-8b97-48c4-94c1-66b162d80fba" },
          { cells: ["Vikram Sarabhai", "Space programme", "1969 (ISRO)"] },
          { cells: ["Prithviraj Kapoor", "Actor in the Rajya Sabha", "1952"], pyqExampleId: "992e2eb7-5434-45ea-a39c-06551f46e0e1" },
          { cells: ["Doordarshan begins", "Television in Delhi", "1959"] },
          { cells: ["Ramayan serial", "Ramanand Sagar, 78 episodes", "1987 to 1988"] },
        ],
      },
      pyqExampleId: "5da5e457-2582-48ab-a33d-fc55ea11de2b",
      selfCheckExample: {
        prompt: "Who is called the founder of India's atomic energy programme, and which institute did he set up in 1945?",
        steps: [
          "Homi Jehangir Bhabha laid the base of India's nuclear research and chaired the Atomic Energy Commission from 1948.",
          "In 1945 he set up the Tata Institute of Fundamental Research.",
        ],
        answer: "Dr Homi Jehangir Bhabha; the Tata Institute of Fundamental Research.",
      },
      practiceSet: [
        { prompt: "Who founded India's space programme?", answer: "Dr Vikram Sarabhai" },
        { prompt: "In which year did Doordarshan begin in Delhi?", answer: "1959" },
        { prompt: "Which theatre company did Prithviraj Kapoor found in 1944?", answer: "Prithvi Theatres" },
        { prompt: "Who made the television serial Mahabharat of 1988 to 1990?", answer: "B. R. Chopra" },
      ],
      traps: [
        {
          title: "Bhabha for atoms, Sarabhai for space",
          body: "**Bhabha** founded the **atomic energy** programme; **Sarabhai** the **space** programme. **Kalam** is remembered for **missiles**, not for founding either.",
        },
        {
          title: "Prithviraj, not Raj Kapoor, sat in the Rajya Sabha",
          body: "The actor nominated to the **Rajya Sabha** in **1952** was **Prithviraj Kapoor**, the father. **Raj Kapoor** was his son.",
        },
      ],
    },
  ],
};
