/**
 * Reshape plan: SSC CHSL Tier I English "Reading Comprehension" (60 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 60 rows (2026-12-22, notes wave): 14 passages from 14 shifts of 2025, nine with five questions
 * and five with three. The ingest left ten subtopics, eight of them under 8 rows, so they fold into four
 * teaching pages: stated facts and reasons, word meaning in context (with antonyms and word hunts), the
 * main idea with idiom matching, and the grammar questions CHSL sets on a passage's own sentences
 * (voice, tense, clause and phrase types, word class). Four rows are flawed as printed and carry a Note:
 * 3a50b4d8, c210c940, 1f5d693f, dc25bbca.
 */
import type { ReshapePlan } from "../reshape";

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "English",
  chapter: "Reading Comprehension",
  order: ["Finding Facts in the Passage", "Word Meaning in Context", "Main Idea and Inference", "Grammar in the Passage"],
  byPrefix: {
    "Finding Facts in the Passage": [
      "0539d2e3", "28ad3196", "aa663bd4", "aef06f4a", "0f9b7f9b", "1c3ef08d", "3f309027", "4bbfee42", "650ebfe3",
      "6556705f", "af5cd066", "deca2b5a", "e56dc10e", "eaa31d4d", "327175b7", "ad1e797a", "dc6d07d0",
    ],
    "Word Meaning in Context": [
      "28089474", "2a4e5760", "69fca603", "729e227d", "9651587f", "a5976dec", "aa820e6a", "aa83c574", "bd192b4e",
      "ca5dedac", "d2809926", "d79f97f6", "dc25bbca", "e1315479", "e5305d66", "3a50b4d8", "1f5d693f", "5902db39",
      "dabd3f0c", "8ef189a9", "41229a0f",
    ],
    "Main Idea and Inference": [
      "3aa13f7b", "b35c62dd", "be82f4fb", "c0c16371", "e7b53be0", "4548197a", "e24d655f", "e51c17a7", "12ded026",
      "d96e10b2",
    ],
    "Grammar in the Passage": [
      "0d13adc5", "1623acc5", "32e83b4d", "464aa289", "9b8ce608", "c210c940", "e9eb4f2e", "ebff1b82", "ef333891",
      "9c09a971", "a07fc21a", "a34a9944",
    ],
  },
  expected: {
    "Finding Facts in the Passage": 17,
    "Word Meaning in Context": 21,
    "Main Idea and Inference": 10,
    "Grammar in the Passage": 12,
  },
  total: 60,
};

export default plan;
