import type { ChapterTranslation } from "@/lib/notes/translation";
import { INFECTIONS_MR } from "./infections";
import { VACCINES_MR } from "./vaccines";
import { NUTRITION_MR } from "./nutrition";

/** Health and Diseases in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const HEALTH_AND_DISEASES_MR: ChapterTranslation = {
  name: "आरोग्य आणि रोग",
  subject: "MPSC गट ब व गट क सामान्य विज्ञान",
  title: "आरोग्य आणि रोग: MPSC गट ब व गट क सामान्य विज्ञान",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात आरोग्य आणि रोगांवर 40 प्रश्न आहेत आणि त्यांपैकी 15 कोणता जंतू रोग करतो किंवा रोग कसा पसरतो हे विचारतात. उरलेले लसी, भारतातील आरोग्य संस्था, अन्न आणि जीवनसत्त्वे यांवर आहेत; जवळजवळ प्रत्येक प्रश्न एकच गोष्ट विचारतो, गणित नसते. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "विषाणू, जीवाणू आणि मलेरिया, पहिल्या लसी आणि जन्मावेळच्या लसी, भारतातील आरोग्य संस्था, कुपोषण, जीवनसत्त्वे आणि रक्त गोठणे.",
  notes: {
    "mpscg-hd-infections": INFECTIONS_MR,
    "mpscg-hd-vaccines": VACCINES_MR,
    "mpscg-hd-nutrition": NUTRITION_MR,
  },
};

export default HEALTH_AND_DISEASES_MR;
