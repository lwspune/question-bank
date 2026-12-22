import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EID_PEOPLE_NOTE: SubtopicNote = {
  subtopicName: "Idioms: People, Speech and Everyday Life",
  title: "Idioms: People, Speech and Everyday Life",
  oneLineDefinition:
    "Idioms about how people behave and get along, how they speak and decide, and how they fit into the places and days around them.",
  whyItMatters:
    "Fourteen questions in the bank, eight from the 2024 shifts and six from the 2025 shifts, twelve of them EASY. This is the widest family in the chapter, and it holds the one sentence-choice question (dog in the manger), where you must see the idiom's meaning acted out in a story rather than stated.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chsleidpe-behaviour",
      name: "How people behave and get along",
      intuition:
        "Five questions describe a person's manner or a pair of people. Picture the scene the idiom paints (two peas in one pod, a dog lying in the cattle's hay, a foot on someone's toes) and ask what it says about the people in it.",
      definition:
        "What each picture says about people:\n" +
        "- **Alike:** two peas in a pod are very similar; people on the same wavelength think alike and understand each other easily.\n" +
        "- **Quiet:** to keep a low profile is to avoid drawing attention to oneself.\n" +
        "- **Unkind:** to tread on someone's toes is to offend them, often by stepping into their area of work; a dog in the manger keeps others from enjoying what he cannot use himself.\n\n" +
        "For a sentence-choice question, find the sentence where someone blocks others from a thing he cannot use. The dog in the manger cannot eat hay but will not let the cattle eat it either.",
      table: {
        columns: ["Idiom", "Meaning", "Option that misleads", "Asked in"],
        rows: [
          { cells: ["Keep a low profile", "Avoid attracting attention", "Keep up with the Joneses (copy the neighbours' lifestyle)", "2024"] },
          { cells: ["Like two peas in a pod", "Very similar to each other", "Good in every way", "2024"] },
          { cells: ["Dog in the manger", "One who stops others enjoying what he cannot use", "A loyal, committed worker", "2024"] },
          { cells: ["Tread on someone's toes", "Offend or annoy someone", "Act with extreme caution", "2025"] },
          { cells: ["On the same wavelength", "Thinking alike, understanding each other well", "Talking for a long time", "2025"] },
        ],
      },
      pyqExampleId: "003f098c-5afc-4949-80db-02189046c307",
      selfCheckExample: {
        prompt: "Choose the correct meaning of the idiom: On the same wavelength. (a) Speaking loudly (b) Thinking alike and understanding each other (c) Working in the same office (d) Listening to the same radio station",
        steps: [
          "A radio station is the literal picture, so (d) goes.",
          "Two people tuned to the same wavelength receive the same signal, so they think alike and understand each other.",
        ],
        answer: "(b) Thinking alike and understanding each other",
      },
      practiceSet: [
        { prompt: "Which idiom means 'to avoid attracting attention'?", answer: "To keep a low profile." },
        { prompt: "Two cousins who look and act almost the same are like what?", answer: "Like two peas in a pod." },
        { prompt: "A boy who cannot swim will not let his friends use the pool either. Which idiom describes him?", answer: "A dog in the manger." },
        { prompt: "What happens when a new manager treads on a senior colleague's toes?", answer: "He offends or annoys the colleague, usually by meddling in the colleague's work." },
      ],
      traps: [
        {
          title: "A low profile is not keeping up with the Joneses",
          body: "Keeping up with the Joneses means trying to match the neighbours' lifestyle, which draws attention. A low profile is the reverse: staying unnoticed.",
        },
        {
          title: "Treading on toes is about offence, not caution",
          body: "'Act with extreme caution' sounds like walking carefully, but the idiom means hurting someone's feelings, often by interfering. The careful walker is a different picture altogether.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chsleidpe-speech",
      name: "Speaking, writing and making up one's mind",
      intuition:
        "Four questions are about words or decisions: talking well, putting something on paper, refusing to choose, reminding someone. The bait here is a nearby quality (witty instead of fluent, neutral instead of undecided), so the exact sense matters.",
      definition:
        "The exact sense of each:\n" +
        "- **The gift of the gab** is a talent for speaking easily and persuasively. It is about fluency, not humour.\n" +
        "- **In black and white** means in writing or in print, so set down clearly.\n" +
        "- **To sit on the fence** is to refuse to give an opinion or take a side.\n" +
        "- **To put someone in mind of** a thing is to remind them of it.",
      table: {
        columns: ["Idiom", "Meaning", "Option that misleads", "Asked in"],
        rows: [
          { cells: ["The gift of the gab", "A talent for speaking", "Witty", "2024"] },
          { cells: ["In black and white", "In writing", "Doubtful", "2024"] },
          { cells: ["Sit on the fence", "Refuse to take a side", "To be in a neutral, relaxed position", "2025"] },
          { cells: ["Put in mind", "To remind", "To understand", "2024"] },
        ],
      },
      pyqExampleId: "8a9f2b2e-12c5-4701-ac79-83612c5c6412",
      selfCheckExample: {
        prompt: "Select the most appropriate meaning of the idiom: In black and white. (a) Without colour (b) In writing (c) Unclear (d) Old fashioned",
        steps: [
          "Black ink on white paper is writing or print.",
          "So the idiom means in writing, set down clearly.",
        ],
        answer: "(b) In writing",
      },
      practiceSet: [
        { prompt: "A salesman who can talk anyone into buying has what gift?", answer: "The gift of the gab (a talent for speaking)." },
        { prompt: "What does a voter who sits on the fence do?", answer: "He refuses to choose a side." },
        { prompt: "The smell of rain put her in mind of her village. What did the smell do?", answer: "It reminded her of her village." },
      ],
      traps: [
        {
          title: "The gift of the gab is fluency, not wit",
          body: "SSC set 'humorous' and 'witty' beside 'talent for speaking'. A fluent speaker need not be funny. The idiom is about speaking easily and persuasively.",
        },
        {
          title: "Sitting on the fence is avoiding a choice",
          body: "'Carefully choose a position' and 'a neutral, relaxed position' both sound close. The fence-sitter does not choose at all, so 'refuse to take a side' is the exact meaning.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chsleidpe-everyday",
      name: "Places, days and being noticed",
      intuition:
        "The last five are about where a person is and what gets noticed: out of place, out and about, off the radar, a day that stands out, every hidden corner. Each pair of opposite ideas (seen and unseen, at home and out) makes the bait easy to spot once you know which side the idiom is on.",
      definition:
        "Which side each idiom is on:\n" +
        "- **Out of place:** a fish out of water feels uncomfortable in strange surroundings.\n" +
        "- **Out and active:** to be out and about is to be up and moving among people, often after an illness.\n" +
        "- **Unnoticed:** something that has fallen off the radar is no longer noticed.\n" +
        "- **Stands out:** a red-letter day is a specially important, memorable day.\n" +
        "- **Everywhere:** every nook and cranny is every small corner or hidden part of a place.",
      table: {
        columns: ["Idiom", "Meaning", "Option that misleads", "Asked in"],
        rows: [
          { cells: ["A fish out of water", "Someone out of place", "Not good at swimming", "2024"] },
          { cells: ["Out and about", "Active and moving among people", "Doing errands", "2025"] },
          { cells: ["Fallen off the radar", "No longer noticed", "Avoided detection", "2025"] },
          { cells: ["A red-letter day", "A memorable, important day", "A regular day", "2024"] },
          { cells: ["Every nook and cranny", "Every small corner or hidden part", "Every important detail", "2025"] },
        ],
      },
      pyqExampleId: "1e85dd48-cfe5-420e-a72c-e4390a2ea8e8",
      selfCheckExample: {
        prompt: "Choose the correct meaning of the idiom: A red-letter day. (a) A day of danger (b) A memorable day (c) A holiday for children (d) A day of bad luck",
        steps: [
          "Important days were once printed in red on calendars, so the colour marks a day that stands out.",
          "So a red-letter day is a memorable, important day.",
        ],
        answer: "(b) A memorable day",
      },
      practiceSet: [
        { prompt: "A village boy feels lost at a big city party. Which idiom describes him?", answer: "A fish out of water." },
        { prompt: "What does it mean to say a grandfather is out and about again after his fever?", answer: "He is up and active, going out among people again." },
        { prompt: "The police searched every nook and cranny of the house. Where did they search?", answer: "Every small corner and hidden part of it." },
        { prompt: "A singer who was famous ten years ago has fallen off the radar. What has happened to her?", answer: "People no longer notice her." },
      ],
      traps: [
        {
          title: "Falling off the radar is not hiding",
          body: "'Avoided detection' suggests a deliberate act of hiding. The idiom only says that people stopped noticing, with no effort by the person.",
        },
        {
          title: "Out and about is more than errands",
          body: "Running errands is one thing a person who is out and about might do, but the idiom means being up, active and among people. Pick the general meaning SSC keyed, 'active and socializing'.",
        },
        {
          title: "A fish out of water cannot be read literally",
          body: "'Not good at swimming' and 'to die soon' both take the fish at its word. The idiom is about a person who feels out of place.",
        },
      ],
    },
  ],
};
