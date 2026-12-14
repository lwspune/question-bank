import type { SubtopicNote } from "@/app/notes/_types";
import { MPSCG_IE_MEASURE_NOTE } from "./measure";
import { MPSCG_IE_GROWTH_NOTE } from "./growth";
import { MPSCG_IE_PLANNING_NOTE } from "./planning";
import { MPSCG_IE_POVERTY_NOTE } from "./poverty";
import { MPSCG_IE_POPULATION_NOTE } from "./population";
import { MPSCG_IE_EMPLOYMENT_NOTE } from "./employment";
import { MPSCG_IE_AGRICULTURE_NOTE } from "./agriculture";
import { MPSCG_IE_CREDIT_NOTE } from "./credit";
import { MPSCG_IE_INDUSTRY_NOTE } from "./industry";
import { MPSCG_IE_REFORMS_NOTE } from "./reforms";
import { MPSCG_IE_TRADE_NOTE } from "./trade";
import { MPSCG_IE_MONEY_NOTE } from "./money";
import { MPSCG_IE_MONETARY_NOTE } from "./monetary";
import { MPSCG_IE_BANKS_NOTE } from "./banks";
import { MPSCG_IE_FISCAL_NOTE } from "./fiscal";
import { MPSCG_IE_BUDGET_NOTE } from "./budget";
import { MPSCG_IE_TAXATION_NOTE } from "./taxation";
import { MPSCG_IE_BUDGETS_NOTE } from "./budgets";
import { MPSCG_IE_ACCOUNTING_NOTE } from "./accounting";

export { MPSCG_INDIAN_ECONOMY_CHAPTER } from "./chapter";

/**
 * Slug → SubtopicNote map for /notes/mpsc-group-b-c-economics/indian-economy/[subtopicSlug].
 *
 * Keys are the URL slug AND the subtopic_slug in question_concept_tags, which is GLOBALLY unique
 * across NOTES_CHAPTERS — hence `mpscg-ie-` here and `mpscgie-` on concept slugs.
 *
 * Pages cut by reading every question (scripts/mpsc/notes/plans/gbc/indian-economy.ts). Order matches `subtopicOrder`.
 */
export const MPSCG_INDIAN_ECONOMY_NOTES: Record<string, SubtopicNote> = {
  "mpscg-ie-measure": MPSCG_IE_MEASURE_NOTE,
  "mpscg-ie-growth": MPSCG_IE_GROWTH_NOTE,
  "mpscg-ie-planning": MPSCG_IE_PLANNING_NOTE,
  "mpscg-ie-poverty": MPSCG_IE_POVERTY_NOTE,
  "mpscg-ie-population": MPSCG_IE_POPULATION_NOTE,
  "mpscg-ie-employment": MPSCG_IE_EMPLOYMENT_NOTE,
  "mpscg-ie-agriculture": MPSCG_IE_AGRICULTURE_NOTE,
  "mpscg-ie-credit": MPSCG_IE_CREDIT_NOTE,
  "mpscg-ie-industry": MPSCG_IE_INDUSTRY_NOTE,
  "mpscg-ie-reforms": MPSCG_IE_REFORMS_NOTE,
  "mpscg-ie-trade": MPSCG_IE_TRADE_NOTE,
  "mpscg-ie-money": MPSCG_IE_MONEY_NOTE,
  "mpscg-ie-monetary": MPSCG_IE_MONETARY_NOTE,
  "mpscg-ie-banks": MPSCG_IE_BANKS_NOTE,
  "mpscg-ie-fiscal": MPSCG_IE_FISCAL_NOTE,
  "mpscg-ie-budget": MPSCG_IE_BUDGET_NOTE,
  "mpscg-ie-taxation": MPSCG_IE_TAXATION_NOTE,
  "mpscg-ie-budgets": MPSCG_IE_BUDGETS_NOTE,
  "mpscg-ie-accounting": MPSCG_IE_ACCOUNTING_NOTE,
};

export const MPSCG_INDIAN_ECONOMY_SLUGS = Object.keys(MPSCG_INDIAN_ECONOMY_NOTES);
