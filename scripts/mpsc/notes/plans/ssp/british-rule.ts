/**
 * Reshape plan: MPSC State Services Prelims "Modern India: British Rule" (15 q). Every key re-solved.
 * Keys that could not be confirmed from a second source, tagged but never featured or taught as
 * fact: e781b224 (why Ranade welcomed the Deccan Agriculturists' Relief Act), 579822a9 (who called
 * the 1877 Darbar an Indian Parliament). 43237996 is featured only on its two checked pairs.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "The Company Takes India",
  t1: "Administration and the Economy",
  t2: "Viceroys and Constitutional Acts",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "History",
  chapter: "Modern India: British Rule",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["6215c06b", "4fb8a756", "597f23e8", "368d443a", "d3a2792a"],
    [T.t1]: ["2f0e2c9c", "5ab4201e", "e781b224", "e193e268", "a951127e", "43237996"],
    [T.t2]: ["4f083da6", "579822a9", "73f8f4ec", "e5a51782"],
  },
  expected: { [T.t0]: 5, [T.t1]: 6, [T.t2]: 4 },
  total: 15,
};

export default plan;
