import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_AN_LETTERS_NOTE: SubtopicNote = {
  subtopicName: "Letter Analogies",
  title: "Letter Analogies",
  oneLineDefinition:
    "In a letter analogy each letter of the first group either moves a number of places in the alphabet or keeps its letter but takes a new position; do exactly the same to the third group.",
  whyItMatters:
    "Five of the twenty-nine questions, one EASY, three MODERATE and one HARD. Three move every letter (all 3 forward, all 5 back, or 1, 3 and 5 forward), and two keep the letters but change their order: each half reversed, or the word reversed and then read in odd and even places.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9anle-shift",
      name: "Moving letters forward or back",
      intuition:
        "Write the alphabet with its place numbers: A is 1, B is 2, and so on to Z, which is 26. Put the first group above the second and find how far each letter moved. Then move each letter of the third group by the same steps, in the same order.",
      definition:
        "- Every letter has a **place number**: A = 1, B = 2, ..., Z = 26.\n" +
        "- Remember **E = 5, J = 10, O = 15, T = 20, Y = 25** to find any place fast.\n" +
        "- Find the **step for each letter** separately: all the same, or a pattern such as +1, +3, +5.\n" +
        "- **Forward** adds to the place number; **back** takes away.\n" +
        "- Going past Z, **start again at A** (X + 3 = A); going back past A, carry on from Z (A − 5 = V).",
      formula: {
        label: "Moving a letter",
        latex: "\\text{new place} = \\text{old place} + \\text{step}",
        symbols: [
          { symbol: "place", meaning: "the letter's number in the alphabet, A = 1 to Z = 26" },
          { symbol: "step", meaning: "how far the matching letter of the first pair moved (back is a minus step)" },
        ],
      },
      authoredExample: {
        prompt: "GLD : JPI :: BHK : ?",
        steps: [
          "G (7) to J (10) is +3, L (12) to P (16) is +4, D (4) to I (9) is +5.",
          "Do the same to BHK: B (2) + 3 = E (5), H (8) + 4 = L (12), K (11) + 5 = P (16).",
        ],
        answer: "ELP",
      },
      selfCheckExample: {
        prompt: "PST : KNO :: WAR : ?",
        steps: [
          "Each letter moves 5 places back: P to K, S to N, T to O.",
          "W (23) − 5 = R (18); A (1) − 5 goes past A, so count on from Z to V (22); R (18) − 5 = M (13).",
        ],
        answer: "RVM",
      },
      practiceSet: [
        { prompt: "ACE : BDF :: KMO : ?", answer: "LNP", method: "Each letter moves 1 place forward." },
        { prompt: "HOT : JQV :: SUN : ?", answer: "UWP", method: "Each letter moves 2 places forward." },
        { prompt: "DOG : EQJ :: CUP : ?", answer: "DWS", method: "The steps are +1, +2, +3." },
        { prompt: "YAK : BDN :: XEN : ?", answer: "AHQ", method: "Each letter moves 3 places forward; after Z comes A." },
      ],
      pyqExampleId: "30a476a0-1f89-446f-a8ba-5264881790ba",
      traps: [
        {
          title: "Assuming every letter moves the same",
          body: "Check each letter on its own. When C goes to D, A goes to D and T goes to Y, the steps are +1, +3 and +5, not +1 for all three.",
        },
        {
          title: "Counting the starting letter as a step",
          body: "From F to A is 5 places back, not 6. Subtract the place numbers, 6 − 1 = 5, to be sure.",
        },
        {
          title: "Stopping at Z",
          body: "The alphabet goes round in a circle. W moved 5 places forward is B, because after Z the count carries on from A.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9anle-order",
      name: "Same letters in a new order",
      intuition:
        "Sometimes no letter changes at all: the same letters just sit in a new order. Number the letters of the first word by their places, read off the order of places in the second word, and take the letters of the third word in that same order.",
      definition:
        "- If the second group has **the same letters** as the first, it is a **rearrangement**.\n" +
        "- Write **1, 2, 3, ...** under the first word's letters and read the **order of places** in the second word.\n" +
        "- Common orders: the whole word **reversed**; each **half reversed** (3 2 1 6 5 4); each **pair swapped** (2 1 4 3 6 5); **odd places first**, then even places (1 3 5 2 4 6).\n" +
        "- Some questions do **two** steps, such as reverse the word and then take odd places first. Check the order on the first pair before using it.",
      formula: {
        label: "Rearranging",
        latex: "\\text{new word} = \\text{letters taken in the same order of places}",
      },
      authoredExample: {
        prompt: "PLANET : ALPTEN :: GARDEN : ?",
        steps: [
          "Number PLANET: P1, L2, A3, N4, E5, T6. ALPTEN is places 3, 2, 1, 6, 5, 4: each half of three letters written backwards.",
          "Take GARDEN in the order 3, 2, 1, 6, 5, 4: R, A, G, N, E, D.",
        ],
        answer: "RAGNED",
      },
      selfCheckExample: {
        prompt: "STREAM : MAERTS :: FOREST : ?",
        steps: ["MAERTS is STREAM written backwards, so write FOREST backwards."],
        answer: "TSEROF",
      },
      practiceSet: [
        { prompt: "CANDLE : NACELD :: MOTHER : ?", answer: "TOMREH", method: "Order 3, 2, 1, 6, 5, 4: each half reversed." },
        { prompt: "FRIEND : DNEIRF :: SCHOOL : ?", answer: "LOOHCS", method: "The whole word reversed." },
        { prompt: "WINTER : IWTNRE :: GARDEN : ?", answer: "AGDRNE", method: "Order 2, 1, 4, 3, 6, 5: each pair swapped." },
        { prompt: "ORANGE : OAGRNE :: PLANET : ?", answer: "PAELNT", method: "Odd places (1, 3, 5) first, then even places (2, 4, 6)." },
      ],
      pyqExampleId: "7e069047-ece3-49f9-8a7a-7e402c40a13a",
      traps: [
        {
          title: "Copying letters instead of places",
          body: "Copy the order of places (1st, 2nd, 3rd ...), not the letters themselves. The third word has different letters, so only the places carry over.",
        },
        {
          title: "Taking a two-step change for one step",
          body: "If no simple order fits, try writing the word backwards first and then taking the odd places followed by the even places. Test the order on the first pair before using it.",
        },
        {
          title: "Checking only the first letters",
          body: "Several options can begin with the right letters. Build the whole answer from the order of places and then match every letter.",
        },
      ],
    },
  ],
};
