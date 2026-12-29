import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_PC_ARRANGEMENTS_NOTE: SubtopicNote = {
  subtopicName: "Arrangements with Conditions",
  title: "Arrangements with Conditions",
  oneLineDefinition:
    "Counting words, numbers and seatings when some places are fixed, some letters repeat, or zero cannot come first.",
  whyItMatters:
    "4 questions, 3 of them MODERATE. Fill the places with a condition first and multiply the choices.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmpc-places",
      name: "Fixed places, groups and even numbers",
      intuition:
        "Draw a box for each place and write the number of choices inside. Multiply the boxes. If one box has a condition, fill it first, because later choices depend on it.",
      definition:
        "- Arrange \\(r\\) of \\(n\\) different things: \\(^nP_r=\\dfrac{n!}{(n-r)!}\\).\n" +
        "- A number cannot begin with 0.\n" +
        "- An even number ends in an even digit. If 0 is among the digits, split: ends in 0, or ends in another even digit.\n" +
        "- Two groups with separate places: count each group and multiply.\n" +
        "- Different people in numbered chairs: order matters, so use \\(P\\), not \\(C\\).",
      formula: {
        label: "Arrangements of r from n",
        latex: "{}^nP_r=\\dfrac{n!}{(n-r)!}",
      },
      authoredExample: {
        prompt: "How many 3-digit even numbers can be made from 0, 1, 4, 5 without repetition?",
        steps: [
          "Ends in 0: \\(3\\times2=6\\).",
          "Ends in 4: first digit 1 or 5, then 2 choices for the middle: \\(2\\times2=4\\).",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt: "Two girls choose from chairs 1 to 5, and then three boys choose from chairs 6 to 9. In how many ways can they sit?",
        steps: [
          "\\(^5P_2\\times{}^4P_3\\).",
          "\\(20\\times24\\).",
        ],
        answer: "480",
      },
      practiceSet: [
        { prompt: "\\(^7P_2\\)?", answer: "42" },
        { prompt: "3-digit numbers from 5, 6, 7 without repetition?", answer: "6" },
        { prompt: "2-digit numbers from 0, 5, 6, 7 without repetition?", answer: "9" },
        { prompt: "4 people in 4 of 5 numbered chairs?", answer: "120" },
      ],
      pyqExampleId: "2f38cc50-da40-40f2-9637-aaad869990a5",
      traps: [
        {
          title: "Zero in front",
          body: "\\(0132\\) is not a four-digit number. When the last digit is 2, the first digit has only two choices.",
        },
        {
          title: "P or C for chairs",
          body: "Three different women on three numbered chairs can change places. So it is \\(^6P_3\\). KEA later accepted a second option for this question as well, but the arrangement count is the correct one.",
        },
        {
          title: "Do not split the easy case",
          body: "When 0 is in the last place, it is used up. The other digits then have no restriction, so no further split is needed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmpc-letters",
      name: "Repeated letters and dictionary order",
      intuition:
        "If two letters are the same, exchanging them gives the same word. So the plain count is too large by 2!. In a dictionary, words come in blocks by first letter, and each block has the same size when all letters differ.",
      definition:
        "- \\(n\\) letters with one letter \\(p\\) times and another \\(q\\) times: \\(\\dfrac{n!}{p!\\,q!}\\).\n" +
        "- Fix the given letters first. Then look for repeats among the letters that are left.\n" +
        "- Dictionary order: put the letters in alphabetical order. \\(n\\) different letters give blocks of \\((n-1)!\\) words.\n" +
        "- To find the \\(k\\)th word, take away full blocks until \\(k\\) is inside one.",
      formula: {
        label: "Arrangements with repeats",
        latex: "\\dfrac{n!}{p!\\,q!}",
      },
      authoredExample: {
        prompt: "In how many ways can the letters of BANANA be arranged so that the word starts with B?",
        steps: [
          "Left: A, N, A, N, A, which are 5 letters.",
          "A three times and N twice: \\(\\dfrac{5!}{3!\\,2!}\\).",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt: "The letters of LAMP are arranged as in a dictionary. Find the 8th word.",
        steps: [
          "Order: A, L, M, P. Words with A: 1 to 6.",
          "The 7th is LAMP and the 8th is LAPM.",
        ],
        answer: "LAPM",
      },
      practiceSet: [
        { prompt: "Arrangements of LEVEL?", answer: "30" },
        { prompt: "Arrangements of 2, 2, 5, 5?", answer: "6" },
        { prompt: "Words from COLD that begin with D?", answer: "6" },
        { prompt: "First dictionary word from the letters of TEAM?", answer: "AEMT" },
      ],
      pyqExampleId: "df420cf1-84a3-4c93-8aa9-0a012871a1da",
      traps: [
        {
          title: "Digits repeat too",
          body: "In KCET 2025 the two 2s are the same character. With K and 5 fixed, six characters are left, and \\(6!\\) must be divided by \\(2!\\). The option 720 forgets this.",
        },
        {
          title: "Repeats among what is left",
          body: "A letter that is already fixed no longer repeats. If one of the two 2s had been fixed, there would be nothing to divide by.",
        },
        {
          title: "Alphabetical, not as printed",
          body: "For MASK the order is A, K, M, S. Three full blocks of 6 end at 18, so the 19th word is the first one that begins with S.",
        },
      ],
    },
  ],
};
