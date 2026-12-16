/**
 * Reshape plan: AISSEE Class 9 "Materials: Metals and Non-Metals" (8 q, 2021, 2022, 2024, 2025). Every key re-solved and agreed.
 * One page: physical properties and uses, and chemical reactions, reactivity and storage.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { properties: "Properties and Reactions" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Materials: Metals and Non-Metals",
  order: [T.properties],
  byPrefix: {
    [T.properties]: ["4db08f59", "da664b35", "f3ed1112", "f88e0ca3", "459ec977", "f5a00ad7", "6009b508", "aadec81c"],
  },
  expected: { [T.properties]: 8 },
  total: 8,
};

export default plan;
