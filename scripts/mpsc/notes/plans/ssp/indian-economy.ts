/**
 * Reshape plan: MPSC State Services Prelims "Indian Economy" (48 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sie.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Poverty: Measures, Lines and Estimates",
  t1: "Population and Demography",
  t2: "National Income and Inflation",
  t3: "Economic Reforms, SEZs and Policy",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Economics",
  chapter: "Indian Economy",
  order: [T.t0, T.t1, T.t2, T.t3],
  byPrefix: {
    [T.t0]: ["6e50bc36", "d00bb0f4", "a51d5bbc", "f1d5e4b5", "5565fdd6", "52c82243", "fd6000fb", "85fb5cb0", "62bb2685", "05fa5e92", "757f20cc", "793aaae8", "92196d94", "56ab1941", "387046cb", "5002ce43", "a539ad40", "b24af6fc", "75684a7e", "b3f54c6d", "289cafa0"],
    [T.t1]: ["baff3442", "f23b54a5", "60db6fdd", "8541e00c", "df3fc681", "f13b1c3f", "efdb0c82"],
    [T.t2]: ["f607d4ae", "7092427e", "5d7aa6ac", "9a84dcb3", "22e2a8c8", "3b3362e4", "5524c456", "45f8add1"],
    [T.t3]: ["7a3977e6", "d786446e", "01e7e01a", "79fe4f60", "69c07a44", "6a0edd53", "a5d91a69", "95d1c290", "e22c1825", "c305549d", "0b6cbe9c", "f831195c"],
  },
  expected: { [T.t0]: 21, [T.t1]: 7, [T.t2]: 8, [T.t3]: 12 },
  total: 48,
};

export default plan;
