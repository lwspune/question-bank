/**
 * Reshape plan: MPSC Group B & C Prelims "Indian Constitution" (198 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gic.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Making of the Constitution",
  t1: "Sources and Features",
  t2: "The Preamble",
  t3: "Union, States and Citizenship",
  t4: "Right to Equality and Freedoms",
  t5: "Life, Liberty and Writs",
  t6: "Directive Principles",
  t7: "Fundamental Duties",
  t8: "President, Parliament and Emergency",
  t9: "The Governor",
  t10: "Chief Minister and Advocate General",
  t11: "State Legislature",
  t12: "Supreme Court and High Courts",
  t13: "Constitutional Bodies and Elections",
  t14: "Amendments, Lists and Languages",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Polity",
  chapter: "Indian Constitution",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6, T.t7, T.t8, T.t9, T.t10, T.t11, T.t12, T.t13, T.t14],
  byPrefix: {
    [T.t0]: ["03d07e5b", "385dc6a5", "092b75d7", "2e67e4e8", "5856eb78", "a32f208d", "b9f4b964", "9023f80d", "c778b238", "77c428be", "a88da9f0", "26ff631a", "2699609b", "41a789d9", "a2b9ab37", "578de0df", "c60ed203"],
    [T.t1]: ["b0000bd7", "95cb8072", "a136e497", "2d59f891", "288a8799", "1da1182c", "33c1d796", "83d48a68", "80b5066c"],
    [T.t2]: ["7fe6b50c", "bc77e210", "050e5870", "680386a5", "74554c1a", "f0aa2e0d", "50a37512", "f3dcc679", "059c920d", "52e8fe84"],
    [T.t3]: ["6d9c38f9", "43e89d94", "12128d9d", "53f2bd90", "d0f35c41", "48c5f4a2"],
    [T.t4]: ["33d9e0d6", "ad6abde7", "2131600b", "50eb65d1", "88b7a5b4", "fde7d305", "e57a416a", "03bd1c6e", "158073e4", "21f722a4", "eb08445b", "13056290", "3f57646b"],
    [T.t5]: ["a551f340", "c6d2c718", "96697c6e", "c4291bd5", "0aec42d8", "d09d11e4", "adc1f63c", "d14e36b2", "c86cde9e"],
    [T.t6]: ["2b1f5954", "3a436cbf", "687335df", "9330f9ce", "bff762f9", "e16748d8", "1b65ddbf", "a6062ae0", "350270b6", "41dc9e6f", "cb6ad9b1", "091eaf3b", "86321b2b", "f96429ec", "e0796e86"],
    [T.t7]: ["1c443700", "364f7640", "e27fe088", "10ea02a6", "c3c5a2cb", "499fe3fa", "cac55ca8", "1303b972", "b706f0ac", "5dc16d9d", "9d7b5407", "d407d371"],
    [T.t8]: ["f796b2ed", "22a7d883", "623cf1fc", "967c1625", "9c39a9b2", "d7022a93", "343f877e", "5c5321a8", "89303905", "de6a1b47", "e93d78ab", "b0294a72", "5511445e", "df32d0f2", "81e9faab", "9cec0e97", "81e23552", "946a54b0", "d3d142d8"],
    [T.t9]: ["768087b6", "4eab3582", "caeb2699", "fed4fa30", "74fdc514", "f79a4526", "fab0f1b2", "a87d2064", "f91bef10", "1e2b8419"],
    [T.t10]: ["38943932", "93f8c343", "d6030e51", "567f14c4", "bd673310", "cc7d9769", "313df2be", "6105655a", "fb426b89", "2687ca66", "bc722fc0", "2513ee1f", "63f1d7f0", "9877b6a2"],
    [T.t11]: ["ad703934", "f4d1cb7d", "2fffbd12", "5441536a", "5eb10a18", "d3253cd5", "e980fadb", "0a4e3cd9", "ba1f4f40", "f626526b", "3878b802", "9ced50c9", "e3ebb93d"],
    [T.t12]: ["01c97313", "3b45adc2", "7a29be15", "f12bebfc", "1ef56770", "9454fdbb", "82f1a74a", "8485988f", "a905c7e5", "2c9e8272", "c07ddcf7", "f184fbb7", "6d010873", "34999d58", "73ef1de4", "a1ff0c34", "0753db08", "7c48a7aa", "414b97a7", "d0fe4247"],
    [T.t13]: ["d04c2ff5", "5327c962", "dbbdd922", "50f84ae0", "2130efe8", "bdf55c6a", "fb306383", "ed532ddc", "4555d498", "e689f8b5", "ea3ec66a", "4a1a0a5b", "a9f4e221", "21dd964f"],
    [T.t14]: ["d89dc3dd", "75e42afd", "a9c0a622", "2481763a", "94b95211", "573f9895", "f1d08c87", "ca1fe008", "4cbfa7ce", "4ab15ef6", "926de9f7", "23f404ea", "01364480", "13637f76", "ecc6f0fd", "303cde77", "1ec79c12"],
  },
  expected: { [T.t0]: 17, [T.t1]: 9, [T.t2]: 10, [T.t3]: 6, [T.t4]: 13, [T.t5]: 9, [T.t6]: 15, [T.t7]: 12, [T.t8]: 19, [T.t9]: 10, [T.t10]: 14, [T.t11]: 13, [T.t12]: 20, [T.t13]: 14, [T.t14]: 17 },
  total: 198,
};

export default plan;
