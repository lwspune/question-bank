/**
 * NDA Maths Sets & Relations (2026-12-12): Learn's Class 11 "sets-and-relations", whose basics
 * are the Class 9 sets chapter (listing a set, subsets, union and intersection, complement,
 * counting a union). Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const sr = learnChapter("sets-and-relations");
const s9 = learnChapter("sets-9");

const ROSTER = sr("C01", "Roster and set-builder form");
const POWER_SET = sr("C02", "Subsets and the power set");
const UNION = sr("C03", "Union and intersection");
const COMPLEMENT = sr("C04", "Difference and complement");
const DE_MORGAN = sr("C05", "De Morgan's laws");
const TWO_SETS = sr("C06", "Counting with two sets");
const THREE_SETS = sr("C07", "Counting with three sets");
const OVERLAP = sr("C08", "Least and greatest overlap");
const CARTESIAN = sr("C12", "Ordered pairs and the Cartesian product");
const RELATIONS = sr("C13", "Relations: domain, co-domain and range");
const PROPERTIES = sr("C15", "Reflexive, symmetric, transitive");
const EQUIVALENCE = sr("C16", "Equivalence relations");

const LISTING_9 = s9("C01", "Sets: listing and rule methods");
const SUBSETS_9 = s9("C03", "Equal sets and subsets");
const COMPLEMENT_9 = s9("C04", "Universal set and complement");
const UNION_9 = s9("C05", "Union and intersection");
const COUNT_UNION_9 = s9("C07", "Number of elements in a union");

const SKILLS: Record<string, SkillRef[]> = {
  // Set fundamentals, operations and algebra
  "set-fundamentals": [ROSTER],
  "set-operations": [UNION, COMPLEMENT],
  "set-algebra-laws": [DE_MORGAN],
  "symmetric-difference-equality": [COMPLEMENT, UNION],
  // Counting, subsets and inclusion-exclusion
  "power-set-and-subsets": [POWER_SET],
  "inclusion-exclusion-two-sets": [TWO_SETS],
  "inclusion-exclusion-three-sets": [THREE_SETS],
  "survey-region-counting": [THREE_SETS, OVERLAP],
  // Relations and the Cartesian product
  "cartesian-product-and-relations": [CARTESIAN, RELATIONS],
  "relation-properties": [PROPERTIES, EQUIVALENCE],
  "testing-relations-by-rule": [PROPERTIES],
  "operations-and-special-relations": [PROPERTIES, RELATIONS],
};

/** skill <- needs: Class 11 sets rest on Class 9's. */
const CROSS: CrossLink[] = [
  { skill: ROSTER, needs: LISTING_9 },
  { skill: POWER_SET, needs: SUBSETS_9 },
  { skill: UNION, needs: UNION_9 },
  { skill: COMPLEMENT, needs: COMPLEMENT_9 },
  { skill: TWO_SETS, needs: COUNT_UNION_9 },
];

export const SETS_RELATIONS: ChapterMap = {
  bankChapter: "Sets & Relations",
  notes: "sets-relations",
  skills: SKILLS,
  cross: CROSS,
};
