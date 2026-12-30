import type { ChapterTranslation } from "@/lib/notes/translation";
import { ORIGINS_MR } from "./origins";
import { AMENDMENT_MR } from "./amendment";
import { SABHA_MR } from "./sabha";
import { SEVAK_MR } from "./sevak";
import { URBAN_MR } from "./urban";

/** Local Self-Government in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const LOCAL_SELF_GOVERNMENT_MR: ChapterTranslation = {
  name: "स्थानिक स्वराज्य संस्था",
  subject: "MPSC गट ब व गट क राज्यव्यवस्था",
  title: "स्थानिक स्वराज्य संस्था: MPSC गट ब व गट क राज्यव्यवस्था",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात स्थानिक स्वराज्य संस्थांवर 47 प्रश्न आहेत आणि त्यांपैकी 13 हे 73 वी घटनादुरुस्ती व भाग IX यांवर आहेत. इतर अनेक प्रश्न ग्रामपंचायत आणि जिल्हा परिषद यांविषयीच्या महाराष्ट्राच्या स्वतःच्या कायद्यांतून येतात: किती बहुमत, किती मुदत, कोणता अधिकारी. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "पंचायत राज समित्या, 73 वी आणि 74 वी घटनादुरुस्ती, ग्रामसभा आणि सरपंच, ग्रामसेवक आणि जिल्हा परिषद, आणि राज्य निवडणूक आयोग.",
  notes: {
    "mpscg-ls-origins": ORIGINS_MR,
    "mpscg-ls-amendment": AMENDMENT_MR,
    "mpscg-ls-sabha": SABHA_MR,
    "mpscg-ls-sevak": SEVAK_MR,
    "mpscg-ls-urban": URBAN_MR,
  },
};

export default LOCAL_SELF_GOVERNMENT_MR;
