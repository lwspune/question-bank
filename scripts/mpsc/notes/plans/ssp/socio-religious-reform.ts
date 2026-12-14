/**
 * Reshape plan: MPSC State Services Prelims "Socio-Religious Reform Movements" (22 q). Every key re-solved.
 * Owner notice (never featured): 2f996d42 (the bread-and-water rite belongs to the Paramahansa Mandali).
 * Keys that could not be confirmed from a second source, tagged but never featured or taught as
 * fact: c40bef03 (Arya Mahila Samaj, 1882, was also founded by a woman), 5baae575, f7dad448,
 * 87757c6a, bc6cad47, 470301f5, f9aad1d6, 516c0adc.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Reform in Bengal and Aligarh",
  t1: "The Reformers of Bombay and Pune",
  t2: "Phule and the Satyashodhak Circle",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "History",
  chapter: "Socio-Religious Reform Movements",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["21544f10", "f3c61ce7", "d1fda31a", "516c0adc", "d9f01f4b"],
    [T.t1]: ["75b259e5", "fd8e5553", "bc6cad47", "2f996d42", "c20de228", "f7f1de7a", "f9aad1d6", "470301f5", "3f2824be", "c40bef03"],
    [T.t2]: ["b888eca9", "5baae575", "5406ed19", "87757c6a", "f523376a", "f7dad448", "9a039c6b"],
  },
  expected: { [T.t0]: 5, [T.t1]: 10, [T.t2]: 7 },
  total: 22,
};

export default plan;
