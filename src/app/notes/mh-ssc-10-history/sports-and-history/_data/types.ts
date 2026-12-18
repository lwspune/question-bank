import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_SP_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Importance and Types of Sports",
  title: "Importance and Types of Sports: Indoor, Outdoor and Adventurous Games",
  oneLineDefinition:
    "Why games matter to body and mind, how old sports are, and the book's groups of games: indoor, Indian and international outdoor, physical skills and adventurous.",
  whyItMatters:
    "Twelve questions, nine of them from the board papers of 2020, 2022, 2024, 2025 and 2026: four wrong pair items, the difference between indoor and outdoor games twice, a concept map of indoor games, a short note on the importance of sports and your opinion on hockey. Learn which group each game belongs to in the book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshsp-importance",
      name: "Importance of sports and their ancient past",
      intuition:
        "Play is as old as people. A game rests the mind and works the body at the same time, and a team game teaches us to work with others. That is why every civilisation has played.",
      definition:
        "**Sports combine entertainment and physical exercise.** To play is a **natural human instinct**, so the history of sports begins with the **origin of mankind**. Hunting was a way of getting food for ancient people, but it was also looked upon as a game and as entertainment. Ancient Indian literature and epics mention games such as **dice (dyut), wrestling, horse and chariot races and chess**.\n\n" +
        "**The Greeks** were the first to standardise the rules of sports and organise them systematically. They started competitions of discus throw, horse and chariot races, wrestling and boxing. The ancient **Olympic competitions** were held at **Olympia**, the ancient Greek city.\n\n" +
        "**Importance of sports (7.1):**\n" +
        "- Games help us overcome suffering and worries.\n" +
        "- They help us relax and refresh our minds.\n" +
        "- Games with a lot of physical activity give good exercise and build a tenacious and strong body.\n" +
        "- They develop courage, determination and sportsmanship.\n" +
        "- Games played together develop cooperation, team spirit and leadership.\n\n" +
        "**Hockey** is our **national game**, and hockey and cricket are very popular in India. An opinion answer on hockey can use these points with Major Dhyan Chand's Olympic record.",
      table: {
        columns: ["What games give", "How"],
        rows: [
          { cells: ["Mind", "Overcome suffering and worries; relax and refresh the mind"] },
          { cells: ["Body", "Good exercise; a tenacious and strong body"] },
          { cells: ["Character", "Courage, determination and sportsmanship"] },
          { cells: ["Team games", "Cooperation, team spirit and leadership"] },
          { cells: ["Hockey", "Our national game"], noteAmber: "Board 2025 asked your opinion about the game of hockey.", pyqExampleId: "7cacb6d7-9da6-4fc1-9223-5fdb3347d3a1" },
        ],
      },
      pyqExampleId: "a6c32983-3698-455d-9b37-6d96691d6732",
      selfCheckExample: {
        prompt: "Your friend plays only alone. Give two things that games played with a team would add for him.",
        steps: [
          "The book says games needing collective participation develop a sense of cooperation and team spirit.",
          "It adds that such games help in developing leadership.",
        ],
        answer: "Cooperation and team spirit, and leadership.",
      },
      practiceSet: [
        { prompt: "Where were the ancient Olympic competitions held?", answer: "At Olympia, the ancient Greek city" },
        { prompt: "Who were the first to standardise the rules of sports?", answer: "The Greeks" },
        { prompt: "Name four games mentioned in ancient Indian literature and epics.", answer: "Dice (dyut), wrestling, horse and chariot races, and chess" },
        { prompt: "Why does the history of sports begin with the origin of mankind?", answer: "Because to play is a natural human instinct" },
      ],
      traps: [
        {
          title: "Write the book's points on importance",
          body: "A short note on the importance of sports should carry the book's points: overcoming worries, refreshing the mind, exercise and a strong body, **courage, determination and sportsmanship**, and **cooperation, team spirit and leadership**. Leaving out the character points loses marks.",
        },
        {
          title: "Olympia is in Greece",
          body: "The ancient Olympic competitions were held at **Olympia, in Greece**, not at Rome. The Greeks were the first to standardise the rules of sports.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshsp-indoor-outdoor",
      name: "Indoor games and outdoor games",
      intuition:
        "Ask two questions about any game: is it played in a closed space, and do you sit at one place to play it? Chess and carom say yes to both. Kabaddi needs a ground and running, so it is outdoor.",
      definition:
        "Sports are of two types, **Indoor Games** and **Outdoor Games**.\n\n" +
        "**Indoor games** are played **within a closed environment**, and a number of them are played **sitting at one place**:\n" +
        "- chess, card games, games played with gamesmen and dice, carom;\n" +
        "- **Kachkavadya** or **Chaukabara**, also called **Indian Ludo**, very popular among Indians;\n" +
        "- **Sagargote**, played with a bunch of seeds or stones, usually by girls;\n" +
        "- **Bhatukali** (playing house), usually played by girls, though the whole family can join in, especially in the mock wedding of a girl doll and a boy doll.\n\n" +
        "**Outdoor games** are of two types:\n" +
        "- **Indian sports:** Langadi, Kabaddi, Atyapatya, Kho-kho; also marbles, Lagori, Vitti-Dandu or Gilli-Danda, Bhingari (whorls), Bhovare (tops), Phugadi and Zimma.\n" +
        "- **International sports:** Badminton, Table Tennis, Hockey, Cricket, Football, Golf, Polo.\n\n" +
        "Running races, field events, water sports, mallakhamb and gymnastics are outdoor sports based on physical skills (next card).",
      table: {
        columns: ["Point", "Indoor games", "Outdoor games"],
        rows: [
          { cells: ["Where played", "Within a closed environment", "Outside, on a ground or in water"] },
          { cells: ["How played", "Many are played sitting at one place", "Need running, throwing, jumping or other physical skills"] },
          { cells: ["Types", "One group", "Indian sports and international sports"] },
          { cells: ["Examples", "Chess, card games, carom, Indian Ludo, Sagargote, Bhatukali", "Kabaddi, Kho-kho, Atyapatya, Langadi, hockey, cricket, football, badminton"] },
        ],
      },
      pyqExampleId: "e04f352b-20f8-431c-8cbb-d3af7e0f4780",
      selfCheckExample: {
        prompt: "Sort these four games into indoor and outdoor: carom, Kho-kho, Sagargote, golf.",
        steps: [
          "Carom and Sagargote are played within a closed environment, sitting at one place.",
          "Kho-kho is an Indian outdoor game.",
          "Golf is in the book's list of international outdoor games.",
        ],
        answer: "Indoor: carom, Sagargote. Outdoor: Kho-kho, golf.",
      },
      practiceSet: [
        { prompt: "By what other names is Kachkavadya known?", answer: "Chaukabara, or Indian Ludo" },
        { prompt: "With what is Sagargote played?", answer: "A bunch of seeds or stones" },
        { prompt: "Into which two types are outdoor games divided?", answer: "Indian sports and international sports" },
        { prompt: "Name two Indian outdoor games.", answer: "Any two: Langadi, Kabaddi, Atyapatya, Kho-kho" },
      ],
      traps: [
        {
          title: "Badminton and table tennis are outdoor games in the book",
          body: "The book lists **Badminton and Table Tennis** among the **international outdoor games**, with hockey, cricket, football, golf and polo. Do not fill them in a concept map of indoor games. Safe indoor answers are chess, card games, carom, Indian Ludo, Sagargote and Bhatukali.",
        },
        {
          title: "A difference has two sides",
          body: "In \"explain the difference\", write each point for **both** indoor and outdoor games, and give book examples for each. A list of indoor games alone is half an answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshsp-wrong-pair",
      name: "Which group each game belongs to",
      intuition:
        "Wrong pair items test one thing: do you know the book's group for each game and the sport of each famous player? Learn the groups once as a table and the wrong pair jumps out.",
      definition:
        "**Outdoor sports based on physical skills:** running races (sprints of 100 and 200 metres, middle and long distance races, the marathon, hurdles and relay races), shot put, discus throw, long jump, high jump, **water sports** (swimming, **water polo**, rowing) and sports that combine exercise and acrobatics (**mallakhamb**, rope mallakhamb, gymnastics).\n\n" +
        "**Adventurous games:** **ice skating**, skiing and **ice hockey**, which need balancing skills; also rock climbing, gliding and auto racing of cars and motorbikes.\n\n" +
        "**Players and their sports:**\n" +
        "- **Balambhat Deodhar**, the physical trainer of Peshwa Bajirao II, devised **Mallakhamb** and its tactics, inspired by monkeys leaping on trees (according to Manisha Bathe).\n" +
        "- **Khashaba Jadhav** and **Maruti Mane** were **wrestlers**.\n" +
        "- **Sachin Tendulkar** (Bharatratna) is a **cricketer**; **Major Dhyan Chand** played **hockey**.\n" +
        "- Lakshmibai, the Queen of Jhansi, exercised daily on the Mallakhamb (Maza Pravas by Vishnubhat Godse).",
      table: {
        columns: ["Game", "Its group in the book"],
        rows: [
          { cells: ["Mallakhamb", "Outdoor sport based on physical skills"] },
          { cells: ["Water polo", "Water sport"] },
          { cells: ["Skating, ice hockey", "Adventurous games"] },
          { cells: ["Chess", "Indoor game"], pyqExampleId: "5e9add0e-7813-4893-b421-ca40bfd47227" },
          { cells: ["Atyapatya, Kabaddi", "Indian outdoor games"], noteAmber: "Board 2022 paired Atyapatya with indoor games: that was the wrong pair.", pyqExampleId: "ea059566-8812-47d3-a4e5-6a3c91cdc9c2" },
          { cells: ["Khashaba Jadhav", "Wrestling"] },
        ],
      },
      pyqExampleId: "047421e0-8d7e-4574-9e1d-9932d2a01845",
      selfCheckExample: {
        prompt: "Find the odd one out: skiing, ice hockey, Kho-kho, ice skating.",
        steps: [
          "Skiing, ice hockey and ice skating are adventurous games that need balancing skills.",
          "Kho-kho is an Indian outdoor game.",
        ],
        answer: "Kho-kho.",
      },
      practiceSet: [
        { prompt: "Who devised Mallakhamb and its tactics?", answer: "Balambhat Deodhar, the physical trainer of Peshwa Bajirao II" },
        { prompt: "Which sport did Khashaba Jadhav play?", answer: "Wrestling" },
        { prompt: "In which group does the book place the marathon?", answer: "Outdoor sports based on physical skills (a long distance running race)" },
        { prompt: "Name two adventurous games other than ice sports.", answer: "Any two: rock climbing, gliding, auto racing" },
      ],
      traps: [
        {
          title: "Rewrite the wrong pair correctly",
          body: "When the item says \"identify and rewrite\", write the corrected pair too, for example **Chess: Indoor game**. Naming the wrong pair alone does not finish the answer.",
        },
        {
          title: "Mallakhamb was devised, not imported",
          body: "**Balambhat Deodhar** devised Mallakhamb and its tactics. Khashaba Jadhav and Maruti Mane are **wrestlers**, not footballers or cricketers.",
        },
      ],
    },
  ],
};
