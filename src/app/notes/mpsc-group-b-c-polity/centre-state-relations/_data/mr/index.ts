import type { ChapterTranslation } from "@/lib/notes/translation";
import { LEGISLATIVE_MR } from "./legislative";
import { FINANCE_MR } from "./finance";

/** Centre-State Relations in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const CENTRE_STATE_RELATIONS_MR: ChapterTranslation = {
  name: "केंद्र-राज्य संबंध",
  subject: "MPSC गट ब व गट क राज्यव्यवस्था",
  title: "केंद्र-राज्य संबंध: MPSC गट ब व गट क राज्यव्यवस्था",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात केंद्र-राज्य संबंधांवर 17 प्रश्न आहेत आणि त्यांपैकी 10 पैसा, राष्ट्रपती राजवट आणि सुधारणा आयोग यांवर आहेत. उरलेल्यांत कलमे आणि त्यांतील तरतुदी यांच्या जोड्या लावायच्या असतात: संसद राज्यांच्या विषयांवर कायदे कधी करू शकते, आणि केंद्र राज्यांना निर्देश कसे देते. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "कलमे 248 ते 260, संघराज्याची वैशिष्ट्ये आणि राज्यपालांच्या विशेष जबाबदाऱ्या, कर, अनुदाने आणि वित्त आयोग, राष्ट्रपती राजवट, आणि सरकारिया व पूंछी आयोग.",
  notes: {
    "mpscg-cs-legislative": LEGISLATIVE_MR,
    "mpscg-cs-finance": FINANCE_MR,
  },
};

export default CENTRE_STATE_RELATIONS_MR;
