import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_GR_VOICE_NOTE: SubtopicNote = {
  subtopicName: "Voice and Narration",
  title: "Voice and Narration",
  oneLineDefinition:
    "The passive voice puts the receiver of the action first and keeps the tense; indirect speech retells someone's words, moving the tense back and changing pronouns and time words.",
  whyItMatters:
    "16 questions are here, the biggest page: 6 EASY and 10 MODERATE. Eight change a sentence between active and passive voice, and eight change direct speech to indirect or back (four statements, and four questions, orders, requests and exclamations).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9grvo-passive",
      name: "Active and passive voice",
      intuition:
        "In the active voice the doer comes first (The cat chased the mouse). In the passive the receiver comes first (The mouse was chased by the cat). The tense never changes: name the tense of the active verb, then carry the same tense on a form of 'be', followed by the third form of the verb.",
      definition:
        "- Passive = the active object + **a form of be in the same tense** + **past participle** + by + the doer.\n" +
        "- The form of be agrees with the **new subject**: The book **was** written, the books **were** written.\n" +
        "- Simple present: is / are + pp. Simple past: was / were + pp. Present perfect: has / have been + pp. Continuous: is being / was being + pp. Future: will be + pp.\n" +
        "- If the doer is someone, people or they, it is usually **left out**.\n" +
        "- **to + verb** becomes **to be + pp**: There is work to do; there is work to be done.\n" +
        "- A **request** with please becomes **You are requested to ...**; a negative one, **You are requested not to ...**\n" +
        "- A question with **who** becomes **by whom**, and back: Who wrote it? By whom was it written?\n" +
        "- Some verbs take another preposition: known **to**, pleased **with**, annoyed **at** or **with**, filled **with**.",
      formula: {
        label: "Passive voice",
        latex: "\\text{object} + \\text{form of } be + \\text{past participle} + \\text{by} + \\text{doer}",
        symbols: [
          { symbol: "form of be", meaning: "is, are, was, were, has been, will be and so on, in the active sentence's tense" },
          { symbol: "past participle", meaning: "the third form of the verb (written, sung, made)" },
        ],
      },
      authoredExample: {
        prompt: "Change into passive voice: The workers have repaired the road.",
        steps: [
          "Tense of 'have repaired': present perfect. Its passive is has / have been + past participle.",
          "The object 'the road' becomes the subject. It is singular, so use has: has been repaired.",
          "The doer comes last with by: by the workers.",
        ],
        answer: "The road has been repaired by the workers.",
      },
      selfCheckExample: {
        prompt: "Change into passive voice: Please close the gate.",
        steps: ["A request with please becomes 'You are requested to ...'."],
        answer: "You are requested to close the gate.",
      },
      practiceSet: [
        { prompt: "Change into passive voice: She sings a song.", answer: "A song is sung by her." },
        { prompt: "Change into passive voice: They will open the new bridge.", answer: "The new bridge will be opened (by them)." },
        { prompt: "Change into active voice: By whom was the letter posted?", answer: "Who posted the letter?" },
        { prompt: "Change into passive voice: The noise annoyed the neighbours.", answer: "The neighbours were annoyed at (or by) the noise." },
      ],
      pyqExampleId: "d62725ee-1788-4f49-9766-b566d8c41b2b",
      traps: [
        {
          title: "Changing the tense",
          body: "An option in a different tense often sounds natural. Name the active tense first and keep exactly that tense in the passive: wrote becomes was written, not has been written.",
        },
        {
          title: "Agreeing with the old subject",
          body: "Is or are, was or were, has or have follows the NEW subject. 'Different songs was sung' is wrong because songs is plural.",
        },
        {
          title: "Dropping the to in a request",
          body: "A negative request becomes 'You are requested not to ...'. Leaving out to, as in 'requested not disturb', is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9grvo-statements",
      name: "Reported statements",
      intuition:
        "Indirect speech is retelling someone's words later. Because you tell it later and as a third person, the tense steps back one place, I and you become he, she or they, and now and today become then and that day.",
      definition:
        "- **said to + person** becomes **told + person**: He said to me becomes He told me.\n" +
        "- Join with **that**, and remove the inverted commas.\n" +
        "- When the reporting verb is past (said, told), the tense **steps back**: is / am to **was**, are to **were**, eat to **ate**, has to **had**, will to **would**, can to **could**.\n" +
        "- **should, would, could, might** do not change.\n" +
        "- **Pronouns** change to fit the speaker and listener: 'I' spoken by Neha becomes she.\n" +
        "- **Time and place**: now to then, today to that day, tomorrow to the next day, here to there.\n" +
        "- Going back to direct speech, undo each change: would becomes will again.",
      table: {
        columns: ["Direct", "Indirect"],
        rows: [
          { cells: ["She said to me, \"I am tired.\"", "She told me that she was tired."] },
          { cells: ["He said, \"I will help.\"", "He said that he would help."] },
          { cells: ["They said, \"We can swim.\"", "They said that they could swim."] },
          { cells: ["Neha said, \"I like mangoes.\"", "Neha said that she liked mangoes."] },
          { cells: ["He said to me, \"You should rest.\"", "He told me that I should rest."] },
          { cells: ["She said, \"I am busy today.\"", "She said that she was busy that day."] },
        ],
      },
      selfCheckExample: {
        prompt: "Change into indirect speech: Anil said to me, \"I can solve this sum.\"",
        steps: ["Said to me becomes told me, I becomes he, can becomes could, this becomes that."],
        answer: "Anil told me that he could solve that sum.",
      },
      practiceSet: [
        { prompt: "Change into indirect speech: She said, \"I am reading a novel.\"", answer: "She said that she was reading a novel." },
        { prompt: "Change into indirect speech: He said to us, \"I will come tomorrow.\"", answer: "He told us that he would come the next day." },
        { prompt: "Change into indirect speech: Mohan said, \"I have lost my pen.\"", answer: "Mohan said that he had lost his pen." },
        { prompt: "Change into direct speech: She said that she would be singing at the function.", answer: "She said, \"I will be singing at the function.\"" },
      ],
      pyqExampleId: "8b8d2e04-7cd7-4847-bf8a-5b1726b56f97",
      traps: [
        {
          title: "Keeping said to",
          body: "'He said to me that ...' is not good indirect speech. Said to + a person becomes told + the person: He told me that ...",
        },
        {
          title: "Forgetting to move the tense back",
          body: "After a past reporting verb, is becomes was and will becomes would. 'She said that she is tired' leaves the tense unchanged.",
        },
        {
          title: "Leaving I unchanged",
          body: "The speaker's I becomes he or she in the retelling. 'Rina told me that I was late' changes who was late.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9grvo-questions",
      name: "Reported questions, orders and exclamations",
      intuition:
        "Each kind of sentence has its own reporting verb. A question becomes a statement after asked, an order or request becomes to + verb, and an exclamation is reported with exclaimed that.",
      definition:
        "- **Yes or no question**: asked + **if** or **whether** + statement order: \"Are you hungry?\" becomes She asked me if I was hungry. No question mark.\n" +
        "- **Wh- question**: asked + the question word + statement order: \"Where do you live?\" becomes He asked me where I lived.\n" +
        "- **Order or advice**: told / ordered / advised + person + **to** + verb.\n" +
        "- **Negative order**: told + person + **not to** + verb: \"Don't run\" becomes He told us not to run.\n" +
        "- **Request**: requested + person + to + verb.\n" +
        "- **Exclamation**: exclaimed that, with very in place of how or what: \"How tall he is!\" becomes She exclaimed that he was very tall.\n" +
        "- Pronouns follow the listener: 'your' spoken to the boys becomes their.",
      table: {
        columns: ["Direct", "Indirect"],
        rows: [
          { cells: ["She said to me, \"Are you hungry?\"", "She asked me if (whether) I was hungry."] },
          { cells: ["He said to me, \"Where do you live?\"", "He asked me where I lived."] },
          { cells: ["The teacher said to us, \"Sit down.\"", "The teacher told us to sit down."] },
          { cells: ["Mother said to me, \"Don't touch the stove.\"", "Mother told me not to touch the stove."] },
          { cells: ["He said to her, \"Please help me.\"", "He requested her to help him."] },
          { cells: ["She said, \"What a clever dog it is!\"", "She exclaimed that it was a very clever dog."] },
        ],
      },
      selfCheckExample: {
        prompt: "Change into indirect speech: The coach said to the players, \"Don't be late.\"",
        steps: ["A negative order becomes told + person + not to + verb."],
        answer: "The coach told the players not to be late.",
      },
      practiceSet: [
        { prompt: "Change into indirect speech: He said to me, \"Are you ready?\"", answer: "He asked me if (whether) I was ready." },
        { prompt: "Change into indirect speech: She said to him, \"Where are you going?\"", answer: "She asked him where he was going." },
        { prompt: "Change into indirect speech: The old man said to me, \"Please carry my bag.\"", answer: "The old man requested me to carry his bag." },
        { prompt: "Change into indirect speech: He said, \"How hot the day is!\"", answer: "He exclaimed that the day was very hot." },
      ],
      pyqExampleId: "d2e1e96d-6593-4c0e-8b20-9e574734a138",
      traps: [
        {
          title: "Keeping the question order",
          body: "A reported question is a statement: 'She asked me where I lived', not 'where did I live'. Drop the question mark too.",
        },
        {
          title: "Don't in a reported order",
          body: "A negative order becomes not to + verb: told us not to shout. 'Told us don't shout' keeps the direct words.",
        },
        {
          title: "Keeping how in an exclamation",
          body: "'She exclaimed that how tall he was' is wrong. Replace how or what with very: she exclaimed that he was very tall.",
        },
      ],
    },
  ],
};
