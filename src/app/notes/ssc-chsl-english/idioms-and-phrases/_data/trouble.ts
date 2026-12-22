import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EID_TROUBLE_NOTE: SubtopicNote = {
  subtopicName: "Idioms: Trouble and Success",
  title: "Idioms: Trouble and Success",
  oneLineDefinition:
    "Idioms about danger, quarrels, surprises, hidden strengths and plans that work or fail.",
  whyItMatters:
    "Ten questions in the bank, five from the 2024 shifts and five from the 2025 shifts, eight of them EASY. Here the bait is less often a literal reading and more often a near neighbour: 'a narrow escape' beside 'taking extreme risks', 'a misleading journey' beside 'a hopeless pursuit'. So learn each idiom with the exact shade of its meaning.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chsleidtr-danger",
      name: "Danger, conflict and surprises",
      intuition:
        "Five questions describe a risk, a fight or a shock. The pictures are vivid (daggers, dice, a bull, a scorpion's tail, lightning from a clear sky), and each picture points at one precise idea. Ask what moment the picture shows: before the danger, during it, or after it.",
      definition:
        "Keep the moment in mind:\n" +
        "- **Before a fight:** people at daggers drawn are bitterly hostile and ready to fight.\n" +
        "- **During the risk:** dicing with death is taking a great risk with one's life; taking the bull by the horns is facing a hard situation directly and bravely.\n" +
        "- **Sudden or at the end:** a bolt from the blue is a complete surprise; a sting in the tail is an unpleasant surprise that comes at the end.",
      table: {
        columns: ["Idiom", "Meaning", "Near miss SSC set", "Asked in"],
        rows: [
          { cells: ["At daggers drawn", "Bitterly hostile, ready to fight", "Under suspicion", "2024"] },
          { cells: ["Dicing with death", "Taking extreme risks", "Having a narrow escape", "2025"] },
          { cells: ["Take the bull by the horns", "Deal with a difficult situation boldly", "Deal with an annoying person", "2025"] },
          { cells: ["A sting in the tail", "An unpleasant surprise at the end", "A bad start with a pleasant end", "2024"] },
          { cells: ["A bolt from the blue", "A complete surprise", "Spilling the beans (telling a secret)", "2024"] },
        ],
      },
      pyqExampleId: "a0b330b8-b4ea-4cd6-be04-1d90f255877d",
      selfCheckExample: {
        prompt: "Select the most appropriate meaning of the idiom: A sting in the tail. (a) A sharp pain (b) An unpleasant surprise at the end (c) A happy ending after trouble (d) A quarrel that starts suddenly",
        steps: [
          "A scorpion's sting sits in its tail, at the end. So the idiom is about something bad that comes at the end.",
          "(c) is the opposite (a pleasant end), and (a) is the literal picture.",
        ],
        answer: "(b) An unpleasant surprise at the end",
      },
      practiceSet: [
        { prompt: "Two neighbours have been at daggers drawn for years. How do they feel about each other?", answer: "They are bitterly hostile, close to fighting." },
        { prompt: "What does it mean to take the bull by the horns?", answer: "To face a difficult situation directly and with courage." },
        { prompt: "Which idiom means a complete surprise: a bolt from the blue or a sting in the tail?", answer: "A bolt from the blue (a sting in the tail is an unpleasant surprise that comes at the end)." },
        { prompt: "A climber who crosses a glacier with no rope is dicing with death. What is he doing?", answer: "Taking a great risk with his life." },
      ],
      traps: [
        {
          title: "Dicing with death is the risk, not the escape",
          body: "To dice with death is to take a great risk. 'Having a narrow escape' describes what happens after the danger, so it is the wrong moment. SSC set it as the bait.",
        },
        {
          title: "A sting in the tail ends badly",
          body: "SSC offered 'something which seems bad at first but has a pleasant end'. That is the reverse. The sting comes last, so the ending is the unpleasant part.",
        },
        {
          title: "A bolt from the blue is not bad news by itself",
          body: "The idiom means only that something is sudden and wholly unexpected. A surprise gift can be a bolt from the blue, so do not reject an option just because it is pleasant.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chsleidtr-chances",
      name: "Plans, chances and wasted effort",
      intuition:
        "The other five are about how a plan is made or how it fails: a card held back, a last option, a wild guess, a hopeless search, a warning to think first. Each one is about the quality of the plan, so ask: is this plan strong, desperate, random or doomed?",
      definition:
        "Sort them by the plan:\n" +
        "- **Strong:** an ace in the hole is a hidden advantage kept in reserve.\n" +
        "- **Desperate:** a last resort is the final course of action, used when all else has failed.\n" +
        "- **Random:** a shot in the dark is a wild guess with nothing to support it.\n" +
        "- **Doomed:** a wild goose chase is a hopeless search for something that cannot be found.\n" +
        "- **Careful:** look before you leap advises thinking about the results before you act.",
      table: {
        columns: ["Idiom", "Meaning", "Option that misleads", "Asked in"],
        rows: [
          { cells: ["An ace in the hole", "A hidden advantage", "A second chance", "2024"] },
          { cells: ["A last resort", "The last course of action", "The last hotel on the way", "2024"] },
          { cells: ["A wild goose chase", "A futile, hopeless pursuit", "A misleading journey", "2025"] },
          { cells: ["Look before you leap", "Weigh the results before deciding", "Hide something", "2025"] },
          { cells: ["A shot in the dark", "A wild guess", "A bone of contention (a subject of dispute)", "2025"] },
        ],
      },
      pyqExampleId: "238b71a9-8355-405a-8c37-26ed3888bfa4",
      selfCheckExample: {
        prompt: "Choose the correct meaning of the idiom: An ace in the hole. (a) A lucky escape (b) A hidden advantage (c) A second attempt (d) A secret enemy",
        steps: [
          "In poker a card dealt face down is hidden from the other players. A hidden ace is a strong card kept in reserve.",
          "So the idiom means a hidden advantage.",
        ],
        answer: "(b) A hidden advantage",
      },
      practiceSet: [
        { prompt: "What is a last resort?", answer: "The final course of action, used when everything else has failed." },
        { prompt: "What does the proverb 'look before you leap' advise?", answer: "Think about the possible results before you act." },
        { prompt: "Searching a crowded fair for a lost earring with no idea where it fell is an example of which idiom: a wild goose chase or an ace in the hole?", answer: "A wild goose chase (a hopeless search)." },
        { prompt: "What is a shot in the dark?", answer: "A wild guess with nothing to support it." },
      ],
      traps: [
        {
          title: "A resort here is not a holiday place",
          body: "In 'a last resort', resort means something you turn to for help. SSC set 'last hotel on the way' and 'last ride' to catch the holiday sense of the word.",
        },
        {
          title: "A wild goose chase is hopeless, not just misleading",
          body: "'A misleading journey' sounds close, but the idiom's point is that the search can never succeed. Pick 'futile or hopeless pursuit'.",
        },
        {
          title: "An ace in the hole is not a second chance",
          body: "The ace is already in your hand, hidden. It is an advantage you hold back, not another try after a failure.",
        },
      ],
    },
  ],
};
