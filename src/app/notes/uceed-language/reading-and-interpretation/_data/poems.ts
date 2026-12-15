import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_LA_RI_POEMS_NOTE: SubtopicNote = {
  subtopicName: "Statements, Tone and Poems",
  title: "Statements, Tone and Poems",
  oneLineDefinition:
    "How two statements relate, what a quotation is for or against, and what a short modern poem is about and how it feels.",
  whyItMatters:
    "This page has 9 questions, from 2015 to 2018, 4 of them EASY and 5 MODERATE. They are short to read, so they reward a careful second look at each word rather than speed.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uclri-statements",
      name: "Relating statements and reading quotations",
      intuition:
        "Two sentences side by side are joined by a relation: one may prove the other, explain it, contradict it or simply follow it. A quotation is for or against something; find which before you choose.",
      definition:
        "- **Evidence:** the second sentence gives facts that show the first is true (a claim, then the numbers behind it).\n" +
        "- **Explanation:** the second says **why** the first happened. Facts that show something happened do not explain why.\n" +
        "- **Contradiction:** both cannot be true together. **Restatement:** the same claim in other words.\n" +
        "- **Quotations:** decide the speaker's attitude first. Words like *fear*, *worry*, *abhor* or a doubting question mark a critic; praise, wonder or a happy comparison marks a supporter.\n" +
        "- **Logic from a definition:** when a question gives a definition ('doubt grows with knowledge'), follow it strictly: more knowledge means more doubt, whatever you believe.",
      table: {
        columns: ["Second sentence", "Relation"],
        rows: [
          { cells: ["Gives facts that show the first is true", "Evidence"] },
          { cells: ["Says why the first happened", "Explanation"] },
          { cells: ["Cannot be true with the first", "Contradiction"] },
          { cells: ["Says the same thing differently", "Restatement"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "First: 'The bridge was closed for a week.' Second: 'Engineers had found cracks in two of its pillars.' How is the second related to the first?",
        steps: ["The cracks are the reason the bridge was closed.", "A reason is an explanation, not evidence that it was closed."],
        answer: "The second explains the first",
      },
      practiceSet: [
        { prompt: "A claim followed by numbers that show it is true: what relation?", answer: "Evidence" },
        { prompt: "A quotation that says 'I fear what this machine will do to us': supporter or critic?", answer: "Critic" },
        { prompt: "Can a statement that shows something happened also be its explanation?", answer: "Not unless it says why it happened" },
      ],
      pyqExampleId: "dc0b5914-5fa5-4071-a943-f5167ed0aaca",
      traps: [
        {
          title: "Showing is not explaining",
          body: "Bestseller lists show a book was popular; they do not say why readers liked it. That makes them evidence, not an explanation.",
        },
        {
          title: "A doubting question is a critique",
          body: "A quotation that asks whether a tool really understands you is questioning it, not celebrating it.",
        },
        {
          title: "Follow the given rule",
          body: "When a question gives a definition, reason from it even if it sounds odd. Your own opinion of the definition does not matter.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uclri-poems",
      name: "Reading a short poem",
      intuition:
        "UCEED's poems are short and modern, often about everyday life. They ask what a word stands for, who the person in the poem is, or what feeling it carries. The clues are concrete words, not hidden symbols.",
      definition:
        "- **Find the concrete clues:** places, objects and actions (a market lane, goods laid out, sounds of the body) tell you who or what the poem is about.\n" +
        "- **Metaphor:** a word used for something it resembles. 'Words crawl' fits text sliding slowly across a screen, as a news ticker crawls.\n" +
        "- **Tone:** the speaker's attitude. Common tones: **admiration**, **irony** (saying one thing, meaning another), **satire** (mocking to criticise), **melancholy**, **humour**, **anger**, **wonder**. A poem can carry more than one.\n" +
        "- **Shape on the page:** spacing and repeated words can act out the meaning (words that fall down the page like drops).",
      table: {
        columns: ["Clue in the poem", "What it points to"],
        rows: [
          { cells: ["Goods ready, buying and selling", "A shopkeeper or market"] },
          { cells: ["Sounds of the body", "The stomach or body, not a place"] },
          { cells: ["Then versus now", "A contrast of past and present"] },
          { cells: ["Repeated sounds spread over the page", "The shape acts out the meaning"] },
        ],
      },
      selfCheckExample: {
        prompt: "A poem reads: 'Chalk dust on his sleeve, / forty faces turned, / he writes tomorrow / on a black wall.' Who is the person?",
        steps: ["Chalk dust, forty faces and writing on a black wall point to a classroom.", "The person writing on the blackboard is the teacher."],
        answer: "A teacher",
      },
      practiceSet: [
        { prompt: "What is satire?", answer: "Mocking something in order to criticise it" },
        { prompt: "What is irony?", answer: "Saying one thing while meaning another" },
        { prompt: "In 'the headlines crawl across the screen', what does crawl describe?", answer: "Text moving slowly across a screen" },
      ],
      pyqExampleId: "1b5320da-3f83-47a0-aaea-b37c174af5b2",
      traps: [
        {
          title: "Not every word is a symbol",
          body: "In these poems the plain clue is usually the answer. Look for the objects and actions before hunting for a hidden meaning.",
        },
        {
          title: "More than one tone",
          body: "A poem can mock the present and miss the past at once. In a multiple-select, mark every tone the lines support.",
        },
        {
          title: "The subject, not the scene",
          body: "When a poem names something that is disturbed (a silence), ask what is disturbing it and where. The answer is the thing, not the effect.",
        },
      ],
    },
  ],
};
