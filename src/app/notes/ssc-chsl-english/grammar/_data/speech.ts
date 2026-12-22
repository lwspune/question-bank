import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EGR_SPEECH_NOTE: SubtopicNote = {
  subtopicName: "Direct and Indirect Speech",
  title: "Direct and Indirect Speech",
  oneLineDefinition:
    "Reporting someone's words: after a past reporting verb every tense slips one step into the past, pronouns follow the speaker and the listener, and time and place words move away from now and here.",
  whyItMatters:
    "Thirty-eight bank questions, every one from the 2025 shifts, and 25 of them MODERATE: the hardest page of the chapter. SSC split them evenly, 19 asking for indirect speech and 19 for direct speech, so learn every shift in both directions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslegrsp-shift",
      name: "One step back for every tense",
      intuition:
        "After a past reporting verb such as said or told, the speaker's words move one step into the past: the present becomes the past, the past and the present perfect become the past perfect, and will becomes would. Then fix the pronouns so they point to the right people.",
      definition:
        "- **is, am, are** become was or were; **do, does** become did.\n" +
        "- **is going, are going** become was going, were going.\n" +
        "- **has or have + past participle** becomes had + past participle; **has been + ing** becomes had been + ing.\n" +
        "- **The simple past** (went, did not call) becomes had gone, had not called.\n" +
        "- **will, can, may, shall** become would, could, might, should; will be + ing becomes would be + ing.\n" +
        "- **No change:** had + past participle, would, could, might and a truth that is always true stay as they are. If the reporting verb is present (says), nothing moves.\n" +
        "- **Pronouns:** I and my follow the speaker (She said, \"I ...\" gives she); you and your follow the listener.\n" +
        "- **Speed move:** read only the verbs of each option first. The option that moves every verb exactly one step is nearly always the key.",
      authoredExample: {
        prompt: "Report in indirect speech: Ravi said, \"I have broken my glasses and I cannot read.\"",
        steps: [
          "Said is in the past, so have broken becomes had broken and cannot becomes could not.",
          "I and my point to Ravi, so they become he and his.",
        ],
        answer: "Ravi said that he had broken his glasses and he could not read.",
      },
      selfCheckExample: {
        prompt: "Report in indirect speech: The coach said, \"We will win the final.\"",
        steps: ["Will becomes would after a past reporting verb.", "We means the coach's team, so it becomes they."],
        answer: "The coach said that they would win the final.",
      },
      practiceSet: [
        { prompt: "Report in indirect speech: Meena said, \"I am tired.\"", answer: "Meena said that she was tired." },
        { prompt: "Report in indirect speech: He said, \"I bought a new phone.\"", answer: "He said that he had bought a new phone." },
        { prompt: "Report in indirect speech: They said, \"We have been working since dawn.\"", answer: "They said that they had been working since dawn." },
        { prompt: "Report in indirect speech: The teacher says, \"Ice floats on water.\"", answer: "The teacher says that ice floats on water." },
      ],
      pyqExampleId: "550c1de8-6048-4b2f-aa31-6f823490907c",
      traps: [
        {
          title: "Moving only one verb",
          body: "Every verb in the reported words moves back, not just the first: She said, \"I know he took it\" becomes \"She said that she knew he had taken it.\"",
        },
        {
          title: "Moving two steps",
          body: "Move one step only: \"is singing\" becomes \"was singing\", not \"had been singing\".",
        },
        {
          title: "Keeping the speaker's I",
          body: "In Arun said, \"I am late\", the I is Arun, so the report says he: \"Arun said that he was late.\"",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslegrsp-time",
      name: "Time and place words",
      intuition:
        "Reported speech happens later and somewhere else, so the words that point to now and here move away: today turns into that day, and here turns into there. Going back to direct speech reverses each pair.",
      definition:
        "The pairs that SSC's options turn on:\n" +
        "- **Time words:** see the table.\n" +
        "- **Place and pointing words:** here becomes there, this becomes that, these becomes those, and come becomes go when here becomes there.\n" +
        "- **Direct speech reverses each pair:** the following morning becomes tomorrow morning, that night becomes tonight.",
      table: {
        columns: ["Direct speech", "Indirect speech", "In a report"],
        rows: [
          { cells: ["now", "then", "He said he was busy then."] },
          { cells: ["today", "that day", "She said it was her birthday that day."] },
          { cells: ["tonight", "that night", "He said he would sleep early that night."] },
          { cells: ["tomorrow", "the next day, the following day", "She said she would leave the next day."] },
          { cells: ["yesterday", "the previous day, the day before", "He said he had seen the film the previous day."] },
          { cells: ["last night", "the previous night, the night before", "She said she had slept badly the previous night."] },
          { cells: ["next week", "the following week", "He said the shop would open the following week."] },
          { cells: ["ago", "before", "She said she had moved two years before."] },
          { cells: ["here", "there", "He said he liked living there."] },
          { cells: ["this", "that", "She said that book was hers."] },
        ],
      },
      pyqExampleId: "c1e0e687-2c67-4006-a756-6dae81b4d034",
      selfCheckExample: {
        prompt: "In indirect speech, what does \"yesterday\" become?",
        steps: ["The report is made later, so the day is counted back from the day of speaking.", "Yesterday becomes the day before, or the previous day."],
        answer: "the previous day (or the day before)",
      },
      practiceSet: [
        { prompt: "What does \"now\" become in indirect speech?", answer: "then" },
        { prompt: "What does \"that night\" become in direct speech?", answer: "tonight" },
        { prompt: "What does \"ago\" become in indirect speech?", answer: "before" },
        { prompt: "Report in indirect speech: He said, \"I will come here tomorrow.\"", answer: "He said that he would go there the next day." },
      ],
      traps: [
        {
          title: "Keeping tomorrow",
          body: "In a standard report, the speaker's tomorrow becomes the next day: \"She said she would call the next day.\"",
        },
        {
          title: "Previous for next",
          body: "Next week becomes the following week, never the previous week. Reporting moves the time word away from now; it does not flip its direction.",
        },
        {
          title: "Forgetting to reverse",
          body: "Going back to direct speech, the previous night becomes last night and that morning becomes this morning.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslegrsp-question",
      name: "Questions, requests and exclamations",
      intuition:
        "The kind of sentence decides the reporting verb. Report a question with asked and drop its question order; a request takes requested + to; an order takes told or ordered + to; an exclamation takes exclaimed that.",
      definition:
        "- **Questions with a question word** (what, where, why) keep that word, then use statement order (subject first, verb after): \"Where does she work?\" becomes \"asked where she worked\".\n" +
        "- **Who as the subject** keeps its place: \"Who is calling?\" becomes \"asked who was calling\".\n" +
        "- **Yes or no questions** take if or whether: \"Is the bus late?\" becomes \"asked if the bus was late\".\n" +
        "- **No question mark** at the end of a reported question.\n" +
        "- **Requests:** \"Please lend me a pen\" becomes \"requested me to lend him a pen\"; please drops out.\n" +
        "- **Orders:** \"Shut the door\" becomes \"told me to shut the door\"; \"Don't run in the corridor\" becomes \"told me not to run in the corridor\".\n" +
        "- **Let's** is reported with suggested: \"Let's walk home\" becomes \"suggested walking home\".\n" +
        "- **Exclamations:** \"How deep the well is!\" becomes \"exclaimed that the well was very deep\".",
      authoredExample: {
        prompt: "Report in indirect speech: The librarian said to me, \"Where have you put the atlas?\"",
        steps: [
          "A question takes asked, and the question word where stays in front.",
          "Use statement order (subject, then verb) and move one step back: have you put becomes I had put.",
        ],
        answer: "The librarian asked me where I had put the atlas.",
      },
      selfCheckExample: {
        prompt: "Report in indirect speech: The girl said to her brother, \"Please wait for me.\"",
        steps: ["Please marks a request, so the verb is requested + to.", "Me points to the girl, so it becomes her; please drops out."],
        answer: "The girl requested her brother to wait for her.",
      },
      practiceSet: [
        { prompt: "Report in indirect speech: The waiter said to me, \"Do you want the menu?\"", answer: "The waiter asked me if I wanted the menu." },
        { prompt: "Report in indirect speech: Mother said to us, \"Don't play in the rain.\"", answer: "Mother told us not to play in the rain." },
        { prompt: "Report in indirect speech: She said, \"How cold the water is!\"", answer: "She exclaimed that the water was very cold." },
        { prompt: "Report in indirect speech: The guard said, \"Who is knocking?\"", answer: "The guard asked who was knocking." },
      ],
      pyqExampleId: "037d296e-d582-4ba4-ac16-c226f3df4b20",
      traps: [
        {
          title: "Told with a question",
          body: "Use asked, not told, to report a question: \"He asked me which bus I took.\"",
        },
        {
          title: "Keeping the question order",
          body: "\"He asked when would the train leave\" still reads like a question. Report it as \"He asked when the train would leave.\"",
        },
        {
          title: "Keeping please",
          body: "\"He requested me to please help\" is wrong. Requested already carries the please: \"He requested me to help.\"",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslegrsp-back",
      name: "From indirect back to direct",
      intuition:
        "Direct speech undoes every change: push each tense forward by one step, hand the words back to I and you, restore now and here, and close the quoted words with the right end mark.",
      definition:
        "- **Tenses forward:** past forms return to present ones (was to is, had to to must), and the past modals return to their base: would to will, could to can, might to may.\n" +
        "- **had + past participle** becomes the simple past (had seen becomes saw) or the present perfect (had finished becomes has finished). A time word such as yesterday or last night takes the simple past.\n" +
        "- **had been + ing** becomes has been + ing.\n" +
        "- **Reporting verb:** told her becomes said to her; asked if becomes a question with do, does, did or a helper in front.\n" +
        "- **Suggested that we** becomes \"Let's ...\"; **requested ... to** becomes \"Please ...\"; **exclaimed with joy or disgust** takes an exclamation such as Hurrah! or Ugh!\n" +
        "- **A truth that is always true**, kept in the present in the report, stays as it is.\n" +
        "- **Speed move:** check the time words first. Any option that keeps a reported time word (that day, the previous night) is out.",
      authoredExample: {
        prompt: "Write in direct speech: Neha told her friend that she was leaving for Delhi the next day.",
        steps: [
          "Told her friend becomes said to her friend, and she (Neha) becomes I.",
          "Was leaving moves forward to am leaving, and the next day becomes tomorrow.",
        ],
        answer: "Neha said to her friend, \"I am leaving for Delhi tomorrow.\"",
      },
      selfCheckExample: {
        prompt: "Write in direct speech: Priya asked her brother whether he enjoyed chess.",
        steps: ["Asked whether signals a question that expects yes or no, so the direct form is a question.", "He (the brother) becomes you, enjoyed moves forward to enjoy, and the question takes do."],
        answer: "Priya said to her brother, \"Do you enjoy chess?\"",
      },
      practiceSet: [
        { prompt: "Write in direct speech: The boy said that he could not find his shoes.", answer: "The boy said, \"I cannot find my shoes.\"" },
        { prompt: "Write in direct speech: Asha said that she would call later.", answer: "Asha said, \"I will call later.\"" },
        { prompt: "Write in direct speech: He suggested that we take a short break.", answer: "He said, \"Let's take a short break.\"" },
        { prompt: "Write in direct speech: The guide said that the river flows into the bay.", answer: "The guide said, \"The river flows into the bay.\"" },
      ],
      pyqExampleId: "a1acf6e5-faa5-4797-936c-a0a4f6940ae6",
      traps: [
        {
          title: "Leaving a reported time word",
          body: "He said, \"I met her the previous day\" keeps the report's time word. Direct speech needs yesterday: \"I met her yesterday.\"",
        },
        {
          title: "Keeping told",
          body: "Told belongs to indirect speech. With quotation marks, write said to: He said to her, \"I am ready.\"",
        },
        {
          title: "Shifting a truth that is always true",
          body: "Something true at all times stays in the present in both directions: \"Light travels faster than sound\" never becomes \"travelled\".",
        },
      ],
    },
  ],
};
