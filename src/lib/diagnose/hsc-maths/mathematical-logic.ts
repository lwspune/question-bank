/**
 * HSC Mathematics Mathematical Logic: each /notes concept -> the Learn skills a question tagged
 * with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { DE_MORGAN_SETS, UNION_INTERSECTION } from "./basics";

const ml = learnChapter("mathematical-logic");
const STATEMENTS = ml("C01", "Statements and truth values");
const CONNECTIVES = ml("C02", "Logical connectives");
const TRUTH_TABLES = ml("C03", "Truth tables");
const TAUTOLOGY = ml("C04", "Tautology, contradiction, contingency");
const EQUIVALENCE = ml("C05", "Logical equivalence and laws");
const RELATIVES = ml("C06", "Converse, inverse, contrapositive");
const NEGATING = ml("C07", "Negating compound statements");
const QUANTIFIERS = ml("C08", "Quantifiers and their negation");
const DUALITY = ml("C09", "Duality");
const CIRCUITS = ml("C10", "Switching circuits");
const SIMPLIFYING = ml("C11", "Simplifying circuits");

const SKILLS: ChapterMap["skills"] = {
  "hscmml-statements": [STATEMENTS],
  "hscmml-connectives": [CONNECTIVES],
  "hscmml-truth-value": [CONNECTIVES],
  "hscmml-given-values": [TRUTH_TABLES],
  "hscmml-find-values": [CONNECTIVES],
  "hscmml-build-table": [TRUTH_TABLES],
  "hscmml-tautology-show": [TAUTOLOGY],
  "hscmml-contradiction": [TAUTOLOGY],
  "hscmml-contingency": [TAUTOLOGY],
  "hscmml-quantifiers": [QUANTIFIERS],
  "hscmml-quantified-negation": [QUANTIFIERS],
  "hscmml-duals": [DUALITY],
  "hscmml-compound-negation": [NEGATING],
  "hscmml-three-relatives": [RELATIVES],
  "hscmml-relatives-patterns": [RELATIVES],
  "hscmml-without-if-then": [EQUIVALENCE],
  "hscmml-equivalence-table": [EQUIVALENCE, TRUTH_TABLES],
  "hscmml-laws": [EQUIVALENCE],
  "hscmml-prove-by-laws": [EQUIVALENCE],
  "hscmml-construct-circuit": [CIRCUITS],
  "hscmml-symbolic-form": [CIRCUITS],
  "hscmml-simplify-circuit": [SIMPLIFYING],
};

/** skill <- needs: Class 11 sets -> logic (∧, ∨ and ~ behave like ∩, ∪ and the complement). */
const CROSS: CrossLink[] = [
  { skill: NEGATING, needs: DE_MORGAN_SETS },
  { skill: DUALITY, needs: UNION_INTERSECTION }, // swap ∧ and ∨ as ∩ and ∪ swap
];

export const MATHEMATICAL_LOGIC: ChapterMap = {
  bankChapter: "Mathematical Logic",
  notes: "mathematical-logic",
  skills: SKILLS,
  cross: CROSS,
};
