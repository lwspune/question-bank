import type { ChapterTranslation } from "@/lib/notes/translation";
import { WELFARE_MR } from "./welfare";
import { RURAL_MR } from "./rural";

/** Government Schemes and Programmes in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const GOVERNMENT_SCHEMES_AND_PROGRAMMES_MR: ChapterTranslation = {
  name: "शासकीय योजना आणि कार्यक्रम",
  subject: "MPSC गट ब व गट क अर्थव्यवस्था",
  title: "शासकीय योजना आणि कार्यक्रम: MPSC गट ब व गट क अर्थशास्त्र",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात शासकीय योजना आणि कार्यक्रमांवर 24 प्रश्न आहेत आणि त्यांपैकी 14 वित्तीय समावेशन, कल्याण आणि अभियाने यांवर आहेत. बहुतेक प्रश्न सुरुवातीची तारीख, वयाची किंवा उत्पन्नाची मर्यादा, किंवा योजनेचा नसलेला एक उद्देश विचारतात. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "जन-धन, अटल पेन्शन आणि 2015 च्या विमा योजना, उज्ज्वला, बेटी बचाओ बेटी पढाओ, लाडकी बहीण, रोजगार हमी, TRYSEM, आणि शेती, मत्स्य व पाणी योजना.",
  notes: {
    "mpscg-gs-welfare": WELFARE_MR,
    "mpscg-gs-rural": RURAL_MR,
  },
};

export default GOVERNMENT_SCHEMES_AND_PROGRAMMES_MR;
