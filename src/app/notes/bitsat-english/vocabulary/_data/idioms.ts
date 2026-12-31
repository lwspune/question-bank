import type { SubtopicNote } from "@/app/notes/_types";

export const BITE_VO_IDIOMS_NOTE: SubtopicNote = {
  subtopicName: "Idioms, Spelling and Word Formation",
  title: "Idioms, Spelling and Word Formation",
  oneLineDefinition:
    "Prefixes that build new words, correct spelling and the meaning of idioms.",
  whyItMatters:
    "3 questions, 3 of them EASY. These are quick marks if you have seen the word or saying before.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bitevo-prefix",
      name: "Prefixes",
      intuition:
        "A prefix is a small piece put in front of a word that changes its meaning. Only some pairs are real words, so say the new word to yourself.",
      definition:
        "- **un**: not (unfair, unable).\n" +
        "- **in, im, il, ir**: not (inactive, impossible, illegal, irregular).\n" +
        "- **dis**: not or the reverse (dislike, disobey).\n" +
        "- **mis**: wrongly (misread, misplace).\n" +
        "- **de**: down or remove (devalue, defrost).",
      table: {
        columns: ["Base word","With prefix","Meaning"],
        rows: [
          { cells: ["honest","dishonest","not honest"] },
          { cells: ["legal","illegal","against the law"] },
          { cells: ["patient","impatient","not patient"] },
          { cells: ["regular","irregular","not regular"] },
          { cells: ["lead","mislead","to guide wrongly"] },
          { cells: ["able","unable","not able"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which prefix makes the opposite of \"obey\": un, dis, in or mis?",
        steps: [
          "Say each form aloud and keep the real word.",
        ],
        answer: "dis (disobey)",
      },
      practiceSet: [
        { prompt: "Opposite of legal?", answer: "illegal" },
        { prompt: "Opposite of patient?", answer: "impatient" },
        { prompt: "Opposite of regular?", answer: "irregular" },
        { prompt: "To spell wrongly?", answer: "misspell" },
      ],
      pyqExampleId: "317875b5-165c-4117-895a-002ec8daad17",
      traps: [
        {
          title: "A prefix that means not",
          body: "Several prefixes mean \"not\", but a word accepts only one of them. \"Unpossible\" and \"inlegal\" are not words.",
        },
        {
          title: "Meaning of de",
          body: "\"De\" usually means to remove or bring down. It does not simply mean \"not\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bitevo-spelling",
      name: "Correct spelling",
      intuition:
        "Say the word slowly in syllables. A letter that is silent in speech is the one usually dropped in writing.",
      definition:
        "- **Hidden letters**: government (n before m), environment, February.\n" +
        "- **Double letters**: occurrence, committee, accommodate.\n" +
        "- **Final e**: kept before -ly (lovely, safely), usually dropped before -able (lovable, movable).\n" +
        "- **ie and ei**: i before e (believe), but after c it is ei (receive).",
      table: {
        columns: ["Correct","Common slip"],
        rows: [
          { cells: ["mischief","mischeif"] },
          { cells: ["committee","commitee"] },
          { cells: ["occurrence","occurence"] },
          { cells: ["environment","enviroment"] },
          { cells: ["receive","recieve"] },
          { cells: ["government","goverment"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which is wrongly spelt: separate, definite, neccessary or rhythm?",
        steps: [
          "Necessary has one c and two s.",
        ],
        answer: "neccessary",
      },
      practiceSet: [
        { prompt: "Correct: beleive or believe?", answer: "believe" },
        { prompt: "Correct: accomodate or accommodate?", answer: "accommodate" },
        { prompt: "Correct: goverment or government?", answer: "government" },
        { prompt: "Correct: occurrence or occurance?", answer: "occurrence" },
      ],
      pyqExampleId: "ef531508-d72c-4cef-9dc5-9d060e00ea8a",
      traps: [
        {
          title: "Spelling by sound",
          body: "A vowel that is barely spoken in the middle of a long word is often left out. Break the word into its base and ending to see it.",
        },
        {
          title: "Judging a short word too fast",
          body: "A short word such as \"toxic\" or \"lovable\" can look odd when you stare at it. Check all four options before you choose.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bitevo-idiom",
      name: "Idioms",
      intuition:
        "An idiom means something different from its words. Think of the picture it paints, then ask what it says about the person.",
      definition:
        "- **Not literal**: an option that repeats the words of the idiom is usually wrong.\n" +
        "- **Use the sentence**: who is being described, and in praise or blame?\n" +
        "- **Learn in groups**: idioms about family, effort, secrets and trouble.",
      table: {
        columns: ["Idiom","Meaning"],
        rows: [
          { cells: ["spill the beans","give away a secret"] },
          { cells: ["burn the midnight oil","work late into the night"] },
          { cells: ["once in a blue moon","very rarely"] },
          { cells: ["a blessing in disguise","good that first looked bad"] },
          { cells: ["hit the nail on the head","say exactly the right thing"] },
          { cells: ["at sea","confused"] },
        ],
      },
      selfCheckExample: {
        prompt: "\"He was completely AT SEA in the new office.\" What does it mean?",
        steps: [
          "The sentence is about an office, not a ship.",
        ],
        answer: "He was confused.",
      },
      practiceSet: [
        { prompt: "Meaning of spill the beans?", answer: "reveal a secret" },
        { prompt: "Meaning of once in a blue moon?", answer: "very rarely" },
        { prompt: "Meaning of burn the midnight oil?", answer: "work late" },
        { prompt: "Meaning of a blessing in disguise?", answer: "hidden good" },
      ],
      pyqExampleId: "2ce0c870-52db-410c-a201-2a4d33bab6b3",
      traps: [
        {
          title: "The literal reading",
          body: "An option that talks about real beans, oil or nails has taken the words at face value. Idioms are about people and actions.",
        },
        {
          title: "Right topic, wrong idea",
          body: "An option may bring in an enemy or comfort that the sentence never mentions. Keep to what is said about the person.",
        },
      ],
    },
  ],
};
