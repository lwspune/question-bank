import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_ES_IA_MUSIC_NOTE: SubtopicNote = {
  subtopicName: "Music, Dance, Literature and Thought",
  title: "Music, Dance, Literature and Thought",
  oneLineDefinition:
    "India's musicians and instruments, its classical dances, the theory of rasa, and the books, writers and ideas UCEED asks about.",
  whyItMatters:
    "This page has 9 questions, from 2015 to 2019, 6 of them MODERATE. Several are multiple-select statements, where one wrong detail in an option makes the whole option false.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uceia-music-dance",
      name: "Musicians, instruments and classical dances",
      intuition:
        "Each great musician is tied to one instrument, and each classical dance to one state. Learn the pairs: questions mix a right pair with a wrong one in the same option.",
      definition:
        "- **Tabla:** Ustad Allah Rakha and his son Ustad Zakir Hussain. **Sitar:** Pandit Ravi Shankar, Ustad Vilayat Khan, Pandit Nikhil Banerjee. **Sarod:** Ustad Ali Akbar Khan, Ustad Amjad Ali Khan. **Violin:** Dr L. Subramaniam. **Bansuri** (flute): Pandit Hariprasad Chaurasia. **Shehnai:** Ustad Bismillah Khan.\n" +
        "- **How instruments make sound:** strings that are **plucked** (sitar, sarod, veena) or **bowed** (sarangi, violin), air through a pipe or reed (bansuri, shehnai), or a skin that is struck (tabla, mridangam).\n" +
        "- **Classical dances:** Kathakali and Mohiniyattam (Kerala), Kuchipudi (Andhra Pradesh), Bharatanatyam (Tamil Nadu), Odissi (Odisha), Sattriya (Assam), Manipuri (Manipur), Kathak (north India).",
      table: {
        columns: ["Dance", "State", "How to spot it"],
        rows: [
          { cells: ["Kathakali", "Kerala", "Green face make-up, huge crown, wide skirt"] },
          { cells: ["Mohiniyattam", "Kerala", "Off-white and gold Kerala sari, swaying movement"] },
          { cells: ["Kuchipudi", "Andhra Pradesh", "Dance-drama, at times on a brass plate"] },
          { cells: ["Sattriya", "Assam", "Born in the Vaishnava monasteries of Assam"] },
          { cells: ["Odissi", "Odisha", "Tribhanga pose, silver jewellery"] },
        ],
      },
      selfCheckExample: {
        prompt: "An option says: Ustad Amjad Ali Khan and Dr L. Subramaniam are known for playing the violin. Is it true?",
        steps: ["Dr L. Subramaniam plays the violin, but Ustad Amjad Ali Khan plays the sarod.", "One wrong name makes the statement false."],
        answer: "False",
      },
      practiceSet: [
        { prompt: "Which instrument did Pandit Hariprasad Chaurasia make famous?", answer: "The bansuri (bamboo flute)" },
        { prompt: "Which state does Sattriya dance come from?", answer: "Assam" },
        { prompt: "Which instrument did Ustad Bismillah Khan play?", answer: "The shehnai" },
      ],
      pyqExampleId: "1e8db8a3-7468-48e2-85bf-7d2f73ca2f57",
      traps: [
        {
          title: "Sarod, not violin",
          body: "Ustad Ali Akbar Khan and Ustad Amjad Ali Khan are sarod players. Only Dr L. Subramaniam in that group plays the violin.",
        },
        {
          title: "Ravi Shankar played the sitar",
          body: "Pandit Ravi Shankar was a sitar player, and Hariprasad Chaurasia plays the flute. Neither played the shehnai.",
        },
        {
          title: "Two dances from Kerala",
          body: "Kathakali and Mohiniyattam are both from Kerala, so a correct answer may name Kerala twice.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uceia-rasa",
      name: "Rasa and Indian aesthetic theory",
      intuition:
        "Indian aesthetics asks what feeling a work of art leaves in its audience. That feeling is its rasa. A poem about separated lovers, a battle scene and a comic scene each have their own.",
      definition:
        "- **Bharata's Natya Shastra** named eight rasas: **Shringara** (love), **Hasya** (comedy), **Karuna** (compassion, sorrow), **Raudra** (anger), **Veera** (valour), **Bhayanaka** (fear), **Bibhatsa** (disgust), **Adbhuta** (wonder).\n" +
        "- A ninth, **Shanta** (peace), was established by **Abhinavagupta**, the Kashmiri thinker who wrote the **Abhinavabharati** commentary on the Natya Shastra.\n" +
        "- **Theorists:** **Anandavardhana** wrote the **Dhvanyaloka**, the theory of dhvani (suggestion); **Mammata** wrote the **Kavyaprakasha**; **Kuntaka** wrote the **Vakroktijivita**, the theory of vakrokti (striking expression).",
      table: {
        columns: ["Rasa", "Feeling"],
        rows: [
          { cells: ["Shringara", "Love"] },
          { cells: ["Karuna", "Compassion and sorrow"] },
          { cells: ["Veera", "Valour"] },
          { cells: ["Adbhuta", "Wonder"] },
          { cells: ["Shanta", "Peace (the ninth rasa)"] },
        ],
      },
      selfCheckExample: {
        prompt: "A scene shows a warrior rushing alone to defend a fort against a huge army, full of courage. Which rasa does it carry?",
        steps: ["Courage in the face of danger is Veera, valour."],
        answer: "Veera",
      },
      practiceSet: [
        { prompt: "Who wrote the Dhvanyaloka?", answer: "Anandavardhana" },
        { prompt: "Which rasa is the ninth, added to Bharata's eight?", answer: "Shanta (peace)" },
        { prompt: "Who wrote the Kavyaprakasha?", answer: "Mammata" },
      ],
      pyqExampleId: "ae1466cb-18c5-4a11-8693-e39d6e4fa95c",
      traps: [
        {
          title: "Shanta is not Bharata's",
          body: "Bharata's Natya Shastra lists eight rasas. Shanta, the ninth, was established later by Abhinavagupta.",
        },
        {
          title: "Authors swapped",
          body: "Statements often swap Anandavardhana and Mammata. Dhvanyaloka is Anandavardhana's; Kavyaprakasha is Mammata's.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uceia-literature-thought",
      name: "Story collections, writers and traditions of thought",
      intuition:
        "A design student is expected to know the stories and books that run through Indian culture, the Indian writers who write in English, and the words that mark each religious tradition.",
      definition:
        "- **Story collections:** the **Katha-sarit-sagara** (Ocean of Streams of Story), compiled by **Somadeva** in 11th-century Kashmir, holds the Vetala Panchavimshati, the tales of **King Vikrama and the Vetala**; the **Panchatantra** teaches through animal fables; the **Jataka tales** tell the Buddha's earlier lives; the **Sukasaptati** is seventy tales told by a parrot.\n" +
        "- **Indian writers in English:** **Amitav Ghosh** (The Circle of Reason, The Shadow Lines); **Kamala Markandaya** (Nectar in a Sieve); **Nayantara Sahgal** (Prison and Chocolate Cake); **Shashi Deshpande** (That Long Silence); **R K Narayan** (Malgudi Days); **Mulk Raj Anand** (Untouchable).\n" +
        "- **Words that mark a tradition:** **Tathagata**, **sutra** and **bodhisattva** are Buddhist; **Tirthankara** is Jain; **Advaita** (non-dual) and **Dvaita** (dual) are schools of Hindu Vedanta.",
      table: {
        columns: ["Work", "Author or source"],
        rows: [
          { cells: ["Katha-sarit-sagara", "Somadeva, 11th century"] },
          { cells: ["The Shadow Lines", "Amitav Ghosh"] },
          { cells: ["Nectar in a Sieve", "Kamala Markandaya"] },
          { cells: ["That Long Silence", "Shashi Deshpande"] },
          { cells: ["Untouchable", "Mulk Raj Anand"] },
        ],
      },
      selfCheckExample: {
        prompt: "A passage speaks of the Tirthankaras and the vow of non-violence. Which tradition is it from?",
        steps: ["Tirthankara is the Jain word for its great teachers."],
        answer: "Jainism",
      },
      practiceSet: [
        { prompt: "Who compiled the Katha-sarit-sagara?", answer: "Somadeva" },
        { prompt: "Who wrote Nectar in a Sieve?", answer: "Kamala Markandaya" },
        { prompt: "Is Tathagata a Buddhist or a Jain title?", answer: "Buddhist: a title of the Buddha" },
      ],
      pyqExampleId: "1967eb8c-d116-4922-9a1b-4311433de0fc",
      traps: [
        {
          title: "An option is only right if every name is",
          body: "In a select-the-authors question, Nectar in a Sieve is Kamala Markandaya's. If she is not among the options, that title matches no option; it does not make another author right.",
        },
        {
          title: "Vetala tales are in Somadeva",
          body: "The Vikram and Vetala stories are preserved in the Katha-sarit-sagara, not in Patanjali's Mahabhasya or the Sukasaptati.",
        },
        {
          title: "Buddhist words",
          body: "Tathagata and sutra point to Buddhism. Do not pick Jainism or a school of Vedanta for a passage that uses them.",
        },
      ],
    },
  ],
};
