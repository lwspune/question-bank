/**
 * Reshape plan: MPSC State Services Prelims "Indian Constitution" (65 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sic.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Constituent Assembly and Drafting",
  t1: "Sources, Secularism and Conventions",
  t2: "Federal Character, States and Territory",
  t3: "Citizenship and Fundamental Rights",
  t4: "Directive Principles and Duties",
  t5: "Emergency Provisions",
  t6: "Amendments, Schedules and Languages",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "Polity",
  chapter: "Indian Constitution",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6],
  byPrefix: {
    [T.t0]: ["df7a5468", "47310575", "77ed9a11", "baec8d95", "1b96ecf7", "02cb70a8", "356d138b", "e434c30a", "fd9b0152", "5d707714", "eb4e3084"],
    [T.t1]: ["e22d10ae", "0d340163", "ad893a43", "48cebda6", "6449bd62", "2ac41df3", "c7e336d9", "e6f2e4e0", "d0849183"],
    [T.t2]: ["bae9d437", "ca2af469", "215bdc02", "0fa096a6", "24e95532", "7799dd0e", "f8d7f0b3", "3e1c92c4", "8bb9b0e9", "9905ed1b"],
    [T.t3]: ["057ff5b5", "541eda28", "086ba948", "71914631", "3557972c", "ecdece75", "4128395b", "69ce5054", "ae010d0b"],
    [T.t4]: ["93bc192c", "74fcbc50", "5e0e00c0", "819d4edf", "f1eb3310", "c88011f9", "4b3cb4fd"],
    [T.t5]: ["10d6e4a6", "708d671a", "d3ac1927", "5641a6c2", "63d0a317"],
    [T.t6]: ["a95ced94", "930d384c", "35fd2595", "54b5b6fa", "cda1a022", "05def5c1", "a5975dda", "a0add0d8", "8de06ae7", "f63fb196", "004e7b25", "533bd4fa", "15291c0b", "059c82ef"],
  },
  expected: { [T.t0]: 11, [T.t1]: 9, [T.t2]: 10, [T.t3]: 9, [T.t4]: 7, [T.t5]: 5, [T.t6]: 14 },
  total: 65,
};

export default plan;
