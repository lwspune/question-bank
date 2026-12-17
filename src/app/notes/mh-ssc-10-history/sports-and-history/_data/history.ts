import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_SP_HISTORY_NOTE: SubtopicNote = {
  subtopicName: "Toys and History",
  title: "Toys and History: Diwali Forts and the Ivory Doll of Pompeii",
  oneLineDefinition:
    "How toys keep traditions alive and show contacts between nations: the model forts of Diwali in Maharashtra and the Indian ivory doll found at Pompeii.",
  whyItMatters:
    "Two questions, both from the textbook exercise: a note on toys and festivals and the reason \"toys can tell us about cultural history\". The board has asked the same reason in 2022 and 2024, so learn both examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshsp-toys-festivals",
      name: "Toys and festivals: the Diwali forts",
      intuition:
        "Every Diwali, children in Maharashtra build a small fort and place clay soldiers on it. Without any lesson, the game keeps alive the memory of the forts of Chhatrapati Shivaji Maharaj.",
      definition:
        "Toys can throw light on history and technological development, and through them we get a glimpse of **religious and cultural traditions**.\n" +
        "- As a part of traditional **Diwali** celebrations in **Maharashtra**, **model forts** are made.\n" +
        "- **Clay images of Chhatrapati Shivaji Maharaj and his soldiers**, and of people and animals, are placed on these forts.\n" +
        "- This tradition **keeps alive the memory** of the important role of **forts in the history of Maharashtra**.",
      table: {
        columns: ["Part of the note", "What to write"],
        rows: [
          { cells: ["Festival", "Diwali, in Maharashtra"] },
          { cells: ["Toy", "Model forts with clay images of Chhatrapati Shivaji Maharaj, his soldiers, people and animals"] },
          { cells: ["Its meaning", "Keeps alive the memory of the role of forts in Maharashtra's history"] },
        ],
      },
      pyqExampleId: "564d5964-66f8-4c4f-9e97-9c415ef8f35d",
      selfCheckExample: {
        prompt: "Which part of Maharashtra's history do the Diwali model forts keep alive?",
        steps: [
          "The forts carry clay images of Chhatrapati Shivaji Maharaj and his soldiers.",
          "The tradition keeps alive the memory of the important role of forts in Maharashtra's history.",
        ],
        answer: "The important role of forts in the history of Maharashtra.",
      },
      practiceSet: [
        { prompt: "At which festival are model forts made in Maharashtra?", answer: "Diwali" },
        { prompt: "Whose clay images are placed on the Diwali forts?", answer: "Chhatrapati Shivaji Maharaj and his soldiers, and also people and animals" },
      ],
      traps: [
        {
          title: "End the note with the meaning",
          body: "A note on toys and festivals that only describes the fort is incomplete. Close with what the tradition does: it **keeps alive the memory of the role of forts** in Maharashtra's history.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshsp-pompeii-doll",
      name: "The ivory doll of Pompeii",
      intuition:
        "An Indian doll turning up in an old Roman town can only mean one thing: goods travelled between India and Rome. One small toy proves a whole trade route.",
      definition:
        "- An **ivory doll made by Indian craftsmen** was found in the excavation of **Pompeii**, an ancient city in **Italy**.\n" +
        "- It is dated to the **1st century C.E.**\n" +
        "- This artefact throws light on the **Indo-Roman trade relations**.\n" +
        "- So toys found in archaeological excavations can tell us about **cultural contacts between nations** in ancient times.",
      table: {
        columns: ["Point", "The ivory doll"],
        rows: [
          { cells: ["Made by", "Indian craftsmen"] },
          { cells: ["Found at", "Pompeii, Italy, in an excavation"] },
          { cells: ["Date", "1st century C.E."] },
          { cells: ["Shows", "Indo-Roman trade relations"] },
        ],
      },
      pyqExampleId: "2903865a-2061-4c7f-b57e-0a3ad054a2dd",
      selfCheckExample: {
        prompt: "What do toys found far from the place where they were made tell a historian?",
        steps: [
          "A toy made in one land and found in another must have travelled with traders.",
          "The book's example, an Indian doll at Pompeii, shows Indo-Roman trade.",
        ],
        answer: "They tell us about cultural contacts and trade between nations in ancient times.",
      },
      practiceSet: [
        { prompt: "Where was an ivory doll made by Indian craftsmen found?", answer: "In the excavation of Pompeii, Italy" },
        { prompt: "What trade does the Pompeii ivory doll throw light on?", answer: "Indo-Roman trade relations" },
      ],
      traps: [
        {
          title: "Pompeii is in Italy",
          body: "The ivory doll was found at **Pompeii in Italy**, and it was **made in India**. It is evidence of Indo-Roman trade, not of Greek games.",
        },
      ],
    },
  ],
};
