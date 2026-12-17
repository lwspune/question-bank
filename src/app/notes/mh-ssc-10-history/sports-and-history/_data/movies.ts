import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_SP_MOVIES_NOTE: SubtopicNote = {
  subtopicName: "Literature and Movies on Sport",
  title: "Literature and Movies on Sport: Books, Magazines and Films",
  oneLineDefinition:
    "Books, encyclopaedias, magazines, television channels and films on sport, and why making a sports film needs the work of a historian.",
  whyItMatters:
    "One question, from the textbook exercise: a note on sports and movies. Learn the two films with the player each is about.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshsp-sports-films",
      name: "Sports literature and sports films",
      intuition:
        "A film on a player's life is set in a real time and place. To get the language, dress and daily life of that time right, the film makers need someone who can study the past.",
      definition:
        "**Sports literature:** publishing books and encyclopaedias of sports is a **newly developing enterprise**.\n" +
        "- The **history of Mallakhamb** has been recently published.\n" +
        "- There is an **encyclopaedia on the subject of exercise**.\n" +
        "- Some years ago there was a sports magazine named **'Shatkar'**.\n" +
        "- Ample literature on sports is available in English, and some **television channels** are devoted exclusively to sports.\n\n" +
        "**Sports films:** recently, movies on sports and **biographies of players** have been released in various languages.\n" +
        "- **Mary Kom:** about the first Indian female **boxer** to take part in the Olympics and win a **bronze** medal.\n" +
        "- **Dangal:** based on the life story of the **Foghat sisters**, the first Indian female **wrestlers** to win gold medals at various international competitions.\n\n" +
        "Making such a movie requires a **deep study of the period** of its story: the language, dressing style and social life of that time. Students of history are well trained to do research of this kind.",
      table: {
        columns: ["Film", "Whose story", "Sport and achievement"],
        rows: [
          { cells: ["Mary Kom", "Mary Kom", "Boxing: first Indian woman boxer in the Olympics, bronze medal"] },
          { cells: ["Dangal", "The Foghat sisters", "Wrestling: first Indian women wrestlers to win gold at various international competitions"] },
        ],
      },
      pyqExampleId: "ffdf24af-3365-4bf6-b4c8-5134b1cad00b",
      selfCheckExample: {
        prompt: "Why can a student of history help in making a film on the life of a player?",
        steps: [
          "A film needs a deep study of the period of its story.",
          "That means the language, dressing style and social life of that time.",
          "Students of history are trained to do this kind of research.",
        ],
        answer: "Because the film needs a deep study of its period (language, dress and social life), and students of history are trained for such research.",
      },
      practiceSet: [
        { prompt: "Name the sports magazine of some years ago mentioned in the book.", answer: "Shatkar" },
        { prompt: "The history of which Indian sport has recently been published?", answer: "Mallakhamb" },
        { prompt: "On whose life story is the film Dangal based?", answer: "The Foghat sisters" },
      ],
      traps: [
        {
          title: "Mary Kom boxed, the Foghat sisters wrestled",
          body: "Do not swap them: **Mary Kom** is a **boxer** who won an Olympic **bronze**; the **Foghat sisters** of **Dangal** are **wrestlers**.",
        },
      ],
    },
  ],
};
