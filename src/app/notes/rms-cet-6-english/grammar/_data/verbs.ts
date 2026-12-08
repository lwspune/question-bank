import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_GR_VERBS_NOTE: SubtopicNote = {
  subtopicName: "Verbs, Tenses and Agreement",
  title: "Verbs, Tenses and Agreement",
  oneLineDefinition:
    "A verb's tense shows when an action happens and whether it is complete or going on; the verb must also agree with its subject, and a modal adds ability, permission or duty.",
  whyItMatters:
    "Twenty-five questions are here: fifteen EASY, eight MODERATE and two HARD. Sixteen are about tenses (naming the tense of a sentence, choosing the right form, changing a sentence's tense) and nine about agreement and modals (one or many with the verb, and can, may or must).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6grve-tenses",
      name: "The tenses",
      intuition:
        "Each tense answers two questions: when (past, present, future) and how (simple, going on, finished, or going on until now). Spot the helping verb and the verb's ending, and the tense names itself.",
      definition:
        "- **Continuous** tenses use be + -ing (is playing, was playing, will be playing).\n" +
        "- **Perfect** tenses use have/has/had + past participle (has finished, had finished).\n" +
        "- **Perfect continuous** uses has/have/had been + -ing, often with **since** or **for** (has been waiting since morning).\n" +
        "- Words like **yesterday, last night, ago** call for the simple past.\n" +
        "- Irregular past forms: run, ran; write, wrote; go, went; swim, swam.",
      table: {
        columns: ["Tense", "Form", "Example"],
        rows: [
          { cells: ["Simple present", "verb / verb+s", "She reads daily."] },
          { cells: ["Present continuous", "is/am/are + -ing", "She is reading."] },
          { cells: ["Present perfect", "has/have + past participle", "She has read it."] },
          { cells: ["Present perfect continuous", "has/have been + -ing", "She has been reading since 9."] },
          { cells: ["Simple past", "past form", "She read it yesterday."] },
          { cells: ["Past continuous", "was/were + -ing", "She was reading."] },
          { cells: ["Past perfect", "had + past participle", "She had read it before class."] },
          { cells: ["Simple future", "will + verb", "She will read."] },
          { cells: ["Future continuous", "will be + -ing", "She will be reading."] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the tense: 'They were singing in the hall.'",
        steps: ["Was/were + -ing."],
        answer: "Past continuous",
      },
      practiceSet: [
        { prompt: "Name the tense: 'He has broken the glass.'", answer: "Present perfect" },
        { prompt: "Fill the blank: 'We ___ (visit) the zoo last Sunday.'", answer: "visited" },
        { prompt: "Name the tense: 'I will be travelling tomorrow.'", answer: "Future continuous" },
        { prompt: "Change to present perfect continuous: 'Ravi studies for two hours.'", answer: "Ravi has been studying for two hours." },
      ],
      pyqExampleId: "bcc9e9a5-f9f3-48d6-9385-a9ed6ea5796d",
      traps: [
        {
          title: "Present perfect with a past time",
          body: "Do not use has/have with yesterday or last week: 'I saw him yesterday', not 'I have seen him yesterday'.",
        },
        {
          title: "Made-up past forms",
          body: "Irregular verbs do not take -ed: 'ran', not 'runned'; 'went', not 'goed'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6grve-agreement",
      name: "Agreement and modals",
      intuition:
        "One subject takes a singular verb (goes, is, has); many take a plural one (go, are, have). Find the real subject first. Modals never change form and are followed by the plain verb.",
      definition:
        "- **He, she, it** or one name in the present: verb + s (Ravi plays, she dries).\n" +
        "- **Either of, neither of, each, every** take a singular verb.\n" +
        "- An **amount** of money, time or distance taken as one sum is singular: 'Fifty rupees is a lot.'\n" +
        "- **Its** (belonging to it) has no apostrophe.",
      table: {
        columns: ["Modal", "Shows", "Example"],
        rows: [
          { cells: ["can", "ability", "She can swim."] },
          { cells: ["may", "permission or a possibility", "You may go now. It may rain."] },
          { cells: ["must", "duty or need", "You must wear a helmet."] },
          { cells: ["should", "advice", "You should rest."] },
          { cells: ["might", "a small possibility", "He might come."] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'Neither of the boys ___ ready.' (is / are)",
        steps: ["Neither of takes the singular."],
        answer: "is",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'My brother ___ (watch) cartoons daily.'", answer: "watches" },
        { prompt: "Fill the blank: 'Ten kilometres ___ a long walk.' (is / are)", answer: "is" },
        { prompt: "Which modal shows duty: 'Students ___ obey the rules.'", answer: "must" },
        { prompt: "Fill the blank: 'Each of the girls ___ a prize.' (get / gets)", answer: "gets" },
      ],
      pyqExampleId: "df2e6ea9-70bf-43c7-a76a-3d7238d7a7bd",
      traps: [
        {
          title: "The noun after 'of' is not the subject",
          body: "In 'One of the pens is red', the subject is 'one', so the verb is singular.",
        },
        {
          title: "Modals take the plain verb",
          body: "After can, may or must, use the verb with no -s or -ing: 'She can sing', not 'She can sings'.",
        },
      ],
    },
  ],
};
