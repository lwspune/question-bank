import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SAC_SONGS_NOTE: SubtopicNote = {
  subtopicName: "Folk Songs and Instruments",
  title: "Folk Songs and Instruments",
  oneLineDefinition:
    "How the Natya Shastra sorts instruments into four classes, the folk songs of each state, and the instruments with the maestros who play them.",
  whyItMatters:
    "11 questions in the bank, eight of them from the 2024 shifts. Six are about a folk song or a singer, three ask what class an instrument falls in, and two pair instruments with players. The four classes of instruments settle every \"which is a wind instrument\" question in seconds.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslsacso-classes",
      name: "The four classes of instruments",
      intuition:
        "Bharata Muni's Natya Shastra sorts every instrument by how it makes its sound: a string, a column of air, a stretched skin or a solid body. Ask what vibrates and the class follows.",
      definition:
        "1. **Tata vadya** (string): a plucked, struck or bowed string makes the sound. Sitar, veena, santoor, sarangi, kamaicha.\n" +
        "2. **Sushira vadya** (wind): air blown through a tube makes the sound. Bansuri (flute), shehnai, nadaswaram, mahuri, pava.\n" +
        "3. **Avanaddha vadya** (membrane): a skin stretched over a frame or pot is struck. Tabla, mridangam, dhol, nagara, dhak.\n" +
        "4. **Ghana vadya** (solid): a solid body is struck, shaken or clashed. Manjira (small cymbals), ghatam (clay pot), jal tarang.\n\n" +
        "Western books call the same four chordophones, aerophones, membranophones and idiophones. The basis is the sound source, never the shape, the material or the occasion.\n" +
        "- **Speed move:** for \"which is a wind instrument\", strike every drum and every string first. Drums (dhol, nagara, dhak, mridangam) are the usual three wrong options.",
      authoredExample: {
        prompt: "The nadaswaram of Tamil Nadu belongs to which class? (a) Tata (b) Sushira (c) Avanaddha (d) Ghana",
        steps: [
          "Ask what vibrates. The nadaswaram is a long reed pipe that the player blows into.",
          "Blown air in a tube is the sushira (wind) class.",
        ],
        answer: "(b) Sushira",
      },
      pyqExampleId: "f252ad4f-f4c2-4af9-bd0a-390568d45894",
      selfCheckExample: {
        prompt: "Which of these is a ghana vadya: tabla, ghatam, sitar or bansuri?",
        steps: [
          "The tabla has a skin (avanaddha), the sitar has strings (tata) and the bansuri is blown (sushira).",
          "The ghatam is a clay pot struck on its solid body, so it is ghana.",
        ],
        answer: "Ghatam",
      },
      practiceSet: [
        { prompt: "On what basis does the Natya Shastra divide musical instruments into four classes?", answer: "On how they make their sound" },
        { prompt: "Which class of the Natya Shastra holds drums with a stretched skin?", answer: "Avanaddha vadya" },
        { prompt: "The sarangi is played by bowing its strings. Which class is it?", answer: "Tata vadya (string)" },
        { prompt: "The mahuri of Odisha is which kind of instrument?", answer: "A wind instrument (sushira), like the shehnai" },
        { prompt: "What is the Western name for a ghana (solid) instrument?", answer: "An idiophone" },
      ],
      traps: [
        {
          title: "Material is not the basis",
          body: "A mahuri has a wooden body and a metal bell, but it is sorted as a wind instrument because blown air makes its sound. The four classes never go by material or shape.",
        },
        {
          title: "The manjira is not a drum",
          body: "The manjira is a pair of small cymbals. It is struck, but it has no skin, so it is ghana (solid), not avanaddha.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsacso-folk",
      name: "Folk songs and their states",
      intuition:
        "A folk song belongs to the people who sing it at work, at a wedding or at a festival. Tie each song to its state and to who sings it or when.",
      definition:
        "- **West Bengal** gives two: **Bhatiali**, sung by boatmen and fishermen on the rivers, and **Baul**, the songs of wandering mystic minstrels.\n" +
        "- **Rajasthan** gives two: **Maand**, a refined style that grew in the royal courts (\"Kesariya Balam\" is its best-known song), and **Panihari**, about women fetching water.\n" +
        "- **Mando** is the song of Goa's Catholic community in Konkani: slow verse and refrain about love, tragedy and resistance.\n" +
        "- **Daler Mehndi** sings pop and bhangra songs in **Punjabi**.",
      table: {
        columns: ["Song", "State", "Remember for"],
        rows: [
          { cells: ["Bhatiali", "West Bengal", "Boatmen and fishermen"], pyqExampleId: "12a66d46-2886-4672-8690-63e915a8d81d" },
          { cells: ["Baul", "West Bengal", "Wandering mystic minstrels"] },
          { cells: ["Maand", "Rajasthan", "Grew in the royal courts"], pyqExampleId: "be37fb54-6e46-41c7-b857-7a56996b2b40" },
          { cells: ["Panihari", "Rajasthan", "Women fetching water"] },
          { cells: ["Pai", "Madhya Pradesh", "Rain festivals, with the Saira dance"], pyqExampleId: "40fcd360-7b51-42ef-a805-a4a1e7ec7d45" },
          { cells: ["Alha", "Bundelkhand (Uttar Pradesh, Madhya Pradesh)", "Ballad of the heroes Alha and Udal"] },
          { cells: ["Sohar", "Uttar Pradesh and Bihar", "Sung at a childbirth"] },
          { cells: ["Wanawun", "Jammu and Kashmir", "Sung by women at weddings"], pyqExampleId: "e3848131-79ec-46a7-8e87-ecf16a2879c9" },
          { cells: ["Mando", "Goa", "Konkani verse and refrain"], pyqExampleId: "c0c6e732-1bfa-4e0f-a85b-34fb260530cb" },
          { cells: ["Lavani", "Maharashtra", "Song and dance to the dholki"] },
          { cells: ["Daler Mehndi (singer)", "Punjab", "Punjabi pop and bhangra"], pyqExampleId: "9c55a0d1-e321-46cc-8b5c-1739cf82a687" },
        ],
      },
      pyqExampleId: "c0c6e732-1bfa-4e0f-a85b-34fb260530cb",
      selfCheckExample: {
        prompt: "Which Rajasthani folk song is about women fetching water?",
        steps: [
          "Rajasthan has two songs in the table: Maand and Panihari.",
          "Maand is the court song, so the water song is Panihari.",
        ],
        answer: "Panihari",
      },
      practiceSet: [
        { prompt: "Baul songs belong to which state?", answer: "West Bengal" },
        { prompt: "Which folk song of Jammu and Kashmir is sung by women at weddings?", answer: "Wanawun" },
        { prompt: "Lavani is a folk form of which state?", answer: "Maharashtra" },
        { prompt: "Which Rajasthani song style grew in the royal courts?", answer: "Maand" },
        { prompt: "Alha is a ballad of which region?", answer: "Bundelkhand" },
      ],
      traps: [
        {
          title: "Bhatiali and Baul are both Bengali",
          body: "Bhatiali is the boatmen's river song and Baul is the minstrels' mystic song. Both belong to West Bengal, so when both are in the options, read who sings it.",
        },
        {
          title: "Dandiya is a dance, not a song",
          body: "Dandiya is a stick dance of Gujarat. In a question about a Rajasthani folk song, strike it at once, with Lavani of Maharashtra.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsacso-maestros",
      name: "Instruments and their maestros",
      intuition:
        "A maestro question pairs a player with the instrument that made them famous. One player per instrument is enough, with one extra name where SSC has used two.",
      definition:
        "- **Ravi Shankar** played the sitar, and his daughter **Anoushka Shankar** plays it too.\n" +
        "- **Bismillah Khan** played the shehnai and received the Bharat Ratna in 2001.\n" +
        "- The **sarangi** is a bowed string instrument: Ustad **Binda Khan** and Pandit **Ram Narayan** are its masters.\n" +
        "- The **kamaicha**, a bowed string instrument, is played by the **Manganiar** musicians of western Rajasthan (Jaisalmer and Barmer). It has nothing to do with Manipur.",
      table: {
        columns: ["Instrument", "Maestro", "Remember for"],
        rows: [
          { cells: ["Santoor", "Pt Shivkumar Sharma", "Struck strings, from Kashmir"], pyqExampleId: "7fa67903-a167-4a3d-bd68-4de9fbb30685" },
          { cells: ["Sitar", "Pt Ravi Shankar, Anoushka Shankar", "Father and daughter"] },
          { cells: ["Shehnai", "Ustad Bismillah Khan", "Bharat Ratna in 2001"] },
          { cells: ["Sarangi", "Ustad Binda Khan, Pt Ram Narayan", "Bowed strings"] },
          { cells: ["Sarod", "Ustad Amjad Ali Khan", "Fretless plucked strings"] },
          { cells: ["Tabla", "Ustad Zakir Hussain", "Pair of drums"] },
          { cells: ["Bansuri (flute)", "Pt Hariprasad Chaurasia", "Bamboo flute"] },
          { cells: ["Kamaicha", "Manganiar musicians", "Bowed strings, western Rajasthan"], pyqExampleId: "1590956e-ef0b-498e-a161-38c24ea21a61" },
        ],
      },
      pyqExampleId: "7fa67903-a167-4a3d-bd68-4de9fbb30685",
      selfCheckExample: {
        prompt: "Which instrument did Pandit Hariprasad Chaurasia play?",
        steps: [
          "Chaurasia is in the table against a wind instrument made of bamboo.",
          "That is the bansuri, the bamboo flute.",
        ],
        answer: "The bansuri (flute)",
      },
      practiceSet: [
        { prompt: "Ustad Amjad Ali Khan is a maestro of which instrument?", answer: "The sarod" },
        { prompt: "Which community of western Rajasthan plays the kamaicha?", answer: "The Manganiar" },
        { prompt: "Ustad Zakir Hussain played which instrument?", answer: "The tabla" },
        { prompt: "In which year did Bismillah Khan receive the Bharat Ratna?", answer: "2001" },
      ],
      traps: [
        {
          title: "Sarod is not sitar",
          body: "Amjad Ali Khan plays the sarod, a fretless instrument. Ravi Shankar played the sitar. The two names are often swapped in match-the-following options.",
        },
        {
          title: "Kamaicha is Rajasthan, not Manipur",
          body: "The kamaicha belongs to the Manganiar musicians of western Rajasthan. A statement placing the Manganiar or the kamaicha in Manipur is false.",
        },
      ],
    },
  ],
};
