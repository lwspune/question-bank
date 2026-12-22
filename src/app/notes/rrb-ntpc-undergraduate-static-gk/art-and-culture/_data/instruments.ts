import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SAC_INSTRUMENTS_NOTE: SubtopicNote = {
  subtopicName: "Music, Musicians and Instruments",
  title: "Music, Musicians and Instruments",
  oneLineDefinition:
    "The four families of Indian instruments, the maestro linked with each classical instrument, and the folk song styles of each state.",
  whyItMatters:
    "Thirteen questions in the bank from 11 shifts: nine EASY, one MODERATE and three HARD. The EASY ones pair a maestro with an instrument. The HARD ones name a folk song style from Arunachal Pradesh or Gujarat, or a violinist's album, so the folk table is where marks are won.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrusacin-families",
      name: "The four families of instruments",
      intuition:
        "Every instrument makes its sound in one of four ways: a string, a column of air, a stretched skin or a solid body. Ask which of the four it uses and you know its family.",
      definition:
        "The Natyashastra sorts instruments into **four families**:\n" +
        "- **Tata (string):** sitar, sarod, veena, violin, the **santoor** (its strings are struck with light hammers) and the one-stringed **ektara** of the Bauls and wandering devotional singers.\n" +
        "- **Sushira (wind):** bansuri (flute), shehnai, nadaswaram.\n" +
        "- **Avanaddha (skin drums):** tabla, **pakhawaj**, **mridangam**, dhol, kanjira, thavil.\n" +
        "- **Ghana (solid):** manjira (small cymbals), **ghatam** (a clay pot) and jal tarang (water-filled bowls).\n\n" +
        "Two drum facts come up: the **mridangam** is the main percussion of **Carnatic** music, and the **tabla** is held to have grown from the **pakhawaj**, the barrel drum of Dhrupad.\n\n" +
        "**Speed move:** for \"which is a percussion instrument\", strike every option with a string or a mouthpiece first.",
      authoredExample: {
        prompt: "Which of these is a wind instrument? (a) Sarod (b) Nadaswaram (c) Kanjira (d) Ghatam",
        steps: [
          "The sarod has strings: tata.",
          "The kanjira is a skin drum and the ghatam a clay pot: both are percussion.",
          "The nadaswaram is blown, so it is the wind instrument.",
        ],
        answer: "(b) Nadaswaram",
      },
      selfCheckExample: {
        prompt: "To which of the four families does the ghatam belong?",
        steps: [
          "The ghatam is a clay pot struck with the hands, with no string, air column or skin.",
          "An instrument whose solid body makes the sound is ghana.",
        ],
        answer: "Ghana (solid)",
      },
      practiceSet: [
        { prompt: "To which family of instruments does the sarod belong?", answer: "Tata (string)" },
        { prompt: "From which drum is the tabla said to have developed?", answer: "The pakhawaj" },
        { prompt: "Is the santoor a string instrument or a drum?", answer: "A string instrument; its strings are struck with hammers" },
        { prompt: "To which family of instruments does the shehnai belong?", answer: "Sushira (wind)" },
        { prompt: "How many strings does an ektara have?", answer: "One" },
      ],
      traps: [
        {
          title: "Struck is not the same as percussion",
          body: "The **santoor** is played by striking, but the sound comes from its **strings**, so it is a string instrument. Percussion here means a skin drum or a solid body.",
        },
        {
          title: "Pakhawaj came before the tabla",
          body: "The tabla grew from the **pakhawaj**. The kanjira, thavil and dhol are other drums, not the tabla's ancestor.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusacin-maestros",
      name: "Maestros and their instruments",
      intuition:
        "This is the easiest pairing in the chapter, and it is asked in two directions: the maestro to the instrument, or the instrument to the maestro. Learn each pair both ways.",
      definition:
        "Read each pair aloud both ways: Bismillah Khan, shehnai; shehnai, Bismillah Khan.\n\n" +
        "Two Bharat Ratna years help with a \"which maestro\" question: **Ravi Shankar** in **1999** and **Bismillah Khan** in **2001**.\n\n" +
        "Two instruments have two famous names each: the **sarod** (Amjad Ali Khan, Ali Akbar Khan) and the **sitar** (Ravi Shankar, Vilayat Khan).\n\n" +
        "**Speed move:** in a \"correct match\" question, check one pair you are sure of and strike every option that breaks it.",
      table: {
        columns: ["Maestro", "Instrument"],
        rows: [
          { cells: ["Ustad Bismillah Khan", "Shehnai"], pyqExampleId: "12492983-cfcf-43e4-ae26-0c7f94ea12db" },
          { cells: ["Pandit Ravi Shankar", "Sitar"], pyqExampleId: "d143fb3a-69ae-4682-9d4a-58aed9db3ccf" },
          { cells: ["Ustad Vilayat Khan", "Sitar"] },
          { cells: ["Ustad Amjad Ali Khan", "Sarod"], pyqExampleId: "e3822f0c-45da-4c30-b1ce-a9e6017876f3" },
          { cells: ["Ustad Ali Akbar Khan", "Sarod"] },
          { cells: ["Pandit Shivkumar Sharma", "Santoor"], pyqExampleId: "c25240fd-053d-41a4-b523-eeb3d335f1fc" },
          { cells: ["Pandit Hariprasad Chaurasia", "Bansuri (flute)"] },
          { cells: ["Ustad Zakir Hussain", "Tabla"] },
          { cells: ["Ustad Allah Rakha", "Tabla"] },
          { cells: ["Dr. L. Subramaniam", "Violin"], pyqExampleId: "34ebd275-b5fd-403b-a807-c96a54dddf3f" },
        ],
      },
      pyqExampleId: "091d90bf-5945-43de-857c-b8e095cca726",
      selfCheckExample: {
        prompt: "Which instrument is Pandit Hariprasad Chaurasia known for?",
        steps: [
          "Hariprasad Chaurasia is the best-known player of the bamboo flute.",
        ],
        answer: "The bansuri (flute)",
      },
      practiceSet: [
        { prompt: "Which instrument did Ustad Zakir Hussain play?", answer: "The tabla" },
        { prompt: "Which maestro took the santoor to the world's concert stages?", answer: "Pandit Shivkumar Sharma" },
        { prompt: "In which year did Ustad Bismillah Khan receive the Bharat Ratna?", answer: "2001" },
        { prompt: "Which instrument does Dr. L. Subramaniam play?", answer: "The violin" },
        { prompt: "Which instrument did Ustad Ali Akbar Khan play?", answer: "The sarod" },
        { prompt: "In which year did Pandit Ravi Shankar receive the Bharat Ratna?", answer: "1999" },
      ],
      traps: [
        {
          title: "Sarod and sitar are not the same",
          body: "**Amjad Ali Khan** and **Ali Akbar Khan** play the **sarod**. **Ravi Shankar** and **Vilayat Khan** play the **sitar**. The two instruments sound alike as words, so the options mix them.",
        },
        {
          title: "Santoor is Shivkumar Sharma, flute is Hariprasad Chaurasia",
          body: "The two often performed together, so options swap them. **Shivkumar Sharma**: santoor. **Hariprasad Chaurasia**: bansuri.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusacin-folk",
      name: "Folk song styles by state",
      intuition:
        "A folk song style belongs to a people before it belongs to a state. When the stem names the community, such as the Adi or the Lepcha, the state follows at once.",
      definition:
        "- **Rajasthan:** **Maand**, a lively style once sung in royal courts; **Panihari**, the songs of women carrying water.\n" +
        "- **Gujarat:** **Duha, Sorathaa and Chhand**, the bardic verse forms of **Saurashtra**.\n" +
        "- **West Bengal:** **Baul**, the songs of wandering mystics who play the ektara; **Bhatiali**, the songs of boatmen.\n" +
        "- **Arunachal Pradesh:** **Baryi** (a long chant of the tribe's history) and **Nyioga** (sung when a bride is left at her new home), both of the **Adi** people.\n" +
        "- **Sikkim:** **Lepcha** folk music, of the Lepcha, the state's first people.\n" +
        "- **Chhattisgarh:** **Pandavani**, the Mahabharata sung as a story, made famous by Teejan Bai.\n" +
        "- **Maharashtra:** **Lavani**. **Assam:** **Bihu** songs.\n\n" +
        "**Speed move:** a tribe's name gives the state. Strike the options from the wrong region first.",
      table: {
        columns: ["Folk style", "State", "Marker"],
        rows: [
          { cells: ["Maand", "Rajasthan", "Lively court song"], pyqExampleId: "b25a3735-1a98-41e1-a15b-0bc055697def" },
          { cells: ["Panihari", "Rajasthan", "Songs of women carrying water"] },
          { cells: ["Duha, Sorathaa, Chhand", "Gujarat", "Bardic verse of Saurashtra"], pyqExampleId: "dc6128fb-4afe-466f-a30e-5fb01e6d71a9" },
          { cells: ["Baul", "West Bengal", "Wandering mystics with the ektara"] },
          { cells: ["Bhatiali", "West Bengal", "Boatmen's songs"] },
          { cells: ["Baryi and Nyioga", "Arunachal Pradesh", "Songs of the Adi people"], pyqExampleId: "af793fb0-4e8d-49c5-a5c0-bb9f079809a6" },
          { cells: ["Lepcha music", "Sikkim", "The Lepcha community"], pyqExampleId: "ed730297-bc0b-45e1-a4fb-b47a7341590b" },
          { cells: ["Pandavani", "Chhattisgarh", "Mahabharata as song; Teejan Bai"] },
          { cells: ["Lavani", "Maharashtra", "Fast song and dance to the dholki"] },
          { cells: ["Bihu songs", "Assam", "Sung at the Bihu festivals"] },
        ],
      },
      pyqExampleId: "b25a3735-1a98-41e1-a15b-0bc055697def",
      selfCheckExample: {
        prompt: "Pandavani, a folk style that sings the story of the Mahabharata, belongs to which state?",
        steps: [
          "Pandavani is linked with Teejan Bai, its most famous singer.",
          "It belongs to Chhattisgarh.",
        ],
        answer: "Chhattisgarh",
      },
      practiceSet: [
        { prompt: "Bhatiali, the song of boatmen, belongs to which state?", answer: "West Bengal" },
        { prompt: "Baryi and Nyioga are folk songs of which state?", answer: "Arunachal Pradesh" },
        { prompt: "In which region of Gujarat are Duha and Sorathaa sung?", answer: "Saurashtra" },
        { prompt: "Lepcha folk music belongs to which state?", answer: "Sikkim" },
        { prompt: "Panihari, the song of women carrying water, belongs to which state?", answer: "Rajasthan" },
      ],
      traps: [
        {
          title: "Baul and Bhatiali are both Bengal's",
          body: "Two Bengal styles appear together as wrong options for other states. **Baul** is the mystics' song, **Bhatiali** the boatmen's. Neither is Rajasthan's or Maharashtra's.",
        },
        {
          title: "Saurashtra, not Kutch",
          body: "**Duha, Sorathaa and Chhand** are the bardic forms of **Saurashtra**. Kutch is another region of Gujarat with its own songs.",
        },
      ],
    },
  ],
};
