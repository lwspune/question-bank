import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RSE_COUNTING_NOTE: SubtopicNote = {
  subtopicName: "Counting in Letter, Number and Symbol Series",
  title: "Counting in Letter, Number and Symbol Series",
  oneLineDefinition:
    "Walk along the printed row once, stop at every item of the kind asked, and count it only when the item on its left and the item on its right both fit the rule.",
  whyItMatters:
    "Forty-nine questions in the bank, at least one in 31 of the 32 shifts: twenty-five EASY and twenty-four MODERATE. Twenty-two use a row of letters split into vowels and consonants, seventeen a row of digits split into odd and even, and ten bring in perfect squares or cubes. There is no rule to discover here. Marks are lost to a skipped item or a misread neighbour, so the whole skill is one careful pass done the same way every time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurseco-letters",
      name: "Vowels and consonants with given neighbours",
      intuition:
        "Every question names three things: the letter you count, what must stand just before it, and what must stand just after it. Think of it as hunting for a three-letter pattern such as consonant, vowel, consonant, and counting the middle letter each time the pattern appears.",
      definition:
        "- **Vowels:** A, E, I, O, U. Every other letter is a **consonant**, and that includes Y.\n" +
        "- **Preceded by** means the letter on the left; **followed by** means the letter on the right, since the row is read from left to right.\n" +
        "- **The ends never count:** the first letter has nothing before it and the last has nothing after it.\n" +
        "- **Method:** mark every letter of the counted kind, test its left neighbour, then its right neighbour, and keep a tally of the ones that pass both.\n" +
        "- **Speed move:** start from the rarer kind. A row of about twenty letters holds only four to seven vowels, so when vowels are counted, test those few; when consonants between vowels are counted, start from each vowel and look one step to its right.\n" +
        "- **Record each pass as a triple** (M U R) so a second look takes two seconds.",
      authoredExample: {
        prompt:
          "In the row B A K O T E E M U R I S Y O P (read left to right), how many vowels are immediately preceded by a consonant and immediately followed by a consonant?",
        steps: [
          "The vowels are A, O, E, E, U, I and O. Only these can be counted.",
          "B A K: yes. K O T: yes. T E E: no, a vowel follows. E E M: no, a vowel comes before.",
          "M U R: yes. R I S: yes. Y O P: yes, because Y is a consonant.",
          "Five vowels pass both tests.",
        ],
        answer: "5",
      },
      selfCheckExample: {
        prompt:
          "In the row G U O N S I T A R E E L (read left to right), how many consonants are immediately preceded by a vowel and immediately followed by a vowel?",
        steps: [
          "G is first, so it cannot count. N has O before it but S after it. S has N before it.",
          "T sits in I T A: counts. R sits in A R E: counts. L is last.",
        ],
        answer: "2",
      },
      practiceSet: [
        {
          prompt:
            "In the row K E L M O P A Q, how many consonants are immediately preceded by a consonant and immediately followed by a vowel?",
          answer: "1",
          method: "Only M fits: L before it, O after it.",
        },
        {
          prompt: "In these counting questions, is Y treated as a vowel or as a consonant?",
          answer: "A consonant",
        },
        {
          prompt:
            "In the row A B E C I D, how many vowels are immediately preceded by a consonant and immediately followed by a consonant?",
          answer: "2",
          method: "B E C and C I D. The first A has nothing before it.",
        },
        {
          prompt: "Can the first letter of a row be counted when the rule names the letter before it?",
          answer: "No: nothing stands before the first letter.",
        },
      ],
      pyqExampleId: "1058ea1c-425a-4426-97c3-bf1dab4e5c37",
      traps: [
        {
          title: "Calling Y a vowel",
          body:
            "Y is a consonant in these questions. In Q U Y the U sits between two consonants and counts; read Y as a vowel and you lose it.",
        },
        {
          title: "Counting the wrong letter of the triple",
          body:
            "In 'a consonant preceded by a vowel', the consonant is the one you count and the vowel stands on its left. Counting the vowels instead gives a different number that is usually printed as an option.",
        },
        {
          title: "Giving the end letters a neighbour they do not have",
          body:
            "The first and the last letters of the row have only one neighbour, so they can never satisfy a rule about both sides.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurseco-digits",
      name: "Odd and even digits with given neighbours",
      intuition:
        "Once each digit is labelled odd or even, the numbers themselves no longer matter. The row becomes a string of two symbols, and the question asks how many times one three-symbol pattern appears.",
      definition:
        "- **Even digits:** 0, 2, 4, 6, 8. **Odd digits:** 1, 3, 5, 7, 9.\n" +
        "- **Relabel first:** write O or E under each digit. 4 7 3 8 becomes E O O E.\n" +
        "- **Count the middle of each matching triple.** Triples may overlap: in 1 3 5 7 the pattern odd, odd, odd appears twice, around 3 and around 5.\n" +
        "- **The ends never count**, exactly as with letters.\n" +
        "- **Speed move:** when the options say 'More than two', you may stop as soon as you have found three. When they are close numbers such as 9, 11 and 13, count to the end and then count again.",
      authoredExample: {
        prompt:
          "In the row 4 7 3 8 1 5 6 2 9 9 4 3, how many odd digits are immediately preceded by an odd digit and immediately followed by an even digit?",
        steps: [
          "Labels: E O O E O O E E O O E O. The pattern wanted is O O E, counting the middle O.",
          "7 3 8: the 3 counts. 1 5 6: the 5 counts. 9 9 4: the second 9 counts.",
          "The 7 has 4 before it, the 1 has 8 before it, the first 9 has 2 before it, and the last 3 has nothing after it.",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt:
          "In the row 2 6 4 1 8 8 8 3 0 2 6 7, how many even digits are immediately preceded by an even digit and immediately followed by an even digit?",
        steps: [
          "Look only where three even digits stand together: 2 6 4, 8 8 8 and 0 2 6.",
          "The middles are 6, the second 8 and 2. Three digits.",
        ],
        answer: "3",
      },
      practiceSet: [
        {
          prompt: "In the row 5 2 7 4 9 6, how many odd digits have an even digit immediately before and after them?",
          answer: "2",
          method: "2 7 4 and 4 9 6.",
        },
        { prompt: "Is 0 an odd digit or an even digit?", answer: "Even" },
        {
          prompt: "In the row 1 3 5 7 9, how many odd digits have an odd digit immediately before and after them?",
          answer: "3",
          method: "3, 5 and 7; the end digits 1 and 9 cannot count.",
        },
        {
          prompt:
            "In the row 8 1 6 3 4 5, how many even digits are immediately preceded by an odd digit and immediately followed by an odd digit?",
          answer: "2",
          method: "1 6 3 and 3 4 5.",
        },
      ],
      pyqExampleId: "258fc3e6-7512-4421-b2a0-0886c585f34d",
      traps: [
        {
          title: "Missing triples that overlap",
          body:
            "In 3 5 7 1 the pattern odd, odd, odd appears around 5 and again around 7. Each middle digit is counted once, even when the triples share digits.",
        },
        {
          title: "Swapping 'preceded' and 'followed'",
          body:
            "Preceded by means the digit to the left. In 6 3 5, the 3 is preceded by an even digit and followed by an odd one; reading it the other way round reverses the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurseco-squares",
      name: "Perfect squares and perfect cubes as neighbours",
      intuition:
        "Squares and cubes add a second label on top of odd and even. A digit can carry two labels at once, so the safe way is to mark the rare label first and then test the rest of the rule from there.",
      definition:
        "- **Single-digit perfect squares:** 0, 1, 4, 9. **Single-digit perfect cubes:** 0, 1, 8. The questions remind you that 1 counts.\n" +
        "- **Two labels at once:** 4 is even and a square; 9 is odd and a square; 8 is even and a cube; 1 is odd, a square and a cube.\n" +
        "- **Method:** circle every square (or cube) in the row; they are few. Look one step to the right of each and test the digit there, then the digit after that.\n" +
        "- **When the square is the follower** ('followed by a perfect square'), circle the squares and look one step to their left instead.",
      authoredExample: {
        prompt:
          "In the row 3 4 6 5 9 2 7 1 8 3 4 2 1, how many even digits are immediately preceded by a perfect square and immediately followed by an odd digit? (1 is a perfect square.)",
        steps: [
          "Squares: 4 (2nd), 9 (5th), 1 (8th), 4 (11th) and 1 (13th).",
          "4 6 5: 6 is even and 5 is odd, counts. 9 2 7: counts. 1 8 3: counts. 4 2 1: counts.",
          "The last 1 has nothing after it. Four digits.",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt:
          "In the row 8 1 5 2 8 3 6 8 7 1 9, how many odd digits are immediately preceded by a perfect cube and immediately followed by an odd digit? (1 and 8 are perfect cubes.)",
        steps: [
          "Cubes: 8, 1, 8, 8, 1. Test the digit after each: 8 1 5 counts (1 is odd, 5 is odd). 1 5 2 fails. 8 3 6 fails. 8 7 1 counts. 1 9 has nothing after the 9.",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Which single digits are perfect squares?", answer: "0, 1, 4 and 9" },
        { prompt: "Which single digits are perfect cubes?", answer: "0, 1 and 8" },
        {
          prompt:
            "In the row 2 9 4 3 1 6 5, how many even digits are immediately preceded by a perfect square and immediately followed by an odd digit? (1 is a perfect square.)",
          answer: "2",
          method: "9 4 3 and 1 6 5.",
        },
        { prompt: "Is 9 an odd digit, a perfect square, or both?", answer: "Both" },
      ],
      pyqExampleId: "057a4956-15ed-45b9-b687-5e9203cd5f08",
      traps: [
        {
          title: "Leaving out 1",
          body:
            "1 is a perfect square and a perfect cube. In a row with many 1s, skipping them usually removes one or two qualifying digits.",
        },
        {
          title: "Calling 8 a perfect square",
          body: "8 is a cube (2 × 2 × 2), not a square. The single-digit squares are only 0, 1, 4 and 9.",
        },
        {
          title: "Refusing a square because it is odd",
          body:
            "9 is odd, but it is still a perfect square. When the rule asks for a square before the counted digit, 9 qualifies whatever the odd and even labels say.",
        },
      ],
    },
  ],
};
