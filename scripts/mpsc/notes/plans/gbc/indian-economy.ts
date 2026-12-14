/**
 * Reshape plan: MPSC Group B & C Prelims "Indian Economy" (311 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/gie.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "National Income and Its Measurement",
  t1: "Growth and Structural Change",
  t2: "Planning, Five Year Plans and NITI Aayog",
  t3: "Poverty and Human Development",
  t4: "Population and Demographic Transition",
  t5: "Employment and Rural Development Schemes",
  t6: "Agriculture: Growth, Crops and Revolutions",
  t7: "Agricultural Credit, Cooperatives and Policy",
  t8: "Industry and Industrial Policy",
  t9: "Economic Reforms and the WTO",
  t10: "Foreign Trade and Investment",
  t11: "Money, Money Supply and the RBI",
  t12: "Monetary Policy and Credit Control",
  t13: "Commercial Banks and Banking Reforms",
  t14: "Fiscal Policy, Public Debt and Finance Commissions",
  t15: "Budget, Deficits and the FRBM Act",
  t16: "Taxation and GST",
  t17: "Recent Union Budgets",
  t18: "Accounting Basics",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Economics",
  chapter: "Indian Economy",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6, T.t7, T.t8, T.t9, T.t10, T.t11, T.t12, T.t13, T.t14, T.t15, T.t16, T.t17, T.t18],
  byPrefix: {
    [T.t0]: ["a3545331", "c74ff6f5", "bd6fcbc0", "b14ad0ee", "4344da15", "9e1ae6da", "bb40b48d", "61fd1d45", "dcfdd82b", "3179bfbf", "0b003739", "49e05ba6", "84a8da4e", "fd880121"],
    [T.t1]: ["45f6844c", "cc419a7c", "fddd694d", "b255ad81", "c894abfd", "0d1dbda1", "59787bb5", "4b54fb88", "687a2bed", "dea765e9", "c457b565", "04678f8a", "0e957884"],
    [T.t2]: ["0afac41d", "325ad252", "131909ea", "2857b640", "6b0180f3", "d279bdb0", "eab0e81b", "c8549521", "4dfdfb6f", "e70bbfbd", "50ad223a", "ea03ed11", "ba1bad59", "a57bc4b9", "1c43f3dc", "69274920", "783b075f", "94c285cb", "316f560a", "71faa016"],
    [T.t3]: ["1bd60643", "23ba5267", "39834b4f", "b61d4521", "1126fe73", "50b70348", "92c174c6", "0260b61f", "4e5159f7", "63243697", "6d6cd32e", "4f60018b", "89038290", "041e3ab0", "f1151dbf", "68ba15ea", "f80715ba", "10a4988b", "d841e079", "ec386773", "6d141f49", "6d3d48d8", "d64ffcac", "9f8a6823"],
    [T.t4]: ["ae0f7426", "163005e3", "9d0e3fd2", "c3004cc2", "13a40636", "d0ed43b4", "03beba44", "bd6fe5dc", "3c3bc081", "ffffa1ae", "14e0d967", "df2e010f"],
    [T.t5]: ["4cd6cf3c", "06f734a6", "461a8b0d", "aba4ba50", "7c5247c9", "ace57f6f", "85f7b36a", "635c4170", "80257cf5", "d07ecb92", "0d64adad", "e15d0dc8", "11769f4d", "5ddc529c", "0249cb27", "0a8b9db8", "e2e3f795"],
    [T.t6]: ["f71fda8b", "ab428751", "0e020d75", "17d25e50", "3472a3d5", "05bcfd84", "5b52880d", "1aba16a1", "e0e472da", "ba4f1267", "b1ae97ab", "013772cf", "b1bb6e43", "f930ce37", "b15a80da", "7e5ebaf6", "65df816d", "a5575f1d"],
    [T.t7]: ["200a750e", "97a0d43a", "4b5399ba", "2836aee1", "cba43be6", "1b0f4170", "918974e6", "8b0360b8", "c8df23d9", "c5a9a016", "f84889c4", "c25455ae"],
    [T.t8]: ["7b6ae838", "57874612", "11d3f6c9", "a522d9ed", "d1326f28", "5e580563", "eb22b5ba", "17d4d001", "fb4596d1", "9a2e3b16", "1b2d92ff", "20f24f14", "6a58d3bb", "842434fd", "40f98438", "0b374bc7", "d5c6c213"],
    [T.t9]: ["c1d1ec7f", "406afa8d", "e2e400a9", "fa874675", "86d8a567", "90291f50", "1290eb76", "8a6d7953", "795c96a1", "6d2e2e01", "44d25483", "196329ed", "65937cfc", "7b27b438", "c1386284", "1ff17615", "358a09eb", "8ecbab10", "f0563f7f"],
    [T.t10]: ["5567b9d7", "dbec9547", "9a2bab07", "0fee7f80", "1412fa87", "42c93027", "737fca0c", "95f7d259", "c150ab79", "fd4ba394", "134edf12", "49ea596b", "2a59a259", "635e7a3d", "1a1739d8", "9709fc95", "9abb3790", "b5381233", "54741b85", "fe4e4261"],
    [T.t11]: ["b3e58a8f", "5a15c690", "49944a1b", "bb807929", "46240cae", "4682651b", "86263880", "190664f6", "110b3e03", "803fd4be", "a0ec3de2", "199bedfe", "6837ba3e", "f7e57d9d", "79a34ab6", "e57fe631"],
    [T.t12]: ["018caf7d", "63b8ff5d", "df936fe8", "6412942a", "c0bffe15", "0f556289", "ff090693", "059f7658", "34734e1c", "d51c1007", "0f31b473", "0f94b9bc", "743c048d", "fd9da960", "bff557f3", "2129ed44"],
    [T.t13]: ["50e0e4da", "7c7a3440", "1ca5a008", "bb871556", "e2dd00c4", "5c33834b", "d70915ae", "e135bb3f", "e90cfde7", "14365341", "07a67994", "7dddcf4f", "b74173ee", "38f2f911", "6d55090a", "83170002", "4962f309", "8e8b9b48", "46487658", "12950149", "32299fbf"],
    [T.t14]: ["eb802005", "dc6f5d8f", "d8391a59", "ed644290", "8c2bfd29", "850922e5", "403daec2", "b68386f6", "97dde3bc", "d1fe66dd", "7c757dfd", "089b9f54", "71da323e", "f03fe88b", "7afa1f30", "212c26a3", "f90093c4", "8b888ed8", "32e1de2b"],
    [T.t15]: ["b5760898", "e6702a5d", "94664126", "bcd3d2ba", "ed8ba928", "91ba0ffe", "44e6a5fc", "b44802f8", "d2b8addc", "10a8c590", "698035e4", "59e522fe", "967a69eb", "c33f5a35", "c9cfef7c", "7d3800c4", "4f7f7123", "6170af50", "aec39f6b", "7778202c", "cdb54c47", "c3a15aca", "2ce2c4f7"],
    [T.t16]: ["54525fc5", "cf1b8f3a", "82ab8b07", "eebe7e7f", "73c653de", "3a9dea08", "b65e260d", "4c08cb5b", "fb373210", "1288dd19", "69704a8e", "bd3756b7", "45c27e1a", "691743e3", "f92c4f11", "b79a963f"],
    [T.t17]: ["47b6cc68", "df4da137", "15a705aa", "66bd7622", "584c7c67", "823690ae", "a2b89f82", "1f734beb", "c664e9b5", "a613ff0f"],
    [T.t18]: ["e152977b", "65228e27", "429bec06", "1a0dab81"],
  },
  expected: { [T.t0]: 14, [T.t1]: 13, [T.t2]: 20, [T.t3]: 24, [T.t4]: 12, [T.t5]: 17, [T.t6]: 18, [T.t7]: 12, [T.t8]: 17, [T.t9]: 19, [T.t10]: 20, [T.t11]: 16, [T.t12]: 16, [T.t13]: 21, [T.t14]: 19, [T.t15]: 23, [T.t16]: 16, [T.t17]: 10, [T.t18]: 4 },
  total: 311,
};

export default plan;
