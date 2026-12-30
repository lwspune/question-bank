/**
 * CLAT 2027 against the Consortium's final key (18 Dec 2026): our blind answers
 * agreed on 115 of 120, and each of the other five is ruled in
 * scripts/clat/data/2027.adjudication.json. The key is read from the score
 * calculator's copy, so the bank's rulings and the calculator cannot drift.
 */
import { describe, expect, it } from "vitest";
import { KEY_NOTICES } from "../scripts/clat/config";
import { loadAdjudications, loadDerived, loadPaper } from "../scripts/clat/io";
import { assembleYear, crosscheck, keyNoticeIssues, type ClatKey } from "../scripts/clat/lib";
import { finalKeySql, ROW_IDS } from "../scripts/clat/finalKey2027";
import { FLAWED_QUESTIONS } from "@/lib/mocks/flawed";
import { officialKey } from "@/lib/scoreCalc/clat";

const key: ClatKey = Object.fromEntries(officialKey().map((k) => [String(k.number), k.label!]));
const paper = loadPaper(2027);
const derived = loadDerived(2027);
const DISPUTED = ["6", "33", "37", "82", "88"];

describe("CLAT 2027 on the final key", () => {
  it("agrees with our blind answers on all but five", () => {
    const x = crosscheck(paper, key, derived);
    expect([x.agree, x.disagree]).toEqual([115, 5]);
    expect(x.rows.filter((r) => r.verdict === "DISAGREE").map((r) => r.ref)).toEqual(DISPUTED);
  });

  it("reads the notice's four changed answers", () => {
    expect(KEY_NOTICES[2027].changed).toEqual({ "6": "A", "81": "A", "82": "A", "83": "A" });
    expect(keyNoticeIssues(key, KEY_NOTICES[2027])).toEqual([]);
  });

  it("assembles whole: Q6 and Q33 take the official answer, Q37, Q82 and Q88 keep ours, all five with a note and grace", () => {
    const { rows, issues } = assembleYear({ paper, key, derived, adjudications: loadAdjudications(2027) });
    expect(issues).toEqual([]);
    expect(rows).toHaveLength(120);
    const five = rows.filter((r) => DISPUTED.includes(r.ref));
    expect(five.map((r) => [r.ref, r.answer])).toEqual([["6", "A"], ["33", "D"], ["37", "A"], ["82", "C"], ["88", "B"]]);
    for (const r of five) {
      expect(r.grace).toBe(true);
      expect(r.solution).toMatch(/^\*\*Note:\*\* .*Consortium/);
      expect(r.solution).toContain(`option (${r.answer})`);
    }
    expect(rows.filter((r) => r.grace)).toHaveLength(5);
  });

  it("gives the five to everyone in a mock", () => {
    const flawed = new Set(FLAWED_QUESTIONS.map((f) => f.id));
    expect(Object.keys(ROW_IDS)).toEqual(DISPUTED);
    for (const id of Object.values(ROW_IDS)) expect(flawed.has(id)).toBe(true);
  });

  it("writes one guarded transaction: the live row must be the one we solved, and only Q6 and Q33 change answer", () => {
    const sql = finalKeySql();
    expect(sql.trim().startsWith("begin;")).toBe(true);
    expect(sql.trim().endsWith("commit;")).toBe(true);
    // The hashes the live rows carried on 2026-12-30.
    expect(sql).toContain("78ea7aa27028f510c1956529c3ccf7d97c5fb7c8a9a7aa314a96e96615799293");
    expect(sql).toContain("aad131871d2f6420693d8a1bbc6112b6b849a5ea58da021823bf701332c01e27");
    expect(sql.match(/update public\.options/g)).toHaveLength(2);
    expect(sql.match(/update public\.questions/g)).toHaveLength(5);
    expect(sql.match(/insert into public\.question_reviews/g)).toHaveLength(5);
  });
});
