import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_NI_BELONGING_NOTE: SubtopicNote = {
  subtopicName: "The Sense of Collective Belonging",
  title: "The Sense of Collective Belonging",
  oneLineDefinition:
    "People came to feel part of one nation through united struggles and through culture: the image of Bharat Mata, songs like Vande Mataram, folklore, flags and a proud retelling of India's past.",
  whyItMatters:
    "1 question: the 2024 paper asked, in one sentence, who wrote the Assam song 'O Mor Aponar Desh'. The same ideas also earn a point in the 4-mark 'reasons for the rise of nationalism' answer (2023 paper): history and fiction, folklore and songs, prints and symbols.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxni-symbols",
      name: "Symbols, songs, folklore and history",
      intuition:
        "A nation is hard to picture, so people gave it a face, a song and a flag. Bharat Mata gave India a mother to love, folk tales gave it a shared past, and the flag gave marchers something to hold up in defiance.",
      definition:
        "- The sense of collective belonging came partly from **united struggles**, and partly from culture: **history and fiction, folklore and songs, popular prints and symbols**.\n" +
        "- **Bharat Mata:** the image was first created by **Bankim Chandra Chattopadhyay**. In the 1870s he wrote **'Vande Mataram'** as a hymn to the motherland; it was later put in his novel **Anandamath** and sung widely in the **Swadeshi movement** in Bengal.\n" +
        "- **Abanindranath Tagore** painted his famous Bharat Mata, shown as calm, composed, divine and spiritual, an ascetic figure. Later prints showed her in many forms, for example with a trishul beside a lion and an elephant.\n" +
        "- **Folklore:** nationalists recorded folk tales and songs, believing they showed the true traditional culture. **Rabindranath Tagore** collected ballads, nursery rhymes and myths in Bengal; **Natesa Sastri** published a four-volume collection of Tamil folk tales, **The Folklore of Southern India**.\n" +
        "- **Reinterpreting history:** the British called Indians backward. Indians wrote of a glorious past of art, science, mathematics, law and trade, followed by decline under colonial rule, and urged readers to take pride and struggle.\n" +
        "- **The problem:** when the past glorified was Hindu and the images came from Hindu iconography, people of other communities felt left out.",
      table: {
        columns: ["Symbol or work", "Made by", "What it showed"],
        rows: [
          { cells: ["Vande Mataram (1870s), later in the novel Anandamath", "Bankim Chandra Chattopadhyay", "A hymn to the motherland, sung in the Swadeshi movement"] },
          { cells: ["Bharat Mata painting", "Abanindranath Tagore", "The motherland as an ascetic giving learning, food and clothing"] },
          { cells: ["Swadeshi flag (Bengal)", "Designed during the Swadeshi movement", "Red, green and yellow; eight lotuses for eight provinces and a crescent moon for Hindus and Muslims"] },
          { cells: ["Swaraj flag (by 1921)", "Gandhiji", "Red, green and white with a spinning wheel in the centre, the ideal of self-help"] },
          { cells: ["The Folklore of Southern India", "Natesa Sastri", "Tamil folk tales as national literature"] },
          { cells: ["'O Mor Aponar Desh', the state song of Assam", "Lakshminath Bezbaroa", "Love for the homeland of Assam"], pyqExampleId: "45c29ed4-4c9c-434e-a1fe-8bb85407c23c", noteAmber: "Board 2024 asked who wrote it. The present NCERT book does not name this song, so learn the name but give it little time." },
        ],
      },
      practiceSet: [
        { prompt: "Who first created the image of Bharat Mata?", answer: "Bankim Chandra Chattopadhyay" },
        { prompt: "What was in the centre of the Swaraj flag designed by Gandhiji, and what did it stand for?", answer: "A spinning wheel, standing for the Gandhian ideal of self-help" },
        { prompt: "Why did some communities feel left out of these nationalist symbols?", answer: "The past being glorified was Hindu and the images came from Hindu iconography" },
      ],
      pyqExampleId: "45c29ed4-4c9c-434e-a1fe-8bb85407c23c",
      traps: [
        {
          title: "Rabindranath painted Bharat Mata",
          body: "The painting is by Abanindranath Tagore. Rabindranath Tagore collected ballads, nursery rhymes and myths for folk revival.",
        },
        {
          title: "Wrong colours on the flags",
          body: "The Swadeshi flag was red, green and yellow with eight lotuses; Gandhiji's Swaraj flag was red, green and white with a spinning wheel.",
        },
        {
          title: "Vande Mataram written by Tagore",
          body: "Bankim Chandra Chattopadhyay wrote Vande Mataram and put it in his novel Anandamath.",
        },
      ],
    },
  ],
};
