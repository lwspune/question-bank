/**
 * Reshape plan: AISSEE Class 9 "The Constitution and Government" (32 q, 2020-2026). Every key re-solved; one row
 * carries a notice (6065d07e). Four pages: the Constitution and rights, Parliament, courts, local government.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  constitution: "The Constitution and Fundamental Rights",
  parliament: "Parliament and State Government",
  courts: "Courts and Criminal Justice",
  local: "Local Government",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Social Science",
  chapter: "The Constitution and Government",
  order: [T.constitution, T.parliament, T.courts, T.local],
  byPrefix: {
    [T.constitution]: ["59ab7e3c", "a4f6708a", "e4b74c72", "7593969e", "58b45ac1", "f90555aa", "8309e9e4", "e82989d6", "2af79fc8", "e8ea1fd8", "4a900275"],
    [T.parliament]: ["3c8640a0", "5d34288e", "da8ff343", "db02d12d", "89b46f66", "177c6998", "d823ed59", "fff8f9e2", "b6de020e"],
    [T.courts]: ["737a0e9c", "6065d07e", "702dcd1c", "7ba44c0a", "41a4c76d", "a52f0c76"],
    [T.local]: ["2fbd448a", "c8860d97", "d26c46c3", "10b0d81f", "f657efb0", "3e0e3414"],
  },
  expected: { [T.constitution]: 11, [T.parliament]: 9, [T.courts]: 6, [T.local]: 6 },
  total: 32,
};

export default plan;
