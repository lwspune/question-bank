import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_CA_SPORTS_NOTE: SubtopicNote = {
  subtopicName: "Sports and Awards",
  title: "Sports and Awards",
  oneLineDefinition:
    "Sports questions ask who won a big event the year before the paper; award questions ask who received a national or world honour, so learn the events and the order of the awards.",
  whyItMatters:
    "Seven questions are here: one EASY and six MODERATE. Three are sports results (the Khelo India Youth Games, the French Open, an Olympic shooting medal) and four are awards (the Khel Ratna, a National Film Award, a Padma Bhushan and the Nobel Peace Prize).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6casp-sports",
      name: "Big sports events",
      intuition:
        "A few events come up again and again: the Olympics, the four tennis Grand Slams, cricket's World Cups and India's own Khelo India Games. Know when and where each is held and India's best results in the latest one.",
      definition:
        "- The **Summer Olympics** come every 4 years: **Paris 2024**, then **Los Angeles 2028**.\n" +
        "- At **Paris 2024** India won **6 medals**: 1 silver (Neeraj Chopra, javelin) and 5 bronze (Manu Bhaker in two shooting events, one with Sarabjot Singh; Swapnil Kusale, shooting; the men's hockey team; Aman Sehrawat, wrestling).\n" +
        "- The **Khelo India Games** are India's national games for young players, held in a different state each time.",
      table: {
        columns: ["Tennis Grand Slam", "Where", "Surface"],
        rows: [
          { cells: ["Australian Open", "Melbourne, January", "hard court"] },
          { cells: ["French Open", "Paris (Roland Garros), May to June", "clay"] },
          { cells: ["Wimbledon", "London, June to July", "grass"] },
          { cells: ["US Open", "New York, August to September", "hard court"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which city were the 2024 Summer Olympics held?",
        steps: ["The next Games after these are in Los Angeles."],
        answer: "Paris",
      },
      practiceSet: [
        { prompt: "Which Grand Slam is played on clay?", answer: "The French Open" },
        { prompt: "Where will the 2028 Summer Olympics be held?", answer: "Los Angeles" },
        { prompt: "Who won India's silver medal in javelin at Paris 2024?", answer: "Neeraj Chopra" },
        { prompt: "Which Grand Slam is played on grass?", answer: "Wimbledon" },
      ],
      pyqExampleId: "473edf05-3b66-43d5-97d5-72badf7ed592",
      traps: [
        {
          title: "The Games' name and the year it was held",
          body: "Events are sometimes held a year late, as Tokyo 2020 was held in 2021. The question uses the event's name, so match the name, not the year it was played.",
        },
        {
          title: "Two medals, two events",
          body: "One player can win in a solo event and a team event at the same Games. Read whether the question asks about the individual or the mixed team event.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6casp-awards",
      name: "National and world awards",
      intuition:
        "Each award has a field. Learn the field and the order of the civilian awards, then each year only the names are new.",
      definition:
        "- Civilian awards, highest first: **Bharat Ratna**, **Padma Vibhushan**, **Padma Bhushan**, **Padma Shri**. Each Padma award names a field such as art, social work or sports.\n" +
        "- The **Nobel Prizes** are given in six fields: physics, chemistry, medicine, literature, peace and economics. The Peace Prize is given in Oslo, the others in Stockholm.\n" +
        "- The **National Film Awards** honour Indian films; the **Dadasaheb Phalke Award** is Indian cinema's highest honour for a lifetime's work.",
      table: {
        columns: ["Sports award", "Given for"],
        rows: [
          { cells: ["Major Dhyan Chand Khel Ratna", "India's highest sports honour, for a player's best performance"] },
          { cells: ["Arjuna Award", "steady excellence by a player"] },
          { cells: ["Dronacharya Award", "coaches"] },
        ],
        caption: "The Khel Ratna can go to two players together, such as a doubles pair.",
      },
      selfCheckExample: {
        prompt: "The Khel Ratna is named after which hockey player?",
        steps: ["He won three Olympic gold medals for India."],
        answer: "Major Dhyan Chand",
      },
      practiceSet: [
        { prompt: "Which award is given to sports coaches?", answer: "The Dronacharya Award" },
        { prompt: "What is India's highest civilian award?", answer: "The Bharat Ratna" },
        { prompt: "Which is higher, the Padma Bhushan or the Padma Shri?", answer: "The Padma Bhushan" },
        { prompt: "In which city is the Nobel Peace Prize given?", answer: "Oslo" },
      ],
      pyqExampleId: "8ddbb6c6-0e8d-4a79-b2d4-c650e8731e12",
      traps: [
        {
          title: "Award year and ceremony year",
          body: "An award for one year is often given at a ceremony the next year. The National Film Awards are numbered, so match the number in the question.",
        },
        {
          title: "Famous past winners in the options",
          body: "Options often list people who won the same award in earlier years. Ask which one won in the year asked, not who is most famous.",
        },
      ],
    },
  ],
};
