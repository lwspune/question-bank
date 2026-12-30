import type { ChapterTranslation } from "@/lib/notes/translation";
import { MAKING_MR } from "./making";
import { SOURCES_MR } from "./sources";
import { PREAMBLE_MR } from "./preamble";
import { UNION_MR } from "./union";
import { EQUALITY_MR } from "./equality";
import { LIBERTY_MR } from "./liberty";
import { DIRECTIVES_MR } from "./directives";
import { DUTIES_MR } from "./duties";
import { PARLIAMENT_MR } from "./parliament";
import { GOVERNOR_MR } from "./governor";
import { CHIEF_MINISTER_MR } from "./chief-minister";
import { LEGISLATURE_MR } from "./legislature";
import { COURTS_MR } from "./courts";
import { BODIES_MR } from "./bodies";
import { AMENDMENTS_MR } from "./amendments";

/** Indian Constitution in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const INDIAN_CONSTITUTION_MR: ChapterTranslation = {
  name: "भारतीय राज्यघटना",
  subject: "MPSC गट ब व गट क राज्यव्यवस्था",
  title: "भारतीय राज्यघटना: MPSC गट ब व गट क राज्यव्यवस्था",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात भारतीय राज्यघटनेवर 198 प्रश्न आहेत, राज्यव्यवस्थेच्या कोणत्याही प्रकरणापेक्षा जास्त. त्यांपैकी सर्वांत जास्त, म्हणजे 20, न्यायालयांच्या पानावर आहेत. बहुतेक प्रश्नांत एक कलम, एक घटनादुरुस्ती किंवा एक पद विचारतात: नियुक्ती कोण करतो, पदावरून कोण काढतो, विषय कोणत्या सूचीत आहे. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "संविधान सभा, सरनामा, हक्क, मार्गदर्शक तत्त्वे आणि कर्तव्ये, राष्ट्रपती, राज्यपाल आणि विधिमंडळे, न्यायालये, घटनात्मक संस्था, घटनादुरुस्त्या, सूची आणि भाषा.",
  notes: {
    "mpscg-ic-making": MAKING_MR,
    "mpscg-ic-sources": SOURCES_MR,
    "mpscg-ic-preamble": PREAMBLE_MR,
    "mpscg-ic-union": UNION_MR,
    "mpscg-ic-equality": EQUALITY_MR,
    "mpscg-ic-liberty": LIBERTY_MR,
    "mpscg-ic-directives": DIRECTIVES_MR,
    "mpscg-ic-duties": DUTIES_MR,
    "mpscg-ic-parliament": PARLIAMENT_MR,
    "mpscg-ic-governor": GOVERNOR_MR,
    "mpscg-ic-chief-minister": CHIEF_MINISTER_MR,
    "mpscg-ic-legislature": LEGISLATURE_MR,
    "mpscg-ic-courts": COURTS_MR,
    "mpscg-ic-bodies": BODIES_MR,
    "mpscg-ic-amendments": AMENDMENTS_MR,
  },
};

export default INDIAN_CONSTITUTION_MR;
