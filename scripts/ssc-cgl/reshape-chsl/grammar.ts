/**
 * Reshape plan: SSC CHSL Tier I English "Grammar" (115 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 115 rows (2026-12-22, notes wave). Voice (48) and speech (38) keep their pages. The other 29
 * rows sat under eleven small subtopics: the tense, question-form, connector, article and word-sense
 * rows become "Sentence Grammar", taught first because voice and speech both lean on naming the tense;
 * the preposition and phrasal-verb rows become one page. Nine rows are flawed as printed (each carries
 * a Note): 3b4c322b, 41519489, 63933382, 7963b147, cac3b4e5, e2634a22, f19fce75, b046a087, b591b822.
 */
import type { ReshapePlan } from "../reshape";

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "English",
  chapter: "Grammar",
  order: ["Sentence Grammar", "Active and Passive Voice", "Direct and Indirect Speech", "Prepositions and Phrasal Verbs"],
  byPrefix: {
    "Sentence Grammar": [
      "81cea960", "a7488110", "23b1db15", "2f932fd5", "3c67130b", "751540bd", "ad8791b2", "b437aba1", "b591b822", "e5eb2675",
    ],
    "Active and Passive Voice": [
      "0445e0fb", "0a35fc35", "0add4c2a", "18c7c457", "21bf4f05", "228f0e71", "26da590b", "37943891", "39da9980", "3b4c322b",
      "41519489", "4171295b", "46fe8b70", "475742fb", "4b3942f9", "502d621d", "544e243c", "5a3a9ccf", "5b22089f", "61a294c0",
      "62148d71", "63933382", "6bafe144", "73f94d4f", "7963b147", "82714c52", "885ae9e9", "9067ced3", "955e1307", "96868656",
      "9800d106", "9eba2eb4", "9fd501d6", "b25525f9", "bec8a6a6", "c1e49065", "c32c00d4", "ca123d4f", "cac3b4e5", "cc11bc29",
      "cf5e2c82", "d02d741a", "d7d2ffde", "dddb3d26", "e377f4c3", "e69f7c16", "ea1b36e3", "eda2f586",
    ],
    "Direct and Indirect Speech": [
      "037d296e", "049b656e", "0b4d0b07", "121eeeb2", "2c427384", "2dbef13d", "2ec477d3", "31ef430e", "3386014a", "45fb64f7",
      "47a4e537", "4eef32b1", "550c1de8", "6ae27d56", "71103b26", "776c4f91", "7aef79af", "7c831b5c", "832b10d6", "8526f3ed",
      "8e51165e", "91b73f0c", "9a5bf57a", "a1acf6e5", "a98d3bed", "ad3751f3", "af94ff7a", "c1e0e687", "c5e79e7c", "cee0184b",
      "d60f89fc", "e25852fa", "e2634a22", "e454c777", "ee661d6d", "f19fce75", "f3e01aa0", "f4d6a0c5",
    ],
    "Prepositions and Phrasal Verbs": [
      "dff00fcd", "08fa1844", "0df8e8be", "11838bab", "2eecf716", "3017308d", "53d10c04", "5d0fb25d", "6c16887c", "6f6e8d8b",
      "77ae8a34", "7b80ce30", "7cbd4c89", "859bd534", "8f8743a1", "9a04b404", "b046a087", "b20abd96", "e3581b49",
    ],
  },
  expected: {"Sentence Grammar": 10, "Active and Passive Voice": 48, "Direct and Indirect Speech": 38, "Prepositions and Phrasal Verbs": 19},
  total: 115,
};

export default plan;
