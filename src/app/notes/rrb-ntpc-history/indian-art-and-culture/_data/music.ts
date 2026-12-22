import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_IA_MUSIC_NOTE: SubtopicNote = {
  subtopicName: "Music, Instruments and Painting",
  title: "Music, Instruments and Painting",
  oneLineDefinition:
    "How Hindustani and Carnatic music differ and what they share, the four classes of Indian instruments, the folk songs RRB pairs with a state, and the folk paintings led by Warli.",
  whyItMatters:
    "This page holds 12 questions: seven EASY and five MODERATE. Four ask which class an instrument belongs to or where a drum is played, four ask for the state of a folk song, two are on the two music systems and two on Warli painting. The instrument questions are the ones a student can work out rather than recall, because the four classes follow from how the sound is made.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbiamu-systems",
      name: "Hindustani and Carnatic music",
      intuition:
        "India has two classical music systems, one of the north and one of the south. They are built on the same two ideas, raga for the melody and tala for the rhythm, and they differ in their forms, their scales and their drums.",
      definition:
        "What to know:\n" +
        "- **Shared:** both rest on **raga** (the melodic framework) and **tala** (the rhythmic cycle), and both accept **shruti**, the fine steps of pitch.\n" +
        "- **Hindustani** (north): forms such as **Dhrupad**, **Khayal**, **Thumri** and **Tappa**; ragas grouped into **10 thaats** by V. N. Bhatkhande.\n" +
        "- **Carnatic** (south): built around the **kriti**; ragas grouped into **72 melakartas**. **Purandara Dasa** is called the father of Carnatic music.\n" +
        "- **Sopana Sangeetham** (Kerala): temple music sung beside the holy steps (sopanam) that lead to the shrine, usually with the **edakka** drum.",
      table: {
        columns: ["Feature", "Hindustani", "Carnatic"],
        rows: [
          { cells: ["Region", "North India", "South India"] },
          { cells: ["Base", "Raga and tala", "Raga and tala"], pyqExampleId: "7f723bd8-34a2-4dd7-8997-cb0c80f16b7f" },
          { cells: ["Grouping of ragas", "10 thaats", "72 melakartas"] },
          { cells: ["Main forms", "Dhrupad, Khayal, Thumri, Tappa", "Kriti, varnam"] },
          { cells: ["Main drum", "Tabla (pakhawaj for Dhrupad)", "Mridangam"] },
        ],
      },
      pyqExampleId: "7f723bd8-34a2-4dd7-8997-cb0c80f16b7f",
      selfCheckExample: {
        prompt: "How many melakarta ragas does Carnatic music have, and into how many thaats did Bhatkhande group the Hindustani ragas?",
        steps: ["Carnatic music arranges its parent ragas as 72 melakartas.", "Bhatkhande sorted Hindustani ragas into 10 thaats."],
        answer: "72 melakartas and 10 thaats.",
      },
      practiceSet: [
        { prompt: "Dhrupad belongs to which system of Indian classical music?", answer: "Hindustani" },
        { prompt: "The kriti is the main composition form of which music system?", answer: "Carnatic" },
        { prompt: "Who is called the father of Carnatic music?", answer: "Purandara Dasa" },
        { prompt: "Which drum usually goes with Sopana Sangeetham in Kerala temples?", answer: "The edakka" },
      ],
      traps: [
        {
          title: "Khayal, Dhrupad and Thumri are all northern",
          body: "When a question asks for a temple music of Kerala, the Hindustani forms Khayal, Dhrupad and Thumri go at once. The southern answer is **Sopana Sangeetham**.",
        },
        {
          title: "Both systems accept shruti",
          body: "An option saying one system rejects **shruti**, or that either is mainly instrumental, is false. Both are built on raga, tala and shruti, and both centre on the voice.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbiamu-instruments",
      name: "The four classes of instruments",
      intuition:
        "The Natya Shastra sorts every instrument by what makes the sound: a string, a column of air, a stretched skin or the solid body itself. Ask that one question about any instrument and its class is settled.",
      definition:
        "The four classes:\n" +
        "- **Tata vadya** (string): sitar, sarod, veena, sarangi and the **santoor**, whose strings are struck with light mallets.\n" +
        "- **Sushira vadya** (wind): bansuri, shehnai, nadaswaram and the **magudi** (pungi, been), the snake charmer's pipe. The magudi is a **compound** wind instrument: two reed pipes in a gourd, one holding a steady drone and the other playing the tune.\n" +
        "- **Avanaddha vadya** (skin drums): tabla, mridangam, pakhawaj, the **davandi** of **Tamil Nadu** (a small hourglass drum played in temples) and the **edakka** of Kerala. The **tabla** keeps the tala in Hindustani music.\n" +
        "- **Ghana vadya** (solid): instruments that sound from their own body and need no tuning, such as the **ghatam** (a clay pot of Carnatic music), manjira, kartal and jaltarang.\n\n" +
        "**Speed move:** ask what vibrates. A string, air, a skin or the body: each answer is one class.",
      table: {
        columns: ["Class", "What makes the sound", "Examples"],
        rows: [
          { cells: ["Tata vadya", "A string", "Sitar, sarod, veena, sarangi, santoor"] },
          { cells: ["Sushira vadya", "Air in a tube", "Bansuri, shehnai, nadaswaram, magudi"], pyqExampleId: "34c7d0da-e8db-40ce-b4bc-6d9481ce3ef6" },
          { cells: ["Avanaddha vadya", "A stretched skin", "Tabla, mridangam, pakhawaj, davandi, edakka"], pyqExampleId: "fb85118c-97ce-4bbd-af8a-de523855ac26" },
          { cells: ["Ghana vadya", "The solid body", "Ghatam, manjira, kartal, jaltarang"], pyqExampleId: "3590ca52-92e4-486d-96ae-7a63ec05992a" },
        ],
      },
      pyqExampleId: "34c7d0da-e8db-40ce-b4bc-6d9481ce3ef6",
      selfCheckExample: {
        prompt: "To which class of instruments does the sitar belong, and why?",
        steps: ["The sitar's sound comes from plucked strings.", "String instruments form the tata vadya class."],
        answer: "Tata vadya, because its sound comes from strings.",
      },
      practiceSet: [
        { prompt: "The mridangam belongs to which class of Indian instruments?", answer: "Avanaddha vadya (skin drums)" },
        { prompt: "To which class does the jaltarang belong?", answer: "Ghana vadya (solid instruments)" },
        { prompt: "The shehnai belongs to which class of instruments?", answer: "Sushira vadya (wind)" },
        { prompt: "The edakka hourglass drum belongs to which state?", answer: "Kerala" },
      ],
      traps: [
        {
          title: "The santoor is struck but is a string instrument",
          body: "The santoor is played with mallets, so it looks like percussion. Its sound comes from **strings**, so it is **tata vadya**.",
        },
        {
          title: "The ghatam has no skin",
          body: "The ghatam is played like a drum, but it is a bare clay pot with no skin over it. It sounds from its own body, so it is **ghana vadya**, not avanaddha.",
        },
        {
          title: "Two pipes make the magudi compound",
          body: "The clarinet is one tube, the kombu one curved horn and the conch a shell. The **magudi** is the one with **two pipes** doing two jobs, drone and tune.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbiamu-folk",
      name: "Folk songs by state",
      intuition:
        "Like a folk dance, a folk song belongs to one region. The stem often adds who sings it and when (women in the rains, boatmen on rivers, girls and boys in turns), and that detail is the clue.",
      definition:
        "The songs:\n" +
        "- **Ragini** (also written Ragani): the best-known folk song form of **Haryana**.\n" +
        "- **Laman**: a folk song of **Himachal Pradesh**, sung in the Kullu valley; girls sing a stanza and boys reply, and it can go on for hours.\n" +
        "- **Kajri**: sung by **women** of **Uttar Pradesh** (Mirzapur, Varanasi) and Bihar in the rains of **Sawan**.\n" +
        "- **Bhatiali**: the song of **boatmen** on the rivers of **Bengal**. **Baul** is also from Bengal.\n" +
        "- **Mand** (Rajasthan): the folk style of the song Kesariya Balam. **Lavani** (Maharashtra): song and dance to the dholki drum.\n" +
        "- **Bhand Pather** (Kashmir) is folk **theatre**, not song.",
      table: {
        columns: ["Folk song", "State", "Who sings, or when"],
        rows: [
          { cells: ["Ragini", "Haryana", "Haryana's best-known folk song"], pyqExampleId: "023161bc-2e53-4867-986b-37485f570804" },
          { cells: ["Laman", "Himachal Pradesh", "Girls sing, boys reply"], pyqExampleId: "a8738ea7-e2ce-4278-842d-ae31bd0031ba" },
          { cells: ["Kajri", "Uttar Pradesh", "Women, in the rains of Sawan"], pyqExampleId: "e52c32a2-44c6-4a4e-b6a8-b99890313e18" },
          { cells: ["Bhatiali", "West Bengal", "Boatmen on the rivers"] },
          { cells: ["Mand", "Rajasthan", "The style of Kesariya Balam"] },
          { cells: ["Lavani", "Maharashtra", "Song and dance to the dholki"] },
        ],
      },
      pyqExampleId: "a8738ea7-e2ce-4278-842d-ae31bd0031ba",
      selfCheckExample: {
        prompt: "A folk song is sung by boatmen on the rivers of Bengal. What is it called?",
        steps: ["Bengal is a land of rivers, and its boatmen have their own slow song.", "That boatmen's song is Bhatiali."],
        answer: "Bhatiali.",
      },
      practiceSet: [
        { prompt: "Mand is a folk song style of which state?", answer: "Rajasthan" },
        { prompt: "In which state is the folk song Ragini sung?", answer: "Haryana" },
        { prompt: "Kajri is a folk song of which state?", answer: "Uttar Pradesh" },
      ],
      traps: [
        {
          title: "Bengal has two famous song forms",
          body: "**Baul** and **Bhatiali** are both from Bengal. Neither can be the answer to a question about Haryana or Himachal.",
        },
        {
          title: "Bhand is theatre",
          body: "**Bhand Pather** is the folk theatre of Kashmir, and **Lavani** is a song-and-dance form of Maharashtra. Neither is a Haryana folk song, so both go when the stem says Haryana.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbiamu-painting",
      name: "Folk and tribal painting",
      intuition:
        "Each folk painting has one look and one home. Warli is the easiest to tell apart: one colour only, white on a mud wall, and figures made of circles, triangles and lines.",
      definition:
        "The paintings:\n" +
        "- **Warli** (Maharashtra): the art of the **Warli tribe** of the Sahyadri hills (Thane and Palghar districts), painted in **white rice paste** on mud or red-ochre walls. It uses one colour only, so it is **monochromatic**.\n" +
        "- **Madhubani** (Bihar): from the **Mithila** region, in bright colours.\n" +
        "- **Gond** (Madhya Pradesh): bright paintings of the Gond tribe, filled with dots and lines.\n" +
        "- **Pithora** (Gujarat): wall paintings in the homes of the **Rathwa** and **Bhil** tribes.\n" +
        "- **Pattachitra** (Odisha): painted cloth scrolls.\n" +
        "- **Pahari**: a school of colourful **miniature** painting from the hill states of the north, not a wall art.",
      table: {
        columns: ["Painting", "State", "Mark to remember"],
        rows: [
          { cells: ["Warli", "Maharashtra", "White rice paste on mud walls"], pyqExampleId: "a3b3d5f0-e955-463e-a858-85e5cf3c4951" },
          { cells: ["Madhubani", "Bihar", "Mithila region, bright colours"] },
          { cells: ["Gond", "Madhya Pradesh", "Dots and lines, bright colours"] },
          { cells: ["Pithora", "Gujarat", "Rathwa and Bhil homes"] },
          { cells: ["Pattachitra", "Odisha", "Painted cloth scrolls"] },
          { cells: ["Pahari", "Himachal hills", "Miniature painting"] },
        ],
      },
      pyqExampleId: "be5e579b-6603-472e-a917-a0fea5ab1833",
      selfCheckExample: {
        prompt: "Which folk painting comes from the Mithila region of Bihar?",
        steps: ["Mithila is the region around Madhubani district.", "Its painting takes the district's name."],
        answer: "Madhubani painting.",
      },
      practiceSet: [
        { prompt: "Pattachitra painting belongs to which state?", answer: "Odisha" },
        { prompt: "Pithora wall paintings are made by which two tribes?", answer: "The Rathwa and the Bhil" },
        { prompt: "Gond painting comes from which state?", answer: "Madhya Pradesh" },
        { prompt: "What is used to paint Warli figures?", answer: "White rice paste" },
      ],
      traps: [
        {
          title: "One colour means Warli",
          body: "Madhubani, Gond and Pattachitra are full of colour. If a stem says **monochromatic** or **white on mud walls**, the answer is **Warli**.",
        },
        {
          title: "Warli is Maharashtra, not Madhya Pradesh",
          body: "Gond is the tribal art of **Madhya Pradesh**. **Warli** belongs to **Maharashtra**, so a Madhya Pradesh option for Warli is the trap.",
        },
      ],
    },
  ],
};
