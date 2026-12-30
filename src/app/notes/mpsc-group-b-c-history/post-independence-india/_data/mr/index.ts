import type { ChapterTranslation } from "@/lib/notes/translation";
import { REPUBLIC_MR } from "./republic";
import { POLITICS_MR } from "./politics";
import { SOCIETY_MR } from "./society";

/** Post-Independence India in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const POST_INDEPENDENCE_INDIA_MR: ChapterTranslation = {
  name: "स्वातंत्र्योत्तर भारत",
  subject: "MPSC गट ब व गट क इतिहास",
  title: "स्वातंत्र्योत्तर भारत: MPSC गट ब व गट क इतिहास",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात स्वातंत्र्योत्तर भारतावर 20 प्रश्न आहेत. जवळपास सर्व 2015 ते 2017 च्या परीक्षांतील आहेत; तेव्हा कर सहायक परीक्षांत अशा प्रश्नांचा एक गट असे. हे छोटे स्मरणाचे प्रश्न आहेत: कोणते पद प्रथम कोणाला मिळाले, पक्ष कोणी स्थापन केला, चळवळीत कोणते राज्य पुढे होते. इतर परीक्षांत नसलेला महाराष्ट्राचा भाग MPSC विचारते, विशेषतः संयुक्त महाराष्ट्र चळवळ आणि मुंबई-पुण्यातील स्त्रियांच्या चळवळी. प्रत्येक पानावर घटना कालक्रमाने मांडल्या आहेत आणि प्रत्येकीसोबत MPSC कोणते फसवे पर्याय देते, तेही दाखवले आहे.",
  cardBlurb:
    "संस्थाने आणि घटना समिती, संयुक्त महाराष्ट्र चळवळ, पंतप्रधान आणि पक्ष, आणि स्वतंत्र भारतातील शेतकरी, स्त्रिया आणि संस्कृती यांचा इतिहास.",
  notes: {
    "mpscg-pi-republic": REPUBLIC_MR,
    "mpscg-pi-politics": POLITICS_MR,
    "mpscg-pi-society": SOCIETY_MR,
  },
};

export default POST_INDEPENDENCE_INDIA_MR;
