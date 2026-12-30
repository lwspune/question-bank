import type { ChapterTranslation } from "@/lib/notes/translation";
import { MEASURE_MR } from "./measure";
import { GROWTH_MR } from "./growth";
import { PLANNING_MR } from "./planning";
import { POVERTY_MR } from "./poverty";
import { POPULATION_MR } from "./population";
import { EMPLOYMENT_MR } from "./employment";
import { AGRICULTURE_MR } from "./agriculture";
import { CREDIT_MR } from "./credit";
import { INDUSTRY_MR } from "./industry";
import { REFORMS_MR } from "./reforms";
import { TRADE_MR } from "./trade";
import { MONEY_MR } from "./money";
import { MONETARY_MR } from "./monetary";
import { BANKS_MR } from "./banks";
import { FISCAL_MR } from "./fiscal";
import { BUDGET_MR } from "./budget";
import { TAXATION_MR } from "./taxation";
import { BUDGETS_MR } from "./budgets";
import { ACCOUNTING_MR } from "./accounting";

/** Indian Economy in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const INDIAN_ECONOMY_MR: ChapterTranslation = {
  name: "भारतीय अर्थव्यवस्था",
  subject: "MPSC गट ब व गट क अर्थव्यवस्था",
  title: "भारतीय अर्थव्यवस्था: MPSC गट ब व गट क अर्थशास्त्र",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात भारतीय अर्थव्यवस्थेवर 311 प्रश्न आहेत आणि त्यांपैकी 24 दारिद्र्य व मानव विकासावर आहेत. उरलेले राष्ट्रीय उत्पन्न आणि पंचवार्षिक योजनांपासून शेती, उद्योग, व्यापार, बँका, रिझर्व्ह बँक, अर्थसंकल्प आणि करांपर्यंत पसरलेले आहेत; बहुतेक एखादे वर्ष, समिती किंवा व्याख्या विचारतात. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "राष्ट्रीय उत्पन्न, वृद्धी, योजना आणि नीती आयोग, दारिद्र्य, लोकसंख्या, रोजगार, शेती, उद्योग, 1991 च्या सुधारणा आणि WTO, व्यापार, पैसा, रिझर्व्ह बँक, बँका, राजकोषीय धोरण, अर्थसंकल्प, FRBM आणि GST.",
  notes: {
    "mpscg-ie-measure": MEASURE_MR,
    "mpscg-ie-growth": GROWTH_MR,
    "mpscg-ie-planning": PLANNING_MR,
    "mpscg-ie-poverty": POVERTY_MR,
    "mpscg-ie-population": POPULATION_MR,
    "mpscg-ie-employment": EMPLOYMENT_MR,
    "mpscg-ie-agriculture": AGRICULTURE_MR,
    "mpscg-ie-credit": CREDIT_MR,
    "mpscg-ie-industry": INDUSTRY_MR,
    "mpscg-ie-reforms": REFORMS_MR,
    "mpscg-ie-trade": TRADE_MR,
    "mpscg-ie-money": MONEY_MR,
    "mpscg-ie-monetary": MONETARY_MR,
    "mpscg-ie-banks": BANKS_MR,
    "mpscg-ie-fiscal": FISCAL_MR,
    "mpscg-ie-budget": BUDGET_MR,
    "mpscg-ie-taxation": TAXATION_MR,
    "mpscg-ie-budgets": BUDGETS_MR,
    "mpscg-ie-accounting": ACCOUNTING_MR,
  },
};

export default INDIAN_ECONOMY_MR;
