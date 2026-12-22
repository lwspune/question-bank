import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EID_WORK_NOTE: SubtopicNote = {
  subtopicName: "Idioms: Work and Money",
  title: "Idioms: Work and Money",
  oneLineDefinition:
    "Idioms about selling, spending, saving, perks and competition, and the way SSC asks them: a meaning, a blank, or an underlined phrase.",
  whyItMatters:
    "Eight questions in the bank, five from the 2024 shifts and three from the 2025 shifts, and all eight are EASY. Each one sets the idiom's literal picture as bait (an injured arm, a real elephant, a cake), so the first habit to build is to read the idiom as a picture of an idea, never as a list of words.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsleidwo-picture",
      name: "Read the picture, not the words",
      intuition:
        "An idiom says one thing and means another. 'Sold like hot cakes' is not about cakes at all: it borrows a picture (fresh cakes that vanish from a stall) to say 'sold fast'. SSC knows that a nervous student grabs the option that repeats the idiom's words, so it always puts one there.",
      definition:
        "SSC asks an idiom in three ways:\n" +
        "- **Meaning:** the idiom stands alone and you pick what it means.\n" +
        "- **Blank or underline:** a sentence carries a blank, or an underlined plain phrase, and you pick the idiom that fits.\n" +
        "- **Sentence choice:** the idiom is given and you pick the sentence that uses its meaning.\n\n" +
        "The method, in this order:\n" +
        "1. Strike out any option that takes the idiom's words literally (an injury, an animal, a food).\n" +
        "2. For a blank, read the whole sentence first and say in plain words what the blank must mean ('very little money', 'stopped work').\n" +
        "3. Keep the option that matches that plain meaning. If two are left, the exact one beats the one that is only nearly right.",
      authoredExample: {
        prompt:
          "Fill in the blank with the most appropriate phrase.\nWith the exam only two days away, Meena had to ______ to finish the syllabus.\n(a) burn the midnight oil (b) let the cat out of the bag (c) cry over spilt milk (d) beat around the bush",
        steps: [
          "Say what the blank must mean first: she has little time left, so she must study late into the night.",
          "Letting the cat out of the bag is giving away a secret, crying over spilt milk is regretting what cannot be changed, and beating around the bush is avoiding the point. None of these finishes a syllabus.",
          "To burn the midnight oil is to work or study late at night, which is exactly the plain meaning.",
        ],
        answer: "(a) burn the midnight oil",
      },
      selfCheckExample: {
        prompt:
          "Select the most appropriate meaning of the underlined idiom.\nWinning the state chess title was \\(\\underline{\\text{a feather in his cap}}\\).\n(a) A costly hobby (b) An achievement to be proud of (c) A new fashion (d) A light task",
        steps: [
          "A real feather and a real cap are the literal bait, so (c) and (d) go first.",
          "A title won is something to be proud of, and that is what the idiom means.",
        ],
        answer: "(b) An achievement to be proud of",
      },
      practiceSet: [
        { prompt: "In a blank question, what should you decide before reading the four options?", answer: "What the blank must mean in plain words, read from the whole sentence." },
        { prompt: "What does it mean when a shop says its new phone is selling like hot cakes?", answer: "It is selling very fast and in large numbers." },
        { prompt: "The workers called it a day at six. Did they take a short break or stop work until the next day?", answer: "They stopped work for the rest of the day." },
        { prompt: "A charity that runs on a shoestring has how much money?", answer: "Very little money." },
      ],
      traps: [
        {
          title: "Calling it a day is not a tea break",
          body: "To call it a day is to stop work for the rest of the day. SSC offered 'stopped to take a short break' beside it. A break means the work restarts soon, so it is the wrong answer.",
        },
        {
          title: "An option that only looks related still loses",
          body: "For a blank about budget cuts, 'under the radar' and 'in a nutshell' both sound businesslike, but neither means 'with little money'. Match the plain meaning of the blank, not the mood of the sentence.",
        },
      ],
      pyqExampleId: "08c136a8-94bc-4753-bf9d-74aa3bdbbb75",
    },
    {
      kind: "reference" as const,
      slug: "chsleidwo-money",
      name: "Money, perks and competition",
      intuition:
        "Five of the eight questions here are about what something costs, what comes free with a job, or how hard rivals fight. The wrong options are mostly literal readings, so if you know the idea each picture stands for, these take a few seconds.",
      definition:
        "Group them by the idea:\n" +
        "- **Costly:** something that costs an arm and a leg is very expensive; a white elephant is a possession that costs a lot to keep but is of little use.\n" +
        "- **Extras:** fringe benefits are the perks on top of a salary; bells and whistles are attractive features that a product does not really need.\n" +
        "- **Rivalry:** a dog-eat-dog world is one of ruthless competition.",
      table: {
        columns: ["Idiom", "Meaning", "Literal bait SSC set", "Asked in"],
        rows: [
          { cells: ["Cost an arm and a leg", "Be very expensive", "Someone is badly hurt", "2024"] },
          { cells: ["A white elephant", "A costly possession of little use", "An extinct or endangered species", "2025"] },
          { cells: ["Fringe benefits", "Extra perks beyond the salary", "The basic salary before taxes", "2025"] },
          { cells: ["Bells and whistles", "Attractive but unneeded features on a product", "An innovative development", "2024"] },
          { cells: ["Dog eat dog", "Ruthlessly competitive", "Tit for tat", "2024"] },
          { cells: ["Sell like hot cakes", "Sell very fast, in large numbers", "Sold with great difficulty", "2024"] },
          { cells: ["On a shoestring", "With very little money", "In a nutshell", "2025"] },
        ],
      },
      pyqExampleId: "a159f0cb-097a-42e2-baf4-8fe073ffe755",
      selfCheckExample: {
        prompt: "Choose the correct meaning of the idiom: Cost an arm and a leg. (a) Cause an injury (b) Be very expensive (c) Be sold at a loss (d) Be paid in parts",
        steps: [
          "An injury is the literal picture, so (a) goes.",
          "The arm and leg stand for a very high price, so the meaning is 'very expensive'.",
        ],
        answer: "(b) Be very expensive",
      },
      practiceSet: [
        { prompt: "What is a white elephant?", answer: "A possession that costs a lot to keep but is of little use." },
        { prompt: "What are fringe benefits?", answer: "Perks an employee gets on top of the salary, such as insurance or a company car." },
        { prompt: "Which idiom describes a market where rivals harm each other to win: dog eat dog or tit for tat?", answer: "Dog eat dog (tit for tat is paying back harm with the same harm)." },
        { prompt: "What does it mean to say a phone has too many bells and whistles?", answer: "It has many attractive features that are not really needed." },
      ],
      traps: [
        {
          title: "Dog eat dog is not tit for tat",
          body: "Dog eat dog describes ruthless competition in general. Tit for tat is hitting back in the same way after someone hurts you. SSC set tit for tat as the bait beside dog eat dog.",
        },
        {
          title: "A white elephant is not an animal question",
          body: "The options 'an extinct species' and 'an endangered species' read the idiom as zoology. A white elephant is a costly thing that is of little use to its owner.",
        },
        {
          title: "Fringe benefits are extras, not the pay itself",
          body: "The fringe is the edge, so fringe benefits are the perks around the salary. 'The basic salary before taxes' is the pay itself, which is exactly what the idiom is not.",
        },
      ],
    },
  ],
};
