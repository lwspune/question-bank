import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_IA_PERFORMING_NOTE: SubtopicNote = {
  subtopicName: "Indian Traditions of Performing Arts",
  title: "Indian Traditions of Performing Arts: Folk and Classical Music, Dance and Theatre",
  oneLineDefinition:
    "The folk performing arts of Maharashtra, the Natyashastra and its nine rasas, the two branches of Indian classical music and the classical dance forms of each region.",
  whyItMatters:
    "Two questions, both from board papers: a concept chart of classical dance forms and their regions (2025) and the first Keertankar of Maharashtra (2026). Learn the dance forms with their regions and the folk performing arts of Maharashtra.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshia-folk-performing",
      name: "Folk performing arts of Maharashtra",
      intuition:
        "Every region of India has its own songs, music, dances and plays, born at its festivals and in its daily life. Maharashtra has many: from the fishermen's Koli dance to the Powada and the Keertan.",
      definition:
        "India has independent and varied traditions of **folk songs, folk instrumental music, folk dances and folk theatre**, characteristic of every particular region.\n\n" +
        "Maharashtra too has many rich traditions of performing folk arts. They developed as an **integral part of religious festivals and social life**. Examples:\n" +
        "- **Koli Dance**\n" +
        "- **Tarapa Dance**\n" +
        "- **Dashavatar** of Konkan\n" +
        "- **Powada**\n" +
        "- **Keertan**\n" +
        "- **Jagar-Gondhal**",
      table: {
        columns: ["Folk performing art", "Region or note"],
        rows: [
          { cells: ["Koli Dance", "Maharashtra"] },
          { cells: ["Tarapa Dance", "Maharashtra"] },
          { cells: ["Dashavatar", "Konkan"] },
          { cells: ["Powada, Keertan, Jagar-Gondhal", "Maharashtra; part of religious festivals and social life"], noteAmber: "Board 2026 asked who is supposed to be the first Keertankar of Maharashtra." },
        ],
      },
      pyqExampleId: "1ca3edc6-387f-4c7e-bc35-b87f9935cf27",
      selfCheckExample: {
        prompt: "Name three folk performing arts of Maharashtra and say from what they developed.",
        steps: [
          "The book lists Koli Dance, Tarapa Dance, Dashavatar of Konkan, Powada, Keertan and Jagar-Gondhal.",
          "They developed as an integral part of religious festivals and social life.",
        ],
        answer: "Any three of Koli Dance, Tarapa Dance, Dashavatar, Powada, Keertan, Jagar-Gondhal; they grew as part of religious festivals and social life.",
      },
      practiceSet: [
        { prompt: "Dashavatar is a folk performing art of which region?", answer: "Konkan" },
        { prompt: "Name the four kinds of folk performing traditions found in every region of India.", answer: "Folk songs, folk instrumental music, folk dances and folk theatre" },
      ],
      traps: [
        {
          title: "Folk performing arts are tied to festivals",
          body: "When asked how Maharashtra's folk performing arts developed, write that they are an **integral part of religious festivals and social life**, then give examples such as Powada, Keertan and Dashavatar.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshia-classical-performing",
      name: "Classical music and dance",
      intuition:
        "Classical performance in India rests on an old text and a set of moods. Over time contact with other cultures added new streams, so many styles and schools grew, and every region has its own dance.",
      definition:
        "The **Natyashastra** written by **Bharatmuni** is supposed to be the earliest text on music and theatre.\n\n" +
        "**The nine rasas** (moods) of Indian performing arts: **Shringar** (love), **Hasya** (humour), **Beebhatsa** (repulsion), **Raudra** (terrible), **Karuna** (sad), **Veer** (heroic), **Bhayanak** (fearful), **Adbhut** (wondrous), **Shant** (peaceful).\n\n" +
        "Contact with the cultures of other nations blended many streams into Indian performing arts, so many styles of vocal music, instrumental music and dance arose, with schools to preserve them.\n" +
        "- Two main branches of Indian classical music: **Hindustani** and **Carnatic**.\n" +
        "- Two forms: **classical (shastriya)** and **semi-classical (upshastriya)**; the semi-classical includes many folk music styles.\n" +
        "- Classical dance forms blend **vocal music, instrumental music and dance**.\n\n" +
        "**Ibrahim Adilshah II** of Bijapur wrote **Kitab-e-Navras**, a text on Indian classical music in Dakhani Urdu, with verses in the **Dhrupad** style.\n\n" +
        "After independence, festivals of music and dance were organised to make these arts accessible to common people; the **Savai Gandharva** festival of **Pune** is famous. **Pandit Uday Shankar** created a new style, a fusion of Indian classical dance and European opera, and also used folk dance forms.",
      table: {
        columns: ["Dance form", "Region"],
        rows: [
          { cells: ["Kathak", "North India"], pyqExampleId: "075f9ee0-9de9-49a9-95d6-8276fddc7613", noteAmber: "Board 2025 asked this chart: Kathak, Lavani, Bharatnatyam, Kathakali with their regions." },
          { cells: ["Lavani", "Maharashtra"] },
          { cells: ["Odisi", "Odisha"] },
          { cells: ["Bharatnatyam", "Tamil Nadu"] },
          { cells: ["Kuchipudi", "Andhra"] },
          { cells: ["Kathakali, Mohiniattam", "Kerala"] },
        ],
      },
      pyqExampleId: "075f9ee0-9de9-49a9-95d6-8276fddc7613",
      selfCheckExample: {
        prompt: "Name the earliest text on music and theatre, its author, and any three of the nine rasas with their meanings.",
        steps: [
          "The Natyashastra is supposed to be the earliest text discussing music and theatre.",
          "It was written by Bharatmuni.",
          "Three of the nine rasas: Shringar (love), Karuna (sad), Adbhut (wondrous).",
        ],
        answer: "The Natyashastra by Bharatmuni; for example Shringar (love), Karuna (sad), Adbhut (wondrous).",
      },
      practiceSet: [
        { prompt: "Name the two main branches of Indian classical music.", answer: "Hindustani music and Carnatic music" },
        { prompt: "Which famous music festival is held in Pune?", answer: "The Savai Gandharva festival" },
        { prompt: "Who wrote Kitab-e-Navras?", answer: "Ibrahim Adilshah II, ruler of Bijapur" },
        { prompt: "Which artist fused Indian classical dance with European opera?", answer: "Pandit Uday Shankar" },
      ],
      traps: [
        {
          title: "Kerala has two dance forms",
          body: "Kerala is the home of both **Kathakali** and **Mohiniattam**. **Kuchipudi** is of Andhra, **Odisi** of Odisha and **Bharatnatyam** of Tamil Nadu; keep each dance with its own region.",
        },
        {
          title: "Raudra and Bhayanak are different rasas",
          body: "**Raudra** is the terrible mood, **Bhayanak** the fearful mood and **Beebhatsa** repulsion. Learn the nine rasas with their meanings, not just the names.",
        },
      ],
    },
  ],
};
