import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_RC_PASSAGE_NOTE: SubtopicNote = {
  subtopicName: "Reading a Passage",
  title: "Reading a Passage",
  oneLineDefinition:
    "Read the questions first, then the passage; a fact question is answered by one line, an inference question by putting lines together, and a word question by the sentence the word sits in.",
  whyItMatters:
    "All 25 questions are here: 21 EASY and 4 MODERATE, from five passages (how animals communicate, a mountain climber's dream, a crow saving a deer, preventing malaria and a girl choosing her choir). Fourteen ask for a stated fact, seven ask what the passage suggests or teaches, and four ask a word's meaning or a figure of speech.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6rcpa-facts",
      name: "Finding a stated fact",
      intuition:
        "A fact question uses words from the passage. Find those words, read that sentence and the one after it, and the answer is there. You do not need to know anything beyond the passage.",
      definition:
        "- **Read the questions first**, so you know what to look for.\n" +
        "- Pick a **key word** from the question (a name, a place, a thing) and find it in the passage.\n" +
        "- Read the **whole sentence** around it before choosing.\n" +
        "- The right option often uses **different words** for the same idea; a wrong option often copies passage words but changes the meaning.",
      table: {
        columns: ["Question begins", "Look for"],
        rows: [
          { cells: ["Who", "a person or animal"] },
          { cells: ["Where", "a place word"] },
          { cells: ["When", "a time word or date"] },
          { cells: ["Why", "because, so, as, since"] },
          { cells: ["How", "the way something is done"] },
        ],
        caption: "Example passage: 'Ravi lost his kite on Sunday because the string broke near the river.' Why did Ravi lose his kite? Because the string broke.",
      },
      selfCheckExample: {
        prompt: "In the passage 'Ravi lost his kite on Sunday because the string broke near the river', where did the string break?",
        steps: ["The place word follows 'broke'."],
        answer: "Near the river",
      },
      practiceSet: [
        { prompt: "'Asha waters her plants every morning before school.' When does Asha water her plants?", answer: "Every morning before school" },
        { prompt: "'The owl hunts at night and sleeps during the day.' When does the owl sleep?", answer: "During the day" },
        { prompt: "'Sam missed the bus because he woke up late.' Why did Sam miss the bus?", answer: "He woke up late" },
        { prompt: "'Grandma made laddoos for Diwali in her small kitchen.' Who made the laddoos?", answer: "Grandma" },
      ],
      pyqExampleId: "dae76622-213e-47ea-bff0-a5b666647570",
      traps: [
        {
          title: "An option that is true but not in the passage",
          body: "An option may be true in real life and still be wrong, because the passage does not say it. Answer from the passage only.",
        },
        {
          title: "Passage words, wrong meaning",
          body: "A wrong option may reuse words from the passage but say something else with them. Check the meaning, not just the words.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6rcpa-infer",
      name: "What the passage suggests",
      intuition:
        "An inference is not written in one line; you join two or three facts the passage gives. The lesson of a story comes from what the main character chose and what happened next.",
      definition:
        "- An **inference** must follow from the passage: choose the option the passage supports most.\n" +
        "- **Character** questions: look at what a person does, not just what is said about them.\n" +
        "- **Lesson** questions: ask what choice the main character made and why it was right.\n" +
        "- If two options are both supported, an option like **Both** or **All of these** may be the answer.",
      table: {
        columns: ["The passage shows", "You can infer"],
        rows: [
          { cells: ["A boy hides when asked who broke the window", "he is afraid to own up"] },
          { cells: ["A girl practises daily despite failing twice", "she is determined"] },
          { cells: ["A boy returns a lost wallet", "he is honest"] },
          { cells: ["A plan to trick someone fails", "cheating does not pay"] },
        ],
      },
      selfCheckExample: {
        prompt: "'Leela shared her lunch with a new girl who had forgotten hers.' What can we say about Leela?",
        steps: ["Look at what she did."],
        answer: "She is kind",
      },
      practiceSet: [
        { prompt: "'The ant worked all summer storing food; the grasshopper sang.' What is the lesson?", answer: "Work hard and plan ahead" },
        { prompt: "'Raj ran back into the rain to fetch his sister's umbrella.' What does this show about Raj?", answer: "He cares about his sister" },
        { prompt: "'The shopkeeper gave back extra change he had been paid by mistake.' What kind of person is he?", answer: "Honest" },
        { prompt: "'Nobody believed the boy who had cried wolf twice before.' What is the lesson?", answer: "People stop trusting a liar" },
      ],
      pyqExampleId: "8856ce50-12b6-4d86-b3ea-4aa9959a2957",
      traps: [
        {
          title: "Going beyond the passage",
          body: "An inference must rest on what the passage gives. An option that needs facts the passage never mentions is a guess, not an inference.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6rcpa-words",
      name: "Word meaning and figures of speech",
      intuition:
        "A word's meaning in a passage comes from its sentence. Put each option in place of the word and keep the one that keeps the sentence's meaning.",
      definition:
        "- To find a **synonym**, replace the word with each option and read the sentence again.\n" +
        "- **Simile**: compares using **as** or **like** ('as brave as a lion').\n" +
        "- **Metaphor**: says one thing **is** another ('the classroom was a zoo').\n" +
        "- **Personification**: gives a thing human actions ('the wind whispered').\n" +
        "- **Alliteration**: the same first sound repeated ('Peter picked purple plums').",
      table: {
        columns: ["Word", "Means"],
        rows: [
          { cells: ["cunning", "clever in a tricky way"] },
          { cells: ["eager", "keen, wanting something very much"] },
          { cells: ["fragile", "easily broken"] },
          { cells: ["timid", "shy, easily frightened"] },
          { cells: ["joyful", "very happy"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the figure of speech: 'The stars danced in the sky.'",
        steps: ["Stars are given a human action."],
        answer: "Personification",
      },
      practiceSet: [
        { prompt: "Name the figure of speech: 'He runs like the wind.'", answer: "Simile" },
        { prompt: "Name the figure of speech: 'Her smile was sunshine.'", answer: "Metaphor" },
        { prompt: "'The glass vase is fragile.' Give a word with the same meaning as fragile.", answer: "Delicate (easily broken)" },
        { prompt: "Name the figure of speech: 'Six slippery snakes slid slowly.'", answer: "Alliteration" },
      ],
      pyqExampleId: "bde735ee-b1e1-4342-b0f0-478ec11a16ec",
      traps: [
        {
          title: "Simile or metaphor",
          body: "If the comparison uses 'as' or 'like', it is a simile. Without them, it is a metaphor.",
        },
        {
          title: "The common meaning may not fit",
          body: "Many words have more than one meaning. Choose the one that fits the passage's sentence.",
        },
      ],
    },
  ],
};
