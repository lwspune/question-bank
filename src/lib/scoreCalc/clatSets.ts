/**
 * CLAT 2027's four question-booklet sets, as Set O question numbers (found
 * 2026-12-07 by a matching run; numbers only, no question text).
 *
 * The four sets carry the same 120 questions with the same options in the same
 * order; only whole passages move. CLAT_SET_ORDER[set][i] is the Set O number
 * of that set's question i + 1. Set O is the booklet the bank was read from.
 *
 * How the other three were found: the stems and options of each set, from a
 * coaching site's typed copy (owner's OK, 2026-12-07, for ORDER only: none of
 * its text is kept), matched against our Set O text. Checked: the coaching
 * Set O copy maps to itself 1..120; every set maps one to one; options A-C
 * match exactly and D up to a ligature; every passage stays whole and in order.
 * Re-check against the Consortium's own booklets when it posts them (9 Dec).
 */
export const CLAT_SET_ORDER = {
  O: [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
    41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60,
    61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80,
    81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100,
    101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120,
  ],
  "*": [
    111, 112, 113, 114, 115, 105, 106, 107, 108, 109, 110, 116, 117, 118, 119, 120, 94, 95, 96, 97,
    98, 99, 89, 90, 91, 92, 93, 100, 101, 102, 103, 104, 77, 78, 79, 80, 81, 82, 83, 84,
    85, 86, 87, 88, 17, 18, 19, 20, 21, 22, 12, 13, 14, 15, 16, 7, 8, 9, 10, 11,
    23, 24, 25, 26, 27, 28, 1, 2, 3, 4, 5, 6, 72, 73, 74, 75, 76, 62, 63, 64,
    65, 66, 58, 59, 60, 61, 53, 54, 55, 56, 57, 67, 68, 69, 70, 71, 49, 50, 51, 52,
    44, 45, 46, 47, 48, 34, 35, 36, 37, 38, 29, 30, 31, 32, 33, 39, 40, 41, 42, 43,
  ],
  "^": [
    83, 84, 85, 86, 87, 88, 77, 78, 79, 80, 81, 82, 62, 63, 64, 65, 66, 67, 68, 69,
    70, 71, 53, 54, 55, 56, 57, 72, 73, 74, 75, 76, 58, 59, 60, 61, 34, 35, 36, 37,
    38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 29, 30, 31, 32, 33,
    94, 95, 96, 97, 98, 99, 111, 112, 113, 114, 115, 105, 106, 107, 108, 109, 110, 116, 117, 118,
    119, 120, 100, 101, 102, 103, 104, 89, 90, 91, 92, 93, 7, 8, 9, 10, 11, 23, 24, 25,
    26, 27, 28, 17, 18, 19, 20, 21, 22, 1, 2, 3, 4, 5, 6, 12, 13, 14, 15, 16,
  ],
  "#": [
    39, 40, 41, 42, 43, 49, 50, 51, 52, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 44,
    45, 46, 47, 48, 100, 101, 102, 103, 104, 116, 117, 118, 119, 120, 94, 95, 96, 97, 98, 99,
    89, 90, 91, 92, 93, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 83, 84, 85, 86,
    87, 88, 77, 78, 79, 80, 81, 82, 23, 24, 25, 26, 27, 28, 17, 18, 19, 20, 21, 22,
    1, 2, 3, 4, 5, 6, 12, 13, 14, 15, 16, 7, 8, 9, 10, 11, 67, 68, 69, 70,
    71, 53, 54, 55, 56, 57, 72, 73, 74, 75, 76, 58, 59, 60, 61, 62, 63, 64, 65, 66,
  ],
} as const;

/**
 * How a student tells their set from its first page, if the symbol is unclear:
 * the section Q1 sits in and its opening words (our Set O text of that question).
 */
export const CLAT_SET_HINT: Record<keyof typeof CLAT_SET_ORDER, string> = {
  O: "Q1 is Current Affairs: “The Special Intensive Revision (SIR) of electoral rolls…”",
  "*": "Q1 is Legal Reasoning: “‘A’ delivery driver, while making an authorised delivery…”",
  "^": "Q1 is Quantitative Techniques: “By how much does the percentage of employees opting only for corporate health insurance…”",
  "#": "Q1 is Logical Reasoning: “Which statement best expresses the main conclusion?”",
};
