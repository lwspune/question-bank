import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HMO_CULTURE_NOTE: SubtopicNote = {
  subtopicName: "India After 1947 and Culture",
  title: "India After 1947 and Culture",
  oneLineDefinition:
    "The first years of free India and the questions RRB files with modern history: writers and their books, musicians and composers, folk songs and dances by state, and the Kalamkari craft.",
  whyItMatters:
    "This page holds 12 questions, and seven are MODERATE because they reach past the textbook into music, dance and literature. The quickest marks are the three on free India (the first Finance Minister, Nehru's temples, Prime Ministers who were Chief Ministers); the culture questions reward a habit of tying every name to one state or one art.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhmocu-republic",
      name: "The first years of free India",
      intuition:
        "Free India's first cabinet and Nehru's plans are a small set of facts that RRB asks again and again. The Prime Minister questions need a second list: who ran a state before reaching Delhi.",
      definition:
        "The facts:\n" +
        "- **R. K. Shanmukham Chetty** was independent India's **first Finance Minister** and presented its first Union Budget on **26 November 1947**. In the same first cabinet **Rajkumari Amrit Kaur** held Health, **Baldev Singh** Defence and **C. H. Bhabha** Commerce.\n" +
        "- **Jawaharlal Nehru** called the great multipurpose dams, above all **Bhakra Nangal**, the **temples of modern India**.\n" +
        "- **Prime Ministers who had been Chief Ministers**: Morarji Desai (Bombay State), Charan Singh (Uttar Pradesh), V. P. Singh (Uttar Pradesh), P. V. Narasimha Rao (Andhra Pradesh), H. D. Deve Gowda (Karnataka) and Narendra Modi (Gujarat).\n" +
        "- **Prime Ministers who never were**: among them Nehru, Lal Bahadur Shastri, Indira Gandhi, Rajiv Gandhi, **Chandra Shekhar**, I. K. Gujral, Atal Bihari Vajpayee and Manmohan Singh.",
      table: {
        columns: ["Prime Minister", "Earlier Chief Minister of"],
        rows: [
          { cells: ["Morarji Desai", "Bombay State"] },
          { cells: ["Charan Singh", "Uttar Pradesh"] },
          { cells: ["V. P. Singh", "Uttar Pradesh"] },
          { cells: ["P. V. Narasimha Rao", "Andhra Pradesh"] },
          { cells: ["H. D. Deve Gowda", "Karnataka"] },
          { cells: ["Narendra Modi", "Gujarat"] },
        ],
      },
      pyqExampleId: "b4bf6776-942c-444e-9dd0-7dbc590e5e8d",
      selfCheckExample: {
        prompt: "Of Charan Singh and I. K. Gujral, which one had been a Chief Minister before becoming Prime Minister, and of which state?",
        steps: ["Charan Singh was Chief Minister of Uttar Pradesh.", "I. K. Gujral never held a Chief Minister's post."],
        answer: "Charan Singh, of Uttar Pradesh.",
      },
      practiceSet: [
        { prompt: "Which dam is most often named as one of Nehru's temples of modern India?", answer: "Bhakra Nangal" },
        { prompt: "On what date was free India's first Union Budget presented?", answer: "26 November 1947" },
        { prompt: "Who was the Health Minister in free India's first cabinet?", answer: "Rajkumari Amrit Kaur" },
        { prompt: "Of which state was H. D. Deve Gowda Chief Minister before he became Prime Minister?", answer: "Karnataka" },
      ],
      traps: [
        {
          title: "Temples meant dams",
          body: "Nehru's phrase **temples of modern India** was about **dams** and the big projects of the plans, not schools, hospitals or Parliament.",
        },
        {
          title: "The first budget was Chetty's, not Mathai's",
          body: "**R. K. Shanmukham Chetty** presented the first budget in 1947. **John Mathai**, the next Finance Minister, presented the first budget of the Republic in 1950, so his name is a ready distractor.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmocu-books",
      name: "Writers and their books",
      intuition:
        "A book question is a matching game with four writers and four books, one of which is right. Learn each book with its language and one line on what it is about, and the wrong pairs fall away.",
      definition:
        "The pairs RRB uses:\n" +
        "- **Anandamath** (Bengali, 1882): **Bankim Chandra Chatterjee**; it carries the song **Vande Mataram** and is set in the Sanyasi rebellion.\n" +
        "- **Devdas** (Bengali, 1917): **Sarat Chandra Chattopadhyay**.\n" +
        "- **Kamayani** (Hindi epic poem): **Jaishankar Prasad**. **Madhushala** (Hindi, 1935): **Harivansh Rai Bachchan**.\n" +
        "- **Yamuna Paryatan** (1857): **Baba Padmanji**; counted as the **first Marathi novel**, it attacked the treatment of Hindu **widows**.\n" +
        "- **The Golden Threshold** (1905): **Sarojini Naidu**'s first book of poems, with an introduction by the English critic **Arthur Symons**. (W. B. Yeats wrote the introduction to Tagore's **Gitanjali**.)",
      table: {
        columns: ["Book", "Writer", "Language"],
        rows: [
          { cells: ["Anandamath", "Bankim Chandra Chatterjee", "Bengali"] },
          { cells: ["Devdas", "Sarat Chandra Chattopadhyay", "Bengali"], pyqExampleId: "ef49d901-32de-4dae-95a9-093108f396a9" },
          { cells: ["Kamayani", "Jaishankar Prasad", "Hindi"] },
          { cells: ["Madhushala", "Harivansh Rai Bachchan", "Hindi"] },
          { cells: ["Yamuna Paryatan", "Baba Padmanji", "Marathi"], pyqExampleId: "bb2b8943-fe2b-4387-899d-c5fe9324eddb" },
          { cells: ["The Golden Threshold", "Sarojini Naidu", "English"], pyqExampleId: "3674feaf-cd69-450d-be13-ab3c4387abca" },
        ],
      },
      pyqExampleId: "ef49d901-32de-4dae-95a9-093108f396a9",
      selfCheckExample: {
        prompt: "Which novel contains the song Vande Mataram, and who wrote it?",
        steps: ["Vande Mataram first appeared in the Bengali novel Anandamath (1882).", "Its author was Bankim Chandra Chatterjee."],
        answer: "Anandamath, by Bankim Chandra Chatterjee.",
      },
      practiceSet: [
        { prompt: "Who wrote the Hindi poem Madhushala?", answer: "Harivansh Rai Bachchan" },
        { prompt: "Which work is counted as the first novel in Marathi?", answer: "Yamuna Paryatan, by Baba Padmanji" },
        { prompt: "Who wrote the introduction to Tagore's Gitanjali?", answer: "W. B. Yeats" },
        { prompt: "Who wrote the Hindi epic poem Kamayani?", answer: "Jaishankar Prasad" },
      ],
      traps: [
        {
          title: "Two Chatterjees, two novels",
          body: "**Bankim** Chandra wrote **Anandamath**; **Sarat** Chandra wrote **Devdas**. An option giving Anandamath to Tagore or Devdas to Bankim is a crossed pair.",
        },
        {
          title: "Symons for Naidu, Yeats for Tagore",
          body: "**Arthur Symons** introduced The Golden Threshold. Yeats is offered because he introduced Gitanjali, and Edmund Gosse because he encouraged Naidu to write on Indian themes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmocu-music",
      name: "Musicians and composers",
      intuition:
        "Every great musician RRB asks about is tied to one instrument or one style. If you know the instrument, three of the four options go at once.",
      definition:
        "The names:\n" +
        "- **Zakir Hussain** (1951 to 2024): **tabla**, famous for work with musicians abroad, such as the band **Shakti** with John McLaughlin; he won several Grammy Awards.\n" +
        "- **Hariprasad Chaurasia**: **flute** (bansuri). **Shivkumar Sharma**: **santoor**. **Bismillah Khan**: **shehnai**. **Ravi Shankar**: **sitar**.\n" +
        "- The **Trinity of Carnatic music**: **Tyagaraja**, **Muthuswami Dikshitar** and **Syama Sastri**. Dikshitar's kritis are known for a **slow, richly ornamented** style that brings out the full form of the raga; Tyagaraja's for their devotional feeling.",
      table: {
        columns: ["Musician", "Instrument or style"],
        rows: [
          { cells: ["Zakir Hussain", "Tabla"], pyqExampleId: "58516b7a-de44-489d-8d29-73d7cc6157a7" },
          { cells: ["Hariprasad Chaurasia", "Flute"] },
          { cells: ["Shivkumar Sharma", "Santoor"] },
          { cells: ["Bismillah Khan", "Shehnai"] },
          { cells: ["Muthuswami Dikshitar", "Carnatic kritis in slow tempo"], pyqExampleId: "a1e4ff0c-b837-4749-b6ab-5bbc70835fd1" },
          { cells: ["Tyagaraja", "Carnatic kritis of devotion"] },
        ],
      },
      pyqExampleId: "58516b7a-de44-489d-8d29-73d7cc6157a7",
      selfCheckExample: {
        prompt: "Name the three composers known as the Trinity of Carnatic music.",
        steps: ["They lived in the same period in the Thanjavur region.", "They are Tyagaraja, Muthuswami Dikshitar and Syama Sastri."],
        answer: "Tyagaraja, Muthuswami Dikshitar and Syama Sastri.",
      },
      practiceSet: [
        { prompt: "Which instrument did Bismillah Khan play?", answer: "The shehnai" },
        { prompt: "Which instrument is Shivkumar Sharma known for?", answer: "The santoor" },
        { prompt: "Which instrument does Hariprasad Chaurasia play?", answer: "The bansuri (flute)" },
      ],
      traps: [
        {
          title: "Zakir and Sajjad are different Hussains",
          body: "**Zakir Hussain** played the **tabla**. Sajjad Hussain was a **mandolin** player and music director, so the shared surname is a trap.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmocu-folk",
      name: "Folk songs, dances and crafts by state",
      intuition:
        "A folk form belongs to one people in one state. Find the state first: if you know only two pairs in a match-the-following, that is usually enough to leave one option.",
      definition:
        "The forms RRB asked, with their states:\n" +
        "- **Panihari** (Rajasthan): a song of women carrying water. **Baul** (Bengal): songs of wandering mystic singers. **Wanawan** (Jammu and Kashmir): wedding songs. **Khongjom Parba** (Manipur): a ballad of the Battle of Khongjom, 1891.\n" +
        "- **Raut Nacha** (Chhattisgarh): the dance of the Yadav (Raut) cowherds, in honour of **Lord Krishna**.\n" +
        "- **Nrityagram**: a dance village near **Bengaluru**, founded in **1990** by the **Odissi** dancer **Protima Gauri** (Protima Bedi).\n" +
        "- **Kalamkari** (Andhra Pradesh and Telangana): painted cloth. Its name means pen work, and in the Srikalahasti style the outlines are drawn with a pointed **bamboo pen**.",
      table: {
        columns: ["Form", "Kind", "State"],
        rows: [
          { cells: ["Panihari", "Folk song", "Rajasthan"], pyqExampleId: "df4a0b4d-10c8-4677-9131-c7b32b02a8c6" },
          { cells: ["Baul", "Folk song", "West Bengal"] },
          { cells: ["Wanawan", "Wedding song", "Jammu and Kashmir"] },
          { cells: ["Khongjom Parba", "Ballad", "Manipur"] },
          { cells: ["Raut Nacha", "Folk dance", "Chhattisgarh"], pyqExampleId: "191f1c89-0887-4cfc-a7f7-be3c83916b68" },
          { cells: ["Kalamkari", "Painted cloth", "Andhra Pradesh"], pyqExampleId: "ef0230f8-a7e1-4365-a5bd-7b7746e619fc" },
        ],
      },
      pyqExampleId: "966b999f-8858-474a-8238-6ece9412d7ad",
      selfCheckExample: {
        prompt: "A match-the-following pairs Baul and Wanawan with states. Which states are they?",
        steps: ["Baul is the song of the mystic minstrels of Bengal.", "Wanawan is the wedding song of Kashmir."],
        answer: "Baul: West Bengal. Wanawan: Jammu and Kashmir.",
      },
      practiceSet: [
        { prompt: "In which state is Raut Nacha danced?", answer: "Chhattisgarh" },
        { prompt: "Which battle does the Manipuri ballad Khongjom Parba recall?", answer: "The Battle of Khongjom, 1891" },
        { prompt: "Which tool draws the outlines in Srikalahasti Kalamkari?", answer: "A pointed bamboo pen" },
        { prompt: "Panihari songs of Rajasthan are about which daily task?", answer: "Women fetching water" },
      ],
      traps: [
        {
          title: "Kalamkari means pen work",
          body: "The word joins **kalam** (pen) and **kari** (work), so the drawing tool is a **pen** of bamboo, not a brush, needle or stylus.",
        },
        {
          title: "Raut Nacha honours Krishna",
          body: "The Rauts are cowherds, and Krishna is the cowherd god. Options offering Shiva, Rama or Parvati can be struck out.",
        },
      ],
    },
  ],
};
