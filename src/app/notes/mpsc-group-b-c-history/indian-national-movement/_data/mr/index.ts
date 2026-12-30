import type { ChapterTranslation } from "@/lib/notes/translation";
import { ASSOCIATIONS_MR } from "./associations";
import { CONGRESS_MR } from "./congress";
import { SWADESHI_MR } from "./swadeshi";
import { REVOLUTIONARIES_MR } from "./revolutionaries";
import { GANDHI_MR } from "./gandhi";
import { GROUPS_MR } from "./groups";
import { REFORMS_MR } from "./reforms";
import { COMMUNAL_MR } from "./communal";

/** Indian National Movement in Marathi. Names are spelled as MPSC's own Marathi print spells them. */
const INDIAN_NATIONAL_MOVEMENT_MR: ChapterTranslation = {
  name: "भारतीय राष्ट्रीय चळवळ",
  subject: "MPSC गट ब व गट क इतिहास",
  title: "भारतीय राष्ट्रीय चळवळ: MPSC गट ब व गट क इतिहास",
  intro:
    "MPSC गट ब व गट क पूर्व परीक्षेच्या आमच्या प्रश्नसंचात भारतीय राष्ट्रीय चळवळीवर 107 प्रश्न आहेत. इतिहासाच्या कोणत्याही प्रकरणापेक्षा हे जास्त आहेत आणि त्यांपैकी 59 प्रश्न गट ब च्या परीक्षांतील आहेत. MPSC शक्य तिथे राष्ट्रीय चळवळीची गोष्ट महाराष्ट्राच्या माध्यमातून सांगते: मुंबईतील संस्था, चाफेकर बंधू आणि कान्हेरे, टिळकांची नेपाळ योजना, बिळाशीचा जंगल सत्याग्रह आणि साताऱ्याचे समांतर सरकार हे सर्व गांधीजी आणि विविध कायद्यांच्या बरोबरीने विचारले जाते. पाचपैकी दोनपेक्षा जास्त प्रश्न विधानांवर किंवा जोड्या लावण्यावर आहेत, म्हणून नेत्याचे नुसते नाव पुरत नाही: त्याचे वर्ष, ठिकाण आणि संघटनाही माहीत हवी. प्रत्येक पानावर ही माहिती तक्त्यांत दिली आहे आणि पर्यायांतून कसे फसवले जाते, तेही दाखवले आहे.",
  cardBlurb:
    "सुरुवातीच्या संस्था आणि काँग्रेस, मवाळ आणि जहाल, क्रांतिकारक, गांधीजींच्या चळवळी, कामगार आणि शेतकरी, घटनात्मक सुधारणा आणि जातीय राजकारण.",
  notes: {
    "mpscg-inm-associations": ASSOCIATIONS_MR,
    "mpscg-inm-congress": CONGRESS_MR,
    "mpscg-inm-swadeshi": SWADESHI_MR,
    "mpscg-inm-revolutionaries": REVOLUTIONARIES_MR,
    "mpscg-inm-gandhi": GANDHI_MR,
    "mpscg-inm-groups": GROUPS_MR,
    "mpscg-inm-reforms": REFORMS_MR,
    "mpscg-inm-communal": COMMUNAL_MR,
  },
};

export default INDIAN_NATIONAL_MOVEMENT_MR;
