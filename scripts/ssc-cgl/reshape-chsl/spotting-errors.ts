/**
 * Reshape plan: SSC CHSL Tier I English "Spotting Errors" (110 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 110 rows (notes wave 2026-12-22). The ingest filed 49 rows under "Sentence Improvement" and 6
 * under "No Error (Correct Sentence)", which are question FORMATS rather than grammar points; every row is
 * re-filed here by the grammar point its answer turns on, into six teaching pages.
 */
import type { ReshapePlan } from "../reshape";

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "English",
  chapter: "Spotting Errors",
  order: [
    "Agreement and Pronouns",
    "Tenses and Verb Forms",
    "Articles and Determiners",
    "Word Choice and Word Form",
    "Prepositions and Phrasal Verbs",
    "Connectors and Word Order",
  ],
  byPrefix: {
    "Agreement and Pronouns": [
      "06ef79e0", "18125fa6", "2aec4644", "8a3a0bf9", "35a9b153", "1bb7d0b1", "3c7a5920", "8c3c8a71",
      "ab7a6dd4", "283081a4", "78d778d9", "53d795e7", "af02bacf", "5e61708e", "86eb7c8d", "7fbb05ec",
      "1f483008", "cdd9ba01", "2008373d",
    ],
    "Tenses and Verb Forms": [
      "0ff26f8b", "8da41353", "dae70456", "0f97fc0f", "b78a618b", "0abc2d25", "31163eba", "4a75ebc2",
      "58002c9b", "ca284623", "3b95113c", "bcbe5ff4", "176cb6b8", "c2779987", "e317881c", "f0f54c3f",
      "0059894e", "442ea345", "a543ca77", "cb16e75b", "7f08af38", "fdbc969e", "2fd5f044", "59a337aa",
      "0e5b3e0a",
    ],
    "Articles and Determiners": [
      "8603fd6c", "90235034", "95480cab", "ced56965", "7b28c5e4", "1e53c45d", "3b4e27cf", "abf27019",
      "c8193fad", "83208b43", "ac7afdc8", "6d621cfe",
    ],
    "Word Choice and Word Form": [
      "9364facb", "e11d22d3", "0617b2ef", "31b3a8d9", "b8a64b2d", "a9d21740", "3741196e", "c7e19bc3",
      "a5b2eed3", "3f9e1b0e", "001ad7fa", "21a5e056", "19f027ef", "4d7a2549", "a722d541", "9b968689",
    ],
    "Prepositions and Phrasal Verbs": [
      "5998da51", "a5554e63", "55628c1e", "9747bd3e", "4b7af827", "4e518772", "800542bc", "aa0ec170",
      "5c25c10e", "f9690234", "69f66fc8", "bce61cdc", "511faae7", "8d7c8cfa", "c4902b79", "de90964e",
      "2041fd07", "d3558489", "74cacdb6", "3b20642f", "04def810", "17d986d5", "234eeb15", "30a84eb3",
      "406d6efb", "ac090231", "e3b9e8c2", "d9a08c9e",
    ],
    "Connectors and Word Order": [
      "09b5107a", "e4b890f3", "90075d89", "dc421d7d", "644a9807", "c07bcb17", "f218206d", "5e86ba87",
      "e4828608", "742f3030",
    ],
  },
  expected: {
    "Agreement and Pronouns": 19,
    "Tenses and Verb Forms": 25,
    "Articles and Determiners": 12,
    "Word Choice and Word Form": 16,
    "Prepositions and Phrasal Verbs": 28,
    "Connectors and Word Order": 10,
  },
  total: 110,
};

export default plan;
