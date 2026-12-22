/**
 * Reshape plan: RRB NTPC Undergraduate Reasoning "Series" (209 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 209 stems and solutions (2026-12-22). Every key was re-solved: the 49 counting rows by a
 * small solver that reads the printed row and the condition, the 96 letter parts of the cluster rows
 * by a per-position step solver, and the 64 number rows and the number parts of the letter-number
 * rows by hand. Every key agrees and no row opens with a Note. The ingest filed the rows under nine
 * subtopics, four of them with 1 to 3 rows. Cut here by the method that solves the row: counting
 * neighbours in a printed row; letter clusters by position; number series by differences (squares
 * and cubes as differences fold in here, since the method is the same); multiplying series; and
 * letter-number clusters last, since their number part uses every number rule before them.
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 209 Series rows, the same as the dump,
 * so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  counting: "Counting in Letter, Number and Symbol Series",
  clusters: "Letter Clusters",
  differences: "Difference Series",
  multiply: "Multiplication Series",
  alphanumeric: "Alphanumeric and Pattern Series",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Reasoning",
  chapter: "Series",
  order: [T.counting, T.clusters, T.differences, T.multiply, T.alphanumeric],
  byPrefix: {
    [T.counting]: [
      "01830157", "042cfd00", "057a4956", "1058ea1c", "15c7aa67", "19b58370", "1b263084", "1e0fb988",
      "22e4e646", "249d84a1", "258fc3e6", "2fb5b0f4", "3cdd8e3b", "4da74fb7", "4ea9a3ef", "53d5ce84",
      "5e9e3739", "6267329b", "6a7e1d69", "7195aeb1", "7337cb22", "7338308b", "79136d20", "83c1b371",
      "8a2c8311", "8b7b2602", "8d3e674a", "8e7db125", "9663767a", "98330a66", "9d882c04", "a06d742d",
      "a4721fe9", "aab2f503", "ae548756", "b11be2ef", "b2195c29", "bb62aee2", "c1d06340", "ca842fc1",
      "d7e7917e", "d827d214", "dea1d6aa", "df52f28b", "dff8615a", "e31742da", "e485976c", "e51943fb",
      "f677b65a",
    ],
    [T.clusters]: [
      "042ac3de", "062b419d", "09443d7d", "0c6790ff", "0d3949e1", "1306f20f", "1d980103", "24371c36",
      "2e7cf1f6", "319ad44c", "333ef47a", "36b4457b", "37711072", "37b70b9a", "3a5c5f25", "42303867",
      "4d901aed", "51f7fcd2", "5444861a", "55c56fdb", "5d6ec302", "625f32b8", "658a9806", "6da2f391",
      "6e21034b", "76b0b53b", "77a8832d", "78c57db6", "7d23d313", "7d9ed235", "7f2bf25a", "8d8f90f3",
      "95bec86f", "9fc154f0", "a399a123", "a4f57641", "aed3880a", "b0a1bbbf", "b483e879", "ba352e8c",
      "bd1fa68a", "bf6c8850", "c75f2d5c", "caa181a4", "d16c1140", "d1eaf862", "d44215b7", "dd335a68",
      "f16188bb", "f1d76ef9", "f7f91624", "f83dc0a9",
    ],
    [T.differences]: [
      "03c56d73", "043f0cae", "05df1a24", "08f8c699", "0cb48400", "0ddf0450", "142be915", "173b64ef",
      "1fa8d012", "22fb5a2b", "2301010a", "236dc1a0", "25e29db2", "2b4377f2", "2f6f9426", "31c21199",
      "32b88b76", "350e7ca5", "486bb817", "49e43760", "4ca68543", "4d7a2b3e", "4e2e77b6", "5464eab2",
      "5ccfa63a", "5d829195", "5f96be53", "65c0922c", "74fc7221", "7c35dd0e", "7e8f705d", "856eaa91",
      "9f5269e0", "9feedaa6", "aa1864bb", "aa5d7119", "acb857e0", "b6937049", "b6aac9cc", "b77f25f7",
      "b96ec4ab", "bcc18075", "be5a238c", "c0e0a3d5", "c5a003ba", "c726ac44", "ca7032c5", "cb27deae",
      "cb75013c", "cd23a31e", "ce429273", "dcc8d57e", "e1ada889", "e69e4e7f",
    ],
    [T.multiply]: [
      "15742585", "3684540e", "3c8e571c", "45963383", "518075b1", "5cb19fbd", "69a4f3be", "6d132fba",
      "742664b4", "c9caba84",
    ],
    [T.alphanumeric]: [
      "0427db3a", "0af8731b", "0c17b068", "1602350f", "1648350f", "167aa7da", "1f2bef13", "217128dd",
      "2284141f", "23569c68", "25f9848b", "260db61b", "273591ed", "2c2bbf70", "39848157", "431c5fc9",
      "43e5c8f0", "4fb6c82a", "511ec77c", "53877642", "5d35b286", "6308cbab", "6a664171", "6fb54cf0",
      "7fb1b527", "7fe4168c", "80bf371e", "82cbc375", "8c2daed4", "9c379d4b", "9c87fd3e", "9de6633d",
      "a1f95a30", "a399d146", "a7720050", "a87a9014", "aecc1b35", "b2478395", "bdab441f", "c1f7cf88",
      "cdd6ecf7", "d6098c71", "f4a52824", "f7ef7797",
    ],
  },
  expected: {
    [T.counting]: 49,
    [T.clusters]: 52,
    [T.differences]: 54,
    [T.multiply]: 10,
    [T.alphanumeric]: 44,
  },
  total: 209,
};

export default plan;
