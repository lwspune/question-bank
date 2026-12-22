import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RAN_REARRANGE_NOTE: SubtopicNote = {
  subtopicName: "Letter Rearrangement",
  title: "Letter Rearrangement",
  oneLineDefinition:
    "In letter rearrangement the letters themselves never change, only their order, so the rule is a move such as a rotation, a swap or a reversal.",
  whyItMatters:
    "Twelve questions in the bank, seven of them MODERATE. Every one is a triad of four-letter words such as LAMP, AMPL, MPLA, and the whole skill is naming each move, or writing it as position numbers, so that it can be copied to a word with different letters.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruranre-moves",
      name: "Rotations, swaps and reversal",
      intuition:
        "Most moves have a plain name: send the first letter to the end, bring the last letter to the front, swap two letters, swap the halves, or write the word backwards. Name the move and it carries to any word.",
      definition:
        "- **First letter to the end:** LAMP becomes AMPL.\n" +
        "- **Last letter to the front:** LAMP becomes PLAM.\n" +
        "- **Swap two positions:** swapping the first two letters, LAMP becomes ALMP.\n" +
        "- **Swap the halves:** the first two letters change places with the last two, so LAMP becomes MPLA.\n" +
        "- **Reverse:** the word backwards, so LAMP becomes PMAL.\n" +
        "- In a triad the second step may be a different move from the first, and the third word may be made from the first word rather than the second. Name both steps from the first triad and check them on the second.",
      authoredExample: {
        prompt:
          "Select the triad that follows the same logic as COAT-TCOA-ATCO and RUNG-GRUN-NGRU. (a) DUSK-KDUS-SKDU (b) WINE-INEW-NEWI (c) HOPE-EHOP-POHE (d) FAST-TFAS-STAF",
        steps: [
          "COAT to TCOA: the last letter T comes to the front. TCOA to ATCO: the last letter A comes to the front again.",
          "RUNG to GRUN to NGRU: the same move twice.",
          "(b) sends the first letter to the end instead. Strike it.",
          "(c): EHOP with its last letter in front is PEHO, not POHE. (d): TFAS gives STFA, not STAF. Strike both.",
          "(a): DUSK to KDUS to SKDU, the last letter to the front each time.",
        ],
        answer: "(a) DUSK-KDUS-SKDU",
      },
      selfCheckExample: {
        prompt:
          "Which triad follows the same logic as SALT-ASTL-TLAS and BIKE-IBEK-EKIB? (a) RODE-ORED-EDOR (b) RODE-ORED-DERO (c) RODE-ROED-EDRO (d) RODE-ODRE-REOD",
        steps: [
          "SALT to ASTL: the first two letters swap and the last two swap.",
          "ASTL to TLAS: the two halves swap. BIKE, IBEK, EKIB agrees.",
          "RODE: the pairs swap to give ORED, and the halves of ORED swap to give EDOR.",
        ],
        answer: "(a) RODE-ORED-EDOR",
      },
      practiceSet: [
        { prompt: "Send the first letter of CLAP to the end.", answer: "LAPC" },
        { prompt: "Bring the last letter of DRUM to the front.", answer: "MDRU" },
        { prompt: "Swap the two halves of SING.", answer: "NGSI" },
        { prompt: "Write PORT backwards.", answer: "TROP" },
      ],
      pyqExampleId: "4b3df0a3-5047-4e6d-8fdc-f69140f9ae91",
      traps: [
        {
          title: "Rotating the wrong way",
          body:
            "First letter to the end and last letter to the front are different moves: from LAMP they give AMPL and PLAM. See which letter left which end before you name the move.",
        },
        {
          title: "Taking the second step from the wrong word",
          body:
            "The third word may be built from the first word, not the middle one. If a move does not fit from the middle word, test it from the first word before you give up on it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruranre-positions",
      name: "Writing the move as position numbers",
      intuition:
        "When a move has no simple name, number the letters 1 2 3 4 and write the new order as numbers, such as 2 3 1 4. Numbers work on any word, so the puzzle turns into copying.",
      definition:
        "1. Number the letters of the first word 1, 2, 3, 4.\n" +
        "2. For each letter of the second word, write the number that letter had: TRIM to RITM is 2 3 1 4.\n" +
        "3. Do the same from the second word to the third, or from the first word to the third if that gives a simpler code.\n" +
        "4. Check both codes on the second given triad, then apply them to each option's first word.\n" +
        "- The code is read slot by slot: 2 3 1 4 means the new word's first slot takes letter 2, its second slot letter 3, then letter 1, then letter 4.\n" +
        "- Strike options at their second word: most wrong options fail there.",
      authoredExample: {
        prompt:
          "Select the triad that follows the same logic as PACK-CKPA-AKPC and LIFT-FTLI-ITLF. (a) BEND-NDBE-EDBN (b) MOST-STMO-OTSM (c) CRAB-ABRC-CBRA (d) HUNT-NTHU-UHTN",
        steps: [
          "PACK to CKPA: C, K, P, A were letters 3, 4, 1, 2. Code 3 4 1 2.",
          "CKPA to AKPC: letters 4, 2, 3, 1 of CKPA. Code 4 2 3 1. LIFT, FTLI, ITLF gives the same two codes.",
          "(c): CRAB by 3 4 1 2 is ABCR, not ABRC. Strike it.",
          "(b): STMO by 4 2 3 1 is OTMS, not OTSM. (d): NTHU by 4 2 3 1 is UTHN, not UHTN. Strike both.",
          "(a): BEND by 3 4 1 2 is NDBE, and NDBE by 4 2 3 1 is EDBN.",
        ],
        answer: "(a) BEND-NDBE-EDBN",
      },
      selfCheckExample: {
        prompt:
          "Which triad follows the same logic as NEAR-ENRA-RAEN and SLIM-LSMI-MILS? (a) WOLF-OWFL-FLOW (b) WOLF-OWLF-LFOW (c) WOLF-OWFL-LFWO (d) WOLF-WOFL-FLWO",
        steps: [
          "NEAR to ENRA is 2 1 4 3. ENRA to RAEN is 3 4 1 2. SLIM, LSMI, MILS agrees.",
          "WOLF by 2 1 4 3 is OWFL. OWFL by 3 4 1 2 is FLOW.",
        ],
        answer: "(a) WOLF-OWFL-FLOW",
      },
      practiceSet: [
        { prompt: "Number the letters of GRIN 1 2 3 4. Which word is 2 3 1 4?", answer: "RIGN" },
        { prompt: "Write SNOW in the order 4 1 2 3.", answer: "WSNO" },
        { prompt: "CART becomes RTCA. Write the move as position numbers.", answer: "3 4 1 2" },
        { prompt: "Apply the code 1 4 3 2 to the word FISH.", answer: "FHSI" },
      ],
      pyqExampleId: "c58f7591-766a-499a-a96b-5d02a5008ad5",
      traps: [
        {
          title: "Reading the code the wrong way round",
          body:
            "The code 2 3 1 4 says which old letter fills each new slot. Reading it as 'where each old letter goes' gives a different word for most codes. Fill the new word slot by slot: slot 1 takes letter 2.",
        },
        {
          title: "A repeated letter hides the code",
          body:
            "If a word has a letter twice, such as SEEN, more than one code turns it into the same word. Work the code out from a word whose four letters are all different.",
        },
      ],
    },
  ],
};
