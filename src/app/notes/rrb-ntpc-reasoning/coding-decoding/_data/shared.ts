import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RCD_SHARED_NOTE: SubtopicNote = {
  subtopicName: "One Shared Letter or Word",
  title: "One Shared Letter or Word",
  oneLineDefinition:
    "When two coded words share exactly one letter, that letter takes the one digit their two codes share. The same holds for two sentences that share one word.",
  whyItMatters:
    "Sixteen questions in the bank, all EASY: eleven pairs of four-letter words with one letter in common, and five pairs of three-word sentences with one word in common. Once you trust the rule each takes one look, and the seconds you save go to the Maths in the same section.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrcdsh-letter",
      name: "One shared letter takes the one shared digit",
      intuition:
        "In these codes the digits are **shuffled**: the first digit need not belong to the first letter. What never changes is that a letter keeps **the same digit in every word**. So a letter that sits in both words must have its digit in both codes. If the words share one letter and the codes share one digit, those two belong together, wherever they stand.",
      definition:
        "- Write the two words one above the other and find the **one letter** they both contain.\n" +
        "- Look at the two codes and find the **one digit** they both contain.\n" +
        "- That letter is coded as that digit. Its place in the word and the digit's place in the code do not matter.\n" +
        "- Every other letter is in one word only, so its digit is in one code only. A digit printed in just one code can never be the answer for the shared letter.",
      authoredExample: {
        prompt:
          "In a certain code language, 'PINK' is coded as '2734' and 'LAMP' is coded as '6817'. What is the code for 'P'?",
        steps: [
          "Letters of PINK: P, I, N, K. Letters of LAMP: L, A, M, P. The only letter in both is P.",
          "Digits of 2734: 2, 7, 3, 4. Digits of 6817: 6, 8, 1, 7. The only digit in both is 7.",
          "So P is coded as 7, even though P is first in PINK and 7 is second in its code.",
        ],
        answer: "7",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, 'GOLD' is coded as '5926' and 'SHED' is coded as '4819'. What is the code for 'D'?",
        steps: [
          "The only letter in both words is D.",
          "The only digit in both 5926 and 4819 is 9.",
          "So D is coded as 9.",
        ],
        answer: "9",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, 'BEND' is coded as '4176' and 'DUSK' is coded as '3926'. What is the code for 'D'?",
          answer: "6",
          method: "D is the only shared letter and 6 the only shared digit.",
        },
        {
          prompt: "In a certain code language, 'WOLF' is coded as '1857' and 'FISH' is coded as '3792'. What is the code for 'F'?",
          answer: "7",
          method: "F is in both words; 7 is in both codes.",
        },
        {
          prompt: "In a certain code language, 'MARK' is coded as '6249' and 'TUBA' is coded as '3418'. What is the code for 'A'?",
          answer: "4",
          method: "A is the only shared letter and 4 the only shared digit.",
        },
        {
          prompt: "In a certain code language, 'CLAY' is coded as '5317' and 'YOGI' is coded as '8276'. What is the code for 'Y'?",
          answer: "7",
          method: "Y is in both words; 7 is in both codes.",
        },
      ],
      pyqExampleId: "74d79152-053e-4663-b362-72ed2e4caccd",
      traps: [
        {
          title: "Matching by place in the word",
          body:
            "The digits are shuffled, so the letter's place tells you nothing. In 'PINK' coded '2734', P is first but its code is 7. Only the digit that both codes share belongs to the shared letter.",
        },
        {
          title: "Picking a digit that is in only one code",
          body:
            "The wrong options are usually digits from just one of the two codes. A letter in both words needs a digit in both codes, so check each option against both codes before you mark it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrcdsh-sentence",
      name: "One shared word takes the one shared code",
      intuition:
        "The same rule, one size up. Each word of a sentence has a short code such as 'tr' or 'ga', and the codes are written in any order. A word in both sentences must have its code in both coded lines, so the one shared word goes with the one shared code.",
      definition:
        "- Find the **word** that both sentences contain.\n" +
        "- Find the **code** that both coded lines contain.\n" +
        "- That word has that code. The code's place in the line is no guide.\n" +
        "- A word that is in only one sentence cannot be fixed from two sentences. You only know it is one of the codes left in its own line: in 'birds fly high' coded 'mo ke tr' with 'high' = 'tr', 'birds' and 'fly' are 'mo' and 'ke' in some order.",
      authoredExample: {
        prompt:
          "In a certain code language, 'birds fly high' is coded as 'mo ke tr' and 'high wall stands' is coded as 'tr zu np'. How is 'high' coded?",
        steps: [
          "The only word in both sentences is 'high'.",
          "The only code in both lines is 'tr'.",
          "So 'high' is coded as 'tr'.",
        ],
        answer: "tr",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, 'rain makes mud' is coded as 'ox vi ga' and 'mud on shoes' is coded as 'ga ye lb'. How is 'mud' coded?",
        steps: ["'mud' is the only word in both sentences.", "'ga' is the only code in both lines, so 'mud' is 'ga'."],
        answer: "ga",
      },
      practiceSet: [
        {
          prompt: "In a certain code language, 'red rose blooms' is coded as 'ke ul sa' and 'blooms in spring' is coded as 'ri sa po'. How is 'blooms' coded?",
          answer: "sa",
        },
        {
          prompt: "In a certain code language, 'eat fresh fruit' is coded as 'mn to qe' and 'buy fresh bread' is coded as 'qe wy hz'. How is 'fresh' coded?",
          answer: "qe",
        },
        {
          prompt: "In a certain code language, 'trains run late' is coded as 'pk ow ju' and 'buses run fast' is coded as 'ow ix ba'. How is 'run' coded?",
          answer: "ow",
        },
        {
          prompt:
            "In a certain code language, 'big blue sky' is coded as 'ra mi to' and 'sky looks clear' is coded as 'to ve ny'. Can the code for 'blue' be found from these two sentences alone?",
          answer: "No. 'sky' is 'to', so 'big' and 'blue' are 'ra' and 'mi' in some order, and nothing says which.",
        },
      ],
      pyqExampleId: "9e77c4d7-a1f3-4524-85fa-d453b8f4afd3",
      traps: [
        {
          title: "Pairing codes with words by position",
          body:
            "In 'birds fly high' coded 'mo ke tr', 'birds' need not be 'mo'. The codes are shuffled, so only the code found in both lines can be tied to a word.",
        },
        {
          title: "Fixing a word that is in only one sentence",
          body:
            "With two sentences, a word that appears once can only be narrowed to the codes left in its line. Fixing it needs a third sentence that shares that word, so do not mark a guess between the two codes left.",
        },
      ],
    },
  ],
};
