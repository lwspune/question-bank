import type { ChapterTranslation } from "@/lib/notes/translation";
import { POPULATION_MR } from "./population";
import { SETTLEMENTS_MR } from "./settlements";

/** Human Geography in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const HUMAN_GEOGRAPHY_MR: ChapterTranslation = {
  name: "मानवी भूगोल",
  subject: "MPSC गट ब व गट क भूगोल",
  title: "मानवी भूगोल: MPSC गट ब व गट क भूगोल",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात मानवी भूगोलावर 16 प्रश्न आहेत आणि त्यांपैकी 11 लोकसंख्येवर आहेत. त्यांतील बहुतेकांत 2011 च्या जनगणनेतील एखाद्या राज्याचा आकडा विचारतात, म्हणून मोजके अचूक आकडे खूप उपयोगी पडतात. उरलेल्या प्रश्नांत संज्ञा विचारतात: लोकसंख्या संक्रमणाचे टप्पे, वस्त्यांच्या विकासाचा क्रम आणि आर्थिक व्यवसायांचे प्रकार. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "राज्यांनुसार जनगणना 2011, सर्वांत जास्त लोकसंख्येचे देश, लोकसंख्या संक्रमण, वस्त्यांचा विकास, चार आर्थिक व्यवसाय आणि पाणलोट क्षेत्र विकास.",
  notes: {
    "mpscg-hg-population": POPULATION_MR,
    "mpscg-hg-settlements": SETTLEMENTS_MR,
  },
};

export default HUMAN_GEOGRAPHY_MR;
