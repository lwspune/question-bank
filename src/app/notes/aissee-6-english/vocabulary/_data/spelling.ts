import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_VO_SPELLING_NOTE: SubtopicNote = {
  subtopicName: "Spelling and Homophones",
  title: "Spelling and Homophones",
  oneLineDefinition:
    "Spelling questions ask you to find the one correctly spelt word among near copies; homophones are words that sound alike but differ in spelling and meaning.",
  whyItMatters:
    "Six questions are here: four EASY and two MODERATE. Four ask for the correct spelling of a word, and two ask which of several words that sound alike fits a sentence.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6vosp-spelling",
      name: "Spelling rules",
      intuition:
        "The wrong options differ from the right one in one small place: a double letter, an ie or ei, or an ending. Break the word into its sounds and check each part.",
      definition:
        "- **Break the word** into parts: ap-point-ment, Feb-ru-a-ry.\n" +
        "- **i before e, except after c**: believe, but receive and ceiling.\n" +
        "- Watch **double letters**: appointment (pp), tomorrow (one m, rr), necessary (one c, ss).\n" +
        "- **-ful** at the end of a word has one l: beautiful, careful.\n" +
        "- Many words end in **-tion**: action, station, sanction.",
      table: {
        columns: ["Correct", "Common mistake"],
        rows: [
          { cells: ["appointment", "apointment"] },
          { cells: ["receive", "recieve"] },
          { cells: ["believe", "beleive"] },
          { cells: ["necessary", "neccessary"] },
          { cells: ["tomorrow", "tommorow"] },
          { cells: ["separate", "seperate"] },
          { cells: ["beautiful", "beautifull"] },
          { cells: ["February", "Febuary"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is correct: 'beleive' or 'believe'?",
        steps: ["There is no c before the ie sound, so i comes before e."],
        answer: "believe",
      },
      practiceSet: [
        { prompt: "Correct the spelling: 'seperate'.", answer: "separate" },
        { prompt: "Correct the spelling: 'Febuary'.", answer: "February" },
        { prompt: "Which is correct: 'cieling' or 'ceiling'?", answer: "ceiling (after c, e comes before i)" },
        { prompt: "Correct the spelling: 'beautifull'.", answer: "beautiful" },
      ],
      pyqExampleId: "645d8f0a-fac6-42a4-8706-3485b59d9ff6",
      traps: [
        {
          title: "ie after c",
          body: "After c the order is ei: receive, ceiling. 'Recieve' is wrong.",
        },
        {
          title: "Doubling the wrong letter",
          body: "Appointment has a double p and a single t. Doubling the t, or dropping a p, makes it wrong.",
        },
        {
          title: "Four options that all look right",
          body: "Seeing near copies side by side confuses the eye. Spell the word in your head first, then look for it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6vosp-homophones",
      name: "Words that sound alike",
      intuition:
        "Homophones sound the same, or nearly the same, so your ear cannot help. Decide the meaning the sentence needs, then pick the spelling that carries that meaning, in the right form.",
      definition:
        "- **Homophones** sound alike but have different spellings and meanings.\n" +
        "- Choose by **meaning**: what does the sentence need?\n" +
        "- Then check the **form**: a past event needs the past form of the verb.\n" +
        "- An option that is not a real word at all (a made-up spelling) is always wrong.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["seize", "to capture by force"] },
          { cells: ["cease", "to stop"] },
          { cells: ["descent", "a way going down"] },
          { cells: ["decent", "good, proper"] },
          { cells: ["dissent", "disagreement"] },
          { cells: ["their", "belonging to them"] },
          { cells: ["there", "in that place"] },
          { cells: ["peace", "calm, no war"] },
          { cells: ["piece", "a part of something"] },
          { cells: ["weather", "rain, sun and wind"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'I ate a ___ of cake.' (peace / piece)",
        steps: ["The sentence needs 'a part of something'."],
        answer: "piece",
      },
      practiceSet: [
        { prompt: "Fill the blank: 'The children left ___ bags in the hall.' (their / there)", answer: "their" },
        { prompt: "Fill the blank: 'The ___ is cold and windy today.' (weather / whether)", answer: "weather" },
        { prompt: "Fill the blank: 'He wore a ___ shirt to the wedding.' (decent / descent)", answer: "decent" },
        { prompt: "Fill the blank: 'The plane began its ___ towards the airport.' (decent / descent)", answer: "descent" },
      ],
      pyqExampleId: "f7d3807a-c0b1-4b55-8a7a-fb2fb9a932b4",
      traps: [
        {
          title: "Right word, wrong form",
          body: "After choosing the word by its meaning, check the tense. An event that is over needs the past form, with -ed or its past spelling.",
        },
        {
          title: "Descent and decent",
          body: "Descent (with sc) is a way going down. Decent means good or proper. Dissent means disagreement.",
        },
        {
          title: "Their and there",
          body: "Their shows belonging (their house). There shows a place (over there).",
        },
      ],
    },
  ],
};
