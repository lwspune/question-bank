import type { ChapterTranslation } from "@/lib/notes/translation";
import { EARTH_MR } from "./earth";
import { ATMOSPHERE_MR } from "./atmosphere";

/** Physical Geography in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const PHYSICAL_GEOGRAPHY_MR: ChapterTranslation = {
  name: "प्राकृतिक भूगोल",
  subject: "MPSC गट ब व गट क भूगोल",
  title: "प्राकृतिक भूगोल: MPSC गट ब व गट क भूगोल",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात प्राकृतिक भूगोलावर 15 प्रश्न आहेत आणि त्यांपैकी आठ वातावरण व हवामानावर आहेत. परीक्षेत अचूक आकडे आणि ठरलेले क्रम विचारतात: पृथ्वीच्या एका परिवलनाचा वेळ, पृथ्वीचे आणि वातावरणाचे थर, प्रत्येक प्रकारच्या खडकातील खनिजे. अनेक प्रश्न विधानांचे असतात आणि त्यांत एखादा आकडा थोडासा चुकीचा असतो, म्हणून आकडे अचूक पाठ करा. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "पृथ्वीचे परिवलन आणि रेखावृत्ते, तिचे अंतरंग, खडक आणि खनिजे, वातावरणाचे थर, वारे व सागरी प्रवाह, आणि कोपेनचे हवामान संकेत.",
  notes: {
    "mpscg-pg-earth": EARTH_MR,
    "mpscg-pg-atmosphere": ATMOSPHERE_MR,
  },
};

export default PHYSICAL_GEOGRAPHY_MR;
