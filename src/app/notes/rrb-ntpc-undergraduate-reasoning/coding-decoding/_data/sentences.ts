import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RCD_SENTENCES_NOTE: SubtopicNote = {
  subtopicName: "Word-Code Sentences",
  title: "Word-Code Sentences",
  oneLineDefinition:
    "Each word of a sentence gets its own code, the codes are printed in a shuffled order, and a word that two sentences share is known by the code that their two codes share.",
  whyItMatters:
    "Twenty-six questions in the bank, all EASY. Every one gives two sentences of three words that share exactly one word, and asks for the code of that word. Once the method is fixed you only need to look at the codes, so these are the quickest marks in the Reasoning section.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurcdse-mixed",
      name: "Codes come in a shuffled order",
      intuition:
        "A coded sentence is a set of word codes, not a translation read left to right. Each word keeps one code wherever it appears, but the codes are printed in any order. So the place of a code tells you nothing. The only clue you can trust is which words, and which codes, two sentences have in common.",
      definition:
        "1. Every word has **one** code, and it is the same code in every sentence that uses the word.\n" +
        "2. The codes are **shuffled**. The first code printed is not the code of the first word.\n" +
        "3. A word shared by two sentences must take a code shared by their two codes.\n" +
        "4. A word in only one sentence is fixed only when it is the **last unplaced word** of its sentence.\n" +
        "5. If two words are shared and two codes are shared, each word is one of those two codes, and the two sentences cannot say which.",
      authoredExample: {
        prompt:
          "In a certain code language, 'blue sky above' is coded as 'ra tu me' and 'green sky below' is coded as 'po me ka'. Can the code for 'blue' be found?",
        steps: [
          "The only word in both sentences is sky, and the only code in both is me. So sky = me.",
          "In the first sentence, blue and above are left, with the codes ra and tu.",
          "Nothing in the two sentences separates blue from above, so blue could be either.",
        ],
        answer: "No. 'blue' is 'ra' or 'tu', and these two sentences cannot decide which.",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, 'hot milk please' is coded as 'zi du fo' and 'cold milk please' is coded as 'fo ga zi'. What can be said about the code for 'milk'?",
        steps: [
          "Two words are shared (milk and please) and two codes are shared (zi and fo).",
          "So milk is zi or fo, and cold, the only word left in the second sentence, is ga.",
        ],
        answer: "'milk' is either 'zi' or 'fo'.",
      },
      practiceSet: [
        {
          prompt: "In a coded sentence, is the first code always the code of the first word?",
          answer: "No. The codes are printed in a shuffled order.",
        },
        {
          prompt:
            "In a certain code language, 'open the door' is coded as 'ke wa lo' and 'close the door' is coded as 'lo ni ke'. What is the code for 'close'?",
          answer: "ni",
          method: "'the' and 'door' take ke and lo between them, so close is the one code left in its sentence.",
        },
        {
          prompt: "In a certain code language, 'tall tree' is coded as 'su ve' and 'tall man' is coded as 've bo'. What is the code for 'tree'?",
          answer: "su",
          method: "tall = ve, the shared code, so tree takes the other code of its sentence.",
        },
        {
          prompt:
            "In a certain code language, 'pen box lid' is coded as 'mo ta wi' and 'pen cup lid' is coded as 'wi re mo'. What is the code for 'box'?",
          answer: "ta",
        },
      ],
      traps: [
        {
          title: "Pairing words and codes by place",
          body:
            "The second word of a sentence is not the second code. The codes are shuffled on purpose, so a pairing made by position is a guess that is usually wrong.",
        },
        {
          title: "Fixing a word that is not the last one left",
          body:
            "When a sentence still has two unplaced words and two unplaced codes, neither word can be fixed. Only the last unplaced word of a sentence takes the last unplaced code.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurcdse-common",
      name: "One shared word, one shared code",
      intuition:
        "Two sentences that share exactly one word must share exactly one code, because every other word appears once and brings its own code. So the code printed in both codes is the answer, and you can find it without reading the words at all.",
      definition:
        "1. Find the word printed in **both** sentences. It is the word the question asks about.\n" +
        "2. Find the code printed in **both** codes. Compare whole codes: 'pk' and 'pr' share a letter but are two different codes.\n" +
        "3. The shared word takes the shared code.\n" +
        "4. **Option check:** each wrong option is a code printed in only one sentence, so it belongs to a word that only that sentence has.\n" +
        "5. **Fast route:** look at the two codes alone, spot the code printed twice, and tick it. A few seconds of the roughly 54 seconds a question that RRB allows.",
      authoredExample: {
        prompt:
          "In a certain code language, 'river flows fast' is coded as 'ko lu ze' and 'fast car stops' is coded as 'ze ib wo'. How is 'fast' coded?",
        steps: [
          "'fast' is the only word in both sentences.",
          "The codes ko lu ze and ze ib wo have one code in common: ze.",
          "So fast = ze. (river, flows, car and stops each appear once, so their codes cannot be fixed.)",
        ],
        answer: "ze",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, 'paint the wall' is coded as 'de qa ri' and 'wall clock ticks' is coded as 'nu ri sa'. How is 'wall' coded?",
        steps: ["'wall' is the only shared word and ri is the only shared code."],
        answer: "ri",
      },
      practiceSet: [
        {
          prompt:
            "In a certain code language, 'sweet mango juice' is coded as 'fe ok tu' and 'juice cup full' is coded as 'tu go ya'. How is 'juice' coded?",
          answer: "tu",
        },
        {
          prompt:
            "In a certain code language, 'big black bag' is coded as 'ha hi lo' and 'bag strap torn' is coded as 'xo hi ne'. How is 'bag' coded?",
          answer: "hi",
          method: "ha and hi share the letter h, but only hi is printed whole in both codes.",
        },
        {
          prompt:
            "In a certain code language, 'early bird sings' is coded as 'pk zn ow' and 'owl sings late' is coded as 'qe ow tb'. How is 'sings' coded?",
          answer: "ow",
        },
        {
          prompt: "Two coded sentences share exactly one word. How many codes do their two codes share?",
          answer: "One: the code of that shared word.",
        },
      ],
      pyqExampleId: "4413a32b-0dbe-43ad-b9bd-57efded5a929",
      traps: [
        {
          title: "Matching codes by one letter",
          body:
            "Two-letter codes such as 'ya' and 'yo' begin with the same letter but are different codes. Match a code only when both its letters are printed in both sentences' codes.",
        },
        {
          title: "Choosing a code printed only once",
          body:
            "A code that appears in only one sentence's code belongs to a word that only that sentence has. It can never be the code of the shared word.",
        },
        {
          title: "Looking for the word inside its code",
          body:
            "The codes are arbitrary letter pairs. A code that happens to share a letter with the word, or looks like a short form of it, proves nothing; only sharing between the two sentences does.",
        },
      ],
    },
  ],
};
