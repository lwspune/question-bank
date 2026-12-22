import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ESE_VERBS_NOTE: SubtopicNote = {
  subtopicName: "Tenses and Verb Forms",
  title: "Tenses and Verb Forms",
  oneLineDefinition:
    "A helper verb fixes the form of the verb after it, time words choose the tense, and some verbs fix the pattern that follows them.",
  whyItMatters:
    "Twenty-five questions in the bank, 18 from the 2024 shifts and 7 from the 2025 shifts. More of them turn on the shape of a verb group (will be going, did go, is being painted) than on the choice of tense, so read the helper verb first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chsleseve-helper",
      name: "Helper verbs and the form after them",
      intuition:
        "A helper verb (will, can, did, does) decides the shape of the main verb that follows it. Learn the few pairs below and a large share of these questions answer themselves.",
      definition:
        "- **Will, shall, can, could, may, must, should + base verb:** will go, can swim, could hear.\n" +
        "- **A continuous form after one of them needs be:** will be studying, shall be travelling. \"Will studying\" and \"will being studying\" are both wrong.\n" +
        "- **Do, does, did + base verb:** did not go, does it work, didn't come. Never \"didn't went\".\n" +
        "- **See, hear, watch + object + -ing:** I saw him running; we heard the bell ringing.\n" +
        "- **A question built on a main verb uses do or does:** \"Doesn't it make sense?\", not \"Isn't it make sense?\".",
      authoredExample: {
        prompt: "Find the part with the error: (a) By next June (b) my brother will working (c) in a bank (d) in Chennai.",
        steps: [
          "\"Will\" needs a base verb after it. For an action going on at a future time, that base verb is be, followed by the -ing form.",
          "So \"will working\" must be \"will be working\".",
        ],
        answer: "(b) my brother will working",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: She did not ___ the bus this morning. (a) caught (b) catches (c) catch (d) catching",
        steps: ["\"Did\" already carries the past time.", "After did, the main verb takes its base form."],
        answer: "(c) catch",
      },
      practiceSet: [
        { prompt: "Correct the sentence: They can speaks French.", answer: "They can speak French." },
        { prompt: "Fill in: At this time tomorrow we shall ___ flying to Delhi. (be / being)", answer: "be" },
        { prompt: "Correct the sentence: Did you saw the match?", answer: "Did you see the match?" },
        { prompt: "Choose: I heard the baby ___ in the next room. (crying / cried)", answer: "crying" },
      ],
      pyqExampleId: "0f97fc0f-21fc-4107-84ab-4c95dde61e21",
      traps: [
        {
          title: "A past form after did",
          body: "The past time is already in did, so the main verb goes back to its base form: \"didn't buy\", not \"didn't bought\".",
        },
        {
          title: "A modal with -ing and no be",
          body: "\"She will waiting at the gate\" leaves out be. The future continuous is \"She will be waiting at the gate\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsleseve-time",
      name: "Pick the tense from the time words",
      intuition:
        "Time words (yesterday, every day, ago, all my life, already) choose the tense. Find them first, then check whether the verb in the sentence fits them.",
      definition:
        "- **A finished time (yesterday, last year, ago, in 2019):** simple past: \"She left school last year\".\n" +
        "- **A habit (every day, always, usually):** simple present or simple past, not the continuous.\n" +
        "- **An action that began in the past and is still going on (for ten years, all my life, since morning):** present perfect continuous: \"I have been working here for ten years\".\n" +
        "- **Two past actions:** the earlier one takes had + past participle: \"The train had left before we arrived\".\n" +
        "- **A past main clause keeps its time clause in the past:** \"He jumped up as soon as the bell rang\".\n" +
        "- **Speed move:** circle the time words before you read the options.",
      authoredExample: {
        prompt:
          "Find the part with the error: (a) When we reached the station, (b) the train already left (c) for Mumbai. (d) No error",
        steps: [
          "There are two past actions: we reached, and the train left. The train left first.",
          "The earlier past action takes had + past participle: \"the train had already left\".",
        ],
        answer: "(b) the train already left",
      },
      selfCheckExample: {
        prompt:
          "Choose the correct option: My grandfather ___ for a walk every morning when he lived in the village. (a) is going (b) went (c) has gone (d) goes",
        steps: [
          "\"When he lived\" puts the whole sentence in the past.",
          "\"Every morning\" marks a habit, so the simple past fits.",
        ],
        answer: "(b) went",
      },
      practiceSet: [
        { prompt: "Fill in the verb: I ___ (meet) her two days ago.", answer: "met" },
        { prompt: "Fill in the verb: They ___ (live) here since 2010.", answer: "have been living (or have lived)" },
        { prompt: "Fill in the verb: The guests ___ (leave) before we arrived.", answer: "had left" },
        { prompt: "Fill in the verb: He ran out as soon as the phone ___ (ring).", answer: "rang" },
      ],
      pyqExampleId: "bcbe5ff4-87d3-4ca8-b47b-40d2e4fd8e1f",
      traps: [
        {
          title: "The continuous for a finished act",
          body: "\"I was posting the letter yesterday\" describes a single act that is over. The simple past is right: \"I posted the letter yesterday\".",
        },
        {
          title: "A present time clause in a past sentence",
          body: "\"She smiled when she sees me\" mixes two times. Both verbs belong in the past: \"She smiled when she saw me\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsleseve-condition",
      name: "When-clauses and if-clauses",
      intuition:
        "In a clause that starts with when, as soon as, until or if and points to the future, English uses the simple present. Will goes only in the other clause.",
      definition:
        "- **A future time clause:** \"When the results come out, I will call you\", not \"will come out\".\n" +
        "- **A real condition:** if + simple present, then will + base verb: \"If it rains, we will stay in\".\n" +
        "- **An imaginary condition:** if + were for every subject, then would + base verb: \"If she were taller, she would play basketball\". \"If I were you\" is a fixed phrase.",
      authoredExample: {
        prompt: "Find the part with the error: (a) As soon as the guests (b) will arrive, (c) we will serve (d) the tea.",
        steps: [
          "\"As soon as the guests ...\" is a time clause about the future.",
          "A future time clause takes the simple present: \"As soon as the guests arrive\".",
        ],
        answer: "(b) will arrive",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: If the train is late, we ___ a taxi. (a) took (b) will take (c) taking (d) would took",
        steps: ["The if-clause is in the simple present, so this is a real condition.", "The main clause takes will + base verb."],
        answer: "(b) will take",
      },
      practiceSet: [
        { prompt: "Fill in: If he ___ (be) a bird, he would fly home.", answer: "were" },
        { prompt: "Fill in: I will wait here until you ___ (return).", answer: "return" },
        { prompt: "Fill in: If you practise every day, you ___ (improve).", answer: "will improve" },
      ],
      pyqExampleId: "f0f54c3f-7cda-4c14-b004-ea4191523eb6",
      traps: [
        {
          title: "Will in both clauses",
          body: "\"If you will come early, we will finish\" puts will in the if-clause. Write \"If you come early, we will finish\".",
        },
        {
          title: "Was in an imaginary condition",
          body: "\"If I was the captain, I would change the team\" is an imaginary case, so it takes were: \"If I were the captain\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsleseve-pattern",
      name: "Voice and verb patterns",
      intuition:
        "The passive always needs a form of be plus the past participle. And some verbs fix what comes after them: like takes -ing, order takes a person and to, suggest takes a that-clause.",
      definition:
        "- **Passive = a form of be + past participle:** is covered, are to be sent, is being painted, was elected. \"Is cover\" has no participle.\n" +
        "- **Active when the subject does the action:** \"The news upset her\", not \"The news was upset her\".\n" +
        "- **Like, enjoy, avoid + -ing:** like reading, avoid eating late. Like may also take to + verb.\n" +
        "- **Order, ask, tell + person + to + verb:** ordered the guard to open the gate; in the passive, ordered the thief to be locked up.\n" +
        "- **Suggest + that + base verb, or suggest + -ing:** \"She suggested that we leave early\", \"She suggested leaving early\". Never \"suggested me to\".\n" +
        "- **Purpose:** to + base verb: \"They work to protect children\".",
      authoredExample: {
        prompt:
          "Choose the correct option: The new bridge ___ by the mayor next week. (a) will open (b) will be opened (c) will opened (d) is opening",
        steps: [
          "\"By the mayor\" shows that the bridge does not open itself: someone opens it. That is the passive.",
          "The future passive is will + be + past participle: \"will be opened\".",
        ],
        answer: "(b) will be opened",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: My uncle enjoys ___ old films. (a) watch (b) watched (c) watching (d) to watched",
        steps: ["Enjoy is followed by the -ing form.", "So the answer is \"enjoys watching\"."],
        answer: "(c) watching",
      },
      practiceSet: [
        { prompt: "Make it passive: The workers built the dam.", answer: "The dam was built by the workers." },
        { prompt: "Correct the phrase: The walls are paint every year.", answer: "The walls are painted every year." },
        { prompt: "Choose: The captain told his men ___ ready. (to be / being)", answer: "to be" },
        { prompt: "Choose: He avoided ___ the question. (to answer / answering)", answer: "answering" },
      ],
      pyqExampleId: "2fd5f044-fe84-4770-ae8d-be7cdf2af7ba",
      traps: [
        {
          title: "The base verb in a passive",
          body: "\"The letters will be send today\" uses the base form. A passive needs the past participle: \"will be sent\".",
        },
        {
          title: "Suggest with a person and to",
          body: "\"The teacher suggested us to revise\" copies the pattern of tell. Suggest takes a that-clause: \"suggested that we revise\".",
        },
      ],
    },
  ],
};
