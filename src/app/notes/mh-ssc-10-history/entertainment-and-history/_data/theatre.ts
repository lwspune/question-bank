import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_EN_THEATRE_NOTE: SubtopicNote = {
  subtopicName: "Marathi Theatre",
  title: "Marathi Theatre: From Vishnudas Bhave to Plays on Historical Themes",
  oneLineDefinition:
    "How the Marathi stage grew: Vishnudas Bhave's first play, the first written script, the rise of musical plays, closed theatres in Mumbai, and the famous plays and their writers.",
  whyItMatters:
    "This page has 3 questions: the wrong pair of Marathi plays and their writers, set in the 2025 board paper and in the book's exercise, and a short note on Marathi theatre. Learn each play with its writer as a pair.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshen-marathi-stage",
      name: "The growth of the Marathi stage",
      intuition:
        "Marathi theatre began with songs and spoken lines made up on the spot. Step by step it gained written scripts, classical music, closed theatres and great actors.",
      definition:
        "**Theatre** is a place devoted to performances of the performing arts, solo or collective. It comprises the **script, director, artists, make-up, costumes, stage, art design, lighting, audience and critics**.\n\n" +
        "- The rulers of the **Bhosale family of Tanjore** were great patrons of drama; some wrote plays and translated Sanskrit plays.\n" +
        "- The **19th century** saw a great development of Marathi theatre. **Vishnudas Bhave** is the **father of the Marathi theatre**; **'Seetaswayamvar'** was his first play.\n" +
        "- His movement was followed by **historical, mythological and light farcical plays**; the farcical ones dealt with **social issues** in a humorous way.\n" +
        "- At first there were **no written scripts**: only the lyrics were written and the dialogues were spontaneous. **V.J. Kirtane** wrote the script of **'Thorale Madhavrao Peshwe' in 1861**, and its printed copy began the tradition of a complete written script.\n" +
        "- **Balkrishnbuva Ichalkaranjikar**, then **Ustad Alladiya Khan, Ustad Abdul Karim Khan and Ustad Rahimatkhan**, built a taste for **classical music**, which led to **musical Marathi theatre**. The musical plays of **Kirloskar Mandali** became very popular.\n" +
        "- Early plays were staged on **open grounds**. The British built the first **closed theatres**, **Play House, Rippon and Victoria** in Mumbai.\n" +
        "- Great actors: **Ganpatrao Joshi, Balgandharva (Narayanrao Rajahamsa), Keshavrao Bhosale, Chintamanrao Kolhatkar and Ganpatrao Bodas**.",
      table: {
        columns: ["Milestone", "Who or what"],
        rows: [
          { cells: ["Father of Marathi theatre", "Vishnudas Bhave; first play 'Seetaswayamvar'"] },
          { cells: ["First written script (1861)", "V.J. Kirtane, 'Thorale Madhavrao Peshwe'"] },
          { cells: ["Classical khyal music in Maharashtra", "Balkrishnbuva Ichalkaranjikar"] },
          { cells: ["First closed theatres in Mumbai", "Play House, Rippon, Victoria"] },
          { cells: ["Patrons of drama", "The Bhosale family of Tanjore"] },
        ],
      },
      pyqExampleId: "85b5f084-26d7-4bb0-bbd9-3a04adbd37c9",
      selfCheckExample: {
        prompt: "In early Marathi plays the actors made up their dialogues on stage. Who first wrote a full script, for which play, and what did it begin?",
        steps: [
          "At first only lyrics were written and dialogues were spontaneous.",
          "V.J. Kirtane wrote the script of 'Thorale Madhavrao Peshwe' and a printed copy was made available.",
          "This began the tradition of a complete written script ready before staging a play.",
        ],
        answer: "V.J. Kirtane, for 'Thorale Madhavrao Peshwe'; it began the tradition of a complete written script before staging.",
      },
      practiceSet: [
        { prompt: "Who is known as the father of the Marathi theatre?", answer: "Vishnudas Bhave" },
        { prompt: "What was the first play presented by Vishnudas Bhave?", answer: "'Seetaswayamvar'" },
        { prompt: "Name the three closed theatres the British built in Mumbai.", answer: "Play House, Rippon and Victoria" },
        { prompt: "By what popular name is Narayanrao Rajahamsa known?", answer: "Balgandharva" },
      ],
      traps: [
        {
          title: "Bhave staged the first play; Kirtane wrote the first script",
          body: "**Vishnudas Bhave** presented 'Seetaswayamvar' and is the **father of Marathi theatre**. **V.J. Kirtane** wrote the **first complete script** ('Thorale Madhavrao Peshwe', 1861). Do not give one man both honours.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshen-plays",
      name: "Famous Marathi plays and their writers",
      intuition:
        "The wrong pair question here is a list of plays and writers. If you learn the book's plays as pairs, you can spot the wrong one at once.",
      definition:
        "- **'Sangeet Shakuntal'**, by **Annasaheb Kirloskar**, earned great popularity.\n" +
        "- **'Sharada'**, a musical play by **Govind Ballal Deval**, comments humorously on the evil custom of **marrying young girls to aged men**.\n" +
        "- **'Mooknayak'** by **Shripad Krishna Kolhatkar**, **'Sangeet Manapaman'** by **Krishnaji Prabhakar Khadilkar** and **'Ekach Pyala'** by **Ram Ganesh Gadkari** are important in the history of Marathi theatre.\n" +
        "- **Khadilkar** also wrote **'Keechakvadh'**, a metaphorical drama against the British government: Draupadi stood for Mother India, Yudhishthira for the moderates, Bheem for the extremists and **Keechaka for Lord Curzon**.\n" +
        "- **Acharya Atre's** plays **'Sashtang Namaskar', 'Udyacha Sansar' and 'Gharabaher'** helped the theatre through a **temporary decline**.\n" +
        "- Recent plays on historical themes: **'Raigadala Jevha Jag Yete'** and **'Ithe Oshalala Mrutyu'** by **Vasant Kanetkar**, **'Ghashiram Kotwal'** by **Vijay Tendulkar**, **'Tilak Ani Agarkar'** by **Vishram Bedekar**.\n" +
        "- **'Natasamrat'** by **Vishnu Waman Shirwadkar (Kusumagraj)** was styled after Shakespeare's **'King Lear'**.",
      table: {
        columns: ["Play", "Writer"],
        rows: [
          { cells: ["Sangeet Shakuntal", "Annasaheb Kirloskar"] },
          { cells: ["Sharada", "Govind Ballal Deval"] },
          { cells: ["Sangeet Manapaman, Keechakvadh", "Krishnaji Prabhakar Khadilkar"] },
          { cells: ["Ekach Pyala", "Ram Ganesh Gadkari"], pyqExampleId: "c846f6d8-27ea-4535-be2c-e9b660b84d8e" },
          { cells: ["Mooknayak", "Shripad Krishna Kolhatkar"] },
          { cells: ["Sashtang Namaskar, Udyacha Sansar, Gharabaher", "Acharya Atre"] },
          { cells: ["Raigadala Jevha Jag Yete, Ithe Oshalala Mrutyu", "Vasant Kanetkar"] },
          { cells: ["Ghashiram Kotwal", "Vijay Tendulkar"] },
          { cells: ["Tilak Ani Agarkar", "Vishram Bedekar"] },
          { cells: ["Natasamrat", "Vishnu Waman Shirwadkar (Kusumagraj)"] },
        ],
      },
      pyqExampleId: "815fc6f8-3218-4f71-968e-7b6bd1d5acba",
      selfCheckExample: {
        prompt: "In a play based on the Mahabharata, audiences saw the villain Keechaka as Lord Curzon. Name the play and its writer, and say whom Draupadi represented.",
        steps: [
          "The metaphorical drama against the British where Keechaka stood for Lord Curzon is 'Keechakvadh'.",
          "It was written by Krishnaji Prabhakar Khadilkar.",
          "Draupadi represented helpless Mother India.",
        ],
        answer: "'Keechakvadh' by Krishnaji Prabhakar Khadilkar; Draupadi represented helpless Mother India.",
      },
      practiceSet: [
        { prompt: "Which play comments on marrying young girls to aged men?", answer: "'Sharada' by Govind Ballal Deval" },
        { prompt: "Who wrote 'Ghashiram Kotwal'?", answer: "Vijay Tendulkar" },
        { prompt: "On which play of Shakespeare was 'Natasamrat' styled?", answer: "'King Lear'" },
      ],
      traps: [
        {
          title: "Ekach Pyala is Gadkari's, not Kirloskar's",
          body: "**'Ekach Pyala'** was written by **Ram Ganesh Gadkari**. **Annasaheb Kirloskar** wrote **'Sangeet Shakuntal'**. The board and the book both set this as the wrong pair.",
        },
        {
          title: "Two plays for Kanetkar",
          body: "**Vasant Kanetkar** wrote both **'Raigadala Jevha Jag Yete'** and **'Ithe Oshalala Mrutyu'**. 'Tilak Ani Agarkar' is **Vishram Bedekar's**, not Kanetkar's.",
        },
      ],
    },
  ],
};
