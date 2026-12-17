import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_EN_FILM_NOTE: SubtopicNote = {
  subtopicName: "Indian Film Industry",
  title: "Indian Film Industry: Maharashtra's Pioneers and Historical Movies",
  oneLineDefinition:
    "Cinema brings art and technology together; Maharashtra made and released the first full length movie, and its pioneers from Torane and Phalke to the Painters built the industry and its historical films.",
  whyItMatters:
    "This page has 5 questions, three of them from board papers: why Maharashtra is the land that nurtured the Indian film industry (2024), and why expertise in history is important in the film industry (2025, 2026). The exercise adds the MCQ on Baburao Painter's film.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshen-film-pioneers",
      name: "Maharashtra, the land that nurtured Indian cinema",
      intuition:
        "Indian cinema was born in Mumbai. Within a few years Marathi film makers made the first full length movie, the first movie processed in India, the first Indian cine-camera and the first historical film.",
      definition:
        "**Cinema** is a medium that brings together **art and technology**. Motion pictures began the era of **silent movies**; sound recording later began the age of **sound movies**.\n\n" +
        "**Why Maharashtra nurtured the film industry:** the honour of making and releasing the **first full length movie** goes to Maharashtra.\n" +
        "- **Madanrao Madhavrao Pitale**, the **Patwardhan family of Kalyan** and **Harishchandra Sakharam Bhatvadekar (Savedada)** contributed greatly.\n" +
        "- **Dadasaheb Torane** (Gopal Ramchandra Torane) with **A.P. Karandikar, S.N. Patankar and V.P. Divekar** took help from foreign technicians and made **'Pundalik'**, released in **Mumbai in 1912**.\n" +
        "- **'Raja Harischandra'**, directed by **Dadasaheb Phalke**, was the **first movie processed completely in India**, released in **Mumbai in 1913**. Phalke also made the silent movies **'Mohini-Bhasmasur'** and **'Savitri-Satyavana'**, and documentaries on the caves of **Verul** and on **Nashik and Tryambakeshwar**.\n" +
        "- **Anandrao Painter** made the **first cine-camera of Indian make**. His cousin **Baburao Painter ('Mistri')** made **'Sairandhri' in 1918** and the **first historical movie, 'Simhgarh'** (silent), then 'Kalyancha Khajina', 'Bajiprabhu Deshapande', 'Netaji Palkar' and the social film **'Savakari Pash'**.\n" +
        "- In **1925** **Bhalaji Pendharkar** made **'Bajirao-Mastani'**; the British banned it, suspecting it spread nationalistic sentiments.\n" +
        "- **Kamalabai Mangarulkar** was the **first woman producer** ('Savalya Tandel', 'Panaa Dai').\n" +
        "- **'Sant Tukaram'** won international acclaim at the international film festival in **Paris**; **Vishnupant Pagnis** played Saint Tukaram.",
      table: {
        columns: ["Pioneer", "Contribution"],
        rows: [
          { cells: ["Dadasaheb Torane and others", "'Pundalik', released in Mumbai, 1912"] },
          { cells: ["Dadasaheb Phalke", "'Raja Harischandra', first movie processed completely in India, 1913"] },
          { cells: ["Anandrao Painter", "First cine-camera of Indian make"] },
          { cells: ["Baburao Painter ('Mistri')", "'Sairandhri' (1918); first historical movie 'Simhgarh'"], pyqExampleId: "a63a7b6a-4727-4798-9196-b1f79d162ddc" },
          { cells: ["Bhalaji Pendharkar", "'Bajirao-Mastani' (1925), banned by the British"] },
          { cells: ["Kamalabai Mangarulkar", "First woman producer"] },
        ],
      },
      pyqExampleId: "36b352af-1209-4f89-9e34-496f741c634d",
      selfCheckExample: {
        prompt: "A film maker's cousin had built the first Indian-made cine-camera, and the film maker himself made the first historical movie. Name both men and that movie.",
        steps: [
          "The first cine-camera of Indian make was made by Anandrao Painter.",
          "His cousin Baburao Painter, called 'Mistri', made the first historical movie.",
          "That movie was 'Simhgarh'.",
        ],
        answer: "Anandrao Painter and Baburao Painter; the movie was 'Simhgarh'.",
      },
      practiceSet: [
        { prompt: "Who was the first woman producer?", answer: "Kamalabai Mangarulkar" },
        { prompt: "Why did the British ban 'Bajirao-Mastani'?", answer: "They suspected it to be a medium of spreading nationalistic sentiments" },
        { prompt: "Which actor played Saint Tukaram in 'Sant Tukaram'?", answer: "Vishnupant Pagnis" },
        { prompt: "Cinema brings together which two things?", answer: "Art and technology" },
      ],
      traps: [
        {
          title: "'Pundalik' came first, 'Raja Harischandra' was first processed in India",
          body: "**'Pundalik' (1912)** was made with **foreign technicians**. **'Raja Harischandra' (1913)** by Phalke was the **first processed completely in India**. Keep the two firsts separate.",
        },
        {
          title: "Baburao made 'Sairandhri', not 'Pundalik'",
          body: "In the MCQ, **'Sairandhri'** is Baburao Painter's film. 'Pundalik' is Torane's, 'Raja Harischandra' is Phalke's and 'Bajirao-Mastani' is Bhalaji Pendharkar's.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshen-historical-films",
      name: "Historical movies, studios and the need for history experts",
      intuition:
        "A film set in Shivaji Maharaj's time must look and sound like that time. That is why so many historical movies were made, and why a film studio needs people who know history.",
      definition:
        "**Historical movies:**\n" +
        "- **'Ramshastri'** by **Prabhat Company (1944)** became very popular.\n" +
        "- After Independence: **Acharya Atre** made a movie on **Mahatma Phule**, **Vishram Bedekar** on **Vasudev Balwant Phadke**, **Dinakar D. Patil** made **'Dhanya te Santaji Dhanaji'** and **Prabhakar Pendharkar** made **'Bal Shivaji'**.\n" +
        "- **Hindi** movies with a historical backdrop: **'Sikandar', 'Tansen', 'Samrat Chandragupta', 'Prithvivallabha', 'Mughal-e-Azam'**; **'Dr Kotanis ki Amar Kahani'** was based on a true story; **'Andolan'** and **'Zansi ki Rani'** were on the freedom struggle.\n" +
        "- **Studios** such as **'Bombay Talkies', 'Rajkamal Productions', 'R.K. Studios' and 'Navketan'** played a significant role.\n" +
        "- The government's **'Films division'** made documentaries shown before the main movie to create public awareness.\n\n" +
        "**Why history expertise matters:** **art directors** create backdrops of atmosphere, **costumes and jewellery, make-up and hair styles** suited to the times of the movie, and **dialogue writers** need the culture and language of that period. Scholars of history can work as **art directors or as consultants** to them.",
      table: {
        columns: ["Movie or studio", "Maker or fact"],
        rows: [
          { cells: ["Ramshastri (1944)", "Prabhat Company"] },
          { cells: ["Movie on Mahatma Phule", "Acharya Atre"] },
          { cells: ["Movie on Vasudev Balwant Phadke", "Vishram Bedekar"] },
          { cells: ["Dhanya te Santaji Dhanaji", "Dinakar D. Patil"] },
          { cells: ["Bal Shivaji", "Prabhakar Pendharkar"] },
          { cells: ["Studios", "Bombay Talkies, Rajkamal Productions, R.K. Studios, Navketan"] },
          { cells: ["Historical film needs", "Art directors and dialogue writers who know the period"], pyqExampleId: "f1eede3f-46e5-4d55-8042-da40b03eb1a1", noteAmber: "Board 2025 and 2026 asked why expertise in history is important in the film industry." },
        ],
      },
      pyqExampleId: "c6cf2582-52d3-496f-bc15-436c7a7ddc81",
      selfCheckExample: {
        prompt: "A director is making a film on the Peshwa period. Name two jobs on the film that need a scholar of history, and say what each must get right.",
        steps: [
          "The art director designs the backdrop, costumes and jewellery, make-up and hair styles of the times.",
          "The dialogue writer needs the culture and the language as spoken in that period.",
        ],
        answer: "The art director (backdrops, costumes, jewellery, make-up, hair styles) and the dialogue writer (culture and language of the period); a historian can do either or advise them.",
      },
      practiceSet: [
        { prompt: "Which company made 'Ramshastri'?", answer: "Prabhat Company" },
        { prompt: "Who made the movie 'Bal Shivaji'?", answer: "Prabhakar Pendharkar" },
        { prompt: "Name two production studios that helped build the Indian film industry.", answer: "Any two: Bombay Talkies, Rajkamal Productions, R.K. Studios, Navketan" },
      ],
      traps: [
        {
          title: "Say which job needs history, and why",
          body: "'Expertise in history is important' needs the book's two jobs: the **art director** (backdrops, costumes, jewellery, make-up, hair styles of the period) and the **dialogue writer** (culture and language of the period). A general line that 'films show history' is not a reason.",
        },
      ],
    },
  ],
};
