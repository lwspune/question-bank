/**
 * Reshape plan: RMS CET Class 6 "General Awareness" (56 q). Every key re-solved and agreed. 4c0c8f56 (cinema award) carries a notice and is not featured. Four pages: awards and books, sports firsts and defence, organisations and days, instruments units and short forms.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Awards, Books and Famous People",
  t1: "Sports, Firsts and Defence",
  t2: "Organisations and Important Days",
  t3: "Instruments, Units and Short Forms",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "General Knowledge",
  chapter: "General Awareness",
  order: [T.t0, T.t1, T.t2, T.t3],
  byPrefix: {
    [T.t0]: ["83d093ea", "c0754f7a", "d90bd8c3", "121011bb", "4c0c8f56", "4a04b204", "b313e770", "30f65c89", "8b2ec0bc", "6d005df0", "e6b01d02", "9ea717a2", "4a9b5849", "0e7f8996", "a0c5212a", "e043e350", "4062dfa7"],
    [T.t1]: ["74198855", "5f8fcdb2", "7bb468e1", "89fd2520", "703c08d9", "cbce264e", "4710f6d5", "eeae466e", "4f200891", "8c466efa", "7c973c54", "7d044d64", "c460148b", "7c82098a", "f6958284"],
    [T.t2]: ["0420a3f9", "b1080d28", "edfe0f76", "c8b6df6b", "17e59554", "58bef12d", "479809a6", "4f330fbb", "693baf8b", "911d996a", "02f6b276", "800363ee", "5ad190b9", "9d213e66", "d71c34f6"],
    [T.t3]: ["822ada34", "b60e7526", "cf276d49", "e38223d2", "5fe4ae43", "bf855912", "56681f85", "05d5e4b2", "ca782db8"],
  },
  expected: { [T.t0]: 17, [T.t1]: 15, [T.t2]: 15, [T.t3]: 9 },
  total: 56,
};

export default plan;
