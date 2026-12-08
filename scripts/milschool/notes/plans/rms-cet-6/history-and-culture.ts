/**
 * Reshape plan: RMS CET Class 6 "History and Culture" (29 q). Every key re-solved and agreed; no notices. 5adaf895 (a photo) tagged, not featured. Three pages: history, temples and monuments, religions festivals and tribes.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Ancient India to Freedom",
  t1: "Temples and Monuments",
  t2: "Religions, Festivals and Tribes",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "General Knowledge",
  chapter: "History and Culture",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["adcd3f26", "69a27035", "f720ee25", "a56863cd", "af1b64b8", "7927bb0b", "903554f0", "b4a03656", "f3faa57f", "5d43cb3c", "bf597643"],
    [T.t1]: ["5f2b1cef", "fa9fc927", "a87615be", "a96c4f1b", "85e36467", "9dbf6696", "5adaf895", "8090d234"],
    [T.t2]: ["6244a680", "e220cd2a", "a6fb1c9a", "cb86f93b", "d7413afc", "548beba9", "9b8e175b", "767a5e06", "f2b5fb5e", "896c51ec"],
  },
  expected: { [T.t0]: 11, [T.t1]: 8, [T.t2]: 10 },
  total: 29,
};

export default plan;
