/**
 * Reshape plan: RRB NTPC (Graduate) General Awareness Geography "Indian Geography — Economy,
 * Resources and Transport" (38 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 38 rows and solutions (2026-12-22) and checked every key by hand. Every key agrees and
 * no row opens with a Note. The ingest spread the rows over nine subtopics of one to eleven rows.
 * Cut here into four pages in teaching order: people first (the census, growth, density, literacy
 * and language families), then the land (seasons, farming types, plantation crops, soils and
 * irrigation, the hill-area programme), then what lies under it and what it powers (minerals and
 * their belts, nuclear and coal power, steel plants and industrial regions), and last the service
 * sector with transport, the tertiary activity that links the other three.
 *
 * PRIVATE rows: the dump's 38 rows equal the manifest's count, so none is known (the Graduate
 * bank is PUBLIC). If the main session's dry run names one, file a row from "Population and
 * Census 2011" or "Population, Census and Urbanisation" on the population page; "Agriculture,
 * Crops, Soils and Land Use" on the agriculture page; "Minerals and Mining", "Manufacturing
 * Industries" or "Energy and Industries — Power, Petroleum, Iron and Steel" on the minerals page;
 * and "Transport and Ports", "Highways, Railways and Transport Corridors" or "Economic Sectors
 * and Government Schemes" on the transport page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  population: "Population, Census and Urbanisation",
  agriculture: "Agriculture, Crops, Soils and Land Use",
  minerals: "Minerals, Energy and Industries",
  transport: "Transport and Services",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Geography",
  chapter: "Indian Geography — Economy, Resources and Transport",
  order: [T.population, T.agriculture, T.minerals, T.transport],
  byPrefix: {
    [T.population]: [
      "64e61c32", "e53e953a",
      "9a13c850", "e333d4ef", "eb5d51c0",
      "41717903", "4c7016f4", "52ff1990",
      "07120423",
    ],
    [T.agriculture]: [
      "3de984e0", "8f8608c8", "2b6cf78c", "23998e57",
      "68dbe1ee", "9c9eb693", "ce399540", "9f826e14",
      "86764b3c", "156ddc63", "aedf93ed", "dbaf697e",
    ],
    [T.minerals]: [
      "18917111", "726011db", "82b11758", "dac2dada",
      "44339411", "45e47b8c", "f3ac4e05", "733a1e08",
      "1c4936e3", "f59039ee",
    ],
    [T.transport]: [
      "10191397", "66a1bb23",
      "3e55a75d", "83a828f5", "a7bd242e",
      "0a874217", "3e61a0a2",
    ],
  },
  expected: {
    [T.population]: 9,
    [T.agriculture]: 12,
    [T.minerals]: 10,
    [T.transport]: 7,
  },
  total: 38,
};

export default plan;
