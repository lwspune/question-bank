/**
 * Reshape plan: RMS CET Class 9 "Grammar" (44 q). Every key re-solved and agreed. Notes written in Hindi. Three pages.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Bhasha, Varn aur Shabd Rachna",
  t1: "Sangya aur Visheshan",
  t2: "Kriya, Kaal aur Vakya",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Hindi",
  chapter: "Grammar",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["4efd30e5", "71706e90", "756158f5", "83120232", "e62439e7", "723e6891", "b7a2a6b1", "f14da1d4", "50bb5c44", "6b90a525", "5597b2e8", "5d8154bb", "7ebc16ed", "ce95f0cd", "413af953", "f46e8eb3", "f6906bf7", "89967fd3", "6ffa6fc2", "cc41088f"],
    [T.t1]: ["45a17cd4", "6ea25f5a", "832710bc", "a7901a1a", "9af78ea9", "23d2414a", "f9ec4f57", "c235e3ca", "30718e16", "5352583e", "a6098b74", "abe6782a", "254def14", "b5abcfe0"],
    [T.t2]: ["ea935f79", "3fce58a4", "b9a0f1b8", "4cc1abd2", "e4b2f6ea", "ef37ffab", "c134750c", "2d02d1dc", "74c88972", "7af85dcf"],
  },
  expected: { [T.t0]: 20, [T.t1]: 14, [T.t2]: 10 },
  total: 44,
};

export default plan;
