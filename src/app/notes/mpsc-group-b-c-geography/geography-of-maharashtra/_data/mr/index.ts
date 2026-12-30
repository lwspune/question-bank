import type { ChapterTranslation } from "@/lib/notes/translation";
import { LOCATION_MR } from "./location";
import { RELIEF_MR } from "./relief";
import { KONKAN_MR } from "./konkan";
import { RIVERS_MR } from "./rivers";
import { CLIMATE_MR } from "./climate";
import { NATURE_MR } from "./nature";
import { POWER_MR } from "./power";
import { ECONOMY_MR } from "./economy";
import { POPULATION_MR } from "./population";
import { PLACES_MR } from "./places";

/** Geography of Maharashtra in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const GEOGRAPHY_OF_MAHARASHTRA_MR: ChapterTranslation = {
  name: "महाराष्ट्राचा भूगोल",
  subject: "MPSC गट ब व गट क भूगोल",
  title: "महाराष्ट्राचा भूगोल: MPSC गट ब व गट क भूगोल",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात महाराष्ट्राच्या भूगोलावर 197 प्रश्न आहेत. त्यांपैकी 118 गट ब च्या परीक्षांतील आहेत आणि एकट्या लोकसंख्येवर, म्हणजे 2011 च्या जनगणनेच्या आकड्यांवर, 29 आहेत. जिल्हा गॅझेटियरमध्ये राज्याचे वर्णन जसे असते तसे प्रश्न येतात: कोणता जिल्हा कोणत्या जिल्ह्याला लागून आहे, कोणता घाट कोणती गावे जोडतो, कोणत्या धरणाचे दुसरे नाव काय. बहुतेक प्रश्न विधानांचे किंवा जोड्या लावण्याचे असतात, म्हणून ठिकाणासोबत त्याचा जिल्हा किंवा आकडा माहीत असेल तरच गुण मिळतो. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "स्थान आणि जिल्हे, डोंगररांगा आणि शिखरे, कोकण आणि घाट, नद्या, हवामान, मृदा आणि वने, धरणे आणि वीज, खनिजे आणि उद्योग, जनगणना 2011, आणि ठिकाणे व वाहतूक.",
  notes: {
    "mpscg-gm-location": LOCATION_MR,
    "mpscg-gm-relief": RELIEF_MR,
    "mpscg-gm-konkan": KONKAN_MR,
    "mpscg-gm-rivers": RIVERS_MR,
    "mpscg-gm-climate": CLIMATE_MR,
    "mpscg-gm-nature": NATURE_MR,
    "mpscg-gm-power": POWER_MR,
    "mpscg-gm-economy": ECONOMY_MR,
    "mpscg-gm-population": POPULATION_MR,
    "mpscg-gm-places": PLACES_MR,
  },
};

export default GEOGRAPHY_OF_MAHARASHTRA_MR;
