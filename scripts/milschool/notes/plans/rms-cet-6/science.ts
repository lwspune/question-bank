/**
 * Reshape plan: RMS CET Class 6 "Science" (31 q). Every key re-solved and agreed. 1cd1d963 and 643e21db carry notices and 44ea0553 (the liver also defensible) is not featured. Three pages: body and health, plants and animals, materials water and forces.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "The Body, Food and Health",
  t1: "Plants and Animals",
  t2: "Materials, Water and Forces",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "General Knowledge",
  chapter: "Science",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["44ea0553", "6578af0a", "ee1755f6", "b236835e", "6786ee18", "a010f59e", "983a3acf", "74f9e8e4", "c286220d", "643e21db", "cf7a0113", "ef476391", "f5509398"],
    [T.t1]: ["13537c15", "1af0c66a", "3ba39c6b", "fbf6f6e8", "6025816f", "f0b4dc03", "e15007e7", "4deacada", "1a24350d", "cca4966d", "742aeb77"],
    [T.t2]: ["bedd86db", "ec9f866a", "576dc79a", "1cd1d963", "086cc04f", "e0455e42", "80111696"],
  },
  expected: { [T.t0]: 13, [T.t1]: 11, [T.t2]: 7 },
  total: 31,
};

export default plan;
