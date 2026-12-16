import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_GR_TENSES_NOTE: SubtopicNote = {
  subtopicName: "Tenses and Modals",
  title: "Tenses and Modals",
  oneLineDefinition:
    "A tense shows when an action happens and whether it is going on or finished; a modal such as can, could, will or must adds ability, request, advice or certainty.",
  whyItMatters:
    "9 questions are here: 4 EASY, 4 MODERATE and 1 HARD. Six are on tenses (naming a tense or choosing the form a time clue needs), two are on modals for advice and requests, and one asks for the plain verb after 'insisted that'.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9grte-tenses",
      name: "The twelve tenses and their clues",
      intuition:
        "Each of past, present and future comes in four forms: simple, continuous (going on), perfect (finished) and perfect continuous (started earlier and still going on). The helping verbs tell you which one you have, and time words in the sentence tell you which one you need.",
      definition:
        "- **Simple**: a habit, a fact or a single finished action (He plays. He played. He will play.)\n" +
        "- **Continuous** = be + verb-ing: going on at a moment (He is playing. He was playing. He will be playing.)\n" +
        "- **Perfect** = have / has / had + past participle: finished (He has played. He had played. He will have played.)\n" +
        "- **Perfect continuous** = have / has / had been + verb-ing: started earlier and still going on, often with **since** or **for** (He has been playing since 4 o'clock.)\n" +
        "- **Clues**: since / for + still going on: present perfect continuous. 'At this time tomorrow': future continuous. 'Yesterday', 'ago': simple past.\n" +
        "- Verbs of thinking, knowing and liking (know, believe, like, want, and think when it means believe) are normally not used in the -ing form: 'I know him', not 'I am knowing him'.",
      table: {
        columns: ["Tense", "Form", "Example"],
        rows: [
          { cells: ["simple present", "verb or verb + s", "She reads every day."] },
          { cells: ["present continuous", "am / is / are + verb-ing", "She is reading now."] },
          { cells: ["present perfect", "has / have + past participle", "She has read the book."] },
          { cells: ["present perfect continuous", "has / have been + verb-ing", "She has been reading since morning."] },
          { cells: ["simple past", "past form", "She read it yesterday."] },
          { cells: ["past continuous", "was / were + verb-ing", "She was reading when I called."] },
          { cells: ["past perfect", "had + past participle", "She had read it before the test."] },
          { cells: ["future continuous", "will / shall be + verb-ing", "At this time tomorrow she will be reading."] },
          { cells: ["future perfect", "will / shall have + past participle", "She will have read it by Monday."] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the tense of the sentence 'We had finished dinner before the guests came.'",
        steps: ["The helping verb is had with the past participle finished."],
        answer: "past perfect",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'He ______ in this town since 2019.' (lives / has been living)", answer: "has been living" },
        { prompt: "Name the tense of 'The children were playing in the park.'", answer: "past continuous" },
        { prompt: "What is the simple past of 'catch'?", answer: "caught" },
        { prompt: "Fill the blank: 'At this time tomorrow, I ______ to Mumbai.' (will be travelling / travelled)", answer: "will be travelling" },
      ],
      pyqExampleId: "bbcdad72-5e69-4212-b462-063c281c076c",
      traps: [
        {
          title: "Since with the simple present",
          body: "'I live here since 2020' is wrong. An action that began in the past and still goes on takes have or has: I have been living here since 2020.",
        },
        {
          title: "Made-up past forms",
          body: "Many common verbs are irregular: break, broke; catch, caught; teach, taught. 'Breaked' and 'teached' are not words.",
        },
        {
          title: "Know and believe in the -ing form",
          body: "Verbs of knowing and believing are not normally used in the continuous: say 'I know the answer' and 'I think you are right', not 'I am knowing' or 'I am thinking you are right'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9grte-modals",
      name: "Modals, if-clauses and 'insisted that'",
      intuition:
        "A modal is a helping verb that adds a shade of meaning: can for ability, could for a polite request, should for advice, must for a duty. After a modal the verb stays in its plain form. Two fixed patterns also come up: 'if' + present is followed by will, and verbs like insist and suggest + that take the plain verb.",
      definition:
        "- **can**: ability (She can swim). **could**: past ability or a **polite request** (Could you help me?).\n" +
        "- **may**: permission for yourself (May I come in?). It is not used to ask someone else to do something.\n" +
        "- **should**: advice. **must**: a duty or a strong need. **need to**: something necessary.\n" +
        "- After a modal, use the **plain verb**: can swim, should go (never 'can swims').\n" +
        "- **If + simple present, will + verb**: If you run, you will catch the bus.\n" +
        "- After **insist, suggest, demand, recommend + that**, use the plain verb for every subject: They insisted that he **leave** at once.",
      table: {
        columns: ["Modal or pattern", "Use", "Example"],
        rows: [
          { cells: ["can", "ability", "Birds can fly."] },
          { cells: ["could", "polite request", "Could you lend me a pen?"] },
          { cells: ["may", "asking permission for yourself", "May I sit here?"] },
          { cells: ["should", "advice", "You should drink more water."] },
          { cells: ["must", "duty or strong need", "You must wear a helmet."] },
          { cells: ["if + present, will + verb", "a likely result", "If it rains, the match will stop."] },
          { cells: ["suggest that + plain verb", "a suggestion", "The doctor suggested that she rest."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'If you water the plant daily, it ______ grow well.' (will / would have)",
        steps: ["If + simple present is followed by will + plain verb."],
        answer: "will",
      },
      practiceSet: [
        { prompt: "Fill the blank: '______ I use your phone, please?' (May / Must)", answer: "May" },
        { prompt: "Fill the blank: 'You ______ see a doctor about that cough.' (should / may)", answer: "should" },
        { prompt: "Fill the blank: 'The teacher suggested that Ravi ______ the poem again.' (read / reads)", answer: "read" },
        { prompt: "Fill the blank: '______ you open the window for me?' (Could / May)", answer: "Could" },
      ],
      pyqExampleId: "f6aa2c3f-16f6-4907-8883-c9e54f29cdec",
      traps: [
        {
          title: "May you for a request",
          body: "May asks permission for yourself (May I go?). To ask someone else to do something, use could, can or would: Could you help me?",
        },
        {
          title: "Adding -s after a modal",
          body: "The verb after a modal stays plain for every subject: he can swim, she should go, not 'can swims'.",
        },
        {
          title: "Plays after insisted that",
          body: "After insist, suggest or demand + that, the verb stays plain even with he or she: The captain insisted that she bat first.",
        },
      ],
    },
  ],
};
