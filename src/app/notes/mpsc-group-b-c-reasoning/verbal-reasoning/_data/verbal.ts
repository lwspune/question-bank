import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_VR_VERBAL_NOTE: SubtopicNote = {
  subtopicName: "Codes, Relations and Statements",
  title: "Codes, Relations and Statements",
  oneLineDefinition:
    "Crack letter shifts and word codes by comparing what two lines share, trace a relation or a walk on paper, and judge what a statement does and does not prove.",
  whyItMatters:
    "Twenty-three questions in the bank: twelve are letter, number and word codes, nine test statements, assumptions and conclusions, and two are a relation and a walk.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgvrco-code",
      name: "Letter shifts and word codes",
      intuition:
        "A code (सांकेतिक भाषा) either moves each letter by a fixed step, swaps it for its opposite letter, or gives each word its own code word. Line the word up against its code and the rule shows.",
      definition:
        "1. **Letter shift:** write the positions (A = 1 to Z = 26) of the word and its code. A constant difference is the shift; past Z, wrap round to A.\n" +
        "2. **Opposite letters:** a letter and its code add to 27 (A and Z, B and Y, S and H).\n" +
        "3. **Word codes:** a word that appears in two sentences takes the code that appears in both. Strike out matched pairs until one is left.\n" +
        "4. **Number codes in scrambled order:** match words by length and by repeated letters first; a word with a letter twice needs a code with a digit twice.\n" +
        "- **Letter analogies:** apply the same shift to each letter of the second pair.\n" +
        "- **Codes joined into one string:** split the string into equal chunks, one per word.",
      authoredExample: {
        prompt: "In a code, 'blue sky above' is 'ta ni po', 'sky is clear' is 'ra po ke', and 'clear blue water' is 'ke ta lu'. What is the code for 'above'?",
        steps: [
          "'sky' is in lines 1 and 2, and 'po' is the only code in both: sky = po.",
          "'blue' is in lines 1 and 3, and 'ta' is in both: blue = ta.",
          "Line 1 is left with 'above' and 'ni'.",
        ],
        answer: "ni",
      },
      selfCheckExample: {
        prompt: "If GARDEN is written as TZIWVM, how is FLOWER written?",
        steps: ["G and T add to 7 + 20 = 27: each letter is its opposite.", "F→U, L→O, O→L, W→D, E→V, R→I."],
        answer: "UOLDVI",
      },
      practiceSet: [
        { prompt: "If BOOK is written as DQQM, how is PAGE written?", answer: "RCIG", method: "Each letter moves 2 forward." },
        { prompt: "Complete the analogy: CEGI : HJLN :: KMOQ : ?", answer: "PRTV", method: "Each letter moves 5 forward." },
      ],
      pyqExampleId: "20a6156b-5e29-4504-b824-e05c4e1b7325",
      traps: [
        {
          title: "Forgetting to wrap past Z",
          body: "Four steps after X is B, not a letter beyond Z. Count round the alphabet as a circle.",
        },
        {
          title: "Taking a code from a single line",
          body: "A word's code is fixed only by a line it shares with another. A code read off one line alone could belong to any of its words.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgvrco-logic",
      name: "Statements, assumptions and conclusions",
      intuition:
        "A conclusion (निष्कर्ष) must follow from the statement (विधान) and nothing else. An assumption is what the speaker must already believe for the statement to make sense. Neither is about what is true in the world.",
      definition:
        "- **Conclusion:** follows only if the statement forces it. Words like 'all', 'only', 'never' in a conclusion usually go further than the statement and fail.\n" +
        "- **Assumption:** is implicit if the statement would be pointless without it. Ask: if this were false, would the speaker still say this?\n" +
        "- **Syllogism:** draw the Venn diagram. 'All A are B' puts A inside B; 'some B are C' makes them overlap. A conclusion holds only if it is true in every drawing that fits.\n" +
        "- **Two statements that prove a third:** find the pair that links the subject to the claim with no gap.\n" +
        "- **Essential element:** the thing without which the word cannot exist (an iceberg needs ice, not a sea).",
      authoredExample: {
        prompt: "Statement: Regular reading improves vocabulary. Conclusions: I. People with a good vocabulary all read regularly. II. Watching films harms vocabulary. Which follows?",
        steps: [
          "I reverses the statement: reading leads to vocabulary, not the other way round. It does not follow.",
          "II talks about films, which the statement never mentions. It does not follow.",
          "Neither conclusion follows.",
        ],
        answer: "Neither I nor II",
      },
      selfCheckExample: {
        prompt: "All doctors are graduates. Some graduates are singers. Does 'some doctors are singers' follow?",
        steps: ["Draw doctors inside graduates, and singers overlapping graduates.", "The singers can overlap the graduates outside the doctors' circle.", "So it is possible but not certain."],
        answer: "No, it does not follow",
      },
      practiceSet: [
        { prompt: "Statement: 'Book your seats early, the hall fills fast.' Is it assumed that people want seats in the hall?", answer: "Yes, it is implicit", method: "Without that, the advice would be pointless." },
        { prompt: "What is essential for a 'library': books, silence or a librarian?", answer: "Books", method: "A library can exist without the others." },
      ],
      pyqExampleId: "d46df302-76ee-4e1f-90fb-d5d7d72f116c",
      traps: [
        {
          title: "Using what you know",
          body: "A conclusion can be true in real life and still not follow. Judge it only by the statement given.",
        },
        {
          title: "Reversing 'all'",
          body: "'All A are B' does not give 'all B are A'. Turning the statement round is the most common wrong conclusion.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgvrco-tree",
      name: "A relation and a walk on paper",
      intuition:
        "Family relations (नातेसंबंध) and walks with turns both go wrong in the head and right on paper. Draw the tree or the path, step by step.",
      definition:
        "- **Relations:** one generation per line, men and women marked. A nephew's uncle who is not the father's brother is the mother's brother, the father's brother-in-law.\n" +
        "- **Walks:** start with the direction faced. A left turn while facing west points south; a right turn points north.\n" +
        "- At the end, total the moves east-west and north-south, and use Pythagoras if the path is not straight back.",
      authoredExample: {
        prompt: "Facing east, Ravi walks 6 m, turns right and walks 4 m, turns right again and walks 10 m. How far is he from the start, and in which direction?",
        steps: [
          "6 m east, then right (south) 4 m, then right (west) 10 m.",
          "East-west: 6 − 10 = 4 m west. North-south: 4 m south.",
          "Distance √(16 + 16) = 4√2 m, to the south-west.",
        ],
        answer: "4√2 m, south-west",
      },
      selfCheckExample: {
        prompt: "Meena's father has one brother, Sunil. What is Sunil to Meena's mother?",
        steps: ["Sunil is the husband's brother.", "He is Meena's mother's brother-in-law."],
        answer: "Brother-in-law",
      },
      practiceSet: [
        { prompt: "Facing north, a man turns left, then left again, then right. Which way does he face?", answer: "West", method: "North → west → south → west." },
      ],
      pyqExampleId: "92c4a9f3-c078-4826-be26-93c92c4af4e5",
      traps: [
        {
          title: "Turning by the page, not by the walker",
          body: "Left and right depend on the way the walker faces at that moment, not on left and right of the page.",
        },
        {
          title: "Uncle means the father's brother",
          body: "An uncle can be on either side. If the father has no brother, the uncle is the mother's brother.",
        },
      ],
    },
  ],
};
