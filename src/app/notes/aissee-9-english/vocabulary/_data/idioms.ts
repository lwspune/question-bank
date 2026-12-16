import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_VO_IDIOMS_NOTE: SubtopicNote = {
  subtopicName: "Idioms and Phrases",
  title: "Idioms and Phrases",
  oneLineDefinition:
    "An idiom is a group of words whose meaning is not the meaning of its words taken one by one, so each one has to be learnt as a whole.",
  whyItMatters:
    "8 questions are here: 3 EASY and 5 MODERATE, at least one in every paper. Seven give an idiom and ask its meaning, and one asks which idiom fills a blank in a sentence.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9void-people",
      name: "Idioms about people and how they act",
      intuition:
        "Many idioms describe a kind of person or a way of behaving through a picture: a wolf dressed as a sheep looks gentle but is dangerous. Picture the scene, then ask what it says about a person. The option that takes the words literally is almost always wrong.",
      definition:
        "- An idiom's meaning is **not literal**: 'blow one's own trumpet' has nothing to do with music.\n" +
        "- **Picture** the image and ask what it says about a person's behaviour.\n" +
        "- In a fill-in question, read the whole sentence: the idiom must fit its meaning (ordinary artists are 'a dime a dozen').\n" +
        "- Reject options that repeat the idiom's words in a literal way (playing a trumpet, sitting in a gallery).",
      table: {
        columns: ["Idiom", "Meaning"],
        rows: [
          { cells: ["blow one's own trumpet", "to praise oneself, to boast"] },
          { cells: ["play to the gallery", "to act in a showy way to win cheap popularity"] },
          { cells: ["a wolf in sheep's clothing", "a dangerous person pretending to be harmless"] },
          { cells: ["a dime a dozen", "very common, easy to find"] },
          { cells: ["a wet blanket", "a person who spoils others' fun"] },
          { cells: ["a bookworm", "a person who loves reading"] },
          { cells: ["a black sheep", "a member who brings shame to a family or group"] },
          { cells: ["turn a deaf ear", "to refuse to listen"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does the idiom 'a wet blanket' mean?",
        steps: ["Picture a wet blanket thrown over a fire: it puts out the fun."],
        answer: "a person who spoils others' fun",
      },
      practiceSet: [
        { prompt: "What does 'a black sheep' mean?", answer: "a member who brings shame to a family or group" },
        { prompt: "What does 'turn a deaf ear' mean?", answer: "to refuse to listen" },
        { prompt: "Fill the idiom: 'Riya reads all day; she is a real ______.' (bookworm / wet blanket)", answer: "bookworm" },
        { prompt: "What does 'play to the gallery' mean?", answer: "to act in a showy way to win cheap popularity" },
      ],
      pyqExampleId: "635cf30d-55c1-4de6-928e-10d0bf73249c",
      traps: [
        {
          title: "Taking the words literally",
          body: "An option about real wolves, real sheep or a real gallery repeats the idiom's words. The idiom means something about behaviour.",
        },
        {
          title: "Adding to the meaning",
          body: "Turning a deaf ear is refusing to listen, not being unable to hear. An option that adds a fact the idiom does not carry is wrong.",
        },
        {
          title: "An idiom that fits the grammar, not the sense",
          body: "In a fill-in question several idioms may fit the sentence's grammar. Only one fits its meaning, so read the whole sentence first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9void-situations",
      name: "Idioms about situations and states",
      intuition:
        "Other idioms describe a situation or a state of mind: being confused, getting through hard times, or two people talking about different things. Ask what situation the picture describes and choose the option that names it plainly.",
      definition:
        "- Idioms for **difficulty**: weather the storm (get through a hard time), in hot water (in trouble).\n" +
        "- Idioms for a **state of mind**: tie yourself in knots (become very confused), at sixes and sevens (confused and disorganised).\n" +
        "- Idioms for **disorder**: helter skelter (in a hurried, disorderly way, here and there).\n" +
        "- Idioms for **understanding**: at cross-purposes (misunderstanding each other), see eye to eye (agree).\n" +
        "- The right option is often **milder** than the wrong ones: a misunderstanding is not enmity.",
      table: {
        columns: ["Idiom", "Meaning"],
        rows: [
          { cells: ["weather the storm", "to get through a difficult time"] },
          { cells: ["tie yourself in knots", "to become very confused"] },
          { cells: ["helter skelter", "in a hurried, disorderly way, here and there"] },
          { cells: ["at cross-purposes", "misunderstanding each other"] },
          { cells: ["see eye to eye", "to agree"] },
          { cells: ["in hot water", "in trouble"] },
          { cells: ["at sixes and sevens", "confused and disorganised"] },
          { cells: ["once in a blue moon", "very rarely"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does 'once in a blue moon' mean?",
        steps: ["A blue moon is rare, so the idiom is about how seldom something happens."],
        answer: "very rarely",
      },
      practiceSet: [
        { prompt: "What does 'in hot water' mean?", answer: "in trouble" },
        { prompt: "What does 'see eye to eye' mean?", answer: "to agree" },
        { prompt: "What does 'weather the storm' mean?", answer: "to get through a difficult time" },
        { prompt: "What does 'helter skelter' mean?", answer: "in a hurried, disorderly way, here and there" },
      ],
      pyqExampleId: "f846fc52-c44c-4c35-bdf2-5373d20ffd1c",
      traps: [
        {
          title: "A meaning that goes too far",
          body: "People who misunderstand each other are not enemies. Pick the option that says exactly what the idiom says, not a stronger version.",
        },
        {
          title: "Weather as real weather",
          body: "Weather the storm is about facing a hard time, not going out on a stormy day.",
        },
        {
          title: "A noun for a verb",
          body: "'Weather the storm' is an action, so 'to face challenges' fits, while 'a difficult situation' names a thing. Match the form of the idiom too.",
        },
      ],
    },
  ],
};
