import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_GR_SPEECH_NOTE: SubtopicNote = {
  subtopicName: "Voice and Speech",
  title: "Active and Passive Voice, Direct and Indirect Speech",
  oneLineDefinition:
    "Changing the voice keeps the tense but swaps the doer and the receiver; changing to indirect speech moves the tense one step back when the reporting verb is past, and shifts pronouns and time words.",
  whyItMatters:
    "17 of the chapter's 28 questions are on this page: 9 on active and passive voice and 8 on direct and indirect speech. Every RMS CET Class 9 paper has asked both.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9grsp-voice",
      name: "Active and passive voice",
      intuition:
        "In the active voice the doer comes first (The cat chased the mouse); in the passive the receiver comes first (The mouse was chased by the cat). The tense never changes: only the form of 'be' that carries it, plus the verb's third form.",
      definition:
        "- Passive = object of the active sentence + **the right form of 'be'** + **past participle** (third form) + by + doer.\n" +
        "- The form of 'be' follows the **tense** of the active verb **and** the **number** of the new subject.\n" +
        "- If the doer is unknown or unimportant (someone, people, they), it is usually **left out**.\n" +
        "- Some verbs take another preposition in the passive: **known to**, **pleased with**, **surprised at**, **filled with**.\n" +
        "- Questions stay questions: 'Did he write it?' becomes 'Was it written by him?'",
      formula: {
        label: "Passive voice",
        latex: "\\text{Object} + \\text{form of } be + \\text{past participle} + \\text{by} + \\text{doer}",
        symbols: [],
      },
      authoredExample: {
        prompt: "Change into passive: The children are painting the walls.",
        steps: [
          "Tense: present continuous, so 'be' becomes 'are being' (the walls are plural).",
          "Verb: paint, third form painted.",
          "The walls are being painted by the children.",
        ],
        answer: "The walls are being painted by the children.",
      },
      selfCheckExample: {
        prompt: "Change into passive: Someone had locked the gate.",
        steps: ["Past perfect: had been + third form. The doer 'someone' is dropped."],
        answer: "The gate had been locked.",
      },
      practiceSet: [
        { prompt: "Passive of: She writes a letter.", answer: "A letter is written by her." },
        { prompt: "Passive of: They will finish the work.", answer: "The work will be finished by them." },
        { prompt: "Passive of: Did he open the door?", answer: "Was the door opened by him?" },
        { prompt: "Passive of: The news pleased everyone.", answer: "Everyone was pleased with the news." },
      ],
      pyqExampleId: "8148a415-1d17-44c7-9f34-e6e6b2d8bbd7",
      traps: [
        {
          title: "Changing the tense by mistake",
          body: "An option in a different tense often looks natural. Name the active tense first and keep it exactly in the passive.",
        },
        {
          title: "Agreement with the new subject",
          body: "Is or are, was or were, has or have: it follows the NEW subject, not the old one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9grsp-speech",
      name: "Direct and indirect speech",
      intuition:
        "Indirect speech is retelling: 'I am tired,' she said becomes She said that she was tired. Because you are telling it later and as a third person, the tense steps back, 'I' and 'you' turn into he or she, and 'now' and 'tomorrow' turn into 'then' and 'the next day'.",
      definition:
        "- **Reporting verb in the present** (says, will say): the tense inside does **not** change.\n" +
        "- **Reporting verb in the past** (said): the tense steps back: is to **was**, am/are going to **was/were going**, have to **had**, will to **would**, can to **could**, may to **might**.\n" +
        "- **Statements**: said that / told + person + that. **Questions**: **asked** + question word (or **if / whether** for yes-no questions), written as a statement (no question mark).\n" +
        "- **Commands and advice**: told / ordered / **advised / requested** + person + **to** + verb.\n" +
        "- **Time words**: now to then, today to that day, **tomorrow to the next (following) day**, yesterday to the previous day, here to there.",
      table: {
        columns: ["Direct", "Indirect (said in the past)"],
        rows: [
          { cells: ["'I can swim,' he said.", "He said that he could swim."] },
          { cells: ["'Are you ready?' she asked me.", "She asked me if (whether) I was ready."] },
          { cells: ["'Shut the door,' he said to me.", "He told (ordered) me to shut the door."] },
          { cells: ["'We met yesterday,' they said.", "They said that they had met the previous day."] },
        ],
      },
      selfCheckExample: {
        prompt: "Change into indirect speech: She said, 'I will call you tonight.'",
        steps: ["will to would; I to she; you to me (or the listener); tonight to that night."],
        answer: "She said that she would call me that night.",
      },
      practiceSet: [
        { prompt: "Indirect: He said, 'I am busy.'", answer: "He said that he was busy." },
        { prompt: "Indirect: She said to me, 'Where do you live?'", answer: "She asked me where I lived." },
        { prompt: "Indirect: The teacher said to us, 'Be quiet.'", answer: "The teacher told us to be quiet." },
        { prompt: "Indirect: Ravi says, 'I like cricket.'", answer: "Ravi says that he likes cricket." },
      ],
      pyqExampleId: "9e3d6292-3b8e-4909-8217-d2b795f90c3b",
      traps: [
        {
          title: "Keeping the question form",
          body: "A reported question becomes a statement: no 'that', no question mark, subject before verb. 'She asked what was my name' is wrong; 'She asked what my name was' is right.",
        },
        {
          title: "Said to or told",
          body: "'Told' needs a person after it (told me that...); 'said' does not (said that...). Options often break this one rule.",
        },
      ],
    },
  ],
};
