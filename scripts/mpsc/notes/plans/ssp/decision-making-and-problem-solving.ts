/**
 * Reshape plan: MPSC State Services Prelims "Decision Making and Problem Solving" (52 q). Keys are MPSC's final keys, which give every option its own marks (no option loses marks); the marks are read from each stored solution. Keys that cut against the pattern of the rest are kept as MPSC printed them, tagged and never featured.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sdm.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Law, Order and Public Safety",
  t1: "Integrity under Pressure",
  t2: "Caring for the Vulnerable",
  t3: "Health, Environment and Awareness",
  t4: "Planning, Resources and Projects",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Decision Making",
  chapter: "Decision Making and Problem Solving",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4],
  byPrefix: {
    [T.t0]: ["cd8b1652", "5eb2eb36", "f69e3d07", "a89c9237", "df2ed8a9", "2f9a943f", "06848dfe", "23ae96d6", "fabcee09", "3cd7816f", "55df8613", "afd89e19"],
    [T.t1]: ["74550017", "c435bfad", "8564339a", "41912cfc", "91fc7262", "c3419672", "09b508ff", "52e11288", "bf68389e", "3dd87e8f", "1ad86072"],
    [T.t2]: ["4e05b2e2", "06f940b5", "b27b7fa3", "cf636c49", "8e0f32a5", "6c31b669", "5451f382", "4d79a5e1", "d53d4cbf", "44c7bc0b", "2fad793c", "94824e83"],
    [T.t3]: ["45cf23e2", "37091adf", "ae13357f", "9b6efd63", "f37138da", "1cb603cb", "5556b1f8", "c9835e13", "2c19f0f6"],
    [T.t4]: ["aeb24470", "350834e0", "de3e5d42", "04047d32", "fd68db94", "f825208d", "1098a9d6", "6323e506"],
  },
  expected: { [T.t0]: 12, [T.t1]: 11, [T.t2]: 12, [T.t3]: 9, [T.t4]: 8 },
  total: 52,
};

export default plan;
