/**
 * Reshape plan: RRB NTPC (Graduate) General Awareness Economics "Money, Banking and Public
 * Finance" (19 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 19 rows and solutions (2026-12-22) and checked every key by hand. Every key agrees.
 * One row opens with a Note and is tagged but never featured: a9d46325 (options A and B describe
 * the same 1997 change). One row has no Note but is doubtful as printed: e4518485 (Operation
 * Twist; statement 2 says it "brought liquidity" though the buys and sells were equal), so it is
 * tagged and never featured either.
 * The ingest spread the rows over six subtopics, two of them a single row ("Budget, Fiscal Policy
 * and Taxation" and "Taxation and Public Finance"). Cut here into two pages, since no single
 * subtopic reaches eight rows: money, the RBI and banks first (11 rows), then the budget, fiscal
 * policy and taxes (8 rows), which compares fiscal policy with the monetary policy taught before.
 *
 * PRIVATE rows: the dump's 19 rows equal the manifest's count, so none is known. If the main
 * session's dry run names one, file a row from "Money, the RBI and Monetary Policy", "Banking,
 * RBI and Financial Institutions" or "Banks, Microfinance and Financial Inclusion" on the money
 * page, and a row from "Union Budget and Fiscal Policy", "Budget, Fiscal Policy and Taxation" or
 * "Taxation and Public Finance" on the budget page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  money: "Money, the RBI and Banking",
  budget: "Budget, Fiscal Policy and Taxation",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Economics",
  chapter: "Money, Banking and Public Finance",
  order: [T.money, T.budget],
  byPrefix: {
    [T.money]: [
      // monetary policy: aim, target, tools
      "a3117fda", "cbc4e2a4", "e4518485",
      // the RBI after 1991
      "172174dc", "a9d46325",
      // banks, banking laws, development institutions
      "89a49cbc", "5959b417", "97268b6f", "6b8855d6",
      // inclusion: SHGs and Jan Dhan
      "16faef4b", "e86719ce",
    ],
    [T.budget]: [
      // deficits and the FRBM
      "23ec1ee0", "c790d183",
      // fiscal policy stance
      "a503b515", "47b54f94",
      // Union Budget 2025-26
      "93d10d8f", "a18c1122", "bb67f3bd",
      // taxes
      "e02f2c7f",
    ],
  },
  expected: {
    [T.money]: 11,
    [T.budget]: 8,
  },
  total: 19,
};

export default plan;
