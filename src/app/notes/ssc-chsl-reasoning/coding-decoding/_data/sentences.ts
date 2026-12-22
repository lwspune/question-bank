import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RCD_SENTENCES_NOTE: SubtopicNote = {
  subtopicName: "Word-Code Sentences",
  title: "Word-Code Sentences",
  oneLineDefinition:
    "Whole words get short codes, and the codes of a sentence come in any order. A word found in two sentences takes the code found in both.",
  whyItMatters:
    "Nine questions in the bank, all EASY: seven from the 2024 shifts and two from the 2025 shifts. Six give two sentences that share one word; three need two shared words or a third sentence. These are the fastest marks in the chapter, often under 20 seconds each.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrcdse-pairs",
      name: "Two sentences that share one word",
      intuition:
        "The codes of a sentence are mixed up, so the place of a code tells you nothing. What does stay fixed is this: a word that sits in both sentences must carry the same code in both lists.",
      definition:
        "- **Find** the word that appears in both sentences.\n" +
        "- **Find** the code that appears in both code lists.\n" +
        "- **Match** them: that word has that code.\n" +
        "- A word that appears in one sentence only cannot be fixed from two sentences, because its code could be any of that sentence's leftover codes.\n" +
        "- Fast route: you never need to read the whole sentence. Spot the shared word, spot the shared code, and pick the option. The other codes do not matter.",
      authoredExample: {
        prompt:
          "In a certain code language, 'blue sky above' is written as 'ra po ki' and 'clear blue water' is written as 'mu ra te'. How is 'blue' written in that language?",
        steps: [
          "The only word in both sentences is 'blue'.",
          "The only code in both lists is 'ra': the first list is ra, po, ki and the second is mu, ra, te.",
          "So 'blue' is written as 'ra'.",
        ],
        answer: "ra",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, 'please open door' is coded as 'lt ga wo' and 'door is shut' is coded as 'fe wo nk'. What is the code for 'door'?",
        steps: [
          "'door' is the only word in both sentences.",
          "'wo' is the only code in both lists.",
          "So 'door' is coded as 'wo'.",
        ],
        answer: "wo",
      },
      practiceSet: [
        {
          prompt:
            "In a certain code language, 'fresh green tea' is written as 'mo zi pe' and 'green field here' is written as 'ku zi ab'. How is 'green' written?",
          answer: "zi",
          method: "'green' is the shared word and 'zi' the shared code.",
        },
        {
          prompt:
            "In a certain code language, 'come home early' is coded as 'ta vi sr' and 'go home now' is coded as 'sr bd qe'. What is the code for 'home'?",
          answer: "sr",
          method: "'home' is in both sentences and 'sr' is in both code lists.",
        },
        {
          prompt:
            "In a certain code language, 'big red ball' is written as 'hx lo wu' and 'red hot pan' is written as 'lo ce ny'. Can the code for 'ball' be found from these two sentences alone?",
          answer: "No",
          method: "'red' is 'lo'. That leaves 'big' and 'ball' for 'hx' and 'wu', and nothing tells them apart.",
        },
      ],
      pyqExampleId: "ffb64be8-7ce8-460c-bcb0-83a18777817a",
      traps: [
        {
          title: "Matching by position",
          body:
            "The first word does not take the first code. In a sentence coded as 'ra po ki', the first word may be 'ki'. Only a word and a code that both repeat can be matched.",
        },
        {
          title: "Fixing a word that appears only once",
          body:
            "With two sentences, a word that is in one sentence only shares that sentence's leftover codes with another word. The answer is then 'cannot be determined', not a guess.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrcdse-chains",
      name: "Two shared words, or a third sentence",
      intuition:
        "When more than one word repeats, take the repeated words out first. What is left in a sentence is the word you want, and the code left in its list is its code.",
      definition:
        "- **Two sentences with two shared words**: the two shared codes belong to those two words. The leftover word of each sentence takes the leftover code of that sentence.\n" +
        "- **Three sentences**: take each pair of sentences in turn. The word common to a pair takes the code common to that pair.\n" +
        "- **Then** cross out every word you have fixed, along with its code. The word that remains takes the code that remains.\n" +
        "- **Two-word answers**: fix each word on its own, then look for the option holding both codes, in any order.\n" +
        "- Fast route: once one code is fixed, drop every option that does not contain it. Often a single fixed code leaves only one option.",
      authoredExample: {
        prompt:
          "In a certain code language, 'tall green trees' is coded as 'vo ki ma' and 'green trees grow' is coded as 'ma su ki'. What is the code for 'grow'?",
        steps: [
          "The shared words are 'green' and 'trees'; the shared codes are 'ki' and 'ma'.",
          "Cross them out. The first sentence keeps 'tall' and the code 'vo'; the second keeps 'grow' and the code 'su'.",
          "So 'grow' is coded as 'su'.",
        ],
        answer: "su",
      },
      selfCheckExample: {
        prompt:
          "In a certain code language, 'red apple pie' is written as 'nu qa le', 'pie for lunch' is written as 'le zo bi' and 'red lunch box' is written as 'bi nu ty'. How is 'box' written?",
        steps: [
          "'red' is in the first and third sentences; their shared code is 'nu'.",
          "'lunch' is in the second and third sentences; their shared code is 'bi'.",
          "The third sentence is 'red lunch box' = 'bi nu ty'. With red and lunch crossed out, 'box' is 'ty'.",
        ],
        answer: "ty",
      },
      practiceSet: [
        {
          prompt:
            "In a certain code language, 'sun is hot' is coded as 'ko lu ra' and 'sun is up' is coded as 'ra ko me'. What is the code for 'up'?",
          answer: "me",
          method: "'sun' and 'is' share 'ko' and 'ra'; the second sentence keeps 'up' and 'me'.",
        },
        {
          prompt:
            "In a certain code language, 'cat eats fish' is written as 'pi ro du', 'fish is fresh' is written as 'du ya ke' and 'cat is sleeping' is written as 'ke pi wa'. How is 'sleeping' written?",
          answer: "wa",
          method: "'cat' is 'pi' (first and third sentences) and 'is' is 'ke' (second and third), so 'sleeping' is 'wa'.",
        },
        {
          prompt:
            "In a certain code language, 'good day sir' is coded as 'mi fo ta', 'sir please sit' is coded as 'ta jo ne' and 'good night please' is coded as 'jo mi xu'. What is the code for 'good sir'?",
          answer: "mi ta",
          method: "'good' is 'mi' (first and third sentences) and 'sir' is 'ta' (first and second).",
        },
      ],
      pyqExampleId: "1fdb95ce-5d15-44e5-9faa-329c0e10a3b6",
      traps: [
        {
          title: "A two-word option with one right code",
          body:
            "When two words are asked, an option often holds one right code and one wrong one. Fix both words before choosing; one correct code is not enough.",
        },
        {
          title: "Pairing the wrong two sentences",
          body:
            "With three sentences, a word common to sentences one and two is fixed by the codes of those two sentences only. Bringing in the third sentence's codes mixes up the count.",
        },
      ],
    },
  ],
};
