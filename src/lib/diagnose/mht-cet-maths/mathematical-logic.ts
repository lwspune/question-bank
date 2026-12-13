/**
 * MHT-CET Maths Mathematical Logic: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";

const ml = learnChapter("mathematical-logic");
const STATEMENTS = ml("C01", "Statements and truth values");
const CONNECTIVES = ml("C02", "Logical connectives");
const TRUTH_TABLES = ml("C03", "Truth tables");
const TAUTOLOGY = ml("C04", "Tautology, contradiction, contingency");
const EQUIVALENCE = ml("C05", "Logical equivalence and laws");
const CONVERSE = ml("C06", "Converse, inverse, contrapositive");
const NEGATING = ml("C07", "Negating compound statements");
const QUANTIFIERS = ml("C08", "Quantifiers and their negation");
const DUALITY = ml("C09", "Duality");
const CIRCUITS = ml("C10", "Switching circuits");
const SIMPLIFYING_CIRCUITS = ml("C11", "Simplifying circuits");

export const MATHEMATICAL_LOGIC: ChapterMap = {
  bankChapter: "Mathematical Logic",
  notes: "mathematical-logic",
  skills: {
    "mlog-statement-and-truth-value": [STATEMENTS],
    "mlog-the-five-connectives": [CONNECTIVES],
    "mlog-conditional-and-vacuous-truth": [CONNECTIVES],
    "mlog-evaluating-statement-patterns": [CONNECTIVES, TRUTH_TABLES],
    "mlog-building-the-truth-table": [TRUTH_TABLES],
    "mlog-reading-the-last-column": [TAUTOLOGY, EQUIVALENCE],
    "mlog-truth-value-of-a-mathematical-claim": [STATEMENTS],
    "mlog-forced-row-false-conditional": [CONNECTIVES],
    "mlog-forced-values-biconditional": [CONNECTIVES],
    "mlog-chaining-two-givens": [CONNECTIVES],
    "mlog-testing-the-options": [CONNECTIVES, TRUTH_TABLES],
    "mlog-de-morgan-laws": [NEGATING],
    "mlog-negating-a-conditional": [NEGATING],
    "mlog-negating-a-biconditional": [NEGATING],
    "mlog-negating-verbal-statements": [NEGATING],
    "mlog-negating-quantified-statements": [QUANTIFIERS],
    "mlog-the-three-relatives": [CONVERSE],
    "mlog-only-contrapositive-is-equivalent": [CONVERSE, EQUIVALENCE],
    "mlog-convert-to-conditional-first": [EQUIVALENCE],
    "mlog-compound-relatives": [CONVERSE, NEGATING],
    "mlog-necessary-and-sufficient": [CONNECTIVES],
    "mlog-logical-equivalence-defined": [EQUIVALENCE],
    "mlog-algebra-of-statements-laws": [EQUIVALENCE],
    "mlog-simplifying-a-statement-pattern": [EQUIVALENCE],
    "mlog-tautology-contradiction-contingency": [TAUTOLOGY],
    "mlog-finding-r-for-a-tautology": [TAUTOLOGY],
    "mlog-dual-of-a-statement": [DUALITY],
    "mlog-series-parallel-translation": [CIRCUITS],
    "mlog-writing-the-symbolic-form": [CIRCUITS],
    "mlog-simplifying-a-circuit": [SIMPLIFYING_CIRCUITS],
    "mlog-equivalent-circuits": [SIMPLIFYING_CIRCUITS, EQUIVALENCE],
  },
  cross: [],
};
