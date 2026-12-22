import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RAL_MATCHING_NOTE: SubtopicNote = {
  subtopicName: "Address and Data Matching",
  title: "Address and Data Matching",
  oneLineDefinition:
    "An address, a place with a date, or a time is given, and the one option that copies it exactly, mark for mark, is chosen.",
  whyItMatters:
    "Thirteen questions in the bank, the biggest page of the chapter, all from the 2025 shifts and all EASY. They need no knowledge at all, only a fixed way of checking, so they are the cheapest marks in the Reasoning part: aim to finish each in well under the 36 seconds a question that Tier I allows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslralma-parts",
      name: "Checking an address one part at a time across all options",
      intuition:
        "Do not read each option from start to end. Take the first part of the address, look at it in all four options, and cross out any option that differs. Then move to the next part with the options that are left. Each wrong option drops out at the part where its change sits.",
      definition:
        "1. Split the master address at its commas: house or flat number, building, road, area, city and PIN code.\n" +
        "2. Take part 1 and compare it in all four options. Cross out every option that differs, even by a hyphen.\n" +
        "3. Move to part 2 with the options still standing, and so on to the PIN code.\n" +
        "4. Inside a part, check in this order: hyphens and full stops, short forms of words, singular or plural, spelling, then every digit.\n" +
        "- **Fast route:** in the bank, each of the 39 wrong options carries a single change, and the stem promises exactly one exact copy. So once three options are crossed out, the fourth is the answer and you can stop. If you finish the address with two options still standing, you missed a change: compare those two mark by mark.",
      authoredExample: {
        prompt:
          "Master Address: Plot 7-B, Lotus Residency, MG Road, Kothrud, Pune 411038. Which option matches it exactly? (a) Plot 7B, Lotus Residency, MG Road, Kothrud, Pune 411038 (b) Plot 7-B, Lotus Residency, M.G. Road, Kothrud, Pune 411038 (c) Plot 7-B, Lotus Residency, MG Road, Kothrud, Pune 411038 (d) Plot 7-B, Lotus Residency, MG Road, Kothrud, Pune 411083",
        steps: [
          "Part 1, Plot 7-B: (a) has dropped the hyphen. Cross it out.",
          "Part 3, MG Road: (b) has added full stops (M.G.). Cross it out.",
          "PIN code 411038: (d) has swapped the last two digits. Only (c) is left.",
        ],
        answer: "(c)",
      },
      selfCheckExample: {
        prompt:
          "Master Address: Room 14, Shanti Bhavan, Station Road, Nagpur 440001. Which option matches it exactly? (a) Room 14, Shanti Bhawan, Station Road, Nagpur 440001 (b) Room 14, Shanti Bhavan, Station Rd, Nagpur 440001 (c) Rm 14, Shanti Bhavan, Station Road, Nagpur 440001 (d) Room 14, Shanti Bhavan, Station Road, Nagpur 440001",
        steps: [
          "Part 1: (c) writes Rm for Room.",
          "Part 2: (a) spells Bhawan for Bhavan.",
          "Part 3: (b) writes Rd for Road. Only (d) is left.",
        ],
        answer: "(d)",
      },
      practiceSet: [
        { prompt: "In an exact-match question, does 'Lane 4' match 'Lane No. 4'?", answer: "No: 'No.' has been added." },
        { prompt: "In an exact-match question, does 'Flat 3-C' match 'Flat 3C'?", answer: "No: the hyphen has been dropped." },
        { prompt: "In an exact-match question, do the PIN codes 560034 and 560043 match?", answer: "No: the last two digits are swapped." },
        { prompt: "In an exact-match question, does 'Opp. Bus Depot' match 'Opp Bus Depot'?", answer: "No: the full stop after Opp has been dropped." },
      ],
      pyqExampleId: "92d85ac7-bb9f-4f3e-89fa-4d463d33e0be",
      traps: [
        {
          title: "Accepting a short form because it means the same",
          body:
            "Rd and Road name the same thing, but an exact copy must have the same characters. Any short form, Roman numeral turned into a digit, or added 'No.' makes an option wrong.",
        },
        {
          title: "Skimming the PIN code",
          body:
            "Six digits are easy to read as a shape. Read a PIN code in pairs (41 10 38) against each option, because two neighbouring digits swapped look almost the same at a glance.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslralma-changes",
      name: "The changes SSC hides in the wrong options",
      intuition:
        "SSC's wrong options are built from a short list of small edits. Knowing the list tells your eye where to look: a hyphen, a full stop, a short form or a digit, long before a whole word goes missing.",
      definition:
        "The table counts every wrong option in the bank's 13 questions of this page: 39 options, one change each.\n" +
        "- The three biggest kinds (short forms, full stops and hyphens) cover 21 of the 39, more than half.\n" +
        "- Look for those three first in every part of the address.",
      table: {
        columns: ["Kind of change", "Wrong options", "Examples from SSC's papers"],
        rows: [
          { cells: ["A word shortened", "9", "Road to Rd, Sector to Sec., Station to Stn., Colony to Col."] },
          { cells: ["A full stop added or dropped", "7", "G.T. to G T, DB to D.B., a full stop added at the very end"] },
          { cells: ["A hyphen dropped", "5", "C-101 to C 101, G-12 to G12"] },
          { cells: ["A number changed", "5", "1314 to 1413, 24th to 23rd, 09:30 to 9:30, Sector VII to Sector 7"] },
          { cells: ["A word spelt with one letter changed", "4", "Centre to Center, Edinburgh to Edinburg"] },
          { cells: ["Singular and plural swapped", "2", "Apartments to Apartment, Garden to Gardens"] },
          { cells: ["A word added or left out", "2", "No. added after Shop, Colony left out"] },
          { cells: ["A space added or removed", "2", "H.No. to H. No., Salt Lake to Saltlake"] },
          { cells: ["Some other mark changed", "3", "a colon turned into a semicolon, an underscore put inside a word, GR to Gr."] },
        ],
        caption: "Counted from all 13 questions on this page, 2025 shifts.",
      },
      selfCheckExample: {
        prompt: "In an exact-match question, the master reads 'Near City Hospital' and an option reads 'Nr. City Hospital'. Does the option match, and which kind of change is it?",
        steps: ["Nr. is a short form of Near.", "An exact copy needs the same characters, so it does not match."],
        answer: "No: a word shortened",
      },
      practiceSet: [
        { prompt: "Which kind of change is the most common in the wrong options of SSC CHSL address questions in the bank?", answer: "A word shortened (9 of the 39 wrong options)" },
        { prompt: "In an exact-match question, does 'Green Avenues' match 'Green Avenue'?", answer: "No: the plural has become singular." },
        { prompt: "In an exact-match question, does 'Sun City.' (with a full stop at the end) match 'Sun City'?", answer: "No: a full stop has been added at the end." },
        { prompt: "In an exact-match question, does 'Sun Plaza' match 'Sun Plazza'?", answer: "No: the spelling has one letter added." },
      ],
      pyqExampleId: "f6ea8d8d-36ba-458e-b864-dc3a926bae37",
      traps: [
        {
          title: "Missing a full stop at the very end",
          body:
            "A full stop added after the PIN code sits where the eye stops reading. Check the last character of every option as its own step.",
        },
        {
          title: "Treating a Roman numeral and a digit as the same",
          body:
            "Sector VII and Sector 7 point to the same place but are different characters. In these questions only identical characters match.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslralma-statement",
      name: "Copying a short reference statement mark for mark",
      intuition:
        "The shorter version gives a place with a date, or a city code with a time, and asks for the exact copy. With fewer parts, the change hides in a single character: a colon, a leading zero, two digits of a year.",
      definition:
        "1. Read the reference in three passes: the words, then the punctuation, then the numbers.\n" +
        "2. Words: spell each one letter by letter against the options.\n" +
        "3. Punctuation: colon or semicolon, comma, full stop, brackets, any odd mark such as an underscore.\n" +
        "4. Numbers: check digit by digit, including a leading zero (09 against 9), an ordinal (24th against 23rd) and two swapped digits in a year (1974 against 1947).\n" +
        "5. Copy the reference as printed, even when it looks wrong. If the reference has a stray full stop inside a word, the right option has it too: the task is copying, not correcting.\n" +
        "- **Fast route:** the same cross-out method as for addresses. Each pass usually removes one option, so three passes leave the answer.",
      authoredExample: {
        prompt:
          "Reference: Train 12951, Coach B-4, Seat 37; dep. 16:55. Which option is an exact copy? (a) Train 12951, Coach B-4, Seat 37; dep. 16:55 (b) Train 12591, Coach B-4, Seat 37; dep. 16:55 (c) Train 12951, Coach B4, Seat 37; dep. 16:55 (d) Train 12951, Coach B-4, Seat 37, dep. 16:55",
        steps: [
          "Words: all four agree.",
          "Punctuation: (c) drops the hyphen in B-4 and (d) has a comma where the reference has a semicolon.",
          "Numbers: (b) has 12591 for 12951. Only (a) is left.",
        ],
        answer: "(a)",
      },
      selfCheckExample: {
        prompt:
          "Reference: Ooty: 3rd March, 2021. Which option is an exact copy? (a) Ooty: 3rd March, 2012 (b) Ooty; 3rd March, 2021 (c) Ooty: 3rd March, 2021 (d) Ooty: 3 March, 2021",
        steps: [
          "Punctuation: (b) has a semicolon after Ooty.",
          "Numbers: (a) has the year 2012 and (d) has dropped the 'rd' of 3rd.",
        ],
        answer: "(c)",
      },
      practiceSet: [
        { prompt: "In an exact-copy question, does the date '05/06/2023' match '5/06/2023'?", answer: "No: the leading zero has been dropped." },
        { prompt: "In an exact-copy question, does 'Pune: 1st June' match 'Pune; 1st June'?", answer: "No: the colon has become a semicolon." },
        { prompt: "In an exact-copy question, does 'Chennai (MAA)' match 'Chennai(MAA)'?", answer: "No: the space before the bracket has been removed." },
        { prompt: "A reference statement reads 'Sept.ember 2024'. Should the correct option read 'September 2024'?", answer: "No. The correct option copies the stray full stop exactly as the reference prints it." },
      ],
      pyqExampleId: "b57b7985-4f05-48a6-989b-6350ff52bb77",
      traps: [
        {
          title: "Correcting the reference in your head",
          body:
            "When a reference has an odd spelling or a stray mark, the option that fixes it is wrong. Your job is to find the copy, so the right option keeps every oddity.",
        },
        {
          title: "Reading a year as a familiar date",
          body:
            "1974 and 1947 are both years the eye knows, so a swap slips past. Read a year digit by digit against the reference instead of as a whole number.",
        },
      ],
    },
  ],
};
