import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RC_FACTS_NOTE: SubtopicNote = {
  subtopicName: "Facts and Reasons",
  title: "Facts and Reasons",
  oneLineDefinition:
    "Half the passage questions ask for a fact or a reason the passage states; find the line that holds the question's key words and read it in full.",
  whyItMatters:
    "14 questions are here, all EASY, from five passages (tides, Marie Curie, a ban on junk food advertisements, mountain weather and A.I. that designs antibiotics). Six ask for a stated fact such as a number, a cause of deaths or what was banned, and eight ask why something happens or how it is useful.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9rcfa-facts",
      name: "Finding a stated fact",
      intuition:
        "A fact question borrows words from the passage. Find those words, read that whole sentence, and the answer is there. You need nothing from outside the passage, and the right option often says the same thing in slightly different words.",
      definition:
        "- **Read the questions first**, so you know what to look for.\n" +
        "- Pick a **key word** from the question (a name, a year, a number, a place) and find it in the passage.\n" +
        "- Read the **whole sentence** around it before you choose.\n" +
        "- A wrong option often **copies passage words but changes one detail**: a number, a name, or what exactly was done.\n" +
        "- Watch small words that change the fact: 'banned the advertisements for sweets' is not 'banned sweets'.",
      table: {
        columns: ["Question asks", "Look for in the passage"],
        rows: [
          { cells: ["Who", "a person, a group or a company"] },
          { cells: ["What", "the thing done or named, with every word of it"] },
          { cells: ["When", "a year, a date or a time word"] },
          { cells: ["How many, how much", "a number, with its unit (million, per cent)"] },
          { cells: ["Which of these does the passage talk about", "the topics the passage names"] },
        ],
        caption: "Example: 'In 2015 the town planted 4,000 trees along its main road.' How many trees were planted? 4,000.",
      },
      selfCheckExample: {
        prompt: "Passage: 'The museum opened in 1998 and now gets about 3 lakh visitors a year.' How many visitors does the museum get in a year?",
        steps: ["A 'how many' question looks for a number. Read the number with its unit."],
        answer: "About 3 lakh",
      },
      practiceSet: [
        { prompt: "Passage: 'The festival was first held in Jaipur in 2008.' Where was the festival first held?", answer: "In Jaipur" },
        { prompt: "Passage: 'The school banned mobile phones in classrooms, not on the playground.' Where were phones banned?", answer: "In classrooms" },
        { prompt: "Passage: 'Heavy rain in July damaged nearly 600 houses in the district.' What damaged the houses?", answer: "Heavy rain in July" },
        { prompt: "Passage: 'Each year about 1.5 million people visit the fort.' How many people visit the fort each year?", answer: "About 1.5 million" },
      ],
      pyqExampleId: "95035f32-b58b-4531-9cb9-3a7a9f64ac62",
      traps: [
        {
          title: "A number that is almost right",
          body: "Options such as 2.6 million and 2.8 million differ by one digit. Go back to the line and read the exact figure.",
        },
        {
          title: "Dropping one word of the fact",
          body: "A company that banned advertisements for a food did not ban the food. Check that every word of the option matches the line.",
        },
        {
          title: "Answering from what you already know",
          body: "An option can be true in real life and still be wrong, because the passage does not say it. Answer from the passage only.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9rcfa-reasons",
      name: "Why and how: reasons and uses",
      intuition:
        "A why question wants the cause the passage gives, and a how-useful question wants the use it describes. Look for joining words that carry a reason (because, so, as, the reason is) and the sentence that tells what happens as a result.",
      definition:
        "- **Reason words**: because, since, as, so, the reason is, as a result, which is why, has made.\n" +
        "- The passage may put the **reason after** the fact ('X happened because Y') or **before** it ('Y, so X').\n" +
        "- A passage word may be harder than the option: '**proximity**' means nearness, '**meagre funds**' means very little money.\n" +
        "- A how-useful question wants the **use the passage names**, not a use you can think of.\n" +
        "- A wrong option is often a real fact from the passage that answers a **different** question.",
      table: {
        columns: ["Passage line", "Question", "Answer"],
        rows: [
          { cells: ["The road was closed as the bridge had cracked.", "Why was the road closed?", "The bridge had cracked."] },
          { cells: ["Too much salt in the soil has made the crops fail.", "What made the crops fail?", "Too much salt in the soil."] },
          { cells: ["The wind turns the blades, and this makes electricity.", "How is the wind useful?", "It is used to make electricity."] },
          { cells: ["He had little money, but he enjoyed his years in college.", "How did he feel about college?", "He enjoyed it in spite of having little money."] },
        ],
      },
      selfCheckExample: {
        prompt: "Passage: 'Many birds leave the hills in winter because their food is buried under snow.' Why do the birds leave the hills in winter?",
        steps: ["Find 'because': the reason comes right after it."],
        answer: "Their food is buried under snow.",
      },
      practiceSet: [
        { prompt: "Passage: 'Since the dam was built, the village has had water all year.' What gave the village water all year?", answer: "The dam that was built" },
        { prompt: "Passage: 'The train was late, so Rani missed her exam.' Why did Rani miss her exam?", answer: "Her train was late." },
        { prompt: "Passage: 'Using too much fertiliser has made the river water green with weeds.' What has made the river water green?", answer: "Using too much fertiliser" },
        { prompt: "Passage: 'Camels can go days without water, so desert traders use them to cross the sand.' How are camels useful to desert traders?", answer: "Traders use them to cross the desert, as camels can go days without water." },
      ],
      pyqExampleId: "87612530-8efb-4d46-8611-31a662c3c99f",
      traps: [
        {
          title: "A true fact that is not the reason",
          body: "An option may state something the passage says, yet not the cause asked about. Match the option to the line that follows 'because' or 'the reason is'.",
        },
        {
          title: "Turning the cause around",
          body: "If too much use of a medicine made germs change, the cause is the overuse, not the change. Keep cause and result the right way round.",
        },
        {
          title: "Skipping a hard word",
          body: "When the reason is in a hard word such as proximity or meagre, work out its meaning from the sentence before you pick.",
        },
      ],
    },
  ],
};
