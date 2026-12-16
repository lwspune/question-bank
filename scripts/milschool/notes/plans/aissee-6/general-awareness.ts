/**
 * Reshape plan: AISSEE Class 6 "General Awareness" (34 q, 2020, 2022-2026). Every key re-solved.
 * Four pages: inventions and firsts, books and authors, sports and awards, defence and organisations.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  inventions: "Inventions and Firsts",
  books: "Books and Authors",
  sports: "Sports and Awards",
  defence: "Defence and Organisations",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "General Knowledge",
  chapter: "General Awareness",
  order: [T.inventions, T.books, T.sports, T.defence],
  byPrefix: {
    [T.inventions]: ["50c554a3", "5cb43628", "a81680c4", "154ca868", "7a252c60", "e52d0184", "9bb2cd24", "4ed08a57"],
    [T.books]: ["96a82c4e", "ccc443f0", "f4b13a95", "ff30dc57", "42f4fcfd", "ac4fb9bd", "4dff0e24"],
    [T.sports]: ["e652d8f6", "9a696668", "bbf85437", "4611b0c7", "bb190b6f", "72806c8c", "06a9fd32", "6ccbf491", "c638b2d3", "7d67f88f", "e37c0199"],
    [T.defence]: ["747c08c1", "5d5ae3f1", "a621c2be", "46233945", "817e5efc", "4236475f", "313c2e9b", "358c516f"],
  },
  expected: { [T.inventions]: 8, [T.books]: 7, [T.sports]: 11, [T.defence]: 8 },
  total: 34,
};

export default plan;
