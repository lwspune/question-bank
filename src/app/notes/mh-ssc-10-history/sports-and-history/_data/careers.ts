import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_SP_CAREERS_NOTE: SubtopicNote = {
  subtopicName: "Sports and Professional Opportunities",
  title: "Sports and Professional Opportunities: Where History Meets the Game",
  oneLineDefinition:
    "The close tie between sports and history: sports journalism, expert commentary, recording telecasts, refereeing and the support sportspersons get.",
  whyItMatters:
    "Four questions, three of them from board papers: the close tie between sports and history as a long answer in 2024 and 2025, and the reason why Bal J. Pandit's commentaries were entertaining in 2022.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshsp-close-tie",
      name: "The close tie between sports and history",
      intuition:
        "Sport and history look far apart, but every match has a past: old records, great players, famous moments. Whoever knows that past can write about the game, talk about it and study it.",
      definition:
        "Although sports and history appear to be distant as subjects, there is a **close tie** between them.\n" +
        "- **Sports journalism:** one needs to resort to history to write articles and reviews about sports events like the **Olympics, the Asiad** and national and international matches.\n" +
        "- **Expert commentators** need good knowledge of the **history, statistics, previous records, eminent players and historical anecdotes** of the game.\n" +
        "- **Publications:** knowledge of the history of sports is essential for writing in **encyclopaedias, newspapers and sports magazines**.\n" +
        "- **Films and books:** a sports film needs a deep study of its period, which students of history are trained to do.\n" +
        "- **The past of sport itself:** play is a natural human instinct, so the history of sports begins with mankind; toys and game materials from excavations throw light on history.",
      table: {
        columns: ["Field", "Why history is needed"],
        rows: [
          { cells: ["Sports journalism", "Articles and reviews on the Olympics, the Asiad and other matches"] },
          { cells: ["Commentary", "History, statistics, records, eminent players and anecdotes of the game"] },
          { cells: ["Encyclopaedias, newspapers, magazines", "Articles on the history of sports"] },
          { cells: ["Sports films", "Study of the period's language, dress and social life"] },
        ],
      },
      pyqExampleId: "12a3ca38-c4c8-49c5-941d-87f9290210e1",
      selfCheckExample: {
        prompt: "A newspaper wants an article on the Asiad. Why will a student of history write it well?",
        steps: [
          "Writing articles and reviews about events like the Asiad needs a knowledge of their history.",
          "Students of history can find many opportunities in sports journalism for this reason.",
        ],
        answer: "Because articles and reviews on sports events need their history, which a student of history knows how to study.",
      },
      practiceSet: [
        { prompt: "In which field of journalism can students of history find many opportunities?", answer: "Sports journalism" },
        { prompt: "Name three publications for which knowledge of the history of sports is essential.", answer: "Encyclopaedias, newspapers and sports magazines" },
      ],
      traps: [
        {
          title: "Open with the book's first line",
          body: "Start the long answer with \"Although sports and history appear to be distant as subjects, there is a close tie between them\", then give at least four fields with the reason for each.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshsp-commentary-careers",
      name: "Commentators, referees and other careers",
      intuition:
        "On radio a listener cannot see the ground, so a commentator who fills the gaps with the story of the ground and the players makes the match come alive. Bal J. Pandit did exactly that.",
      definition:
        "**Bal J. Pandit** was the **first Indian cricketer to pioneer cricket commentary**. People listened eagerly to his broadcasts from **Akashvani**. His well studied commentaries were full of information about:\n" +
        "- the **history of the playground**,\n" +
        "- the **career history of the players**,\n" +
        "- **anecdotes** about the game, and\n" +
        "- the **established records** of the game.\n" +
        "His commentaries were **entertaining because of these historical details**.\n\n" +
        "**Other careers in sport:**\n" +
        "- Matches of cricket, football, kabaddi and chess are shown live on many channels, and sports channels telecast round the clock, so **professionals who track and keep the record of these telecasts** have an important role.\n" +
        "- **Referees** must pass qualifying examinations; qualified referees work at district, state, national and international levels.\n" +
        "- Government and private sectors promote sports: **scholarships** for sportspersons and **reserved seats** for them in government and private establishments.",
      table: {
        columns: ["Career", "What the book says"],
        rows: [
          { cells: ["Commentator", "Needs the history, statistics and records of the game; Bal J. Pandit pioneered cricket commentary"] },
          { cells: ["Recording telecasts", "Track and keep the record of matches shown on many channels"] },
          { cells: ["Referee", "Pass qualifying examinations; work from district to international level"] },
          { cells: ["Sportsperson", "Scholarships and reserved seats in government and private establishments"] },
        ],
      },
      pyqExampleId: "f07ed2a9-ddb8-4388-94cc-eb0417cff007",
      selfCheckExample: {
        prompt: "What must a person do to work as a referee, and at which levels can a qualified referee work?",
        steps: [
          "Trained referees are required to pass qualifying examinations.",
          "Qualified referees can work at district, state, national and international levels.",
        ],
        answer: "Pass the qualifying examinations; then work at district, state, national and international levels.",
      },
      practiceSet: [
        { prompt: "Who was the first Indian cricketer to pioneer cricket commentary?", answer: "Bal J. Pandit" },
        { prompt: "From which radio service were Bal J. Pandit's commentaries broadcast?", answer: "Akashvani" },
        { prompt: "Give two ways in which the government and private sectors help sportspersons.", answer: "Scholarships, and reserved seats in government and private establishments" },
      ],
      traps: [
        {
          title: "Bal J. Pandit's reason is history",
          body: "The book's reason his commentaries were entertaining is the **historical details** in them: the history of the playground, the careers of the players, anecdotes and records. Lead with these, not with his voice or style.",
        },
      ],
    },
  ],
};
