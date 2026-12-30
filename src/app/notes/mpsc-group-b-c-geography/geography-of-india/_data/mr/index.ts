import type { ChapterTranslation } from "@/lib/notes/translation";
import { LOCATION_MR } from "./location";
import { RELIEF_MR } from "./relief";
import { RIVERS_MR } from "./rivers";
import { CLIMATE_MR } from "./climate";
import { SOILS_MR } from "./soils";
import { AGRICULTURE_MR } from "./agriculture";
import { INDUSTRY_MR } from "./industry";
import { POPULATION_MR } from "./population";

/** Geography of India in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const GEOGRAPHY_OF_INDIA_MR: ChapterTranslation = {
  name: "भारताचा भूगोल",
  subject: "MPSC गट ब व गट क भूगोल",
  title: "भारताचा भूगोल: MPSC गट ब व गट क भूगोल",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात भारताच्या भूगोलावर 112 प्रश्न आहेत आणि त्यांपैकी 26 एकट्या 2022 च्या परीक्षांतील आहेत. ते संपूर्ण देशावर असतात, पण माहितीचे प्रकार थोडेच आहेत: ठिकाण आणि त्याचे राज्य, योग्य क्रमातील यादी, 2011 च्या जनगणनेचा आकडा. अनेक प्रश्न विधानांचे किंवा जोड्या लावण्याचे असतात, म्हणून चारपैकी एक चुकीची जोडी ही नेहमीची फसवणूक असते. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "भारताचा विस्तार आणि शेजारी देश, हिमालय आणि द्वीपकल्प, नद्या आणि सरोवरे, मान्सून, मृदा आणि उद्याने, शेती आणि खनिजे, उद्योग आणि वाहतूक, आणि लोकसंख्या.",
  notes: {
    "mpscg-gi-location": LOCATION_MR,
    "mpscg-gi-relief": RELIEF_MR,
    "mpscg-gi-rivers": RIVERS_MR,
    "mpscg-gi-climate": CLIMATE_MR,
    "mpscg-gi-soils": SOILS_MR,
    "mpscg-gi-agriculture": AGRICULTURE_MR,
    "mpscg-gi-industry": INDUSTRY_MR,
    "mpscg-gi-population": POPULATION_MR,
  },
};

export default GEOGRAPHY_OF_INDIA_MR;
