import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Visualization and Spatial Reasoning, Mental Rotation and Views (118 q), six /notes pages:
 * rotating flat figures; mirrors, flips and sequences of moves; rotating solids, cubes and dice;
 * views and viewpoints; counting surfaces; cutting, merging and revolving solids. The chapter's 31
 * subtopics cut across these kinds, so every row moves by id. Every key read against its stem and
 * solution 2026-12-16: all agree with IIT Bombay's key (3 grace rows and 2 cancelled rows keep
 * their notices and are never featured).
 */
const plan: ReshapePlan = {
  subject: "Visualization and Spatial Reasoning",
  chapter: "Mental Rotation and Views",
  order: ["Rotating Flat Figures", "Mirrors, Flips and Sequences of Moves", "Rotating Solids, Cubes and Dice", "Views and Viewpoints", "Counting Surfaces", "Cutting, Merging and Revolving Solids"],
  bySubtopic: {},
  byPrefix: {
    "Rotating Flat Figures": [
      "bbdd02b2", "79c44684", "a962f199", "ad515442", "16bd1fe9", "bd787e91",
      "c69acef9", "eb572a28", "13d15f50", "49777b0e", "c86fea8d", "0e84221e",
      "a38baf24", "3f6f77af", "909c2a38", "8d6503d0", "57c66e01",
    ],
    "Mirrors, Flips and Sequences of Moves": [
      "4e18e67b", "4917dcef", "10f86398", "42b5a041", "f3e7dde3", "8755659e",
      "5cf33206", "b1267347", "b4ff8701", "fb81f494", "d70247f0", "2ec9380b",
      "c1aa5488", "3ebc787d", "e53734e3",
    ],
    "Rotating Solids, Cubes and Dice": [
      "00a3ee7c", "92cf1e36", "981735de", "4e84ac8b", "a944ba27", "fd2c0071",
      "d97a2869", "e4760420", "3c14edbb", "37c6f787", "d85b8a8c", "80692a9e",
      "c823ba58", "8ede9e71", "d03bd2c9", "03b80099", "2af8995a", "5dea016a",
      "a63a0eab", "6febb5c9",
    ],
    "Views and Viewpoints": [
      "4894ee9f", "7a7aaf55", "45832f70", "6351a71f", "a01921de", "c543749f",
      "ced36ee2", "258a4cd9", "c198de4c", "1d1589f3", "8b27a3ae", "87168f15",
      "9bd99b92", "b586e11a", "992a4004", "1f2ac31f", "19e5171a", "d2f6c879",
      "e1c9cf6d", "7e4680a0", "3823d442", "e0ddda27", "796ad35a", "ae0b901a",
      "6350e0d7", "8f114086", "8eaeaa44", "b3f1fac2", "e43415e2",
    ],
    "Counting Surfaces": [
      "5141e657", "6f8d24da", "913043eb", "be1790c3", "63f8473b", "7d6bf3ea",
      "fac942ff", "cd9e316a", "5d816475", "29e4da2f", "0aaa4547", "f2b148ba",
      "8e427be0", "16c7a526", "4bb39389", "d2fbc209", "19475613", "ed4cf350",
      "e23df2aa", "e63b46d1", "4b10f2c9",
    ],
    "Cutting, Merging and Revolving Solids": [
      "124fe330", "817c875c", "a76bf9df", "79b29d65", "f28ab1ab", "8b93d031",
      "bc6b3b3e", "80a9a5af", "3127413a", "0d1e692a", "ec26195f", "038290f2",
      "a35c972f", "f2379b86", "e3350027", "46e4dd40",
    ],
  },
  expected: {
    "Rotating Flat Figures": 17,
    "Mirrors, Flips and Sequences of Moves": 15,
    "Rotating Solids, Cubes and Dice": 20,
    "Views and Viewpoints": 29,
    "Counting Surfaces": 21,
    "Cutting, Merging and Revolving Solids": 16,
  },
  total: 118,
};
export default plan;
