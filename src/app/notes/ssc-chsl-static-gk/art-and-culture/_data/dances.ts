import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SAC_DANCES_NOTE: SubtopicNote = {
  subtopicName: "Classical and Folk Dances",
  title: "Classical and Folk Dances",
  oneLineDefinition:
    "The eight classical dances with their home states, the dancers and gurus SSC names, and the folk dances of each region with the state they belong to.",
  whyItMatters:
    "21 questions in the bank, 11 of them from the 2025 shifts. Of the 21, 14 name a folk dance and ask its state, and the other seven ask about a classical dance, its forerunner, or a dancer or guru. One sorting habit and three tables cover all of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslsacda-sort",
      name: "Sort the dance first, then use the region",
      intuition:
        "Before you look for the answer, ask two things about the dance in the stem: is it one of the eight classical dances, and which corner of India does its name point to? Most wrong options fall away after that.",
      definition:
        "1. **Is it classical?** Only eight dances are classical: Bharatanatyam, Kuchipudi, Kathakali, Mohiniyattam, Odissi, Sattriya, Manipuri and Kathak. Any other name is a folk dance or a dance-drama.\n" +
        "2. **Find the clue.** A tribe or community (Reang, Bedni), a god or festival (Mariamman, a wedding night), or a place (Bundelkhand, Garhwal, Ladakh) usually sits in the name or the stem.\n" +
        "3. **Place the clue in a region:** the Himalaya, the north-west plains, the desert west, the west coast, central India, the south, the east or the North-East.\n" +
        "4. **Strike the options outside that region.** Usually one state is left.\n\n" +
        "The habit fails when a dance is shared by neighbouring states (Bhavai is danced in Rajasthan and Gujarat) or when two options sit in the same region. Then only the table settles it.",
      authoredExample: {
        prompt: "Hojagiri, danced by women of the Reang community, belongs to which state? (a) Gujarat (b) Tripura (c) Punjab (d) Kerala",
        steps: [
          "Hojagiri is not one of the eight classical names, so it is a folk dance.",
          "The Reang are a tribe of the North-East.",
          "Gujarat is in the west, Punjab in the north-west and Kerala in the south. Only Tripura is in the North-East.",
        ],
        answer: "(b) Tripura",
      },
      selfCheckExample: {
        prompt: "Dollu Kunitha is a drum dance. Its options are Karnataka, Assam, Punjab and Bihar. Which is right?",
        steps: [
          "Dollu Kunitha is not on the classical list, so it is a folk dance.",
          "Kunitha is a Kannada word for a dance, which points to the south.",
          "Assam, Punjab and Bihar are all northern or eastern states. Karnataka is the southern one.",
        ],
        answer: "Karnataka",
      },
      practiceSet: [
        { prompt: "How many Indian dances are classical?", answer: "Eight" },
        { prompt: "Is Hojagiri a classical dance or a folk dance?", answer: "A folk dance, of Tripura" },
        { prompt: "Which community dances Hojagiri?", answer: "Women of the Reang community of Tripura" },
        { prompt: "Bhavai is danced in Rajasthan and which other state?", answer: "Gujarat" },
      ],
      traps: [
        {
          title: "A famous dance is not always classical",
          body: "Yakshagana, Chhau and Gotipua are well known, but none of them is among the eight classical dances. Check the name against the list of eight before you call a dance classical.",
        },
        {
          title: "Region first breaks on a shared dance",
          body: "Bhavai belongs to both Rajasthan and Gujarat. When two options share a region or a dance, the region habit cannot choose for you, so use the table.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsacda-classical",
      name: "The eight classical dances",
      intuition:
        "Each classical dance has one home state and one fact that marks it out. Learn the pair once and you can also strike wrong states from any folk dance question.",
      definition:
        "- Two classical dances come from **Kerala**: Kathakali and Mohiniyattam. No other state has two.\n" +
        "- **Kuchipudi** is named after its village, Kuchipudi, in the Krishna district of Andhra Pradesh.\n" +
        "- **Gotipua** of Odisha, in which young boys dressed as girls dance for Jagannath, is not classical, but it is the forerunner of Odissi.\n" +
        "- **Sattriya** grew in the sattras (monasteries) founded by the saint Sankardeva in Assam.",
      table: {
        columns: ["Dance", "Home state", "Remember for"],
        rows: [
          { cells: ["Bharatanatyam", "Tamil Nadu", "Temple dance, revived in the 20th century"] },
          { cells: ["Kuchipudi", "Andhra Pradesh", "Named after a village in Krishna district"], pyqExampleId: "72470af9-fb4a-46cc-ac4d-31144f801d42" },
          { cells: ["Kathakali", "Kerala", "Dance-drama with painted faces"] },
          { cells: ["Mohiniyattam", "Kerala", "Solo dance of the enchantress Mohini"] },
          { cells: ["Odissi", "Odisha", "Grew from Gotipua and the temple dances"] },
          { cells: ["Sattriya", "Assam", "From Sankardeva's sattras"] },
          { cells: ["Manipuri", "Manipur", "Known for the Raslila"] },
          { cells: ["Kathak", "North India (Uttar Pradesh)", "From the kathakars, the storytellers"] },
          { cells: ["Gotipua (not classical)", "Odisha", "Boys dressed as girls; forerunner of Odissi"], pyqExampleId: "8d7da651-259e-4d45-a29e-6c85ce9fe597" },
        ],
      },
      pyqExampleId: "8d7da651-259e-4d45-a29e-6c85ce9fe597",
      selfCheckExample: {
        prompt: "Which state is home to two of the eight classical dances?",
        steps: [
          "Go down the list: each state has one classical dance, except one.",
          "Kathakali and Mohiniyattam are both from the same state, Kerala.",
        ],
        answer: "Kerala",
      },
      practiceSet: [
        { prompt: "Which classical dance is named after a village in Andhra Pradesh?", answer: "Kuchipudi" },
        { prompt: "Sattriya is the classical dance of which state?", answer: "Assam" },
        { prompt: "Which classical dance is known for the Raslila?", answer: "Manipuri" },
        { prompt: "Which classical dance is the solo dance of the enchantress Mohini?", answer: "Mohiniyattam" },
        { prompt: "Which classical dance grew out of Gotipua?", answer: "Odissi" },
      ],
      traps: [
        {
          title: "Kathakali and Mohiniyattam are both Kerala",
          body: "When the options hold Kathakali and Mohiniyattam, both belong to Kerala. A question asking the dance of Andhra Pradesh wants Kuchipudi, not either of them.",
        },
        {
          title: "Gotipua is Odia, but not classical",
          body: "Gotipua led to Odissi and belongs to Odisha, yet it is a traditional dance, not one of the eight classical forms.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsacda-dancers",
      name: "Dancers, gurus and the Kathak gharanas",
      intuition:
        "A dancer question names a person and asks the dance, or gives a title and asks the person. Tie each name to one dance and one thing they did.",
      definition:
        "- **Rukmini Devi Arundale** revived Bharatanatyam and founded the **Kalakshetra** academy in Chennai in **1936**.\n" +
        "- **Uday Shankar** mixed Indian dance with European stage craft and is called the **father of modern dance in India**. He set up his culture centre at Almora.\n" +
        "- **Kelucharan Mohapatra** was the great guru of Odissi; **Sanjukta Panigrahi** was his disciple and a leading Odissi dancer.\n" +
        "- Kathak has three main gharanas: **Lucknow**, **Jaipur** and **Banaras**. The Lucknow gharana traces itself to **Ishwari Prasad**, a Bhakti devotee from Handia in south-east Uttar Pradesh, and later grew at the court of Nawab Wajid Ali Shah.\n" +
        "- Options often slip in singers and writers among dancers: **S Janaki** and **Asha Bhosle** are playback singers, and **Pratibha Ray** is an Odia novelist.",
      table: {
        columns: ["Person", "Dance", "Remember for"],
        rows: [
          { cells: ["Rukmini Devi Arundale", "Bharatanatyam", "Founded Kalakshetra, Chennai (1936)"], pyqExampleId: "23195494-696a-43f7-bb5e-ff8d30532aac" },
          { cells: ["Uday Shankar", "Modern Indian dance", "Father of modern dance in India"], pyqExampleId: "da7d9f35-dc99-4463-b921-bf7f4e30c050" },
          { cells: ["Kelucharan Mohapatra", "Odissi", "The great guru who revived Odissi"] },
          { cells: ["Sanjukta Panigrahi", "Odissi", "Disciple of Kelucharan Mohapatra"], pyqExampleId: "ab25ffb8-a044-4d98-82fe-683afb801306" },
          { cells: ["Sonal Mansingh", "Bharatanatyam and Odissi", "Padma Vibhushan in 2003"], pyqExampleId: "f7b6de36-d3a3-4c03-ba7a-35d8787eaa3d" },
          { cells: ["Birju Maharaj", "Kathak", "Master of the Lucknow gharana"] },
          { cells: ["Ishwari Prasad", "Kathak", "Founder of the Lucknow gharana"], pyqExampleId: "fa699b71-a864-44fa-af44-2d03673fcee9" },
        ],
      },
      pyqExampleId: "da7d9f35-dc99-4463-b921-bf7f4e30c050",
      selfCheckExample: {
        prompt: "Which dancer founded the Kalakshetra academy in Chennai?",
        steps: [
          "Kalakshetra was set up in Chennai in 1936 to teach Bharatanatyam.",
          "Its founder was the dancer who revived Bharatanatyam.",
        ],
        answer: "Rukmini Devi Arundale",
      },
      practiceSet: [
        { prompt: "Who was the guru of the Odissi dancer Sanjukta Panigrahi?", answer: "Kelucharan Mohapatra" },
        { prompt: "Birju Maharaj was a master of which dance?", answer: "Kathak (Lucknow gharana)" },
        { prompt: "Name the three main gharanas of Kathak.", answer: "Lucknow, Jaipur and Banaras" },
        { prompt: "Sonal Mansingh received the Padma Vibhushan in which year?", answer: "2003" },
        { prompt: "Where did Uday Shankar set up his culture centre?", answer: "Almora" },
      ],
      traps: [
        {
          title: "Uday Shankar is not Ravi Shankar",
          body: "Uday Shankar was the dancer called the father of modern dance in India. His younger brother Ravi Shankar was the sitar player. Read which art the stem asks about.",
        },
        {
          title: "A singer among dancers",
          body: "S Janaki and Asha Bhosle are playback singers and Pratibha Ray is a novelist. When a question asks for a classical dancer, strike them first.",
        },
        {
          title: "Founder and master are different people",
          body: "Ishwari Prasad founded the Lucknow gharana of Kathak. Birju Maharaj was its famous master much later. A founder question wants Ishwari Prasad.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsacda-folk",
      name: "Folk dances and their states",
      intuition:
        "A folk dance belongs to the people of one area, and SSC asks which state. Learn each dance with one detail: who dances it, what they carry or when it is danced.",
      definition:
        "- **Bundelkhand** in Madhya Pradesh gives two dances SSC asked: **Rai**, danced by Bedni women, and **Badhai**, danced at births and weddings.\n" +
        "- **Punjab** gives three: **Bhangra** (men), **Giddha** (women, with clapping and couplets) and **Jaago** (women carry a lit pot through the village the night before a wedding).\n" +
        "- **Tamil Nadu** gives three: **Kummi** (women clap in a circle), **Karakattam** (a pot balanced on the head, for the goddess Mariamman) and **Kolattam** (a stick dance).\n" +
        "- **Karnataka** gives **Yakshagana**, the dance-drama of the coast, **Veeragase**, for the god Veerabhadra, and **Dollu Kunitha**, a drum dance.\n" +
        "- A **pot on the head** appears in Bhavai (Rajasthan), Karakattam (Tamil Nadu) and Hojagiri (Tripura). The detail alone does not give the state.",
      table: {
        columns: ["Dance", "State or UT", "Remember for"],
        rows: [
          { cells: ["Spao", "Ladakh", "Warrior dance with swords, for King Gesar"], pyqExampleId: "2c31be39-ae59-4530-b4fb-6eb53a728d6a" },
          { cells: ["Langvir Nritya", "Uttarakhand", "Men balance on a tall bamboo pole"], pyqExampleId: "d43ac67d-b8c8-4342-9273-b01bc9c4c1f6" },
          { cells: ["Giddha", "Punjab", "Women, clapping and couplets"], pyqExampleId: "7e271304-7a3c-44b4-a7e4-10210fe1703d" },
          { cells: ["Jaago", "Punjab", "Lit pot carried the night before a wedding"], pyqExampleId: "ca2cb4eb-5e78-43c6-9671-b7f31c15bf46" },
          { cells: ["Bhangra", "Punjab", "The men's harvest dance"] },
          { cells: ["Bhavai", "Rajasthan (also Gujarat)", "A tall stack of pots on the head"], pyqExampleId: "be129cbb-5c48-40f0-bcfb-9caff9fdd28f" },
          { cells: ["Dekhni", "Goa", "Women; Indian dance to Western music"], pyqExampleId: "9b1ee32a-9c1b-4dab-adea-57d242cdd73d" },
          { cells: ["Rai", "Madhya Pradesh", "Bedni women of Bundelkhand"], pyqExampleId: "a00cc4aa-0914-4a2f-bfea-4f7aac11002a" },
          { cells: ["Badhai", "Madhya Pradesh", "Bundelkhand; at births and weddings"], pyqExampleId: "a7698535-5ede-4386-80f6-0aef86790bcc" },
          { cells: ["Yakshagana", "Karnataka", "Dance-drama of the coast"], pyqExampleId: "2d1f59d3-3538-4a4e-9030-d86276425fca" },
          { cells: ["Veeragase", "Karnataka", "Vigorous dance for Veerabhadra"], pyqExampleId: "cbd58cb5-adcb-405a-a9b0-2ac459eddc57" },
          { cells: ["Dollu Kunitha", "Karnataka", "Drum dance"] },
          { cells: ["Kakkarissi Natakam", "Kerala", "Satirical dance-drama of Shiva and Parvati"], pyqExampleId: "af5a59a5-7038-45ee-9fb5-e4aaa1158278" },
          { cells: ["Kummi", "Tamil Nadu", "Women clap in a circle"], pyqExampleId: "0f4dc09e-bf51-458c-9f70-43036d64dcdc" },
          { cells: ["Karakattam", "Tamil Nadu", "Pot on the head, for Mariamman"], pyqExampleId: "ffb21e92-4177-44e1-8291-9cbd5a13f70c" },
          { cells: ["Kolattam", "Tamil Nadu", "Stick dance"] },
          { cells: ["Tlanglam", "Mizoram", "A Mizo folk dance, like Cheraw"], pyqExampleId: "b2db3cef-0ff7-4069-8edb-f7bf9ed31ee0" },
          { cells: ["Cheraw", "Mizoram", "The bamboo dance"] },
          { cells: ["Hojagiri", "Tripura", "Reang women; pot on the head"] },
          { cells: ["Bihu", "Assam", "Spring festival dance"] },
          { cells: ["Laho", "Meghalaya", "A dance of the Jaintia people"] },
        ],
      },
      pyqExampleId: "ffb21e92-4177-44e1-8291-9cbd5a13f70c",
      selfCheckExample: {
        prompt: "Which state's folk dance is Kakkarissi Natakam, the satirical dance-drama about Shiva and Parvati?",
        steps: [
          "It is a dance-drama from the south, not one of the eight classical dances.",
          "Kakkarissi Natakam belongs to Kerala.",
        ],
        answer: "Kerala",
      },
      practiceSet: [
        { prompt: "Spao, a warrior dance with swords, belongs to which Union Territory?", answer: "Ladakh" },
        { prompt: "Which state's folk dance is Rai, danced by Bedni women?", answer: "Madhya Pradesh" },
        { prompt: "Dekhni is a women's folk dance of which state?", answer: "Goa" },
        { prompt: "In which state is Langvir Nritya danced on a bamboo pole?", answer: "Uttarakhand" },
        { prompt: "Veeragase is a folk dance of which state?", answer: "Karnataka" },
        { prompt: "Tlanglam is a folk dance of which state?", answer: "Mizoram" },
      ],
      traps: [
        {
          title: "Kummi and Kolattam are both Tamil",
          body: "Kummi is clapping in a circle and Kolattam is a stick dance, but both are Tamil Nadu folk dances. Do not move one of them to Kerala because it sounds southern.",
        },
        {
          title: "Rai and Badhai are Madhya Pradesh",
          body: "Bundelkhand spreads over Uttar Pradesh and Madhya Pradesh, but SSC keys Rai and Badhai to Madhya Pradesh. Pick Madhya Pradesh when it is among the options.",
        },
        {
          title: "Giddha is the women's dance",
          body: "Bhangra and Giddha are both Punjabi. Bhangra is danced by men and Giddha by women. A stem that says women dance it with couplets wants Giddha.",
        },
        {
          title: "Laho is Meghalaya, not Assam",
          body: "Laho is a dance of the Jaintia people of Meghalaya. Bihu is the Assamese dance. Both are North-East, so the region alone cannot separate them.",
        },
      ],
    },
  ],
};
