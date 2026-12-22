import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SAC_MUSIC_NOTE: SubtopicNote = {
  subtopicName: "Hindustani and Carnatic Music",
  title: "Hindustani and Carnatic Music",
  oneLineDefinition:
    "The two streams of Indian classical music, the vocal forms of the Hindustani stream, the words used for raga, tala and Carnatic songs, and the composers who shaped Carnatic teaching.",
  whyItMatters:
    "Ten questions in the bank, each from a different shift, six EASY and four MODERATE. Nearly all of them are one sorting step: decide whether a form, a term or a singer belongs to the north or the south, then match it to its meaning.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrusacmu-streams",
      name: "North or south: sorting by the stream",
      intuition:
        "Indian classical music has two family trees. If you can put a word or a singer on the right tree first, three of the four options usually fall away on their own.",
      definition:
        "Indian classical music has **two streams**:\n" +
        "- **Hindustani** (north India): vocal forms Dhrupad, Khayal, Thumri, Tappa, Tarana; singers such as Bhimsen Joshi and Kishori Amonkar; instruments sitar, sarod, tabla, shehnai.\n" +
        "- **Carnatic** (south India): song forms Kriti, Varnam, Tillana; singers such as M. S. Subbulakshmi, D. K. Pattammal, M. Balamuralikrishna and Nithyasree Mahadevan; instruments veena, mridangam, ghatam, nadaswaram.\n\n" +
        "Folk music, Bhakti songs and Western classical music are **not** streams of Indian classical music.\n\n" +
        "**Before the split:** the old texts, the Natyashastra among them, set apart **Gandharva** (also called marga), the formal music held to be divine and used in ritual, from **Gana** (desi), the lighter songs of the people. Dhrupad and Prabandh came much later.\n\n" +
        "**Speed move:** for a \"which is NOT\" question, mark each option H or C. The one that sits on the other tree is the answer.",
      authoredExample: {
        prompt: "Which of these singers belongs to the Hindustani stream? (a) M. S. Subbulakshmi (b) Bhimsen Joshi (c) M. Balamuralikrishna (d) D. K. Pattammal",
        steps: [
          "M. S. Subbulakshmi, M. Balamuralikrishna and D. K. Pattammal are Carnatic singers: mark them C.",
          "Bhimsen Joshi is the only name on the Hindustani tree.",
        ],
        answer: "(b) Bhimsen Joshi",
      },
      selfCheckExample: {
        prompt: "Four forms are listed: Thumri, Tillana, Dhrupad and Khayal. Which one is NOT Hindustani?",
        steps: [
          "Thumri, Dhrupad and Khayal are all Hindustani vocal forms.",
          "Tillana is a lively Carnatic piece, so it sits on the other tree.",
        ],
        answer: "Tillana",
      },
      practiceSet: [
        { prompt: "What are the two streams of Indian classical music?", answer: "Hindustani and Carnatic" },
        { prompt: "Which stream of Indian classical music does Kishori Amonkar belong to?", answer: "Hindustani" },
        { prompt: "In ancient Indian music, which kind was formal and held to be divine: Gandharva or Gana?", answer: "Gandharva" },
        { prompt: "Which stream of Indian classical music does M. S. Subbulakshmi belong to?", answer: "Carnatic" },
        { prompt: "Is Western classical music a stream of Indian classical music?", answer: "No. The two streams are Hindustani and Carnatic." },
      ],
      traps: [
        {
          title: "A famous Hindustani name in a Carnatic list",
          body: "A question may list three Carnatic singers and one Hindustani star such as a sitar player. The Hindustani name is the one NOT linked with Carnatic music, however famous it is.",
        },
        {
          title: "Gandharva is the divine music, Gana the popular one",
          body: "In the old texts **Gandharva** is the formal, ritual music thought to be of divine origin. **Gana** is the everyday music of the people. Dhrupad and Prabandh are later medieval forms, not the ancient divine one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusacmu-forms",
      name: "Hindustani vocal forms",
      intuition:
        "Each Hindustani form has one thing that marks it out: its age, the meaning of its name, its mood or the people it grew among. Learn that one mark and the form is easy to spot.",
      definition:
        "- **Dhrupad** is the oldest surviving Hindustani vocal form, sung in temples and courts; Raja Man Singh Tomar of Gwalior was its great patron.\n" +
        "- **Khayal** comes from a Persian word meaning **imagination**, because the singer improvises freely.\n" +
        "- **Thumri** is semi-classical and romantic or devotional. Its three main gharanas are **Banaras, Lucknow and Patiala**.\n" +
        "- **Tappa** has quick, rippling turns and grew from the songs of Punjab's camel riders.\n" +
        "- **Qawwali** is the devotional music of the **Sufis**, sung at dargahs, and **Tarana** uses syllables with no meaning; both are traced to **Amir Khusrau**.\n" +
        "- **Chaiti** and **Kajari** are seasonal songs of Uttar Pradesh and Bihar: Chaiti in the month of Chaitra, Kajari in the rains.",
      table: {
        columns: ["Form", "What marks it out"],
        rows: [
          { cells: ["Dhrupad", "Oldest Hindustani vocal form, temple and court"] },
          { cells: ["Khayal", "Name means imagination; free improvisation"], pyqExampleId: "7aae0943-7c58-4640-bbad-1d04308592a8" },
          { cells: ["Thumri", "Semi-classical; Banaras, Lucknow and Patiala gharanas"], pyqExampleId: "868623c2-5fb8-4486-8b48-59656e9f0848" },
          { cells: ["Tappa", "Quick turns; from Punjab's camel riders"] },
          { cells: ["Tarana", "Syllables with no meaning"] },
          { cells: ["Qawwali", "Sufi devotional music at dargahs"], pyqExampleId: "913a2f5b-2d87-4acb-ad22-8a6ff403561a" },
          { cells: ["Chaiti and Kajari", "Seasonal songs of Uttar Pradesh and Bihar"] },
        ],
      },
      pyqExampleId: "868623c2-5fb8-4486-8b48-59656e9f0848",
      selfCheckExample: {
        prompt: "A vocal form is described as the oldest surviving Hindustani form, once sung in temples and royal courts. Which form is it?",
        steps: [
          "Khayal, Thumri and Tappa are all later and lighter.",
          "The oldest temple and court form is Dhrupad.",
        ],
        answer: "Dhrupad",
      },
      practiceSet: [
        { prompt: "Which Hindustani vocal form takes its name from a word meaning imagination?", answer: "Khayal" },
        { prompt: "In which season is Kajari sung?", answer: "The rainy season" },
        { prompt: "Which form of music is sung by Sufis at dargahs?", answer: "Qawwali" },
        { prompt: "Which Hindustani form grew from the songs of Punjab's camel riders?", answer: "Tappa" },
        { prompt: "Which Hindustani form is sung with syllables that have no meaning?", answer: "Tarana" },
      ],
      traps: [
        {
          title: "Patiala is a Thumri gharana too",
          body: "Banaras, Lucknow and Patiala together are the gharanas of **Thumri**. Chaiti and Kajari are seasonal songs, and Tappa has no such set of three.",
        },
        {
          title: "Qawwali is Sufi, Tarana is syllables",
          body: "Both are traced to Amir Khusrau, so they get swapped. **Qawwali** is the Sufi devotional song; **Tarana** is the form sung on meaningless syllables.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusacmu-terms",
      name: "Raga, tala and Carnatic song terms",
      intuition:
        "Many questions give a word and four meanings. Every such word answers one of four questions: is it about melody, about rhythm, about speed, or is it a kind of song?",
      definition:
        "- **Melody:** a **raga** is the melodic framework; a **gamaka** is an ornament on a note (Carnatic).\n" +
        "- **Rhythm:** a **tala** is the rhythmic cycle and a **matra** is one beat of it. In Hindustani music the **sam** is the first beat, where the cycle starts and ends (marked X); **tali** is a clapped beat and **khali** the empty beat shown by a wave of the hand (marked 0).\n" +
        "- **Speed:** **laya** is tempo: vilambit (slow), madhya (medium), drut (fast).\n" +
        "- **Songs (Carnatic):** a **kriti** is a composed song in three parts (pallavi, anupallavi, charanam); a **varnam** is the piece students learn early and concerts often open with.",
      table: {
        columns: ["Term", "Meaning", "Kind"],
        rows: [
          { cells: ["Raga", "Melodic framework", "Melody"] },
          { cells: ["Gamaka", "Ornament on a note", "Melody"] },
          { cells: ["Tala", "Rhythmic cycle", "Rhythm"] },
          { cells: ["Matra", "One beat of a tala", "Rhythm"] },
          { cells: ["Sam", "First beat of the cycle, marked X", "Rhythm"], pyqExampleId: "e2c3bb75-a198-48ee-8ad5-27ae7f5787f7" },
          { cells: ["Khali", "Empty beat, a wave of the hand", "Rhythm"] },
          { cells: ["Laya", "Tempo: vilambit, madhya, drut", "Speed"] },
          { cells: ["Kriti", "Composed song: pallavi, anupallavi, charanam", "Song"], pyqExampleId: "943a2f43-c74f-4ec3-b26d-785038e578be" },
          { cells: ["Varnam", "Early lesson piece and concert opener", "Song"] },
        ],
      },
      pyqExampleId: "e2c3bb75-a198-48ee-8ad5-27ae7f5787f7",
      selfCheckExample: {
        prompt: "In a tala, one beat is shown by a wave of the hand instead of a clap. What is that beat called?",
        steps: [
          "A clapped beat is tali, and the first beat of the cycle is sam.",
          "The beat shown with a wave of the hand is the empty beat.",
        ],
        answer: "Khali",
      },
      practiceSet: [
        { prompt: "What is the melodic framework of Indian classical music called?", answer: "Raga" },
        { prompt: "What does the word laya mean in Indian classical music?", answer: "Tempo" },
        { prompt: "What are the three parts of a Carnatic kriti?", answer: "Pallavi, anupallavi and charanam" },
        { prompt: "What is one beat of a tala called?", answer: "A matra" },
        { prompt: "Which Hindustani tempo is the slowest: vilambit, madhya or drut?", answer: "Vilambit" },
      ],
      traps: [
        {
          title: "Sam is a beat, laya is speed",
          body: "**Sam** is the first beat of the tala cycle. **Laya** is the tempo of the whole performance. Neither one is a scale or a song.",
        },
        {
          title: "A kriti is a song, not a scale",
          body: "A **kriti** is a composed Carnatic song. The scale-like framework is the **raga**, and ornaments are **gamakas**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusacmu-composers",
      name: "Carnatic composers",
      intuition:
        "Carnatic music has a grandfather and a trinity. The grandfather set out how it is taught; the trinity wrote most of the songs sung today.",
      definition:
        "- **Purandara Dasa** (16th century, Karnataka) arranged Carnatic teaching into graded lessons and is called the **Pitamaha** (grandfather) of Carnatic music. Kanaka Dasa was another Haridasa saint-poet of his time, not the codifier.\n" +
        "- **The Trinity** of the 18th century: **Tyagaraja**, **Muthuswami Dikshitar** and **Syama Sastri**, all three born in Tiruvarur, Tamil Nadu. Tyagaraja wrote mostly in Telugu.",
      table: {
        columns: ["Composer", "Known as or for"],
        rows: [
          { cells: ["Purandara Dasa", "Pitamaha of Carnatic music; graded lessons"], pyqExampleId: "a7224770-53cd-420b-9417-1cfb94e09b48" },
          { cells: ["Kanaka Dasa", "Haridasa saint-poet of the same age"] },
          { cells: ["Tyagaraja", "Trinity; kritis mostly in Telugu"] },
          { cells: ["Muthuswami Dikshitar", "Trinity; born in Tiruvarur"] },
          { cells: ["Syama Sastri", "Trinity; born in Tiruvarur"] },
        ],
      },
      pyqExampleId: "a7224770-53cd-420b-9417-1cfb94e09b48",
      selfCheckExample: {
        prompt: "Name the three composers called the Trinity of Carnatic music.",
        steps: [
          "The Trinity lived in the 18th century and were all born in Tiruvarur.",
          "They are Tyagaraja, Muthuswami Dikshitar and Syama Sastri.",
        ],
        answer: "Tyagaraja, Muthuswami Dikshitar and Syama Sastri",
      },
      practiceSet: [
        { prompt: "Kanaka Dasa belonged to which group of saint-poets?", answer: "The Haridasas" },
        { prompt: "In which town were all three composers of the Carnatic Trinity born?", answer: "Tiruvarur, Tamil Nadu" },
        { prompt: "In which language did Tyagaraja write most of his songs?", answer: "Telugu" },
      ],
      traps: [
        {
          title: "Purandara Dasa, not Kanaka Dasa",
          body: "Several Haridasa saints share the name Dasa. The one who codified Carnatic teaching and is called its Pitamaha is **Purandara Dasa**.",
        },
      ],
    },
  ],
};
