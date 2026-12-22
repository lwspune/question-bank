/**
 * Reshape plan: RRB NTPC (Graduate) Reasoning "Analogy" (135 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 135 stems and solutions (2026-12-22) and solved every key by hand (letter positions for
 * every letter row, the rule on both given pairs or sets and on every option for the number rows).
 * Every key agrees; no row opens with a Note; no row carries a figure. The ingest filed the rows
 * under five subtopics, two of them too small for a page (Letter Rearrangement 6, Square and Cube
 * Rules 1), and "Number Set Analogy" held three shapes: pairs, four-term chains and triads. Cut here
 * by the method that solves the row: one shift for every letter (with the wrap past Z, and letter
 * pairs carrying a number); a different shift for each position, plus letters moved rather than
 * changed; number pairs joined by one or two operations or a square; four-term chains built by a
 * fixed order of operations; and triads whose one member is made from the other two. Pair-shaped
 * rows filed under "Number Set Analogy" join the pairs page. No PRIVATE row is known for this
 * chapter (the dump's 135 rows equal the manifest's count); if the dry run names one, file it by its
 * old subtopic: Letter Analogy to the first or second page by whether one shift fits every letter,
 * Letter Rearrangement to the second, Number Analogy and Square and Cube Rules to the pairs page,
 * Number Set Analogy to the chains or sets page by its shape. Never featured: none needed (every row
 * is sound), though 0396c0e6/043a38dc and af2792ef/e5330936 are the same question asked twice.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  letters: "Letter Analogy",
  patterns: "Letter Patterns and Rearrangement",
  numbers: "Number Analogy",
  chains: "Number Chains",
  sets: "Number Set Analogy",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Reasoning",
  chapter: "Analogy",
  order: [T.letters, T.patterns, T.numbers, T.chains, T.sets],
  byPrefix: {
    [T.letters]: [
      // one shift, no wrap
      "103f39be", "3e18e10c", "71613258", "937172ed", "a03c6418", "a0ca378f", "a43b3af3", "a5bcf0d5",
      "c85e7da0", "ce3d19e0", "cfca336c", "d4729cb9", "d80c116a", "e1125907", "eb5be6ef", "ed600473",
      "f1ea5a89", "fdeef985",
      // one shift with the wrap past Z or A
      "0cd0796f", "0f9f5725", "13e78245", "52102c6f", "60cc9975", "90d1918c", "9527ae7c", "a3e1e4f5",
      "d327fb81", "d5ddc028", "ea031dac", "f5c6a948", "f852a7ab",
      // letters with a number
      "013944cd", "1b1033b5", "5300ef2e", "cad549c8",
    ],
    [T.patterns]: [
      // shifts that climb or fall by a fixed step
      "14ef2764", "37358445", "52a504eb", "a174e913", "b6b0c840", "be1b1d21", "dcc27ee5", "e3d1749c",
      "e5d2f3ff", "ecd73e58", "fc160c7a", "fdcb45ba", "feec7d54",
      // each position keeps its own shift
      "02d9c8a1", "1494e1e1", "1a6db356", "1b965eee", "1c2849ec", "21af3900", "4e2ee22a", "5dc4e981",
      "7ef7cab5", "8f9536e3", "96d56146", "985140ac", "a20be1ee", "cc790db0", "fcecfe76", "ffca35d2",
      // letters moved, not changed
      "5cef65ac", "6384acc6", "c6a4b9e2", "d5182ca6", "d6c98571", "df495716",
    ],
    [T.numbers]: [
      // one operation
      "2636bc50", "3b875a98", "3cdc6f9e", "42190d3b", "744992f7", "7ce04d33", "af2792ef", "e5330936",
      // two steps: multiply, then add or take away
      "0396c0e6", "043a38dc", "15288fd8", "45871386", "460054a2", "48cf4a09", "51726eb8", "6f6a8f65",
      "d469bea7", "d6b9e963", "dba95403", "ee786590", "201a7902", "2ed4e6ed", "60d4217b", "9d8efdd2",
      "eec0673b",
      // squares and a number times its neighbour
      "710ea964", "84f9a285", "14adf46c",
    ],
    [T.chains]: [
      // additions only
      "56396b27", "78636cca", "3a6d2790", "87f1d8e5",
      // mixed operations in a fixed order
      "1c14f28a", "1f79687b", "4b3455c9", "4f0c3f60", "5a625251", "63b1beb1", "6b93d926", "869aef41",
      "8e462abd", "9315d608", "9b6ec29a", "e6d67935",
    ],
    [T.sets]: [
      // a sum or difference of two members
      "5a1fcdd5", "75510bc3", "c5e2ebb5", "fa00e471", "9610d02d", "a821d8a8", "98e7ce8b", "cde73cad",
      // one member times a number, with another added or taken away
      "1aa0c203", "3bc75979", "63fe04ff", "c6943244", "de9d88bd",
      // products and squares
      "38cddbd5", "5a9af4cd", "8c3b5f0b", "db9ad879", "ee4ce9a3", "f012262f", "fe7fc987", "17385262",
    ],
  },
  expected: {
    [T.letters]: 35,
    [T.patterns]: 35,
    [T.numbers]: 28,
    [T.chains]: 16,
    [T.sets]: 21,
  },
  total: 135,
};

export default plan;
