/**
 * Reshape plan: MPSC Group B & C "Indian National Movement" (107 q). Every key re-solved.
 * No key in the bank (never featured): 734fa227 and 5fd9b711 (no option marked).
 * MPSC-key notices (never featured): bafffb5b (Responsive Co-operation Party), 9aa463bf
 * (the Muzaffarpur sedition case was Tilak's).
 * Doubtful keys, tagged but never featured or taught as fact: 734c12fb (New India "in
 * England"; Besant's New India was Madras, which e6d43b7c keys), c5e906ee (options b and d
 * are both Aurobindo), 7d72ee14, e6d579e7 (the INA was first formed by Mohan Singh),
 * ad23de4d (Ambedkar's party was the Independent Labour Party), 3c37c7a4.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Early Associations and the Bombay Leaders",
  t1: "Founding and Early Sessions of the Congress",
  t2: "Moderates, Extremists, Swadeshi and Home Rule",
  t3: "Revolutionaries in India and Abroad",
  t4: "Gandhi and the Mass Movements",
  t5: "Workers, Peasants, Women and Students",
  t6: "Constitutional Reforms and the Road to Independence",
  t7: "Communal Politics, Parties and Historians",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "History",
  chapter: "Indian National Movement",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6, T.t7],
  byPrefix: {
    [T.t0]: ["22ac9c2a", "47997612", "9eaaeaf1", "775edf19", "7d72ee14", "979099cc", "89cc44e8", "6510fe76"],
    [T.t1]: ["598046b5", "a0c14d1c", "129fd05c", "70dfce97", "734fa227", "8414fd28", "224cad90", "f408ee96", "17caa72a", "bc7dbb5e", "f62a7c66", "ddb760fa", "7b907381", "a952fcb5", "7fe590c6"],
    [T.t2]: ["068b8de9", "c5e906ee", "c685b243", "2c81139a", "89f02a91", "5cd73db0", "a9dc8414", "0a49d207", "9aa463bf", "ea446dda", "8ffb5792", "a8d79c9e", "e6d43b7c", "5e0db7be"],
    [T.t3]: ["47934a07", "3bb4897b", "6a5f0e9d", "989454d2", "638bbeb6", "42ba819e", "e9054a2e", "c2b54bdb", "c451e718", "b0071819", "d29c1a7d", "00381d85", "782253a7", "c3619fe5", "734c12fb", "977614ac", "adead116", "22e3d8bd", "e6d579e7", "13f6614e"],
    [T.t4]: ["0526737f", "6448c694", "e0bf5ee7", "97b4d442", "06b414eb", "7a8d4568", "654a40d6", "5fd9b711", "c8e63f7e", "2cb8914c", "acbb1b0e", "590a7872"],
    [T.t5]: ["4adfcd9d", "58f39436", "72587841", "4ec4cb0a", "ad23de4d", "0c22a4b1", "a7102cb4", "ff809546", "3c37c7a4", "a8b16430", "96e2d343", "130876bb", "6c800b79"],
    [T.t6]: ["49e3b8c1", "13344ea3", "6652acad", "f1541947", "554dc668", "b4c297f2", "c80dac5b", "5752795d", "92e7844d", "7856699f", "2038f36d", "f722a97e", "93997612", "e57418af", "d1003ae8"],
    [T.t7]: ["5f7757ff", "292ba8a5", "bafffb5b", "8ac55dde", "def885b3", "44f7c496", "5fae6cd9", "ae753833", "664b416d", "f038242a"],
  },
  expected: { [T.t0]: 8, [T.t1]: 15, [T.t2]: 14, [T.t3]: 20, [T.t4]: 12, [T.t5]: 13, [T.t6]: 15, [T.t7]: 10 },
  total: 107,
};

export default plan;
