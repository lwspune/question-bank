import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_GA_SPORTS_NOTE: SubtopicNote = {
  subtopicName: "Sports and Awards",
  title: "Sports and Awards",
  oneLineDefinition:
    "Famous players are linked with their game, each game has its own words, and India's awards come in a fixed order from the highest down.",
  whyItMatters:
    "Eleven questions are here, the most of any page: three EASY, six MODERATE and two HARD. Five ask about players and games (P. V. Sindhu, Karnam Malleswari twice, the 1982 Asian Games mascot, and India's golds at the 2023 Asian Games), two about sports words, and four about awards (the Padma Vibhushan twice, a Nobel Prize, and a literature award).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6gasp-players",
      name: "Players and their games",
      intuition:
        "Tie each famous player to one game, the way you know a friend by their face. If you know the game, every other option falls away.",
      definition:
        "- **P. V. Sindhu** and **Saina Nehwal** play badminton.\n" +
        "- **Karnam Malleswari** is a **weightlifter**. Her bronze at the 2000 Sydney Olympics was the first Olympic medal won by an Indian woman.\n" +
        "- **Mary Kom** is a boxer, **Viswanathan Anand** a chess player and **Dhyan Chand** a hockey player.\n" +
        "- The mascot of the **1982 Asian Games** in Delhi was **Appu**, a baby elephant.",
      table: {
        columns: ["Player", "Game"],
        rows: [
          { cells: ["P. V. Sindhu", "badminton"] },
          { cells: ["Saina Nehwal", "badminton"] },
          { cells: ["Karnam Malleswari", "weightlifting"] },
          { cells: ["Mirabai Chanu", "weightlifting"] },
          { cells: ["Mary Kom", "boxing"] },
          { cells: ["Viswanathan Anand", "chess"] },
          { cells: ["Dhyan Chand", "hockey"] },
          { cells: ["Sachin Tendulkar", "cricket"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which game does P. V. Sindhu play?",
        steps: ["P. V. Sindhu is an Indian badminton player with Olympic medals."],
        answer: "Badminton",
      },
      practiceSet: [
        { prompt: "Mary Kom is famous in which sport?", answer: "Boxing" },
        { prompt: "Which animal was Appu, the mascot of the 1982 Delhi Asian Games?", answer: "An elephant" },
        { prompt: "Viswanathan Anand is a champion of which game?", answer: "Chess" },
        { prompt: "Dhyan Chand is a legend of which game?", answer: "Hockey" },
      ],
      pyqExampleId: "9a696668-22cb-43dc-b726-93a25d8904d0",
      traps: [
        {
          title: "Two badminton stars",
          body: "P. V. Sindhu and Saina Nehwal both play badminton, not tennis.",
        },
        {
          title: "Karnam Malleswari lifts weights",
          body: "Karnam Malleswari is a weightlifter, not a boxer or a mountaineer. Mary Kom is the boxer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6gasp-terms",
      name: "Words used in sports",
      intuition:
        "Every game has its own words. Hear the word, picture the game, and the answer follows.",
      definition:
        "- A **knock-out** happens in **boxing**, when a boxer is knocked down and cannot get up before the referee counts to ten.\n" +
        "- **Skateboarding** is done on a board fitted with small wheels. In **skating** the wheels or blades are fixed to the shoes.\n" +
        "- **Checkmate** ends a game of **chess**.",
      table: {
        columns: ["Word", "Game"],
        rows: [
          { cells: ["Knock-out", "boxing"] },
          { cells: ["Checkmate", "chess"] },
          { cells: ["LBW, over, wicket", "cricket"] },
          { cells: ["Smash, shuttlecock", "badminton"] },
          { cells: ["Penalty corner", "hockey"] },
          { cells: ["Board with small wheels", "skateboarding"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which game is the word checkmate used?",
        steps: ["Checkmate ends a game of chess."],
        answer: "Chess",
      },
      practiceSet: [
        { prompt: "In which game is the word LBW used?", answer: "Cricket" },
        { prompt: "In which game is a shuttlecock hit?", answer: "Badminton" },
        { prompt: "In which game is a penalty corner given?", answer: "Hockey" },
        { prompt: "In which sport does a boxer win by a knock-out?", answer: "Boxing" },
      ],
      pyqExampleId: "06a9fd32-8c3d-40fe-b6fc-66937ec20811",
      traps: [
        {
          title: "Skating and skateboarding",
          body: "In skateboarding the wheels are under a board you stand on. In skating they are fixed to your shoes.",
        },
        {
          title: "A knock-out is a boxing word",
          body: "A knock-out ends a boxing match. It is not a word from archery, golf or billiards.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6gasp-awards",
      name: "India's awards and the Nobel Prize",
      intuition:
        "India's civilian awards are a ladder: Bharat Ratna at the top, then the three Padma awards. Padma means lotus, so the Padma awards are called the lotus decorations.",
      definition:
        "- Civilian awards from the top: **Bharat Ratna**, **Padma Vibhushan**, **Padma Bhushan**, **Padma Shri**.\n" +
        "- The **Padma Vibhushan** is the second highest civilian award. Chess champion **Viswanathan Anand** was the first sportsperson to get it, in **2007**.\n" +
        "- Sports awards: the **Khel Ratna** (the highest), the **Arjuna Award** for players and the **Dronacharya Award** for coaches.\n" +
        "- Indian Nobel winners: **Rabindranath Tagore** (Literature, 1913), **C. V. Raman** (Physics, 1930), **Mother Teresa** (Peace, 1979), **Amartya Sen** (Economics, 1998).",
      table: {
        columns: ["Award", "Given for", "Place"],
        rows: [
          { cells: ["Bharat Ratna", "service to the nation", "highest civilian award"] },
          { cells: ["Padma Vibhushan", "exceptional service", "second highest civilian award"] },
          { cells: ["Padma Bhushan", "high service", "third highest civilian award"] },
          { cells: ["Padma Shri", "service in any field", "fourth highest civilian award"] },
          { cells: ["Param Vir Chakra", "bravery in war", "highest war-time gallantry award"] },
          { cells: ["Ashoka Chakra", "bravery away from war", "highest peace-time gallantry award"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is India's highest civilian award?",
        steps: ["The Bharat Ratna is at the top of the ladder."],
        answer: "The Bharat Ratna",
      },
      practiceSet: [
        { prompt: "In which field did Amartya Sen win the Nobel Prize?", answer: "Economics" },
        { prompt: "Which award is given to sports coaches in India?", answer: "The Dronacharya Award" },
        { prompt: "Which is India's highest war-time gallantry award?", answer: "The Param Vir Chakra" },
        { prompt: "Which is the fourth highest civilian award of India?", answer: "The Padma Shri" },
      ],
      pyqExampleId: "e37c0199-7b45-411e-abc7-6970539a5d59",
      traps: [
        {
          title: "Bharat Ratna is first, Padma Vibhushan second",
          body: "The Bharat Ratna is the highest civilian award. The Padma Vibhushan comes second.",
        },
        {
          title: "Civilian awards and gallantry awards",
          body: "The Ashoka Chakra and Param Vir Chakra are for bravery. The Arjuna Award is for sports. Only the Padma awards are called lotus decorations.",
        },
        {
          title: "Amartya Sen's Nobel was for Economics",
          body: "Amartya Sen won the Nobel Prize in Economics, not Peace or Literature. Mother Teresa won the Peace prize.",
        },
      ],
    },
  ],
};
