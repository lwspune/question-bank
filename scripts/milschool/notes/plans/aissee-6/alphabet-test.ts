/**
 * Reshape plan: AISSEE Class 6 "Alphabet Test" (10 q, 2020 and 2022-2026). Every key re-solved and
 * agreed. One page: dictionary order, words made from letters, and counting places in a row of
 * letters.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { letters: "Dictionary Order and Letters" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Intelligence",
  chapter: "Alphabet Test",
  order: [T.letters],
  byPrefix: {
    [T.letters]: ["a6ace42e", "585f512c", "475cbfa1", "73521427", "128bde51", "6b2802f1", "2a447815", "646f5a3f", "7dcc833c", "b9decc07"],
  },
  expected: { [T.letters]: 10 },
  total: 10,
};

export default plan;
