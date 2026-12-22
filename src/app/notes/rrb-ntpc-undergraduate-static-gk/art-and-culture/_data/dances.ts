import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SAC_DANCES_NOTE: SubtopicNote = {
  subtopicName: "Classical and Folk Dances",
  title: "Classical and Folk Dances",
  oneLineDefinition:
    "The Natyashastra's three kinds of dance, the eight classical dances and their states, the dancers RRB has named with each one, and the folk dances of each state.",
  whyItMatters:
    "Thirteen questions in the bank, each from a different shift: four EASY, eight MODERATE and one HARD. Five of the thirteen name a dancer and ask the dance, and five are about folk dances (their state, their goddess or their UNESCO listing), so the two tables at the end carry most of the marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrusacda-natya",
      name: "Nritta, Nritya and Natya",
      intuition:
        "The Natyashastra, met on the music page, also splits dance into three kinds. The test is simple: does the dancer only move to the rhythm, also show feeling and meaning, or act out a full play?",
      definition:
        "Bharata Muni's **Natyashastra** divides dance into three:\n" +
        "- **Nritta:** pure dance. Rhythmic steps and movement only, with **no expression** and no story.\n" +
        "- **Nritya:** dance **with expression** (abhinaya): the face, eyes and hand gestures (mudras) carry a meaning or a mood.\n" +
        "- **Natya:** **dance drama**, a story acted out with dance, speech or song and several roles.\n\n" +
        "**The test, in order:** is there a story with several roles? Natya. If not, is there expression? Nritya. If neither, it is Nritta.\n\n" +
        "A dance form's name, such as Kuchipudi, is never one of these three categories.",
      authoredExample: {
        prompt: "A solo dancer shows Krishna stealing butter, using only her face and hand gestures while a song plays. There is no dialogue and no other role. Which of the three kinds of dance is this?",
        steps: [
          "There is a story but only one dancer and no acted roles, so it is not Natya.",
          "The face and hands carry meaning, so there is expression (abhinaya).",
          "Dance with expression is Nritya.",
        ],
        answer: "Nritya",
      },
      selfCheckExample: {
        prompt: "A troupe of dancers in costume acts out the Ramayana, each playing a character, with songs and spoken lines. Which of the three kinds of dance is this?",
        steps: [
          "There is a story with several roles.",
          "A story acted out with roles is dance drama.",
        ],
        answer: "Natya",
      },
      practiceSet: [
        { prompt: "Which ancient text divides dance into Nritta, Nritya and Natya?", answer: "The Natyashastra of Bharata Muni" },
        { prompt: "What is dance with expression (abhinaya) called in the Natyashastra?", answer: "Nritya" },
        { prompt: "What does abhinaya mean in Indian dance?", answer: "Expression through the face, eyes and hand gestures" },
        { prompt: "What is dance drama called in the Natyashastra?", answer: "Natya" },
      ],
      traps: [
        {
          title: "Nritta has no expression; Nritya has it",
          body: "The two words differ by one letter. **Nritta** is movement without abhinaya. **Nritya** adds abhinaya. **Natya** is the full drama.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusacda-classical",
      name: "The eight classical dances",
      intuition:
        "There are only eight classical dances, and each has one home and one thing that marks it out. Fix the eight and you can also spot a folk dance hidden among them.",
      definition:
        "The **Sangeet Natak Akademi** recognises **eight** classical dances:\n" +
        "- **Bharatanatyam** (Tamil Nadu) and **Kuchipudi** (Andhra Pradesh, named after a village there).\n" +
        "- **Kathakali** and **Mohiniyattam** (both Kerala).\n" +
        "- **Odissi** (Odisha), **Manipuri** (Manipur) and **Sattriya** (Assam).\n" +
        "- **Kathak** (north India).\n\n" +
        "Any other name in the options, such as Dalkhai, Ghumura, Karma or Garba, is a folk dance.\n\n" +
        "**Speed move:** read the region in the clue first. A clue from the north or east (storytellers of north India, temples of Odisha) strikes every south Indian dance at once, and a southern clue does the reverse.",
      table: {
        columns: ["Dance", "State", "What marks it out"],
        rows: [
          { cells: ["Bharatanatyam", "Tamil Nadu", "Temple dance, once called Sadir"] },
          { cells: ["Kuchipudi", "Andhra Pradesh", "Named after its home village"] },
          { cells: ["Kathakali", "Kerala", "Dance drama with painted faces"] },
          { cells: ["Mohiniyattam", "Kerala", "Graceful solo of the enchantress Mohini"] },
          { cells: ["Odissi", "Odisha", "Mahari temple dancers; Gita Govinda"], pyqExampleId: "8b1072c8-8ea1-447c-96f0-eb965917849d" },
          { cells: ["Manipuri", "Manipur", "Ras Lila of Radha and Krishna"] },
          { cells: ["Sattriya", "Assam", "Born in the sattras of Srimanta Sankardev"] },
          { cells: ["Kathak", "North India", "Kathakars (storytellers); Mughal courts"], pyqExampleId: "8543f763-25cc-43b8-9a5c-6c498d4fc5b7" },
        ],
      },
      pyqExampleId: "8543f763-25cc-43b8-9a5c-6c498d4fc5b7",
      selfCheckExample: {
        prompt: "Which classical dance grew in the Vaishnava monasteries (sattras) of Assam?",
        steps: [
          "Assam's classical dance was created by Srimanta Sankardev for the sattras.",
        ],
        answer: "Sattriya",
      },
      practiceSet: [
        { prompt: "How many classical dances does the Sangeet Natak Akademi recognise?", answer: "Eight" },
        { prompt: "Which state is home to both Kathakali and Mohiniyattam?", answer: "Kerala" },
        { prompt: "Which classical dance takes its name from a village in Andhra Pradesh?", answer: "Kuchipudi" },
        { prompt: "Which classical dance grew from the temple dancers called Maharis?", answer: "Odissi" },
        { prompt: "Which classical dance is the only one from north India?", answer: "Kathak" },
      ],
      traps: [
        {
          title: "Mohiniyattam is Kerala's as well",
          body: "Placing Kathakali in Kerala does not rule Kerala out for the next dance: **Mohiniyattam** also comes from Kerala.",
        },
        {
          title: "Dalkhai and Ghumura are folk, not classical",
          body: "Odisha's only classical dance is **Odissi**. Dalkhai and Ghumura are Odisha's folk dances, so they cannot be the answer to a classical question.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusacda-dancers",
      name: "Dancers and their dance forms",
      intuition:
        "RRB names a dancer and asks the dance. A dancer's region and name often point the way, but learn the pairs: the questions pick dancers who are famous within their art and less known outside it.",
      definition:
        "Pairs to know, by dance:\n" +
        "- **Kathak:** **Sitara Devi**, whom Rabindranath Tagore called **Nritya Samragini** (empress of dance); Pandit Birju Maharaj.\n" +
        "- **Kuchipudi:** **Raja and Radha Reddy**, who founded **Natya Tarangini** in New Delhi; Sobha Naidu.\n" +
        "- **Odissi:** **Aruna Mohanty** (Padma Shri 2017); Guru Kelucharan Mohapatra.\n" +
        "- **Manipuri:** **Elam Endira Devi** (Padma Shri).\n" +
        "- **Bharatanatyam:** Balasaraswati; Rukmini Devi Arundale, who founded **Kalakshetra** in Chennai.\n" +
        "- **Mohiniyattam:** Kanak Rele. **Thankamani Kutty** of Kolkata is known for both **Bharatanatyam and Mohiniyattam**.",
      table: {
        columns: ["Dancer", "Dance form", "Remember"],
        rows: [
          { cells: ["Sitara Devi", "Kathak", "Called Nritya Samragini by Tagore"], pyqExampleId: "8722080a-3e93-42ac-bfde-60e055c1af4d" },
          { cells: ["Birju Maharaj", "Kathak", "Lucknow family of Kathak"] },
          { cells: ["Raja and Radha Reddy", "Kuchipudi", "Natya Tarangini, New Delhi"], pyqExampleId: "797ee6b7-3340-450f-b58f-5cdf35124ccd" },
          { cells: ["Sobha Naidu", "Kuchipudi", "Disciple of Vempati Chinna Satyam"] },
          { cells: ["Aruna Mohanty", "Odissi", "Padma Shri 2017"], pyqExampleId: "9a1fc9bf-d4bd-4fc0-9646-1b6b1cbc90a1" },
          { cells: ["Kelucharan Mohapatra", "Odissi", "Guru who revived Odissi"] },
          { cells: ["Elam Endira Devi", "Manipuri", "Padma Shri for Manipuri"], pyqExampleId: "d7360395-ed55-4202-9d5a-63fbcd94c877" },
          { cells: ["Rukmini Devi Arundale", "Bharatanatyam", "Founded Kalakshetra, Chennai"] },
          { cells: ["Balasaraswati", "Bharatanatyam", "Devadasi tradition of Thanjavur"] },
          { cells: ["Kanak Rele", "Mohiniyattam", "Nalanda Nritya Kala Mahavidyalaya, Mumbai"] },
          { cells: ["Thankamani Kutty", "Bharatanatyam and Mohiniyattam", "Kalamandalam in Kolkata"], pyqExampleId: "c1137cd7-0e4c-4c58-b320-086c24eaa4cf" },
        ],
      },
      pyqExampleId: "9a1fc9bf-d4bd-4fc0-9646-1b6b1cbc90a1",
      selfCheckExample: {
        prompt: "Rukmini Devi Arundale, founder of Kalakshetra in Chennai, is linked with which classical dance?",
        steps: [
          "Kalakshetra in Chennai is a school of Bharatanatyam, Tamil Nadu's classical dance.",
        ],
        answer: "Bharatanatyam",
      },
      practiceSet: [
        { prompt: "Which dance form is Pandit Birju Maharaj known for?", answer: "Kathak" },
        { prompt: "Who gave Sitara Devi the title Nritya Samragini?", answer: "Rabindranath Tagore" },
        { prompt: "Which dance form is Guru Kelucharan Mohapatra known for?", answer: "Odissi" },
        { prompt: "Which classical dance do Raja and Radha Reddy perform?", answer: "Kuchipudi" },
        { prompt: "Which dance form is Kanak Rele known for?", answer: "Mohiniyattam" },
        { prompt: "Elam Endira Devi is a dancer of which classical form?", answer: "Manipuri" },
      ],
      traps: [
        {
          title: "Radha Reddy is Kuchipudi, not Kathak",
          body: "**Raja and Radha Reddy** dance **Kuchipudi**, Andhra Pradesh's classical form, though their school Natya Tarangini is in New Delhi. A Delhi address does not make a dancer a Kathak artist.",
        },
        {
          title: "Nritya Samragini is Sitara Devi",
          body: "The title **Nritya Samragini**, given by **Tagore**, belongs to the Kathak dancer **Sitara Devi**, not to Balasaraswati or Kanak Rele.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusacda-folk",
      name: "Folk dances by state",
      intuition:
        "Folk dances are tied to a place, a season or a god. Learn each one with its state and one detail, because RRB asks both.",
      definition:
        "- **Tamil Nadu:** **Karagattam**, danced mostly by women balancing decorated pots, in praise of **Mariamman**, the village goddess of rain.\n" +
        "- **Chhattisgarh:** **Saila**, the stick dance of young men after the harvest; **Panthi**, the dance of the Satnami community.\n" +
        "- **Odisha:** **Rangabati** (a Sambalpuri song and dance), **Dalkhai** and **Ghumura** (a drum dance of Kalahandi).\n" +
        "- **Haryana:** **Saang** (Swang), an open-air dance drama with songs and dialogue.\n" +
        "- **Chhau:** a masked martial dance of **Odisha, Jharkhand and West Bengal**, inscribed by UNESCO in **2010** as **Intangible Cultural Heritage**.\n" +
        "- Others to know: **Karma** (Jharkhand and Chhattisgarh), **Garba** (Gujarat), **Bihu** (Assam), **Giddha** (Punjab, women).",
      table: {
        columns: ["Folk dance", "State", "Detail"],
        rows: [
          { cells: ["Karagattam", "Tamil Nadu", "Pot balancing for Mariamman"], pyqExampleId: "3ffbed45-52c7-40e2-b952-c6c12aece7a3" },
          { cells: ["Saila", "Chhattisgarh", "Stick dance after the harvest"], pyqExampleId: "478feec5-d5c6-4b60-936c-a02690accb3a" },
          { cells: ["Panthi", "Chhattisgarh", "Satnami community"] },
          { cells: ["Rangabati", "Odisha", "Sambalpuri song and dance"], pyqExampleId: "5618699e-e7d2-4ae5-b4dd-0ec7038545dd" },
          { cells: ["Ghumura", "Odisha", "Drum dance of Kalahandi"] },
          { cells: ["Saang (Swang)", "Haryana", "Open-air dance drama"], pyqExampleId: "e31574a8-1c77-426f-8031-541f5c823463" },
          { cells: ["Chhau", "Odisha, Jharkhand, West Bengal", "UNESCO Intangible Cultural Heritage, 2010"], pyqExampleId: "8bdfc422-e49e-45d7-abf0-31070e59d599" },
          { cells: ["Karma", "Jharkhand and Chhattisgarh", "Tribal dance around the Karam tree"] },
          { cells: ["Garba", "Gujarat", "Circle dance of Navratri"] },
          { cells: ["Giddha", "Punjab", "Women's dance"] },
        ],
      },
      pyqExampleId: "478feec5-d5c6-4b60-936c-a02690accb3a",
      selfCheckExample: {
        prompt: "Ghumura, a dance performed with a large drum hung from the dancer's neck, belongs to which state?",
        steps: [
          "Ghumura is a drum dance of Kalahandi district.",
          "Kalahandi is in Odisha.",
        ],
        answer: "Odisha",
      },
      practiceSet: [
        { prompt: "Karagattam is danced in praise of which goddess?", answer: "Mariamman" },
        { prompt: "Saang (Swang) is a folk dance drama of which state?", answer: "Haryana" },
        { prompt: "Rangabati is a folk song and dance of which state?", answer: "Odisha" },
        { prompt: "Under which UNESCO category was Chhau inscribed in 2010?", answer: "Intangible Cultural Heritage" },
        { prompt: "Panthi is a folk dance of which state?", answer: "Chhattisgarh" },
      ],
      traps: [
        {
          title: "A dance is Intangible Heritage, not a World Heritage Site",
          body: "**World Heritage Sites** are places such as forts and temples. A performing art like **Chhau** goes on the list of **Intangible Cultural Heritage**.",
        },
        {
          title: "Karagattam's goddess is Mariamman",
          body: "Meenakshi, Andal and Kamakshi are famous Tamil goddesses of great temples, but **Karagattam** honours **Mariamman**, the village goddess of rain.",
        },
        {
          title: "Saang is Haryana's",
          body: "**Saang** is a dance drama of **Haryana**. Do not place it in Punjab just because the two states are neighbours.",
        },
      ],
    },
  ],
};
