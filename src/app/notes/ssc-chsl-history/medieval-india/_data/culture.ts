import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_HME_CULTURE_NOTE: SubtopicNote = {
  subtopicName: "Saints, Books and Monuments",
  title: "Saints, Books and Monuments",
  oneLineDefinition:
    "The bhakti saints and the books of their songs, the writers and scholars of the period, and where the great temples and forts stand and who built them.",
  whyItMatters:
    "Nine questions in the bank, seven of them from the 2025 shifts. Three ask whose songs fill a book or where a teacher was born, two ask about a scholar and his work, and four ask about a monument: its builder, its state or its size. Most are matching questions, so learn each pair both ways.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslhmecu-saints",
      name: "Saints and their songs",
      intuition:
        "Bhakti began in the Tamil country with two groups of saint-poets and spread north over the next six hundred years. Each saint goes with one god, one region and often one book.",
      definition:
        "In the south:\n" +
        "- **Alvars** (12 saints, devotees of **Vishnu**): their hymns form the **Nalayira Divya Prabandham**.\n" +
        "- **Nayanars** (63 saints, devotees of **Shiva**): their songs are in the **Tevaram**.\n" +
        "- **Shankara** (eighth century): born at **Kaladi** in **Kerala**; taught **Advaita** (non-dualism).\n" +
        "- **Ramanuja** (eleventh to twelfth century): born at **Sriperumbudur** in Tamil Nadu; taught **Vishishtadvaita** (qualified non-dualism).\n" +
        "- **Basavanna** (twelfth century, Karnataka): led the **Virashaiva** (Lingayat) movement.\n\n" +
        "In the north and west:\n" +
        "- **Kabir** (fifteenth century, Varanasi): his verses are collected in the **Bijak**, and some in the **Guru Granth Sahib**.\n" +
        "- **Surdas** wrote the **Sursagar**, on Krishna; **Tulsidas** wrote the **Ramcharitmanas**, in Awadhi.\n" +
        "- **Mirabai** was a Rajput princess devoted to Krishna; **Namdev** of Maharashtra sang of Vithoba; **Chaitanya** led a Krishna movement in Bengal.",
      table: {
        columns: ["Saint or group", "Region", "Teaching or book"],
        rows: [
          { cells: ["Alvars", "Tamil Nadu", "Nalayira Divya Prabandham"] },
          { cells: ["Nayanars", "Tamil Nadu", "Tevaram"] },
          { cells: ["Shankara", "Kerala", "Advaita"], pyqExampleId: "8a8ed50b-8e34-494b-9bb8-9071bad7c741" },
          { cells: ["Ramanuja", "Tamil Nadu", "Vishishtadvaita"] },
          { cells: ["Basavanna", "Karnataka", "Virashaiva movement"] },
          { cells: ["Kabir", "Varanasi", "Bijak"], pyqExampleId: "5bef44a6-fa78-44a0-91e4-eb7d543f0529" },
          { cells: ["Surdas", "North India", "Sursagar"] },
          { cells: ["Tulsidas", "North India", "Ramcharitmanas"] },
        ],
      },
      pyqExampleId: "ee2fe68e-78b4-410b-8d6a-570be340685e",
      selfCheckExample: {
        prompt: "Shankara and Ramanuja were both great teachers of Vedanta. Where was each born, and what did each teach?",
        steps: [
          "Shankara was born at Kaladi in Kerala in the eighth century and taught Advaita.",
          "Ramanuja was born at Sriperumbudur in Tamil Nadu and taught Vishishtadvaita.",
        ],
        answer: "Shankara: Kerala, Advaita. Ramanuja: Tamil Nadu, Vishishtadvaita.",
      },
      practiceSet: [
        { prompt: "How many Nayanar saints are counted, and which god did they worship?", answer: "63, Shiva" },
        { prompt: "Who wrote the Ramcharitmanas?", answer: "Tulsidas" },
        { prompt: "Which movement did Basavanna lead in Karnataka?", answer: "The Virashaiva (Lingayat) movement" },
        { prompt: "In which collection are the songs of the Nayanars found?", answer: "The Tevaram" },
        { prompt: "Who wrote the Sursagar?", answer: "Surdas" },
      ],
      traps: [
        {
          title: "Alvars for Vishnu, Nayanars for Shiva",
          body: "The **Alvars** sang of **Vishnu** and the **Nayanars** of **Shiva**. Swapping the two groups is the commonest slip on this topic.",
        },
        {
          title: "The Ettutogai is not a bhakti book",
          body: "The **Ettutogai** (Eight Anthologies) is an older **Sangam** collection of Tamil poems. It holds no bhakti hymns.",
        },
        {
          title: "Shankara is Kerala, Ramanuja is Tamil Nadu",
          body: "Both taught Vedanta, so they are set as decoys for each other. **Shankara** was born in **Kerala**; **Ramanuja** in **Tamil Nadu**, about three centuries later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmecu-books",
      name: "Writers and scholars",
      intuition:
        "A book question gives four authors who wrote in different centuries. Know each book with its author and one word on what it is about.",
      definition:
        "- **Brahmagupta** (seventh century): the **Brahmasphutasiddhanta** (628), with the first rules for working with **zero** and **negative numbers**.\n" +
        "- **Bhaskara II** (twelfth century): the **Lilavati**, on arithmetic.\n" +
        "- **Harisena** (tenth century): the **Brihatkathakosha**, a Sanskrit collection of **Jain** stories.\n" +
        "- **Kshemendra** (eleventh century, Kashmir): the **Brihatkathamanjari**, a retelling of Gunadhya's Brihatkatha.\n" +
        "- **Kalhana** (twelfth century): the **Rajatarangini**, the history of the kings of Kashmir.\n" +
        "- **Jayadeva** (twelfth century): the **Gita Govinda**, on Krishna and Radha.\n" +
        "- **Dandin** wrote the **Dashakumaracharita**; **Bhavabhuti** wrote the **Uttararamacharita**.",
      table: {
        columns: ["Writer", "Century", "Work", "About"],
        rows: [
          { cells: ["Brahmagupta", "Seventh", "Brahmasphutasiddhanta", "Zero and negative numbers"] },
          { cells: ["Bhaskara II", "Twelfth", "Lilavati", "Arithmetic"] },
          { cells: ["Harisena", "Tenth", "Brihatkathakosha", "Jain stories"], pyqExampleId: "55ecfe63-d0fd-4e62-93c8-7bf34b84b7d4" },
          { cells: ["Kshemendra", "Eleventh", "Brihatkathamanjari", "Gunadhya's tales retold"] },
          { cells: ["Kalhana", "Twelfth", "Rajatarangini", "Kings of Kashmir"] },
          { cells: ["Jayadeva", "Twelfth", "Gita Govinda", "Krishna and Radha"] },
        ],
      },
      pyqExampleId: "7a53f310-f6ae-412d-96b2-fda8da028fd8",
      selfCheckExample: {
        prompt: "The Brihatkathakosha and the Brihatkathamanjari have nearly the same name. Who wrote each?",
        steps: ["The Brihatkathakosha, a book of Jain stories, is by Harisena.", "The Brihatkathamanjari, a retelling of Gunadhya, is by Kshemendra of Kashmir."],
        answer: "Brihatkathakosha: Harisena. Brihatkathamanjari: Kshemendra.",
      },
      practiceSet: [
        { prompt: "Who wrote the Lilavati?", answer: "Bhaskara II" },
        { prompt: "Who wrote the Gita Govinda?", answer: "Jayadeva" },
        { prompt: "Who wrote the Rajatarangini?", answer: "Kalhana" },
        { prompt: "Who wrote the Dashakumaracharita?", answer: "Dandin" },
        { prompt: "Who wrote the Uttararamacharita?", answer: "Bhavabhuti" },
      ],
      traps: [
        {
          title: "Kosha is Harisena, manjari is Kshemendra",
          body: "Match these two books by the last part of the title: the Brihatkatha**kosha** is **Harisena's**, the Brihatkatha**manjari** is **Kshemendra's**.",
        },
        {
          title: "Aryabhata came before Brahmagupta",
          body: "**Aryabhata** wrote the Aryabhatiya in 499, in the fifth century. **Brahmagupta** wrote over a century later, in 628.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmecu-monuments",
      name: "Temples and forts: builder and state",
      intuition:
        "A monument question asks one of three things: who built it, which state it stands in, or a famous number about it. Keep all three on one line for each monument.",
      definition:
        "- **Brihadisvara temple**, **Thanjavur** (Tamil Nadu): built by **Rajaraja I** around 1010 in the **Dravida** style; a UNESCO World Heritage Site.\n" +
        "- **Qutb Minar**, **Delhi**: begun by **Qutbuddin Aibak** and finished by **Iltutmish**; sandstone, about **72.5 m** tall, **14.32 m** across at the base and about 2.75 m at the top.\n" +
        "- **Golconda Fort**, **Hyderabad** (Telangana): seat of the **Qutb Shahi** kings.\n" +
        "- **Bharatpur Fort** (Lohagarh), **Rajasthan**: built by the **Jat** ruler **Suraj Mal**.\n" +
        "- **Gwalior Fort** (Madhya Pradesh): by tradition founded by **Raja Suraj Sen** (Sourya Sena), with its walls around the hill dated to **773 CE**. **Raja Man Singh Tomar** later built its **Man Mandir** palace.\n" +
        "- **Gol Gumbaz**, **Bijapur** (Karnataka): the tomb of **Muhammad Adil Shah**.\n" +
        "- **Vijay Stambha**, **Chittorgarh** (Rajasthan): raised by **Rana Kumbha** of Mewar.",
      table: {
        columns: ["Monument", "Place", "State", "Built by"],
        rows: [
          { cells: ["Brihadisvara temple", "Thanjavur", "Tamil Nadu", "Rajaraja I"], pyqExampleId: "c068378a-3ffe-4036-913a-d61693712b29" },
          { cells: ["Qutb Minar", "Delhi", "Delhi", "Aibak, finished by Iltutmish"], pyqExampleId: "72169c1f-7d60-4bc7-91e4-4ff6f3547750" },
          { cells: ["Golconda Fort", "Hyderabad", "Telangana", "Qutb Shahi kings"] },
          { cells: ["Bharatpur Fort", "Bharatpur", "Rajasthan", "Suraj Mal (Jat)"] },
          { cells: ["Gwalior Fort", "Gwalior", "Madhya Pradesh", "Suraj Sen, by tradition"], pyqExampleId: "dc301c23-088f-4575-8d20-e0e5b0a1b95e" },
          { cells: ["Gol Gumbaz", "Bijapur", "Karnataka", "Muhammad Adil Shah"] },
          { cells: ["Vijay Stambha", "Chittorgarh", "Rajasthan", "Rana Kumbha"] },
        ],
      },
      pyqExampleId: "75fa84ef-dc17-48b6-b12a-88f848d27de4",
      selfCheckExample: {
        prompt: "Who began the Qutb Minar, and who finished it?",
        steps: ["Qutbuddin Aibak, the first Sultan of Delhi, began it.", "Iltutmish, who ruled after him, added the upper storeys."],
        answer: "Begun by Qutbuddin Aibak, finished by Iltutmish.",
      },
      practiceSet: [
        { prompt: "In which state is the Gol Gumbaz?", answer: "Karnataka" },
        { prompt: "Who raised the Vijay Stambha at Chittorgarh?", answer: "Rana Kumbha" },
        { prompt: "Which Tomar king built the Man Mandir palace at Gwalior?", answer: "Raja Man Singh Tomar" },
        { prompt: "About how tall is the Qutb Minar?", answer: "About 72.5 m" },
        { prompt: "In which architectural style was the Brihadisvara temple built?", answer: "The Dravida style" },
      ],
      traps: [
        {
          title: "Check each monument pair on its own",
          body: "SSC often prints a monument with the wrong state. Judge every pair alone: **Golconda** is in **Telangana**, **Bharatpur** in **Rajasthan**, **Gwalior** in **Madhya Pradesh**.",
        },
        {
          title: "Aibak only began the Qutb Minar",
          body: "Qutbuddin Aibak built the first storey; **Iltutmish** added the upper storeys. A question on who completed it wants Iltutmish.",
        },
        {
          title: "The Brihadisvara temple is at Thanjavur, not Madurai",
          body: "Madurai's great temple is the Meenakshi temple. The Chola **Brihadisvara** temple stands at **Thanjavur**.",
        },
      ],
    },
  ],
};
