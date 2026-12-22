/**
 * Reshape plan: RRB NTPC (Graduate) General Awareness Polity "Fundamental Rights, DPSP and Local
 * Governance" (39 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 39 rows and solutions (2026-12-22) and checked every key by hand. Every key agrees, no
 * row opens with a Note, no row carries a figure, and no solution reaches a different option.
 * The ingest spread the rows over four subtopics: Fundamental Rights (7), Fundamental Duties (4),
 * Directive Principles (15) and Local Self-Government (13). Duties alone are too few for a page,
 * so they join the Rights on page one (Part III and Part IVA, both "a citizen and the State" lists
 * of Articles). Cut into three pages in teaching order: Rights and Duties; the Directive
 * Principles; then panchayats and municipalities last, because the panchayat page starts from
 * Article 40, a Directive Principle taught on page two.
 *
 * PRIVATE rows: the dump's 39 rows equal the manifest's count, so none is known. If the main
 * session's dry run names one, file a row from "Fundamental Rights" or "Fundamental Duties" on the
 * rights page, "Directive Principles of State Policy" on the DPSP page, and "Local Self-Government
 * and Panchayati Raj" on the local page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  rights: "Fundamental Rights and Duties",
  dpsp: "Directive Principles of State Policy",
  local: "Local Self-Government and Panchayati Raj",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Polity",
  chapter: "Fundamental Rights, DPSP and Local Governance",
  order: [T.rights, T.dpsp, T.local],
  byPrefix: {
    [T.rights]: [
      "194e07f9", "346d0653", "7e0a4d9a", "c44222b0", "1eaf234a",
      "04479898", "2625ebf4",
      "0e0214c4", "1b816517", "370d02ad", "a19e15d9",
    ],
    [T.dpsp]: [
      "250d1377", "8fab7f9a", "dca90a13", "49d4852c", "69e31831",
      "01ad976e", "3692798f", "9a6947cb", "d2ddb80f", "ea25f0da", "a34a708b", "71ce3835",
      "87542d98", "f2e72051", "49d15d10",
    ],
    [T.local]: [
      "e5637abe", "8b96d138", "8fbd99a0",
      "45c10fa0", "7acd6bf0", "ee544eff", "753339b8", "575e451b",
      "18128586", "63e662c7", "21887b79", "739fef59", "32f7043b",
    ],
  },
  expected: {
    [T.rights]: 11,
    [T.dpsp]: 15,
    [T.local]: 13,
  },
  total: 39,
};

export default plan;
